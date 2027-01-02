"""Self-check: python test_bouquet.py (needs OpenSCAD and Node; cached runs are faster)."""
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
    assert b.mesh_stats(np.concatenate([cube(), cube((1, 1, 0))]))["closed"], "solids touching along an edge are still sealed"
    assert not b.mesh_stats(np.concatenate([cube(), cube()[:1]]))["closed"], "a doubled face"
    hollow = b.mesh_stats(np.concatenate([cube(s=3), cube((1, 1, 1))[:, ::-1]]))  # inner cube wound inward = sealed pocket
    assert hollow["bodies"] == 1 and hollow["voids"] == 1, hollow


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


def test_print_kit():
    """The app's download path: kit rows in, a ZIP of checked STLs and a parts list out."""
    import io
    import zipfile
    import serve
    tulip = [{"n": 3, "r": 5, "h": 0, "tilt": 72, "phase": 0, "flat": False,
              "petal": {"len": 46, "width": 31, "cup": 0.8, "curl": 0.09, "tip": -0.05, "pointed": True, "wave": 0, "thick": 2.4}}]
    rows = [{"name": "Tulip heads", "color": "pink", "qty": 1, "geometry": {"piece": "head", "tiers": tulip, "scale": 1.2}},
            {"name": "Stem segments", "color": "green", "qty": 2, "geometry": {"piece": "stem"}},
            {"name": "Bent stem segments", "color": "green", "qty": 1, "geometry": {"piece": "bend", "angle": 30}}]
    steps = [{"label": "Tulip 45 mm", "peg": 0, "lean": 0, "steps": ["30 mm stem piece", "leaf ring", "30 mm stem piece", "tulip head"]}]
    z = zipfile.ZipFile(io.BytesIO(serve.build_zip({"request": "one tulip", "rows": rows, "builds": steps, "calibration": {"fitTest": True}})))
    assert "Peg 1 (leans 0°), Tulip 45 mm: 30 mm stem piece → leaf ring" in z.read("parts-list.md").decode()
    m = json.loads(z.read("manifest.json"))
    assert [r["name"] for r in m["rows"][:2]] == ["Fit coupon", "Test peg"], "a kit with the fit test turned on starts with it"
    assert [r["qty"] for r in m["rows"][2:]] == [1, 2, 1] and all(r["file"] in z.namelist() for r in m["rows"]), m
    assert "parts-list.md" in z.namelist()
    low = json.loads(json.dumps(rows))
    low[0]["geometry"]["tiers"][0]["tilt"] = 30  # would hang over air
    raises(serve.build_zip, {"rows": low}, match="at least 48")
    raises(serve.build_zip, {"rows": [{"geometry": {"piece": "teapot"}}]}, match="unknown piece")
    raises(serve.build_zip, {"rows": [{"geometry": {"piece": "bend", "angle": 45}}]}, match="angle")
    raises(serve.build_zip, {"rows": [{**rows[0], "geometry": {**rows[0]["geometry"], "scale": float("nan")}}]}, match="scale")


def test_loose_parts():
    import io
    import zipfile
    import serve
    vase = {"piece": "vase", "profile": [[45, 0], [49, 8], [49, 25], [18, 92], [18, 105]], "wall": 0.8, "floor": 4}
    for geo in [vase, *[{"piece": "stem", "length": n, "solid": True} for n in (30, 60, 90, 120)],
                *[{"piece": kind, "length": n, "bend": 0, "loose": True} for kind in ("thin_lavender", "thin_sprig") for n in (165, 240)],
                {"piece": "thin_sprig", "length": 300, "bend": 0, "loose": True}]:
        _, st, warnings = serve.build_piece(geo)
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and st["overhang_mm2"] == 0, (geo, st)
        assert not warnings, (geo, warnings)
    order = {"mode": "loose", "rows": [{"name": "Vase", "qty": 1, "geometry": vase}], "builds": []}
    z = zipfile.ZipFile(io.BytesIO(serve.build_zip(order)))
    instructions = z.read("parts-list.md").decode()
    assert "spiral-vase slicing" in instructions and "No leaf rings" in instructions
    assert "Put some weight in the bucket" not in instructions
    assert json.loads(z.read("manifest.json"))["mode"] == "loose"
    raises(serve.defines, {**vase, "profile": [[45, 0], [18, 2]]}, match="slopes")
    raises(serve.defines, {**vase, "floor": float("nan")}, match="floor")
    raises(serve.build_zip, {**order, "mode": "unknown"}, match="mode")
    # the rounded crowns' fluted urn: ribs bulge outward only and still print as one closed, support-free body
    urn = {"piece": "vase", "profile": [[45, 0], [46.5, 5], [49, 8], [56, 30], [58, 46], [55, 62], [46, 84], [42.5, 94], [42, 99], [44, 105]],
           "wall": 0.8, "floor": 4, "flutes": 24, "fluteDepth": 0.03}
    _, st, warnings = serve.build_piece(urn)
    assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and st["overhang_mm2"] == 0 and not warnings, (st, warnings)
    assert abs(st["max"][0] - 58 * 1.03) < 0.5, st["max"]  # widest rib: the belly plus a full flute
    raises(serve.defines, {**urn, "flutes": 5}, match="flutes")
    # the shipped 12-rose vase: a baluster after the user's reference (flared foot, waist, high shoulder, short
    # neck, flared mouth), 245 mm, glazed, no ribs; still one closed, support-free spiral-vase body within the 250 mm
    # build height
    tall = {"piece": "vase", "profile": [[50.82,0],[50.35,6],[48.17,12.64],[47.02,19.28],[46.22,25.92],[45.83,32.56],[46.22,39.19],[47.01,45.83],[48.12,52.47],[49.4,59.11],[50.71,65.75],[51.9,72.39],[52.96,79.03],[54.01,85.67],[55.04,92.31],[56.05,98.94],[57,105.58],[57.88,112.22],[58.72,118.86],[59.52,125.5],[60.26,132.14],[60.94,138.78],[61.53,145.42],[62.15,152.06],[62.73,158.69],[63.17,165.33],[63.41,171.97],[63.36,178.61],[62.9,185.25],[61.88,191.89],[59.81,198.53],[55.99,205.17],[51.59,211.81],[45.39,218.44],[42.03,225.08],[42.59,231.72],[45.67,238.36],[48.8,245]], "wall": 0.8, "floor": 4, "flutes": 0}
    _, st, warnings = serve.build_piece(tall)
    assert st["closed"] and st["bodies"] == 1 and st["overhang_mm2"] == 0 and not warnings and abs(st["max"][2] - 245) < 1e-6, (st, warnings)


def test_slim_parts():
    import serve
    for length in (30, 60, 90, 120):
        for solid in (False, True):
            _, st, warnings = serve.build_piece({"piece": "slim_stem", "length": length, "solid": solid})
            assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (length, solid, st, warnings)
    for angle in (45, 70):
        _, st, warnings = serve.build_piece({"piece": "head_connector", "angle": angle})
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (angle, st, warnings)
    for geo in ({"piece": "leaf"}, {"piece": "slim_foliage", "hub": 12, "leaves": [[39, 16, 17, 0], [33, 14, 27, 106], [29, 12, 32, 237]]}):
        _, st, warnings = serve.build_piece(geo)
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (st, warnings)
    raises(serve.defines, {"piece": "foliage", "leaves": [[30, 18, 30, 0]]}, match="width")
    raises(serve.defines, {"piece": "slim_stem", "length": 30, "dimensions": {"shaftD": 4.6}}, match="shaftD")
    _, st, warnings = serve.build_piece({"piece": "slim_foliage", "hub": 12, "leaves": [[38, 10, 20, 0], [34, 9, 28, 120], [30, 8, 34, 240]]})
    assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (st, warnings)
    for kind in ("thin_lavender", "thin_sprig"):
        _, st, warnings = serve.build_piece({"piece": kind, "length": 270, "bend": 0, "loose": True})
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (st, warnings)
    for angle in (15, 30):
        _, st, warnings = serve.build_piece({"piece": "bend", "angle": angle})
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (angle, st, warnings)
    for angle in (40, 72, 90):
        raises(serve.defines, {"piece": "head_connector", "angle": angle}, match="45 to 70")
    raises(serve.defines, {"piece": "slim_stem", "length": 150}, match="length")


def test_slim_connector_fit():
    """The inward stem groove clears the adapter key; the outward groove is blocked."""
    overlap = {}
    with tempfile.TemporaryDirectory() as d:
        for turn in (180, 0):
            scad = Path(d) / f"slim{turn}.scad"
            scad.write_text(f"use <{(b.SCAD / 'parts.scad').as_posix()}>\n"
                            f"intersection() {{ rotate({turn}) slim_stem(120, true);\n"
                            "translate([0,0,120]) rotate(180) rotate([0,-70,0]) translate([15*tan(35),0,-5]) head_connector(); }\n")
            try:
                b.run_openscad(scad, Path(d) / f"slim{turn}.stl", {}, strict=False)
                overlap[turn] = b.mesh_stats(b.load_stl(Path(d) / f"slim{turn}.stl"))["volume_mm3"]
            except b.BuildError as e:
                if "top level object is empty" not in str(e):
                    raise
                overlap[turn] = 0
    assert overlap[180] < 1.5 and overlap[0] > overlap[180] + 2, overlap


def test_sprig_fit():
    """Baby's breath: each piece prints as one body on the bed, and a puff on its twig, or a stem in its sleeve, touches only crush ribs."""
    import serve
    for piece in ("sprig_branch", "sprig_puff", "sprig_sleeve"):
        _, st, warnings = serve.build_piece({"piece": piece})
        assert st["closed"] and st["bodies"] == 1 and st["min"][2] == 0 and not warnings, (piece, st, warnings)
    def crush(model):  # the overlap in mm3 at three rib settings
        volumes = []
        with tempfile.TemporaryDirectory() as d:
            scad, stl = Path(d) / "fit.scad", Path(d) / "fit.stl"
            scad.write_text(f"include <{(b.SCAD / 'parts.scad').as_posix()}>\nLOOSE = true;\nintersection() {{ {model} }}\n")
            for rib in (0.1, 0.4, 0.5):
                try:
                    b.run_openscad(scad, stl, {"part": "none", "RIB": rib}, strict=False)
                    volumes.append(b.mesh_stats(b.load_stl(stl))["volume_mm3"])
                except b.BuildError as e:
                    if "top level object is empty" not in str(e):
                        raise
                    volumes.append(0)
        return volumes
    # both stem pieces end 4 mm from the sleeve's middle (model.js SPRIG_JOIN)
    stem = "sprig_sleeve(); translate([0, -(FLAT_T + 0.4) / 2 + 0.001, %d]) rotate([90, 0, 180]) thin_sprig(100, 0);"
    for model, most in (("sprig_puff(); twig([0, 0, -6], [0, 0, SPRIG_SEAT], true);", 1), (stem % (8 - 100), 4), (stem % 16, 4)):
        loose, normal, tight = crush(model)
        assert loose < 0.05 and loose < normal < tight < most, (model, loose, normal, tight)


def test_keyed_joint():
    """A stem seated on the one below only overlaps it at the crush ribs; turned 90°, its key rib blocks the peg."""
    overlap = {}
    with tempfile.TemporaryDirectory() as d:
        for turn in (0, 90):
            scad = Path(d) / f"k{turn}.scad"
            scad.write_text(f"use <{(b.SCAD / 'parts.scad').as_posix()}>\n"
                            f"intersection() {{ stem(); translate([0, 0, 30]) rotate({turn}) stem(); }}\n")
            b.run_openscad(scad, Path(d) / f"k{turn}.stl", {}, strict=False)
            overlap[turn] = b.mesh_stats(b.load_stl(Path(d) / f"k{turn}.stl"))["volume_mm3"]
    assert overlap[0] < 1 and overlap[90] > 3, overlap


def test_print_calibration():
    """Fit choice changes actual socket ribs, while the reference coupon stays fixed."""
    import serve
    volumes = []
    for rib in (.1, .2, .3, .4, .5):
        _, st, warnings = serve.build_piece({'piece':'slim_stem', 'length':40, 'jointRib':rib})
        assert not warnings, warnings
        volumes.append(st['volume_mm3'])
    assert volumes == sorted(volumes) and len(set(volumes)) == 5, volumes
    assert serve.build_piece({'piece':'coupon', 'jointRib':.1})[0] == serve.build_piece({'piece':'coupon', 'jointRib':.5})[0]
    _, st, warnings = serve.build_piece({'piece':'coupon'})
    assert not warnings and st['closed'] and st['bodies'] == 1, (st, warnings)
    assert [round(b - a, 1) for a, b in zip(st['min'], st['max'])] == [70, 14, 10], st  # five holes, 1 to 5
    for flutes in (0, 16):
        _, st, warnings = serve.build_piece({'piece':'vase_neck', 'profile':[[45,0],[49,8],[49,25],[18,92],[18,105]], 'wall':.8, 'floor':4, 'flutes':flutes, 'fluteDepth':.025})
        assert not warnings and st['closed'] and st['bodies'] == 1, (st, warnings)
        assert st['min'][2] == 0 and st['max'][2] == 12, st


def test_floral_redesign():
    """Real app recipes must remain closed, bed-backed and free of support warnings."""
    import subprocess
    import serve
    script = """
import {design,pieceGeometry} from './app/model.js';
const cases=[];
for(const species of ['daisy','tulip','sunflower','anemone','dahlia','peony','cosmos','ranunculus'])for(const stage of ['open','half','bud']){
 const sizes=species==='tulip'?[45,110]:[40,110];
 for(const mm of sizes)for(const form of [0,2]){
  const flower={species,stage,mm,width:1,form};
  for(const p of design(flower))if(p.role!=='sepals')cases.push({label:`${species} ${stage} ${mm}/${form} ${p.piece}`,geometry:pieceGeometry(p)});
 }
}
console.log(JSON.stringify(cases));
"""
    cases=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],cwd=b.ROOT,text=True))
    cases.append({'label':'raised daisy center','geometry':{'piece':'center'}})
    for length,bend in [(165,0),(240,20),(300,0)]:
        cases.append({'label':f'lavender {length}/{bend}','geometry':{'piece':'thin_lavender','length':length,'bend':bend,'loose':True}})
    for case in cases:
        _,st,warnings=serve.build_piece(case['geometry'])
        assert st['closed'] and st['bodies']==1 and st['min'][2]==0, (case['label'],st)
        sculpted=case['geometry'].get('mesh') in serve.SCULPTED  # checked by layer in flowers/fit/pack_app.py
        assert not warnings and (sculpted or st['overhang_mm2']<=10), (case['label'],warnings)


def test_garden_rose():
    for stage in ('open', 'half', 'bud'):
        check_rose_surface(stage)


def check_rose_surface(stage):
    """Compare every exported triangle to the indexed surface used in the viewer."""
    import subprocess
    import serve
    script = """
import {design, pieceGeometry} from './app/model.js';
import {gardenMesh} from './app/garden-rose.js';
const [mm, form, width] = process.argv.slice(1).map(Number);
const head = design({species:'rose', stage:process.argv[4], mm, form, width})[1];
const {position,index} = gardenMesh(head.dims);
process.stdout.write(JSON.stringify(pieceGeometry(head))+'\\n');
process.stdout.write(Buffer.from(position.buffer));
process.stdout.write(Buffer.from(index.buffer, index.byteOffset, index.byteLength));
"""
    for mm, form, width in [(55, 0, 1), (40, 1, .75), (65, 2, 1), (40, 0, .75), (55, 1, 1), (110, 2, 1.5)]:
        raw = subprocess.check_output(['node', '--input-type=module', '-e', script, str(mm), str(form), str(width), stage], cwd=b.ROOT)
        geo, buf = raw.split(b"\n", 1)
        geo = json.loads(geo)
        _, stats, warnings = serve.build_piece(geo)
        assert stats["min"][2] == 0 and not warnings and stats["closed"] and stats["bodies"] == 1 and stats["voids"] == 0
        mesh = b.load_stl(serve.CACHE / Path(stats["mesh"]).name)
        offset = len(buf) - mesh.shape[0] * 12
        points = np.frombuffer(buf[:offset], "<f4").reshape(-1, 3)
        triangles = np.frombuffer(buf[offset:], "<u4").reshape(-1, 3)
        assert np.array_equal(points[triangles], mesh)
        socket = mesh[np.linalg.norm(mesh[:, :, :2], axis=2).max(1) < 3.6]
        assert np.isclose(b.ray_hits(np.array([0., 0., 4.]), np.array([1., 0., 0.]), socket)[0], 1.9)
        assert np.isclose(b.ray_hits(np.array([0., 0., 4.]), np.array([-1., 0., 0.]), socket)[0], 2.4)
    for rib in serve.JOINT_RIBS:
        _, stats, warnings = serve.build_piece(dict(geo, jointRib=rib))
        mesh = b.load_stl(serve.CACHE / Path(stats["mesh"]).name)
        assert not warnings
        for angle in np.deg2rad([60, 180, 300]):
            ray = np.array([np.cos(angle), np.sin(angle), 0.])
            assert np.isclose(b.ray_hits(np.array([0., 0., 4.]), ray, mesh)[0], 2.8-rib)
    raises(serve.defines, {"piece": "head", "garden": [2, 1, 1]}, match="proportions")
    raises(serve.defines, {"piece": "head", "garden": [1, 1, 1], "roseStage": "other"}, match="stage")


def test_rose_sepals():
    import subprocess
    import serve
    script = """
import {design, pieceGeometry} from './app/model.js';
const cases = [];
for (const stage of ['half','bud']) for (const [form, mm, width] of [[0,40,.75],[1,55,1],[2,110,1.5]]) {
  cases.push(pieceGeometry(design({species:'rose', stage, form, mm, width})[0]));
}
console.log(JSON.stringify(cases));
"""
    for geo in json.loads(subprocess.check_output(['node','--input-type=module','-e',script], cwd=b.ROOT)):
        _, st, warnings = serve.build_piece(geo)
        assert st['closed'] and st['bodies'] == 1 and st['min'][2] == 0 and not warnings


def test_openscad_memory_cap():
    """A child that tries to take more than the cap fails instead of growing without bound."""
    import subprocess as sp, sys as _sys
    grab = [_sys.executable, "-c", "b = bytearray(600 * 2**20); print(len(b))"]
    r, oom = b.capped_run(grab, 60, memory_mb=200)
    assert r.returncode != 0 and oom, (r.returncode, r.stdout[-200:], r.stderr[-200:])
    r, oom = b.capped_run([_sys.executable, "-c", "print(len(bytearray(20 * 2**20)))"], 60, memory_mb=200)
    assert r.returncode == 0 and not oom and r.stdout.strip() == str(20 * 2**20), (r.returncode, r.stderr[-200:])


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
