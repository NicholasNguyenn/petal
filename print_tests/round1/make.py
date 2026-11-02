"""Export print test 1 and measure each piece: python print_tests/round1/make.py

Geometry numbers only. They predict trouble; they don't prove a good print.
Thickness is sampled by casting rays inward from the surface, and the
5th-percentile value is reported because rays near sharp edges read low.
"""
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1]))
import bouquet as b  # noqa: E402

PIECES = ["daisy_petal_lying", "daisy_petal_standing", "daisy_ring_flat", "daisy_center", "rose_ring", "tulip_ring"]
PLA_G_PER_MM3 = 1.24e-3
PROFILE = json.loads((b.ROOT / "profile.json").read_text(encoding="utf-8"))
NO_SOCKETS = dict.fromkeys(b.CONNECTOR_FIELDS, 0)


def thickness(tris, samples=400):
    n = np.cross(tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0])
    area = np.linalg.norm(n, axis=1)
    keep = area > 1e-6
    tris, n, area = tris[keep], n[keep] / area[keep, None], area[keep]
    rng = np.random.default_rng(0)  # same sample every run
    picks = rng.choice(len(tris), min(samples, len(tris)), replace=False, p=area / area.sum())
    out = []
    for i in picks:
        hits = b.ray_hits(tris[i].mean(0) - n[i] * 1e-3, -n[i], tris)
        if len(hits):
            out.append(hits[0])
    return float(np.percentile(out, 5))


def main():
    rows = []
    for name in PIECES:
        stl = HERE / f"{name}.stl"
        b.run_openscad(HERE / "pieces.scad", stl, {"part": name})
        tris = b.load_stl(stl)
        errors, warnings, st = b.validate_mesh(tris, {}, NO_SOCKETS, PROFILE)
        size = (np.array(st["max"]) - np.array(st["min"])).round(1).tolist()
        rows.append({"piece": name, "errors": errors, "warnings": warnings, "size_mm": size,
                     "solid_g_max": round(st["volume_mm3"] * PLA_G_PER_MM3, 1),
                     "overhang_mm2": st["overhang_mm2"], "thin_p5_mm": round(thickness(tris), 2),
                     "closed": st["closed"], "bodies": st["bodies"]})
    (HERE / "measurements.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
    for r in rows:
        print(f"{r['piece']:22} size {r['size_mm']} max {r['solid_g_max']} g  overhang {r['overhang_mm2']} mm2  "
              f"thin(p5) {r['thin_p5_mm']} mm  closed {r['closed']} bodies {r['bodies']} {r['errors'] or ''}")


if __name__ == "__main__":
    main()
