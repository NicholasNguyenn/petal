"""Self-check: python test_bouquet.py  (needs OpenSCAD, ~10 s)."""
import json
import tempfile
from pathlib import Path

import numpy as np

import bouquet as b

PROFILE = json.loads((b.ROOT / "profile.json").read_text())
RECIPES = b.load_recipes([b.SCAD])


def raises(fn, *a, match=""):
    try:
        fn(*a)
    except (ValueError, b.BuildError) as e:
        assert match in str(e), f"wrong error: {e}"
        return
    raise AssertionError(f"{fn.__name__}{a} did not raise")


def cube(o=(0, 0, 0), s=1.0):
    v = np.array([[x, y, z] for x in (0, s) for y in (0, s) for z in (0, s)], float) + o
    f = [(0, 2, 1), (1, 2, 3), (4, 5, 6), (5, 7, 6), (0, 1, 4), (1, 5, 4),
         (2, 6, 3), (3, 6, 7), (0, 4, 2), (2, 4, 6), (1, 3, 5), (3, 7, 5)]
    t = v[np.array(f)]
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    inward = (n * (t.mean(1) - v.mean(0))).sum(1) < 0
    t[inward] = t[inward][:, ::-1]  # wind every face outward
    return t


def test_spec():
    items = b.parse_spec("3 red daisies, 2 Daisies and 1 white daisy", RECIPES)
    assert items == [{"species": "daisy", "color": "red", "count": 3},
                     {"species": "daisy", "color": "white", "count": 3}], items
    raises(b.parse_spec, "0 daisies", RECIPES, match="at least 1")
    raises(b.parse_spec, "101 daisies", RECIPES, match="limit")
    raises(b.parse_spec, "3 roses", RECIPES, match="no recipe")
    raises(b.parse_spec, "three daisies", RECIPES, match="can't read")
    raises(b.parse_spec, "2 sparkly daisies", RECIPES, match="unknown color")
    raises(b.parse_spec, "", RECIPES, match="empty")
    raises(b.check_source, 'include <connector.scad>\nimport("x.stl");', match="import")


def test_mesh_stats():
    st = b.mesh_stats(cube())
    assert st["closed"] and st["bodies"] == 1 and abs(st["volume_mm3"] - 1) < 1e-9, st
    assert b.mesh_stats(np.concatenate([cube(), cube((3, 0, 0))]))["bodies"] == 2
    assert not b.mesh_stats(cube()[:-1])["closed"]


def test_kit_quantities():
    with tempfile.TemporaryDirectory() as d:
        m = b.build_kit("2 white daisies, 1 pink daisy", d, preview=False)
        assert m["ok"], [p["errors"] for p in m["parts"].values()]
        inv = {(r["part"], r["color"]): r["qty"] for r in m["inventory"]}
        assert inv == {("petals", "white"): 2, ("petals", "pink"): 1, ("center", "yellow"): 3,
                       ("stem", "green"): 6, ("leaf", "green"): 3, ("pin", "any"): 12}, inv
        # one STL per geometry, shared across colors; every instance points at an existing file
        assert len({r["stl"] for r in m["inventory"]}) == 5
        assert all((Path(d) / i["stl"]).exists() for f in m["flowers"] for i in f["parts"] + f["pins"])
        # stack 40 + 20 + 40 mm of stem; the head is flipped so its print face (petals, origin)
        # is at 100 + hub 14 and faces up, and the center sits on that face
        f0 = {i["id"]: np.array(i["transform"]) for i in m["flowers"][0]["parts"]}
        assert [f0[k][2, 3] for k in ("stem1", "leaf1", "stem2", "head", "eye")] == [0, 40, 60, 114, 114]
        assert f0["head"][2, 2] == -1 and f0["eye"][2, 2] == 1


def part(scad, name, params, d, conn):
    return b.build_part(scad, name, params, name, Path(d), conn, PROFILE)


def test_geometry_checks():
    with tempfile.TemporaryDirectory() as d:
        conn = part(b.SCAD / "connector.scad", "pin", {}, d, None)["connector"]
        daisy = b.SCAD / "daisy.scad"
        # decorative scale must not touch the connector
        small, big = (part(daisy, "petals", {"bloom_d": s}, d, conn) for s in (40, 80))
        assert not small["errors"] and not big["errors"], (small["errors"], big["errors"])
        assert small["stats"]["max"][0] == 20 and big["stats"]["max"][0] == 40
        assert small["stats"]["min_socket_wall_mm"] == big["stats"]["min_socket_wall_mm"]
        # a skinny stem leaves too little wall around the socket
        assert any("socket wall" in e for e in part(daisy, "stem", {"stem_d": 6}, d, conn)["errors"])

        def candidate(body):
            p = Path(d) / "c.scad"
            p.write_text("include <connector.scad>\npart = \"x\";\n" + body)
            return p
        lid = candidate('difference() { translate([-5,-5,0]) cube([10,10,10]); socket("top", [0,0,10]); }\n'
                        'translate([-5,-5,10]) cube([10,10,2]);')
        assert any("blocked" in e for e in part(lid, "x", {}, d, conn)["errors"])
        two = candidate("cube(5); translate([10,0,0]) cube(5);")
        assert any("separate bodies" in e for e in part(two, "x", {}, d, conn)["errors"])
        floating = candidate("translate([0,0,2]) cube(5);")
        assert any("z=0" in e for e in part(floating, "x", {}, d, conn)["errors"])
        tampered = candidate('pin_d = 4;\ndifference() { cylinder(d=10, h=10); socket("top", [0,0,10]); }')
        try:
            errs = part(tampered, "x", {}, d, conn)["errors"]
            assert any("connector" in e for e in errs), errs
        except b.BuildError as e:  # OpenSCAD flags the reassignment itself
            assert "pin_d" in str(e), e


def test_experiment_evaluate():
    import experiment
    reply = ("```openscad\n" + (b.SCAD / "daisy.scad").read_text() + "```\n"
             "```json\n" + (b.SCAD / "daisy.json").read_text() + "```")
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "a").mkdir(), (Path(d) / "b").mkdir(), (Path(d) / "c").mkdir()
        ok, errors, _ = experiment.evaluate("aster", reply, Path(d) / "a")
        assert ok, errors
        assert experiment.evaluate("aster", "no code here", Path(d) / "b")[1][0].startswith("reply must")
        bad = reply.replace('"leaf1",  "part": "leaf",   "attach": ["stem1.top"', '"leaf1", "part": "leaf", "attach": ["stem1.side"')
        ok, errors, _ = experiment.evaluate("aster", bad, Path(d) / "c")
        assert not ok and "missing port" in errors[0], errors


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
