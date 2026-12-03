"""Bouquet spec -> kit of printable, pin-connected flower parts.

    python bouquet.py "3 red daisies, 2 white daisies" -o out

Writes to the output folder:
  parts/*.stl     one file per unique geometry, in print orientation
  manifest.json   parsed spec, inventory, ports, validation, assembled transforms
  kit.md          print list, assembly steps, validation summary
  assembled.scad  colored assembled bouquet (open it in OpenSCAD to orbit)
  preview.png     render of assembled.scad
Exit code 1 if any part fails validation; outputs are still written.
"""
import argparse
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
from collections import Counter
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
SCAD = ROOT / "scad"
GENERATOR = "bouquet.py 0.1"
MAX_FLOWERS = 100
# Filament color names -> OpenSCAD preview colors.
COLORS = {"white": "white", "cream": "#fffdd0", "yellow": "yellow", "orange": "orange",
          "peach": "#ffcba4", "pink": "pink", "red": "red", "magenta": "magenta",
          "purple": "purple", "lavender": "lavender", "blue": "blue", "green": "green",
          "black": "black"}
CONNECTOR_FIELDS = ["pin_d", "pin_flat", "pin_len", "socket_depth", "clearance"]


class BuildError(Exception):
    """OpenSCAD could not produce the geometry."""


# ---------- spec ----------

def parse_spec(text, recipes):
    """'3 red daisies, 2 daisies' -> [{species, color, count}], merged by species+color."""
    merged = Counter()
    for chunk in re.split(r",|\band\b", text.lower()):
        if not chunk.strip():
            continue
        m = re.fullmatch(r"\s*(\d+)\s+(?:([a-z]+)\s+)?([a-z]+)\s*", chunk)
        if not m:
            raise ValueError(f"can't read {chunk.strip()!r}; expected '<count> [color] <flower>'")
        count, color, word = int(m[1]), m[2], m[3]
        species = next((w for w in (word, word[:-3] + "y", word[:-2], word[:-1]) if w in recipes), None)
        if species is None:
            raise ValueError(f"no recipe for {word!r} (have: {', '.join(sorted(recipes))}); "
                             "a new species needs the design path, not a substitute")
        color = color or recipes[species].get("default_color")
        if color not in COLORS:
            raise ValueError(f"unknown color {color!r} (have: {', '.join(COLORS)})")
        if count < 1:
            raise ValueError(f"count must be at least 1: {chunk.strip()!r}")
        merged[(species, color)] += count
    total = sum(merged.values())
    if not total:
        raise ValueError("empty bouquet")
    if total > MAX_FLOWERS:
        raise ValueError(f"{total} flowers requested; the limit is {MAX_FLOWERS}")
    return [{"species": s, "color": c, "count": n} for (s, c), n in merged.items()]


def check_source(src):
    """Recipe OpenSCAD may pull in only connector.scad and must not read other files."""
    rest = re.sub(r"\b(include|use)\s*<\s*connector\.scad\s*>", "", src)
    if re.search(r"\b(include|use)\s*<|\bimport\s*\(|\bsurface\s*\(", rest):
        raise ValueError("recipe source may only include connector.scad and must not import files")


def load_recipes(dirs):
    recipes = {}
    for d in dirs:
        for p in sorted(Path(d).glob("*.json")):
            rec = json.loads(p.read_text(encoding="utf-8"))
            if "species" not in rec:
                continue
            rec["_scad"] = p.parent / rec["scad"]
            check_source(rec["_scad"].read_text(encoding="utf-8"))
            recipes[rec["species"]] = rec
    return recipes


# ---------- OpenSCAD ----------

def openscad_exe():
    exe = os.environ.get("OPENSCAD") or shutil.which("openscad")
    if not exe:
        local = sorted(ROOT.glob("tools/openscad/**/openscad.com")) + sorted(ROOT.glob("tools/openscad/**/openscad.exe"))
        exe = str(local[0]) if local else None
    if not exe:
        raise BuildError("OpenSCAD not found: set OPENSCAD or put openscad on PATH")
    return exe


# One render may use at most this much memory (MB); set PETAL_OPENSCAD_MEMORY_MB to change it.
OPENSCAD_MEMORY_MB = int(os.environ.get("PETAL_OPENSCAD_MEMORY_MB", "2048"))


def capped_run(cmd, timeout, memory_mb=None, env=None):
    """subprocess.run(cmd) with the child's memory capped: a job object on Windows, RLIMIT_AS elsewhere.
    Returns (CompletedProcess, out_of_memory)."""
    cap = (memory_mb or OPENSCAD_MEMORY_MB) * 1024 * 1024
    kw = dict(stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8", errors="replace", env=env)
    job = k32 = info = None
    if os.name == "nt":
        import ctypes
        from ctypes import wintypes
        class Basic(ctypes.Structure):
            _fields_ = [("PerProcessUserTimeLimit", ctypes.c_int64), ("PerJobUserTimeLimit", ctypes.c_int64), ("LimitFlags", wintypes.DWORD),
                        ("MinimumWorkingSetSize", ctypes.c_size_t), ("MaximumWorkingSetSize", ctypes.c_size_t), ("ActiveProcessLimit", wintypes.DWORD),
                        ("Affinity", ctypes.c_size_t), ("PriorityClass", wintypes.DWORD), ("SchedulingClass", wintypes.DWORD)]
        class Extended(ctypes.Structure):
            _fields_ = [("Basic", Basic), ("Io", ctypes.c_ulonglong * 6), ("ProcessMemoryLimit", ctypes.c_size_t), ("JobMemoryLimit", ctypes.c_size_t),
                        ("PeakProcessMemoryUsed", ctypes.c_size_t), ("PeakJobMemoryUsed", ctypes.c_size_t)]
        k32 = ctypes.WinDLL("kernel32", use_last_error=True)
        k32.CreateJobObjectW.restype = wintypes.HANDLE
        k32.SetInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
        k32.QueryInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD, ctypes.c_void_p]
        k32.AssignProcessToJobObject.argtypes = [wintypes.HANDLE, wintypes.HANDLE]
        k32.CloseHandle.argtypes = [wintypes.HANDLE]
        job = k32.CreateJobObjectW(None, None)
        info = Extended()
        info.Basic.LimitFlags = 0x100 | 0x2000  # JOB_OBJECT_LIMIT_PROCESS_MEMORY | JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        info.ProcessMemoryLimit = cap
        if not job or not k32.SetInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info)):
            job = None  # no cap rather than no render
    elif os.name == "posix":
        import resource
        kw["preexec_fn"] = lambda: resource.setrlimit(resource.RLIMIT_AS, (cap, cap))
    p = subprocess.Popen(cmd, **kw)
    try:
        if job:
            k32.AssignProcessToJobObject(job, int(p._handle))
        try:
            out, err = p.communicate(timeout=timeout)
        except subprocess.TimeoutExpired:
            p.kill()
            p.communicate()
            raise
        oom = False
        if p.returncode:
            if job and k32.QueryInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info), None):
                oom = info.PeakProcessMemoryUsed >= cap * 0.9
            oom = oom or any(t in (out + err) for t in ("bad_alloc", "MemoryError", "out of memory"))
        return subprocess.CompletedProcess(cmd, p.returncode, out, err), oom
    finally:
        if job:
            k32.CloseHandle(job)


def run_openscad(scad, out, defines, strict=True, extra=(), timeout=120):
    """Render scad -> out. Returns PORT/CONNECTOR echoes. Strict mode fails on any WARNING."""
    out = Path(out)
    out.unlink(missing_ok=True)
    cmd = [openscad_exe(), "-o", str(out), *(["--export-format", "binstl"] if out.suffix == ".stl" else []), *extra]
    for k, v in defines.items():
        cmd += ["-D", f"{k}={json.dumps(v)}"]
    cmd.append(str(scad))
    try:
        r, oom = capped_run(cmd, timeout, env={**os.environ, "OPENSCADPATH": str(SCAD)})
    except subprocess.TimeoutExpired:
        raise BuildError(f"{Path(scad).name} part={defines.get('part')}: timed out after {timeout}s")
    if oom:
        raise BuildError(f"{Path(scad).name} part={defines.get('part')}: ran out of memory (limit {OPENSCAD_MEMORY_MB} MB)")
    lines = (r.stdout + r.stderr).splitlines()
    bad = [l for l in lines if l.startswith(("ERROR", "WARNING"))] if strict else []
    if r.returncode or bad or not out.exists():
        detail = "; ".join(bad) or "\n".join(lines[-15:])
        raise BuildError(f"{Path(scad).name} part={defines.get('part')}: {detail}")
    echoes = []
    for l in lines:
        if l.startswith(('ECHO: "PORT"', 'ECHO: "CONNECTOR"')):
            try:
                echoes.append(json.loads("[" + l[6:] + "]"))
            except json.JSONDecodeError:
                raise BuildError(f"{Path(scad).name}: unreadable echo {l!r}")
    return echoes


def frame(pos=(0, 0, 0), rot=(0, 0, 0)):
    """4x4 equal to OpenSCAD translate(pos) rotate(rot), i.e. T @ Rz @ Ry @ Rx."""
    x, y, z = np.radians(rot)
    rx = np.array([[1, 0, 0], [0, math.cos(x), -math.sin(x)], [0, math.sin(x), math.cos(x)]])
    ry = np.array([[math.cos(y), 0, math.sin(y)], [0, 1, 0], [-math.sin(y), 0, math.cos(y)]])
    rz = np.array([[math.cos(z), -math.sin(z), 0], [math.sin(z), math.cos(z), 0], [0, 0, 1]])
    m = np.eye(4)
    m[:3, :3] = rz @ ry @ rx
    m[:3, 3] = pos
    return m


MATE = frame(rot=(0, 180, 0))  # facing sockets: opposite z, D-flats on the same side


# ---------- mesh checks ----------

def load_stl(path):
    data = Path(path).read_bytes()
    n = int.from_bytes(data[80:84], "little")
    if len(data) != 84 + 50 * n:
        raise BuildError(f"{path}: not a binary STL")
    rec = np.frombuffer(data, np.dtype([("n", "<f4", 3), ("v", "<f4", (3, 3)), ("a", "<u2")]), n, 84)
    return rec["v"].astype(float)


def mesh_stats(tris):
    """Closed + consistently oriented, number of separate bodies, signed volume, bbox."""
    v, f = np.unique(tris.reshape(-1, 3).round(5), axis=0, return_inverse=True)  # 0.01 um: coarser welding fakes holes at tiny features
    f = f.reshape(-1, 3)
    n = len(v)
    a, b = f.ravel(), np.roll(f, -1, axis=1).ravel()
    d, r = a * n + b, b * n + a
    # Watertight and consistently oriented: every directed edge has its reverse. Two solids may touch along an
    # edge (a pinch, which slicers handle), but no face may appear twice.
    real = np.sort(f, axis=1)
    real = real[(real[:, 0] != real[:, 1]) & (real[:, 1] != real[:, 2])]  # welding collapses slivers, e.g. at a lathe's axis
    closed = np.array_equal(np.sort(d), np.sort(r)) and len(np.unique(real, axis=0)) == len(real)
    lab = np.arange(n)
    while True:  # min-label propagation with pointer jumping
        new = lab.copy()
        np.minimum.at(new, f.ravel(), np.repeat(lab[f].min(1), 3))
        new = new[new]
        if np.array_equal(new, lab):
            break
        lab = new
    pts = tris.reshape(-1, 3)
    # A sealed internal pocket is its own shell facing inward (negative volume); it isn't a loose piece.
    comp = lab[f[:, 0]]
    vols = [np.einsum("ij,ij->", s[:, 0], np.cross(s[:, 1], s[:, 2])) / 6 for s in (tris[comp == c] for c in np.unique(comp))]
    return {"closed": bool(closed), "bodies": int(sum(v > 0 for v in vols)), "voids": int(sum(v < 0 for v in vols)),
            "volume_mm3": float(np.einsum("ij,ij->", tris[:, 0], np.cross(tris[:, 1], tris[:, 2])) / 6),
            "min": pts.min(0).round(3).tolist(), "max": pts.max(0).round(3).tolist(), "triangles": len(tris)}


def ray_hits(o, d, tris):
    """Sorted distances along ray o + t*d where it crosses the mesh (Moller-Trumbore)."""
    v0 = tris[:, 0]
    e1, e2 = tris[:, 1] - v0, tris[:, 2] - v0
    p = np.cross(d, e2)
    det = (e1 * p).sum(1)
    ok = np.abs(det) > 1e-12
    inv = 1 / np.where(ok, det, 1)
    s = o - v0
    u = (s * p).sum(1) * inv
    q = np.cross(s, e1)
    w = (q @ d) * inv
    t = (e2 * q).sum(1) * inv
    hit = ok & (u >= -1e-9) & (w >= -1e-9) & (u + w <= 1 + 1e-9) & (t > 1e-6)
    return np.unique(t[hit].round(4))  # a ray through a shared edge hits twice


def validate_mesh(tris, sockets, conn, profile):
    """Returns (errors, warnings, stats). Covers geometry only; says nothing about real fit."""
    errors, warnings = [], []
    st = mesh_stats(tris)
    if not st["closed"]:
        errors.append("mesh is not closed/consistently oriented")
    if st["bodies"] != 1:
        errors.append(f"{st['bodies']} separate bodies; a part must be one piece")
    if st["volume_mm3"] <= 0:
        errors.append("non-positive volume (inside-out mesh)")
    if abs(st["min"][2]) > 1e-3:
        errors.append(f"part must rest on z=0 in print orientation (min z = {st['min'][2]})")
    size = np.subtract(st["max"], st["min"])
    if (size > profile["build_volume_mm"]).any():
        errors.append(f"size {size.round(1).tolist()} exceeds build volume {profile['build_volume_mm']}")

    r_hole = conn["pin_d"] / 2 + conn["clearance"]
    flat_y = conn["pin_d"] / 2 - conn["pin_flat"] + conn["clearance"]
    depth = conn["socket_depth"]
    walls = []
    for name, F in sockets.items():
        o, R = F[:3, 3], F[:3, :3]
        z = R[:, 2]
        h = ray_hits(o + z, -z, tris)  # start 1 mm outside the mouth
        if len(h) and h[0] < 1 + depth - 0.05:
            errors.append(f"socket {name!r}: blocked or shallow, material {h[0] - 1:.2f} mm from the mouth (needs {depth})")
            continue
        for k in range(8):
            ang = k * math.pi / 4
            expect = min(r_hole, flat_y / math.sin(ang)) if math.sin(ang) > 1e-9 else r_hole
            h = ray_hits(o - z * depth / 2, R @ [math.cos(ang), math.sin(ang), 0], tris)
            if len(h) < 2:
                errors.append(f"socket {name!r}: open to the side at {k * 45} deg")
                break
            if abs(h[0] - expect) > 0.06:
                errors.append(f"socket {name!r}: cavity {h[0]:.2f} mm at {k * 45} deg, expected {expect:.2f}")
                break
            walls.append(h[1] - h[0])
    if walls and min(walls) < profile["min_wall_mm"]:
        errors.append(f"socket wall {min(walls):.2f} mm < {profile['min_wall_mm']} mm")
    st["min_socket_wall_mm"] = round(min(walls), 2) if walls else None

    # Downward faces steeper than 45 deg above the bed need support. Socket ceilings are short bridges.
    n = np.cross(tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0])
    area = np.linalg.norm(n, axis=1)
    c = tris.mean(1)
    down = (n[:, 2] < -0.7072 * area) & (c[:, 2] > 0.2)
    for F in sockets.values():
        loc = (c - F[:3, 3]) @ F[:3, :3]
        down &= ~((np.hypot(loc[:, 0], loc[:, 1]) < r_hole + 0.6) & (loc[:, 2] > -depth - 0.1) & (loc[:, 2] < 0.1))
    st["overhang_mm2"] = round(float(area[down].sum() / 2), 1)
    if st["overhang_mm2"] > 10:
        warnings.append(f"{st['overhang_mm2']} mm2 of unsupported overhang; needs supports or reorientation")
    return errors, warnings, st


# ---------- kit ----------

def digest(*items):
    return hashlib.sha256(json.dumps(items, sort_keys=True).encode()).hexdigest()[:8]


def build_part(scad, part, params, key, parts_dir, conn_ref, profile):
    stl = parts_dir / f"{key}.stl"
    echoes = run_openscad(scad, stl, {**params, "part": part, "clearance": profile["socket_clearance_mm"]})
    errors, ports = [], {}
    conns = [dict(zip(CONNECTOR_FIELDS, e[1:])) for e in echoes if e[0] == "CONNECTOR"]
    conn = conns[0] if conns else None
    if conn is None or (conn_ref and conn != conn_ref):
        errors.append(f"connector dimensions changed or missing: {conn} != {conn_ref}")
    for e in echoes:
        if e[0] == "PORT":
            if len(e) != 4 or e[1] in ports:
                errors.append(f"bad or duplicate port echo {e}")
                continue
            ports[e[1]] = frame(e[2], e[3])
    tris = load_stl(stl)
    sockets = {} if part == "pin" else ports
    errs, warnings, stats = validate_mesh(tris, sockets, conn or conn_ref, profile)
    return {"stl": f"parts/{key}.stl", "part": part, "ports": ports, "connector": conn,
            "errors": errors + errs, "warnings": warnings, "stats": stats}


def solve_assembly(rec, keys, parts, pin_axis):
    """Instance transforms in the flower frame, pin transforms, and assembly steps."""
    place, inst_part, used, pins, steps = {}, {}, set(), [], []
    for inst in rec["assembly"]:
        iid, part = inst["id"], inst["part"]
        if iid in place or part not in keys:
            raise ValueError(f"{rec['species']}: duplicate id {iid!r} or unknown part {part!r}")
        if "attach" not in inst:
            if place:
                raise ValueError(f"{rec['species']}: only the first instance may be unattached ({iid!r})")
            place[iid] = np.eye(4)
        else:
            (pid, pport), cport = inst["attach"][0].split(".", 1), inst["attach"][1]
            if pid not in place:
                raise ValueError(f"{rec['species']}: {iid!r} attaches to {pid!r} before it is placed")
            pp, cp = parts[keys[inst_part[pid]]]["ports"], parts[keys[part]]["ports"]
            if pport not in pp or cport not in cp:
                raise ValueError(f"{rec['species']}: {iid!r} uses missing port {pid}.{pport} or {cport}")
            for use in ((pid, pport), (iid, cport)):
                if use in used:
                    raise ValueError(f"{rec['species']}: port {use} used twice")
                used.add(use)
            P = place[pid] @ pp[pport]
            place[iid] = P @ MATE @ np.linalg.inv(cp[cport])
            pins.append(P @ np.linalg.inv(pin_axis))
            steps.append(f"Push a pin halfway into **{pid}** `{pport}`, then press **{iid}** "
                         f"({part}) `{cport}` onto it with the flats lined up.")
        inst_part[iid] = part
    return place, inst_part, pins, steps


def arrangement(n):
    """Golden-angle spiral of stem bases, each flower tilted outward."""
    out = []
    for i in range(n):
        a = math.degrees(i * 2.39996)
        r = 7 * math.sqrt(i)
        out.append(frame((r * math.cos(math.radians(a)), r * math.sin(math.radians(a)), 0),
                         (0, min(30, 9 * math.sqrt(i)), a)))
    return out


def build_kit(spec_text, out, recipe_dirs=(SCAD,), preview=True):
    profile = json.loads((ROOT / "profile.json").read_text(encoding="utf-8"))
    recipes = load_recipes(recipe_dirs)
    items = parse_spec(spec_text, recipes)
    out = Path(out)
    parts_dir = out / "parts"
    shutil.rmtree(parts_dir, ignore_errors=True)
    parts_dir.mkdir(parents=True)
    clearance = profile["socket_clearance_mm"]
    conn_src = (SCAD / "connector.scad").read_text(encoding="utf-8")

    # The pin's CONNECTOR echo is the reference every flower part must match.
    pin_key = f"pin-{digest(conn_src, clearance)}"
    parts = {pin_key: build_part(SCAD / "connector.scad", "pin", {}, pin_key, parts_dir, None, profile)}
    conn = parts[pin_key]["connector"]
    pin_axis = parts[pin_key]["ports"]["axis"]

    built = {}
    for sp in dict.fromkeys(i["species"] for i in items):
        rec = recipes[sp]
        src = rec["_scad"].read_text(encoding="utf-8")
        keys = {}
        for part in rec["parts"]:
            keys[part] = f"{sp}-{part}-{digest(src, conn_src, rec['params'], part, clearance)}"
            parts[keys[part]] = build_part(rec["_scad"], part, rec["params"], keys[part], parts_dir, conn, profile)
        built[sp] = (keys, *solve_assembly(rec, keys, parts, pin_axis))

    inventory, flowers = Counter(), []
    bases = iter(arrangement(sum(i["count"] for i in items)))
    for item in items:
        rec = recipes[item["species"]]
        keys, place, inst_part, pins, _ = built[item["species"]]
        colors = {iid: item["color"] if rec["parts"][p]["color"] == "$requested" else rec["parts"][p]["color"]
                  for iid, p in inst_part.items()}
        for iid, p in inst_part.items():
            inventory[(keys[p], colors[iid])] += item["count"]
        inventory[(pin_key, "any")] += item["count"] * len(pins)
        for _ in range(item["count"]):
            base = next(bases)
            flowers.append({
                "species": item["species"], "color": item["color"],
                "parts": [{"id": iid, "part": p, "stl": parts[keys[p]]["stl"], "color": colors[iid],
                           "transform": (base @ place[iid]).round(4).tolist()} for iid, p in inst_part.items()],
                "pins": [{"stl": parts[pin_key]["stl"], "color": "any",
                          "transform": (base @ T).round(4).tolist()} for T in pins]})

    manifest = {
        "generator": GENERATOR,
        "spec": {"text": spec_text, "items": items},
        "profile": profile,
        "connector": conn,
        "recipes": {sp: {"version": recipes[sp]["version"], "scad": recipes[sp]["scad"],
                         "params": recipes[sp]["params"]} for sp in built},
        "ok": not any(p["errors"] for p in parts.values()),
        "parts": {k: {**p, "ports": {n: F.round(4).tolist() for n, F in p["ports"].items()}}
                  for k, p in parts.items()},
        "inventory": [{"stl": parts[k]["stl"], "part": parts[k]["part"], "color": c, "qty": q}
                      for (k, c), q in sorted(inventory.items())],
        "flowers": flowers,
    }
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    write_kit_md(out / "kit.md", manifest, {sp: b[4] for sp, b in built.items()})

    scad_lines = [f"// {GENERATOR}: {spec_text}"]
    for fl in flowers:
        for inst in fl["parts"] + fl["pins"]:
            scad_lines.append(f'color("{COLORS.get(inst["color"], "gray")}") '
                              f'multmatrix({inst["transform"]}) import("{inst["stl"]}");')
    (out / "assembled.scad").write_text("\n".join(scad_lines) + "\n", encoding="utf-8")
    if preview:
        run_openscad(out / "assembled.scad", out / "preview.png", {}, strict=False,
                     extra=["--imgsize=1200,1200", "--viewall", "--autocenter", "--colorscheme=Tomorrow"])
    return manifest


def write_kit_md(path, m, steps):
    L = [f"# Bouquet kit: {m['spec']['text']}", "",
         f"Printer profile: {m['profile']['name']} "
         f"({'validated' if m['profile']['validated'] else 'UNVALIDATED: fit and strength not tested on a printer'}).",
         f"Socket clearance {m['connector']['clearance']} mm per side. "
         "STLs are already in print orientation: place them flat side down as exported.", "",
         "## Print list", "", "| STL | part | color | qty |", "|---|---|---|---|"]
    L += [f"| `{r['stl']}` | {r['part']} | {r['color']} | {r['qty']} |" for r in m["inventory"]]
    L += ["", f"Total pieces: {sum(r['qty'] for r in m['inventory'])}", "", "## Assembly", ""]
    for it in m["spec"]["items"]:
        L.append(f"- {it['count']} x {it['color']} {it['species']}")
    for sp, s in steps.items():
        L += ["", f"### Each {sp}", ""] + [f"{i}. {t}" for i, t in enumerate(s, 1)]
    L += ["", "## Geometry validation", "",
          "Mesh checks only (closed, one body, on the bed, socket cavity/wall by ray casts, overhang area). "
          "Slicer acceptance, print success and joint fit are separate and untested.", "",
          "| part | ok | min socket wall | overhang mm2 | notes |", "|---|---|---|---|---|"]
    for k, p in m["parts"].items():
        notes = "; ".join(p["errors"] + p["warnings"])
        L.append(f"| {k} | {'yes' if not p['errors'] else 'NO'} | {p['stats'].get('min_socket_wall_mm')} "
                 f"| {p['stats'].get('overhang_mm2')} | {notes} |")
    path.write_text("\n".join(L) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("spec", help='e.g. "3 red daisies, 2 white daisies"')
    ap.add_argument("-o", "--out", default="out")
    ap.add_argument("--no-preview", action="store_true")
    args = ap.parse_args()
    try:
        m = build_kit(args.spec, args.out, preview=not args.no_preview)
    except (ValueError, BuildError) as e:
        sys.exit(f"error: {e}")
    for r in m["inventory"]:
        print(f"{r['qty']:4} x {r['color']:8} {r['part']:8} {r['stl']}")
    for k, p in m["parts"].items():
        for e in p["errors"]:
            print(f"FAIL {k}: {e}")
        for w in p["warnings"]:
            print(f"warn {k}: {w}")
    print(f"kit written to {args.out}/ ({'ok' if m['ok'] else 'VALIDATION FAILED'})")
    sys.exit(0 if m["ok"] else 1)


if __name__ == "__main__":
    main()
