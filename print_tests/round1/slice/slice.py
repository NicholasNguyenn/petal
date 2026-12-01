"""Slice each test piece with Bambu Studio's engine, using flattened stock profiles.
Stand-in: X1 Carbon, 0.4 nozzle, 0.20 mm layers, Bambu PLA Basic, no supports."""
import json, os, re, subprocess, sys, zipfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
BBL = Path(r"C:\Program Files\Bambu Studio\resources\profiles\BBL")
EXE = r"C:\Program Files\Bambu Studio\bambu-studio.exe"

def flat(kind, name):
    d = json.loads((BBL / kind / f"{name}.json").read_text(encoding="utf-8"))
    return {**(flat(kind, d["inherits"]) if d.get("inherits") else {}), **d}

def write(kind, name):
    d = flat(kind, name)
    d.pop("inherits", None)
    d["from"] = "system"
    p = HERE / f"_{kind}.json"
    p.write_text(json.dumps(d), encoding="utf-8")
    return str(p)

m = write("machine", "Bambu Lab X1 Carbon 0.4 nozzle")
pr = write("process", "0.20mm Standard @BBL X1C")
fi = write("filament", "Bambu PLA Basic @BBL X1C")
rows = []
SRC = Path(os.environ.get("SLICE_SRC", HERE.parent))  # folder holding the STLs; results go to SRC/slice
DEST = SRC / "slice"
for stl in sys.argv[1:] or sorted(p.stem for p in SRC.glob("*.stl")):
    out = DEST / stl
    out.mkdir(parents=True, exist_ok=True)
    r = subprocess.run([EXE, "--slice", "0", "--debug", "1", "--outputdir", str(out), "--load-settings", f"{m};{pr}",
                        "--load-filaments", fi, "--orient", "0", "--arrange", "1", "--export-3mf", f"{stl}.3mf",
                        str(SRC / f"{stl}.stl")], capture_output=True, text=True, errors="replace", timeout=300)
    row = {"piece": stl, "exit": r.returncode}
    f = out / f"{stl}.3mf"
    if f.exists():
        with zipfile.ZipFile(f) as z:
            info = z.read("Metadata/slice_info.config").decode() if "Metadata/slice_info.config" in z.namelist() else ""
        row.update(re.findall(r'key="(prediction|weight)" value="([^"]*)"', info))
        row["warnings"] = re.findall(r'warning msg="([^"]*)"', info)
    else:
        row["log"] = (r.stdout + r.stderr)[-400:]
    rows.append(row)
    print(row, flush=True)
(DEST / "slice_results.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
