"""Petal's local server: serves the app and turns a bouquet into checked print files.

    python serve.py          then open http://127.0.0.1:8770

POST /api/build takes the kit rows the app shows (app/model.js kit()), renders each distinct piece once
from OpenSCAD or the indexed Meshy rose, checks every mesh, and returns a ZIP of STLs with a parts list.
The checks are geometry only: nothing exported here has been printed.
"""
import base64
import ctypes
import io
import json
import math
import os
import re
import shutil
import sys
import socket
import threading
import zipfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote

import numpy as np

import bouquet as b

ROOT = Path(__file__).resolve().parent
GARDEN = ROOT / "app" / "garden-rose-data.js"
# Every Meshy print master in app/ (roses by stage; daisy and tulip parts by name, model.js design()).
# Meshy sculpts: flowers/fit/pack_app.py fills their overhangs and checks them layer by layer, as a slicer sees them. The
# per-face check below reads their surface noise as overhang, so its warning is left out for them. ponytail: checked at
# 1x; scaled past about 2x, Meshy's thinnest stray sheets inside the cups become a line wide and could droop.
SCULPTED = ("daisy-ring", "daisy-centre", "tulip-open", "tulip-stamens", "tulip-half", "lavender-spike",
            "sunflower-ring", "sunflower-disc", "anemone-petals", "anemone-centre",
            "dahlia-outer", "dahlia-heart", "peony-outer", "peony-heart", "ranunculus-outer", "ranunculus-heart",
            "cosmos-petals", "cosmos-centre")
MASTERS = {"open": GARDEN, "half": GARDEN.with_name("garden-rose-half.js"), "bud": GARDEN.with_name("garden-rose-bud.js"),
           **{k: GARDEN.with_name(f"garden-{k}.js") for k in SCULPTED}}
PARTS_SCAD = ROOT / "scad" / "parts.scad"
CACHE = ROOT / "out" / "parts"
PROFILE = json.loads((ROOT / "profile.json").read_text(encoding="utf-8"))
NO_SOCKETS = dict.fromkeys(b.CONNECTOR_FIELDS, 0)
PIECES = {"head", "center", "stem", "slim_stem", "head_connector", "bend", "leaf", "foliage", "slim_foliage", "thin_lavender", "thin_sprig", "sprig_branch", "sprig_puff", "foot", "insert", "bucket", "vase", "coupon", "test_peg", "vase_neck"}
# Crush-rib heights the coupon tests (holes 1 to 5) and the sockets can be made with. 0.4 is the standard.
JOINT_RIBS = (0.1, 0.2, 0.3, 0.4, 0.5)
# The fit test for the keyed joint. A full kit holds it only when the order turns it on (calibration.fitTest);
# the small test kit always holds it.
FIT_TEST = [{"name": "Fit coupon", "detail": "print and test first", "color": "any", "qty": 1, "geometry": {"piece": "coupon"}},
            {"name": "Test peg", "detail": "print and test first", "color": "any", "qty": 1, "geometry": {"piece": "test_peg"}}]
# Head designs may come from a model, so every number is range-checked before OpenSCAD sees it.
TIER = {"n": (1, 40), "r": (0, 20), "h": (0, 30), "tilt": (0, 90), "phase": (-3600, 3600)}
PETAL = {"len": (3, 60), "width": (1, 60), "cup": (0, 1.5), "curl": (-0.3, 0.5), "tip": (-0.3, 0.3), "wave": (0, 1.5), "thick": (0.8, 4), "root": (0, 0.9), "point": (0, 1), "trunc": (0, 0.5), "notch": (0, 0.2)}
MIN_TILT = 48  # a lower petal shell hangs over air; it has to lie flat instead
MAX_PETALS = 120  # keeps one render well inside OpenSCAD's 120 s limit


class Rejected(ValueError):
    pass


def num(d, key, lo, hi):
    v = d.get(key)
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v) or not lo <= v <= hi:
        raise Rejected(f"{key} must be a number from {lo} to {hi}, got {v!r}")
    return v


def whole(d, key, lo, hi):
    value = num(d, key, lo, hi)
    if value != int(value):
        raise Rejected(f"{key} must be a whole number")
    return int(value)

def capabilities():
    try:
        executable = b.openscad_exe()
        available = bool(Path(executable).is_file() or shutil.which(executable))
    except b.BuildError:
        available = False
    return {"print_available": available, "message": "Ready to measure print parts." if available else "Install OpenSCAD and put it on PATH (or set OPENSCAD), then restart Petal. Digital gifts still work."}


def scad_tiers(tiers):
    if not isinstance(tiers, list) or not 1 <= len(tiers) <= 40:
        raise Rejected("a head needs 1 to 40 rings of petals")
    out = []
    for t in tiers:
        p, flat = t.get("petal") or {}, t.get("flat") is True
        n, r, h, tilt, phase = (num(t, k, *lim) for k, lim in TIER.items())
        if (flat and tilt != 0) or (not flat and tilt < MIN_TILT):
            raise Rejected(f"a petal at {tilt}° has to lie flat (0°) or rise at least {MIN_TILT}° to print without supports")
        petal = [num(p, k, *PETAL[k]) for k in ("len", "width", "cup", "curl", "tip")]
        pointed = p.get("pointed") is True
        # root/point/trunc/notch (model.js petalShape, petalPoint) are sent only when a recipe sets one, so older
        # parts keep their cache keys.
        extra = ("root", "point", "trunc", "notch")
        shape = [num(p, k, *PETAL[k]) if k in p else (int(pointed) if k == "point" else 0) for k in extra] if any(k in p for k in extra) else []
        if "rose" in p:
            if tilt != 90 or not isinstance(p["rose"], dict):
                raise Rejected("a rose ribbon needs a vertical tier and a profile")
            limits = {"root": (1, 12), "radius": (1, 27), "arc": (25, 220), "bow": (0, 6),
                      "tuck": (0, 4), "twist": (0, 20), "scallop": (0.1, 0.5)}
            shape = [0, 0, 0, 0, [num(p["rose"], key, *bounds) for key, bounds in limits.items()]]
        out.append([int(n), r, h, tilt, phase, petal + [pointed, num(p, "wave", *PETAL["wave"]), num(p, "thick", *PETAL["thick"])] + shape, flat])
    if sum(t[0] for t in out) > MAX_PETALS:
        raise Rejected(f"a head can have at most {MAX_PETALS} petals")
    return out


def scad_pegs(pegs):
    """The insert's pegs: [x, y, lean, azimuth] each. Stems are 8 mm across, so pegs keep 8.5 mm apart."""
    if not isinstance(pegs, list) or not 1 <= len(pegs) <= 40:
        raise Rejected("the insert needs 1 to 40 pegs")
    out = []
    for p in pegs:
        if not isinstance(p, list) or len(p) != 4:
            raise Rejected("each peg is [x, y, lean, azimuth]")
        out.append([num(dict(zip("xyla", p)), k, *lim) for k, lim in (("x", (-45, 45)), ("y", (-45, 45)), ("l", (0, 40)), ("a", (-720, 720)))])
    for i, a in enumerate(out):
        for b in out[i + 1:]:
            if math.dist(a[:2], b[:2]) < 8.5:
                raise Rejected(f"pegs at {a[:2]} and {b[:2]} are too close for two stems")
    return out


def rows(items, most, limits):
    """A list of 1 to `most` number rows, each within `limits` (arms, leaves). Leans stay at or under 40°."""
    if not isinstance(items, list) or not 1 <= len(items) <= most:
        raise Rejected(f"send 1 to {most} rows")
    if not all(isinstance(r, list) and len(r) == len(limits) for r in items):
        raise Rejected(f"each row has {len(limits)} numbers")
    return [[num({"v": v}, "v", *lim) for v, lim in zip(r, limits)] for r in items]


def defines(geo):
    piece = geo.get("piece")
    if piece not in PIECES:
        raise Rejected(f"unknown piece {piece!r}")
    if piece == "insert":
        return {"part": "insert", "PEGS": scad_pegs(geo.get("pegs"))}
    if piece == "head_connector":
        angle = geo.get("angle")
        if not isinstance(angle, int) or isinstance(angle, bool) or angle % 5 or not 45 <= angle <= 70:
            raise Rejected("head connector turns are 45 to 70 degrees in 5 degree steps (gentler turns overhang)")
        dims = geo.get("dimensions") or {"connectorRise": 15, "printTop": 20, "mouthZ": 5, "inputTop": 12, "collarD": 8}
        values = {"CONNECTOR_RISE": num(dims, "connectorRise", 12, 18), "CONNECTOR_TOP": num(dims, "printTop", 18, 24),
                  "CONNECTOR_MOUTH": num(dims, "mouthZ", 4, 6), "CONNECTOR_INPUT_TOP": num(dims, "inputTop", 12, 14), "STEM_D": num(dims, "collarD", 8, 8.4)}
        if abs(values["CONNECTOR_TOP"] - values["CONNECTOR_MOUTH"] - values["CONNECTOR_RISE"]) > 1e-6:
            raise Rejected("connector rise must equal printTop minus mouthZ")
        return {"part": piece, "HEAD_ANGLE": angle, **values}
    if piece in ("vase", "vase_neck"):
        profile = rows(geo.get("profile"), 48, [(1, 100), (0, PROFILE["build_volume_mm"][2])])  # as tall as the printer allows
        if len(profile) < 2 or profile[0][1] != 0 or any(a[1] >= b[1] or abs(a[0] - b[0]) > b[1] - a[1] for a, b in zip(profile, profile[1:])):
            raise Rejected("vase profile must rise from z=0 with slopes at most 45 degrees")
        wall, floor = num(geo, "wall", 0.6, 2), num(geo, "floor", 2, 8)
        if floor >= profile[1][1] or wall >= min(p[0] for p in profile):
            raise Rejected("vase floor and wall must fit inside its profile")
        flutes = geo.get("flutes", 0)
        if not isinstance(flutes, int) or isinstance(flutes, bool) or not (flutes == 0 or 8 <= flutes <= 48):
            raise Rejected("vase flutes are 0 (round) or 8 to 48 ribs")
        depth = num(geo, "fluteDepth", 0, 0.06) if flutes else 0
        return {"part": piece, "VASE_PROFILE": profile, "VASE_WALL": wall, "VASE_FLOOR": floor, "VASE_FLUTES": flutes, "VASE_FLUTE_DEPTH": depth}
    if piece in ("thin_lavender", "thin_sprig"):  # flat flowers: their length and curve
        return {"part": piece, "THIN_LEN": num(geo, "length", 60, 300 if geo.get("loose") is True else 240), "THIN_BEND": num(geo, "bend", 0, 35), "LOOSE": geo.get("loose") is True}
    if piece in ("foliage", "slim_foliage"):
        leaves = rows(geo.get("leaves"), 5, [(20, 70), (4, 24), (0, 34), (-720, 720)])
        if any(width > length * 0.45 for length, width, _, _ in leaves):
            raise Rejected("foliage width must stay within 45% of its length for the rising edges to print")
        return {"part": piece, "LEAVES": leaves,
                **({"FOLIAGE_HUB": num(geo, "hub", 12, 14)} if piece == "slim_foliage" else {})}
    if piece == "bend":
        return {"part": "bend", "BEND": num(geo, "angle", 5, 30)}
    if piece in ("stem", "slim_stem") and "length" in geo:
        values = {"part": piece, "STEM_LEN": num(geo, "length", 30, 120), "SOLID_BASE": geo.get("solid") is True}
        if piece == "slim_stem":
            dims = geo.get("dimensions") or {"shaftD": 4.8, "collarD": 8, "socketH": 10, "shoulder": 4, "topH": 4}
            values.update({"SLIM_D": num(dims, "shaftD", 4.8, 5.6), "STEM_D": num(dims, "collarD", 8, 8.4),
                           "SLIM_SOCKET": num(dims, "socketH", 10, 14), "SLIM_SHOULDER": num(dims, "shoulder", 2, 20), "SLIM_TOP": num(dims, "topH", 3, 6)})
            # The collars' S-curve is shorter on a short piece (parts.scad slim_stem), and pi/2 times steeper at its middle than on average.
            taper = min(values["SLIM_SHOULDER"], (values["STEM_LEN"] - values["SLIM_SOCKET"] - values["SLIM_TOP"]) / 2)
            if 4 * taper < math.pi * (values["STEM_D"] - values["SLIM_D"]):
                raise Rejected("slim stem shoulders must rise at least 45 degrees")
        return values
    if piece == "center" and "d" in geo:  # a sized center (model.js centerSize); the daisy's uses the defaults
        d, ring = num(geo, "d", 10, 17), num(geo, "ring", 0, 3)
        if d / 2 + ring > 9.2:
            raise Rejected("a center has to fit the flat middle of its petal layer (9.2 mm radius)")
        return {"part": piece, "CENTER_D": d, "CENTER_H": num(geo, "h", 8.5, 10), "CENTER_RING": ring}
    if piece != "head":
        return {"part": piece}
    if "garden" in geo:
        # The browser supplies three bounded scale factors, never triangulation or file paths.
        # A 40 mm bloom (LIMITS.minMm in model.js) is 0.57 of a part fitted at 70 mm.
        low = (0.55, 0.55) if "mesh" in geo else (0.68, 0.64)
        x, y, z = rows([geo["garden"]], 1, [(low[0], 2.5), (low[1], 2.5), (0.8, 2.5)])[0]
        if max(x, y) > z or min(x, y) < 0.85 * max(x, y):
            raise Rejected("invalid Garden rose proportions")
        mesh = geo.get("mesh", geo.get("roseStage", "open"))
        if not isinstance(mesh, str) or mesh not in MASTERS:
            raise Rejected("invalid rose stage or mesh")
        return {"part": "head", "garden": [x, y, z], "mesh": mesh}
    core = rows(geo["core"], 8, [(0, 20), (0, 30)]) if geo.get("core") else []
    if core and (len(core) < 2 or core[0][1] != 0 or any(a[1] >= b[1] or b[0] - a[0] > b[1] - a[1] for a, b in zip(core, core[1:]))):
        raise Rejected("head core must rise from the bed with outward slopes at most 45 degrees")
    return {"part": "head", "TIERS": scad_tiers(geo.get("tiers")), "SCALE": num(geo, "scale", 0.5, 5), "CORE": core}  # the build-volume check is the real limit


def garden_stl(source, scale, rib):
    """Same little-endian indexed surface and fixed socket as app/garden-rose.js."""
    data = base64.b64decode(source.split('"')[1], validate=True)
    count, socket = np.frombuffer(data, "<u4", 2).tolist()
    xyz = np.frombuffer(data, "<f4", 3 * count, 8).reshape(-1, 3).copy()
    faces = np.frombuffer(data, "<u4", offset=8 + 12 * count).reshape(-1, 3)
    xyz[socket:] *= np.array(scale, dtype=float)
    if rib != 0.4:
        # Move only the three flat contact faces, keeping their 0.9 mm width,
        # keyed groove, entrance chamfer and conical socket roof unchanged.
        xy = xyz[:socket, :2]
        for angle in (60, 180, 300):
            a = math.radians(angle)
            axis = np.array([math.cos(a), math.sin(a)])
            flat = (np.abs(xy @ axis - 2.4) < 1e-5) & (np.abs(xy @ [-axis[1], axis[0]]) < 0.451)
            xy[flat] += (0.4 - rib) * axis
    t = xyz[faces]
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]  # a zero-area triangle keeps a zero normal, as STL allows
    records = np.zeros(len(t), dtype=[("n", "<f4", 3), ("v", "<f4", (3, 3)), ("a", "<u2")])
    records["n"], records["v"] = n, t
    return bytes(80) + len(t).to_bytes(4, "little") + records.tobytes()


# How a slicer would fill a part: two walls or the top and bottom layers make about a 1 mm skin, with 15% infill inside.
# Bambu Studio's weights for 13 Petal parts, from a 0.4 g puff to a 75 mm rose, came within about 10% of this.
PLA_G_MM3, SKIN_MM, INFILL, LINE_MM = 0.00124, 1, 0.15, 0.45


def part_grams(geo, tris, volume):
    """Estimated PLA in one printed part. Not a slicer: brims, purging and failed prints are extra."""
    if geo.get("piece") == "vase":  # spiral-vase mode prints one line of plastic where the STL has its thicker wall
        floor = math.pi * geo["profile"][0][0] ** 2 * geo["floor"]
        return PLA_G_MM3 * (floor + (volume - floor) * LINE_MM / geo["wall"])
    skin = np.linalg.norm(np.cross(tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0]), axis=1).sum() / 2 * SKIN_MM
    return PLA_G_MM3 * (INFILL * volume + (1 - INFILL) * min(volume, skin))


CHECKED = {}  # STL file -> its mesh check, so the next measure or kit in this run only checks new parts
# The same checks kept beside the STLs for the next run. Changing the checking code or the printer profile makes new ones.
CHECKER = b.digest(Path(__file__).read_text(encoding="utf-8"), Path(b.__file__).read_text(encoding="utf-8"), PROFILE)
# Parts render side by side, this many at most. Each keeps its PETAL_OPENSCAD_MEMORY_MB cap; the real ones use about 50 MB.
POOL = ThreadPoolExecutor(max(1, min(6, (os.cpu_count() or 2) - 1)))
MAKING = defaultdict(threading.Lock)  # one lock per STL name, so rows or requests sharing a part render it once


def build_piece(geo):
    """Render one piece, cached by its source and inputs, and check the mesh. Returns (stl bytes, stats, warnings)."""
    d = defines(geo)
    rib = num(geo, "jointRib", 0.1, 0.5) if "jointRib" in geo else 0.4
    if rib not in JOINT_RIBS:
        raise Rejected("jointRib must be 0.1, 0.2, 0.3, 0.4 or 0.5")
    if geo.get("piece") != "coupon":
        d["RIB"] = rib
    source = (MASTERS[d["mesh"]] if "garden" in d else PARTS_SCAD).read_text(encoding="utf-8")
    stl = CACHE / f"{b.digest(source, d)}.stl"
    with MAKING[stl.name]:
        return make_piece(geo, d, rib, source, stl)


def make_piece(geo, d, rib, source, stl):
    if not stl.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        tmp = stl.with_suffix(".part.stl")
        if "garden" in d:
            tmp.write_bytes(garden_stl(source, d["garden"], rib))
        else:
            b.run_openscad(PARTS_SCAD, tmp, d)
        tmp.replace(stl)
    check = stl.with_name(f"{stl.stem}-{CHECKER}.json")
    if stl not in CHECKED and check.exists():
        try:
            CHECKED[stl] = tuple(json.loads(check.read_text(encoding="utf-8")))
        except ValueError:
            pass  # cut short by a crash: check the mesh again
    if stl in CHECKED:
        return stl.read_bytes(), *CHECKED[stl]
    tris = b.load_stl(stl)
    errors, warnings, st = b.validate_mesh(tris, {}, NO_SOCKETS, PROFILE)
    if errors:
        raise Rejected("; ".join(errors))
    # Balls and leaning twigs read as overhang face by face; layer by layer each reaches at most 0.6 mm past the last.
    if d.get("mesh") in SCULPTED or geo.get("piece") in ("sprig_branch", "sprig_puff"):
        warnings = [w for w in warnings if "overhang" not in w]
    st["mesh"] = "api/mesh/" + stl.name
    st["grams"] = round(float(part_grams(geo, tris, st["volume_mm3"])), 3)
    CHECKED[stl] = st, warnings
    check.write_text(json.dumps(CHECKED[stl]), encoding="utf-8")
    return stl.read_bytes(), st, warnings


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", str(text).lower()).strip("-")


NO_FIT_TEST = ["## Fit test", "This kit has no fit coupon or test peg. To check the keyed joints before printing everything, tick the fit test when you download the kit, or print the small test kit from the same page.", ""]


def filament_lines(m):
    """What the kit takes, for the parts list. Hours and cost come from the page's plan (app/print-planner.js estimate)."""
    colors, e = {}, m.get("estimate")
    for r in m["rows"]:
        colors[r["color"]] = colors.get(r["color"], 0) + r["grams"] * r["qty"]
    each = ", ".join(f"{c if c != 'any' else 'any color, for the fit test'} {max(1, round(g))} g" for c, g in sorted(colors.items(), key=lambda x: -x[1]))
    return ["", "## Filament and time, estimated", f"About {max(1, round(sum(colors.values())))} g of PLA: {each}.",
            *([f"Roughly {e['low']:.0f} to {e['high']:.0f} hours of printing in all, and about ${round(e['cost'])} of filament at ${e['perKg']:.2f} per kg."] if e else []),
            "This comes from each part's volume and surface, not from a slicer: a 1 mm skin with 15% infill inside, and the vase as a single 0.45 mm wall. Brims, color-change waste and failed prints are extra. Your slicer has the real numbers."]


def parts_list(m):
    out = ["# Petal print kit", "", f"Request: {m['request'] or '(none)'}", "",
           "Nothing in this kit has been printed. Each piece passed geometry checks (closed, one body, flat on the bed, fits the build volume); that doesn't prove it prints well or fits.", "",
           f"Joint fit: made for test hole {int(m.get('calibration', {}).get('rib', 0.4) * 10)}. Test with the actual printer, filament and profile before the full kit.", "",
           "| File | Piece | Color | Qty | Size (mm) | Each (g) | Notes |", "|---|---|---|---|---|---|---|"]
    for r in m["rows"]:
        piece = f"{r['name']} ({r['detail']})" if r["detail"] else r["name"]
        size = " x ".join(map(str, r["size_mm"]))
        out.append(f"| `{r['file']}` | {piece} | {r['color']} | {r['qty']} | {size} | {r['grams']:.1f} | {'; '.join(r['warnings']) or '-'} |")
    if m.get("mode") == "loose":
        ballast_note = (f"Pour about {m['ballast']} g of dry sand, gravel or coins into the vase: the flowers are heavier than it is, and by our estimate that much keeps it up when tipped 15 degrees."
                        if m.get("ballast") else "Add dry ballast to the wide vase base.")
        leaf_note = "Slide each listed leaf ring over its stem peg and clamp it with the next piece; its 2 mm thickness leaves 6 mm of peg engaged." if any("leaf ring" in step for build in m["builds"] for step in build["steps"]) else "No leaf rings are included."
        out += ["", f"{sum(r['qty'] for r in m['rows'])} pieces in all.", *filament_lines(m), "", "## Printing",
                "Print the flower and stem pieces as exported, without supports. For the vase, use spiral-vase slicing, zero top layers, zero infill, and a 4 mm solid bottom. Match the single-wall width to your nozzle and check the sliced wall before printing.", "",
                *(["## Fit test first", "Test the keyed joints with the coupon and test peg before printing all the stems. These joints join stem pieces and heads; there are no mounting pegs, insert or feet.", ""] if m.get("fit_test") else NO_FIT_TEST),
                "## Putting it together", f"{ballast_note} Build each slim stem bottom-up in the order below, then set its solid bottom on the vase floor. The shafts are 4.8 mm wide. Follow each stem’s own rod lengths and bend positions; rounded crowns use different bottom lengths. Join extensions with their keys aligned. Place each outward stem bend with its key facing away from the bouquet centre. On a 70-degree head connector, the stem groove faces inward and the bloom faces outward. The connector turns the flower head, not the lower stem. Let the loose stems rest against the neck and each other; the preview is one possible resting arrangement. {leaf_note} White sprigs and smaller foliage sprays are added only where they fit.", "",
                "## Stem by stem", *[f"{i}. Stem {b['peg'] + 1}, {b['label']}: {' → '.join(b['steps'])}" for i, b in enumerate(m["builds"], 1)], "",
                "## Collision check", "Loose mode reports actual capsule overlap, without the pegged mode's extra 1 mm clearance. Contact with the neck and other stems is expected; overlaps below 1 mm are the prototype's solver tolerance, not proof of a physical fit.",
                *[f"- {c}" for c in m["collisions"]], "", "## Try a small print first", "Start with a slim bottom piece, an extension and one 70-degree connector. Check both keyed fits before printing a whole bouquet. The 120 mm upright shafts may need a brim. Then try a few stems in the weighted vase to check leaning, sliding and tip resistance. Friction, flex and stability have not been physically tested."]
        if not m.get("has_vase", True):
            out = [line.replace("For the vase, use spiral-vase slicing, zero top layers, zero infill, and a 4 mm solid bottom. Match the single-wall width to your nozzle and check the sliced wall before printing.", "Arrange the assembled flowers by hand.")
                   .replace(ballast_note + " Build each slim stem bottom-up in the order below, then set its solid bottom on the vase floor.", "Build each slim stem bottom-up in the order below, gather them in a spiral grip and arrange the flowers by hand.")
                   .replace("Let the loose stems rest against the neck and each other; the preview is one possible resting arrangement.", "Adjust the stems gently at the tie; the preview is one possible gathered arrangement.")
                   .replace("Then try a few stems in the weighted vase to check leaning, sliding and tip resistance.", "Try a few assembled stems before completing the bouquet.") for line in out]
        return "\n".join(out) + "\n"
    out += ["", f"{sum(r['qty'] for r in m['rows'])} pieces in all.", *filament_lines(m), "",
            "## Printing", "Print every piece as exported, flat side down, with no supports.", "",
            *(["## Fit test first",
               "Push the test peg into each coupon hole. Holes 1 to 5 have crush ribs of 0.1 to 0.5 mm; the parts use hole " + str(round(m.get('calibration', {}).get('rib', 0.4) * 10)) + ". The peg should go in with firm thumb pressure, hold, and come back out. Its groove only fits one way: that's the key that keeps bent stems facing out.", ""] if m.get("fit_test") else NO_FIT_TEST),
            "## Putting it together",
            "1. Put some weight in the bucket (coins or sand), then press the insert in, pegs up. It wedges in the taper just below the rim.",
            "2. Build each stem up from its peg as listed under Stem by stem. Pegs push into ribbed holes, groove to key, so each piece only goes on one way, and the key turns every bent piece to curve outward; leaf rings slide over a peg.",
            "3. Pegs are numbered from the middle of the insert outward, in a spiral; the more a peg leans, the farther out it is.", "",
            *([f"## Stem by stem", *[f"{i}. Peg {b['peg'] + 1} (leans {b['lean']}°), {b['label']}: {' → '.join(b['steps'])}" for i, b in enumerate(m["builds"], 1)], ""] if m["builds"] else []),
            "## Collision check",
            "The app models every part as capsules a little larger than the part and keeps them 1 mm apart." + (" Predicted touches (mm of overlap, clearance included):" if m["collisions"] else " No part comes within 1 mm of another, and nothing touches the bucket."),
            *[f"- {c}" for c in m["collisions"]], "",
            "## Not checked", "The collision check models the designs, not printed parts, which vary by printer. Whether the bucket stays upright with heavy blooms on the outside."]
    return "\n".join(out) + "\n"


def build_steps(items):
    """The app's stem-by-stem assembly list (model.js builds()): text only, trimmed."""
    if items is None:
        return []
    # The app allows 40 flowers, plus up to 6 filler sprays.
    if not isinstance(items, list) or len(items) > 60 or not all(isinstance(b, dict) and isinstance(b.get("steps"), list) for b in items):
        raise Rejected("builds must be a list of up to 60 stems, each with a list of steps")
    return [{"label": str(b.get("label") or "")[:60], "peg": int(num(b, "peg", 0, 39)), "lean": int(num(b, "lean", 0, 90)),
             "steps": [str(t)[:80] for t in b["steps"][:20]]} for b in items]


def part_filename(i, name, detail, color):
    return f"parts/{i:02d}-{'-'.join(slug(t) for t in (name, detail, color) if t)}.stl"


def kit_rows(order):
    """One calibration setting drives measured meshes and the downloaded kit."""
    if not isinstance(order, dict):
        raise Rejected("send a bouquet object")
    rows = order.get("rows")
    if not isinstance(rows, list) or not 1 <= len(rows) <= 100:
        raise Rejected("send 1 to 100 kit rows")
    calibration = order.get("calibration") or {}
    rib = num(calibration, "rib", 0.1, 0.5) if "rib" in calibration else 0.4
    if rib not in JOINT_RIBS:
        raise Rejected("choose joint test hole 1, 2, 3, 4 or 5")
    return [{**r, "geometry": {**(r.get("geometry") or {}), "jointRib": rib}} for r in (FIT_TEST if wants_fit_test(order) else []) + rows]


def wants_fit_test(order):
    """The coupon and test peg are opt-in: only an explicit true adds them to a full kit."""
    return order.get("calibration_only") is True or (order.get("calibration") or {}).get("fitTest") is True


def calibration_order(order):
    kit_rows(order)  # validate before deriving the smaller test kit
    vase = next((r for r in order["rows"] if r.get("geometry", {}).get("piece") == "vase"), None)
    rows = [{"name": "Short stem joint test", "color": "green", "qty": 1,
             "geometry": {"piece": "slim_stem", "length": 40}}]
    if vase:
        rows.append({"name": "Vase neck test", "detail": "12 mm sleeve; zero bottom layers", "color": vase.get("color", "green"),
                     "qty": 1, "geometry": {**vase["geometry"], "piece": "vase_neck"}})
    return {**order, "rows": rows, "builds": [], "collisions": [], "print_plan": None, "calibration_only": True}


def built(rows, progress=None):
    """Each row with its checked part, in order, while the pool works ahead. progress(done, total) hears about every one."""
    jobs = [POOL.submit(build_piece, row.get("geometry") or {}) for row in rows]
    try:
        for i, row in enumerate(rows, 1):
            try:
                part = jobs[i - 1].result()
            except (Rejected, b.BuildError) as error:
                raise Rejected(f"{str(row.get('name') or 'piece')[:80]}: {error}")
            jobs[i - 1] = None  # let go of its STL
            yield i, row, part
            if progress:
                progress(i, len(rows))
    finally:
        for job in filter(None, jobs):
            job.cancel()


def measure_order(order, progress=None):
    """Use checked mesh bounds, including the two real fit-test pieces when the kit holds them."""
    if not isinstance(order, dict):
        raise Rejected("send a bouquet object")
    rows = order.get("rows")
    if not isinstance(rows, list) or not 1 <= len(rows) <= 100:
        raise Rejected("send 1 to 100 kit rows")
    measured, fit = [], len(FIT_TEST) if wants_fit_test(order) else 0
    for i, row, (_, st, warnings) in built(kit_rows(order), progress):
        name, color, detail = (str(row.get(k) or "")[:80] for k in ("name", "color", "detail"))
        measured.append({"file": part_filename(i, name, detail, color), "name": name,
                         "detail": detail, "color": color, "qty": whole(row, "qty", 1, 1000),
                         "piece": row["geometry"]["piece"], "fit_test": i <= fit,
                         "size_mm": np.subtract(st["max"], st["min"]).round(3).tolist(), "volume_mm3": round(st["volume_mm3"], 1), "grams": st["grams"], "warnings": warnings,
                         "mesh": st.get("mesh")})
    return {"rows": measured}


def calibration_guide(rib, sleeve):
    """The steps that come with the small test kit. rib is the joint fit its short stem was made with."""
    hole = round(rib * 10)
    out = ["# Small test kit", "",
           "Print these few parts before the full kit to find the joint fit that suits your printer and filament.", "",
           "## 1. Print",
           "- Print the fit coupon, test peg and short stem with the printer, nozzle, filament, layer height and cooling you'll use for the bouquet. Keep the original scale.",
           *(["- Print the vase-neck sleeve on its own in spiral-vase mode, with ZERO top and bottom layers and no infill. Use the nozzle, line width and flow planned for the vase."] if sleeve else []),
           "- Let everything cool completely before testing. Warm plastic fits looser than it will later.", "",
           "## 2. Test the joint",
           "- Push the test peg into holes 1 to 5. Their crush ribs are 0.1 to 0.5 mm, from least grip to most; 4 is the standard. If your printer makes holes a little small, a lower number will fit.",
           "- Choose the hole that takes firm thumb pressure, holds, and pulls back out without splitting or whitening.",
           "- The peg's groove fits only one way. That key keeps bent stems facing out.",
           "- If even hole 1 is too tight, or hole 5 is still loose, fix the slicer rather than the hole: check flow and horizontal expansion, then print the coupon again. Never scale the kit to fix a joint.", ""]
    if sleeve:
        out += ["## 3. Measure the vase neck",
                "- Measure the sleeve's inner opening with calipers in several directions and note the smallest reading. Petal compares it with the designed opening.",
                "- If it's more than 0.5 mm too small, correct flow or horizontal expansion and print the sleeve again.",
                "- The sleeve checks the opening and the wall only, not how the full vase stands.", ""]
    n = 4 if sleeve else 3
    out += [f"## {n}. Enter the results in Petal",
            "On the last step of the 3D print kit, open \"Enter your results\" under the small test. Choose the hole" + (", enter the neck reading" if sleeve else "") + " and tick \"I tried this hole by hand\"" + ". Every socket in the full kit is made at that hole.", "",
            f"## {n + 1}. Confirm before the full print",
            f"- This kit's short stem has a real bouquet socket made at hole {hole}. If you chose a different hole, download the kit again and reprint the short stem: it should feel like the hole you chose.",
            "- Print a few full stems and try them in the full vase, with dry ballast if needed, to check lean, balance and tipping.",
            "- Test again whenever you change filament, nozzle, layer height or slicer profile.", "",
            "No physical fit or stability has been certified by this software."]
    return "\n".join(out) + "\n"


def build_zip(order, progress=None):
    """order = {"request": text, "rows": the app's kit rows}. Returns ZIP bytes."""
    if not isinstance(order, dict):
        raise Rejected("send a bouquet object")
    rows = order.get("rows")
    # A 24-rose bouquet already needs 52 rows (each head size, form and colour is its own print).
    if not isinstance(rows, list) or not 1 <= len(rows) <= 100:
        raise Rejected("send 1 to 100 kit rows")
    clash = order.get("collisions") or []
    mode = order.get("mode", "pegged")
    if mode not in ("pegged", "loose"):
        raise Rejected("mode must be pegged or loose")
    m = {"request": str(order.get("request") or "")[:500], "rows": [], "builds": build_steps(order.get("builds")),
         "mode": mode, "has_vase": any(r.get("geometry", {}).get("piece") == "vase" for r in rows),
         "ballast": next((whole(r, "ballast", 0, 2000) for r in rows if r.get("ballast")), 0),
         "calibration": order.get("calibration") or {"rib": 0.4}, "fit_test": wants_fit_test(order),
         "collisions": [f"{str(c.get('a'))[:40]} and {str(c.get('b'))[:40]}: {num(c, 'depth', 0, 1000):.1f} mm" for c in clash[:40] if isinstance(c, dict)]}
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED, compresslevel=1) as z:
        for i, row, (data, st, warnings) in built(kit_rows(order), progress):
            name, color, detail = (str(row.get(k) or "")[:80] for k in ("name", "color", "detail"))
            file = part_filename(i, name, detail, color)  # variants (width, bend) stay apart
            z.writestr(file, data)
            m["rows"].append({"file": file, "name": name, "detail": detail, "color": color, "qty": whole(row, "qty", 1, 1000),
                              "size_mm": np.subtract(st["max"], st["min"]).round(1).tolist(), "grams": st["grams"], "overhang_mm2": st["overhang_mm2"], "warnings": warnings})
        if order.get("print_plan") is not None:
            if not isinstance(order["print_plan"], dict):
                raise Rejected("print_plan must be an object")
            guide = json.dumps(order["print_plan"], indent=1, allow_nan=False)
            if len(guide.encode()) > 200_000:
                raise Rejected("print plan is too large")
            z.writestr("print-plan.json", guide)
            if isinstance(order["print_plan"].get("estimate"), dict):
                m["estimate"] = {k: num(order["print_plan"]["estimate"], k, 0, 1e6) for k in ("low", "high", "cost", "perKg")}
        if order.get("brief") is not None:  # the page to hand to whoever prints it (app/print-guide.js briefPage)
            if not isinstance(order["brief"], str) or len(order["brief"].encode()) > 100_000:
                raise Rejected("brief must be a short page")
            z.writestr("print-brief.html", order["brief"])
        if order.get("calibration_only"):
            z.writestr("how-to-test.md", calibration_guide(m["calibration"].get("rib", 0.4), any(r.get("geometry", {}).get("piece") == "vase_neck" for r in rows)))
        if any(r.get("geometry", {}).get("garden") for r in rows):
            z.writestr("Rose-attribution.txt", "Pink Rose Spiral, Pink Rose Bloom and Pink Blooming Heart by Nicholas Nguyen, generated with Meshy 6 Lite (https://www.meshy.ai/). "
                       "Adapted for Petal with reinforced folds, a flat base and a keyed socket. "
                       "Licensed under CC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n")
        z.writestr("parts-list.md", parts_list(m))
        z.writestr("manifest.json", json.dumps(m, indent=1))
    return buf.getvalue()


PROGRESS = "application/x-ndjson"


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kw):
        super().__init__(*args, directory=str(ROOT / "app"), **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_head(self):
        # Local edits must replace scripts even when copied files retain an older modification time.
        for name in ("If-Modified-Since", "If-None-Match"):
            if name in self.headers:
                del self.headers[name]
        return super().send_head()

    def json_response(self, value, status=HTTPStatus.OK):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/status":
            return self.json_response(capabilities())
        if re.fullmatch(r"/api/mesh/[0-9a-f]{8}\.stl", path):
            file = CACHE / path.rsplit("/", 1)[-1]
            if file.is_file():
                body = file.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "model/stl")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers(); self.wfile.write(body)
                return
        if path.startswith('/api/'):
            return self.json_response({"error": "No such endpoint."}, HTTPStatus.NOT_FOUND)
        if any(part.startswith('.') or part == 'node_modules' for part in path.split('/') if part):
            return self.send_error(HTTPStatus.NOT_FOUND)
        return super().do_GET()

    def list_directory(self, path):
        return self.send_error(HTTPStatus.NOT_FOUND)

    def send_error(self, code, message=None, explain=None):
        if urlsplit(self.path).path.startswith('/api/'):
            return self.json_response({"error": message or HTTPStatus(code).phrase}, code)
        if code == HTTPStatus.NOT_FOUND:
            body = (ROOT / 'app' / '404.html').read_bytes()
            self.send_response(code)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            if self.command != 'HEAD': self.wfile.write(body)
            return
        return super().send_error(code, message, explain)

    def do_POST(self):
        if self.path not in ("/api/build", "/api/measure", "/api/calibration"):
            return self.send_error(HTTPStatus.NOT_FOUND)
        origin = self.headers.get("Origin")
        if origin and origin != f"http://{self.headers.get('Host')}":  # only the app's own page may build
            return self.send_error(HTTPStatus.FORBIDDEN)
        try:
            size = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            return self.json_response({"error": "Content-Length must be a number."}, HTTPStatus.BAD_REQUEST)
        if not 0 < size <= 1_000_000:
            return self.send_error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE if size else HTTPStatus.LENGTH_REQUIRED)
        # The app asks for its progress: a JSON line after each part, then {"bytes": n} and the file itself. Once a line
        # has gone out the status is already 200, so a part that fails ends the stream with an {"error"} line instead.
        # A page that is closed or asks again drops the connection, which stops the work here.
        live, started = self.headers.get("Accept") == PROGRESS, False

        def line(value):
            nonlocal started
            if not started:
                started = True
                self.send_response(HTTPStatus.OK)
                self.send_header("Content-Type", PROGRESS)
                self.end_headers()
            self.wfile.write(json.dumps(value).encode() + b"\n")

        progress = (lambda done, total: line({"done": done, "total": total})) if live else None
        try:
            order = json.loads(self.rfile.read(size))
            status = capabilities()
            if not status["print_available"]:
                return self.json_response({"error": status["message"]}, HTTPStatus.SERVICE_UNAVAILABLE)
            if self.path == "/api/measure":
                body, ctype, status = json.dumps(measure_order(order, progress)).encode(), "application/json", HTTPStatus.OK
            else:
                body, ctype, status = build_zip(calibration_order(order) if self.path == "/api/calibration" else order, progress), "application/zip", HTTPStatus.OK
            if started:
                line({"bytes": len(body)})
                self.wfile.write(body)
                return
        except ConnectionError:
            return
        except (b.BuildError, ValueError, TypeError, AttributeError, OSError) as e:
            if started:
                return line({"error": str(e)})
            body, ctype, status = json.dumps({"error": str(e)}).encode(), "application/json", HTTPStatus.UNPROCESSABLE_ENTITY
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


class Server(ThreadingHTTPServer):
    # A page asks for dozens of files at once, one connection each. The default line of 5 turned some away on Windows,
    # and one missing file is enough to lose the 3D view.
    request_queue_size = 128


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8770
    # Parts are checked while someone writes their card, so this and the renders it starts give way to the browser.
    if os.name == "nt":
        ctypes.windll.kernel32.SetPriorityClass(ctypes.c_void_p(-1), 0x4000)  # this process, BELOW_NORMAL
    else:
        os.nice(5)
    print(f"Petal on http://127.0.0.1:{port}", flush=True)
    # Also answer on ::1. Browsers try "localhost" there first and wait 300 ms before 127.0.0.1, on every connection.
    try:
        v6 = type("V6", (Server,), {"address_family": socket.AF_INET6})(("::1", port), Handler)
        threading.Thread(target=v6.serve_forever, daemon=True).start()
    except OSError:
        pass
    Server(("127.0.0.1", port), Handler).serve_forever()
