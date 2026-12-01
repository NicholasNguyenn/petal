"""Export print test 2 and measure each piece: python print_tests/round2/make.py
Same checks as test 1 (round1/make.py); slicing uses round1/slice/slice.py with SLICE_SRC set."""
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("round1", HERE.parent / "round1" / "make.py")
r1 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(r1)
b = r1.b

PIECES = ["outer_petal", "middle_petal", "bud", "hub", "fit_coupon"]
rows = []
for name in PIECES:
    stl = HERE / f"{name}.stl"
    b.run_openscad(HERE / "pieces.scad", stl, {"part": name})
    tris = b.load_stl(stl)
    errors, warnings, st = b.validate_mesh(tris, {}, r1.NO_SOCKETS, r1.PROFILE)
    size = (np.array(st["max"]) - np.array(st["min"])).round(1).tolist()
    rows.append({"piece": name, "errors": errors, "size_mm": size, "overhang_mm2": st["overhang_mm2"],
                 "thin_p5_mm": round(r1.thickness(tris), 2), "closed": st["closed"], "bodies": st["bodies"]})
    print(f"{name:13} size {size}  overhang {st['overhang_mm2']} mm2  thin(p5) {rows[-1]['thin_p5_mm']} mm  closed {st['closed']} bodies {st['bodies']} {errors or ''}")
(HERE / "measurements.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
