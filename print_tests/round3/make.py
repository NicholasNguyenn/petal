"""Export print test 3 and measure each piece: python print_tests/round2/make.py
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

PIECES = ["base", "stem_segment", "y_branch", "leaf_ring", "daisy_petals", "daisy_center", "rose_sepals", "rose_outer", "rose_inner", "rose_bud", "fit_coupon", "test_peg"]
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

# Stacked rose tiers may only touch at their joints: any overlapping volume means they won't assemble.
clash = HERE / "_rose_clash.stl"
b.run_openscad(HERE / "pieces.scad", clash, {"part": "rose_clash"}, strict=False)
overlap = b.mesh_stats(b.load_stl(clash))["volume_mm3"]
clash.unlink()
print(f"rose tier overlap {overlap:.2f} mm3")
assert abs(overlap) < 0.5, "rose tiers collide"
