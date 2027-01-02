# Pack the fitted Meshy parts into app modules (the same format as app/garden-rose-*.js; serve.py prints from them).
#   python -I flowers/fit/pack_app.py [part ...]  (from the repo root; needs flowers/out/ from the fit scripts; all parts by default)
# Each part is filled under every overhang (40 degree steps), checked layer by layer, decimated for the browser,
# then its joint is cut again exactly in OpenSCAD (so neither step touches the socket), and the socket's vertices go
# first: app/garden-rose.js scales everything after them.
import base64, os, subprocess, sys, tempfile
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md, fast_simplification as fs

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT, APP = os.path.join(ROOT, 'flowers', 'out'), os.path.join(ROOT, 'app')
OPENSCAD = os.path.join(ROOT, 'tools', 'openscad', 'OpenSCAD-2026.10.05-x86-64', 'openscad.com')
SLIDE = 'slide_hole();'
# Socket of a centre on the last 6 mm of peg, under a cone that prints without a bridge. The daisy's cone starts 0.4 mm too
# high, which leaves a 0.4 mm skin under a hollow; it stays as it is because the daisy is in use.
CAP = 'rib_hole(depth = 6.4); translate([0, 0, 6.39]) cylinder(d1 = 5.6, d2 = 1.6, h = 2.01, $fn = 48);'
HEART = CAP.replace('6.4)', '5.2)').replace('6.39', '5.19')  # the heart of a bloom in two layers sits on the last 4.6 mm of peg
# name: (fitted STL, title, faces, joint cut, socket radius, socket top). Slide-hole parts are plugged first.
PARTS = {
  'daisy-ring': ('daisy-whole-ring-55mm.stl', 'Daisy petal ring', 40000, SLIDE, 3.25, 2.05),
  'daisy-centre': ('daisy-whole-centre-core-55mm.stl', 'Daisy centre', 40000, CAP.replace('6.39', '6.79'), 3.45, 8.85),
  'tulip-open': ('tulip-open-45mm.stl', 'Open tulip cup', 40000, SLIDE, 3.25, 2.05),
  'tulip-stamens': ('tulip-stamens-core.stl', 'Tulip stamens', 16000, 'rib_hole(depth = 6.4);', 3.45, 6.45),
  'tulip-half': ('tulip-half-36mm-core.stl', 'Half-open tulip', 40000, 'rib_hole();', 3.45, 8.45),
  'lavender-spike': ('lavender-spike-60mm-core.stl', 'Lavender spike', 40000, 'rib_hole();', 3.45, 8.45),
  'sunflower-ring': ('sunflower-whole-ring-65mm.stl', 'Sunflower petal ring', 40000, SLIDE, 3.25, 2.05),
  'sunflower-disc': ('sunflower-whole-centre-core-65mm.stl', 'Sunflower seed disc', 30000, CAP, 3.45, 8.45),
  'anemone-petals': ('anemone-whole-ring-60mm.stl', 'Anemone petals', 40000, SLIDE, 3.25, 2.05),
  'anemone-centre': ('anemone-whole-centre-core-60mm.stl', 'Anemone centre', 30000, CAP, 3.45, 8.45),
  'cosmos-petals': ('cosmos-whole-ring-60mm.stl', 'Cosmos petals', 50000, SLIDE, 3.25, 2.05),
  'cosmos-centre': ('cosmos-whole-centre-core-60mm.stl', 'Cosmos centre', 30000, CAP.replace('d2 = 1.6, h = 2.01', 'd2 = 3, h = 1.31'), 3.45, 8.45),
  # Split by split_layers.py. The outer petals' floor is 1.4 mm (ranunculus 1.2 mm), so more peg is left for the heart.
  'dahlia-outer': ('dahlia-outer.stl', 'Dahlia outer petals', 30000, SLIDE, 3.25, 1.45),
  'dahlia-heart': ('dahlia-heart-core.stl', 'Dahlia heart', 40000, HEART, 3.45, 7.25),
  'peony-outer': ('peony-outer.stl', 'Peony outer petals', 30000, SLIDE, 3.25, 1.45),
  'peony-heart': ('peony-heart-core.stl', 'Peony heart', 60000, HEART, 3.45, 7.25),
  'ranunculus-outer': ('ranunculus-outer.stl', 'Ranunculus outer petals', 40000, SLIDE, 3.25, 1.25),
  'ranunculus-heart': ('ranunculus-heart-core.stl', 'Ranunculus heart', 30000, HEART, 3.45, 7.25),
}
HEAD = ('//! {} by Nicholas Nguyen via Meshy 6 Lite, adapted for Petal (keyed joint, support-free base). CC BY 4.0 '
        'https://creativecommons.org/licenses/by/4.0/ https://www.meshy.ai/ Little-endian vertex and socket counts, '
        'float32 XYZ (socket first), uint32 triangles.\n')

DZ, STEP = 0.2, 0.17  # fill layers: each holds the layer above shrunk by 0.17 mm, 40 degrees (the check allows 45)

def manifold(v, f):
  return md.Manifold(md.Mesh(vert_properties=np.array(v, dtype='f'), tri_verts=np.array(f, dtype='uint32')))

def fill(a):  # like fill45 in fit_daisy_whole.py, sliced mid-layer as a slicer does; this also fills sockets, which
  slabs, prev = [a], None  # are cut again below
  for z in np.arange(np.ceil(a.bounding_box()[5] / DZ) * DZ, -1e-9, -DZ):  # layers from the bed up
    cs = a.slice(z + DZ / 2)
    if prev is not None:  # layer z..z+DZ holds up the layer above, only where it must (sculpted slopes under 40 degrees
      held = prev.offset(-STEP, md.JoinType.Round)  # stay as they are)
      if not held.is_empty():  # manifold3d crashes on empty sections
        slabs.append(md.Manifold.extrude(held, DZ).translate((0, 0, z))); cs = (cs + held).simplify(0.01)
    if cs.is_empty():
      if prev is not None: break
      continue
    prev = cs
  return md.Manifold.batch_boolean(slabs, md.OpType.Add)

def unsupported(m):  # what a slicer sees: mm2 of each layer more than 0.2 mm (45 degrees) out from the layer below, in
  total, below = 0, None  # patches one 0.4 mm line wide or more (thinner strips rest on the line below; the fill drops
  for z in np.arange(DZ / 2, m.bounding_box()[5], DZ):  # features under 0.34 mm, such as Meshy's stray membranes)
    cs = m.slice(z)
    if below is not None and not cs.is_empty():
      out = cs - below.offset(DZ, md.JoinType.Round)
      if not out.is_empty(): total += out.offset(-0.2, md.JoinType.Round).offset(0.2, md.JoinType.Round).area()
    below = cs
  return total

def roof(m):  # thinnest plastic (mm, straight up) over the socket, at 17 points within 2 mm of the axis
  dots = [md.CrossSection.square((.02, .02), True).translate((r * np.cos(w), r * np.sin(w))) for r in (0, 1, 2) for w in np.arange(8 if r else 1) * np.pi / 4]
  layers = [m.slice(z) for z in np.arange(4, m.bounding_box()[5], 0.1)]
  return min(sum(0.1 for c in layers if not (c ^ d).is_empty()) for d in dots)

for name in sys.argv[1:] or PARTS:
  src, title, faces, cut, sock_r, sock_z = PARTS[name]
  m = tm.load_mesh(os.path.join(OUT, src))
  a = manifold(m.vertices, m.faces)
  if cut == SLIDE:  # fill the slide hole so decimation can't bend it; it is cut again below
    a = a + md.Manifold.cylinder(sock_z - 0.05, 3.6, 3.6, 64)
  o = fill(a).simplify(0.03).to_mesh(); v, f = o.vert_properties[:, :3], o.tri_verts
  # simplify(0.03) merges the fill's stair steps first: without it fs bends the 45 degree slopes or stops early. Parts
  # packed before the ranunculus did without; repacking one changes its shape a little, so solve its layouts again.
  if len(f) > faces: v, f = fs.simplify(v, f, 1 - faces / len(f))
  core = manifold(v, f); assert core.status() == md.Error.NoError, name
  if unsupported(core) > 10:  # decimation ripples a wide flat underside: press the first 0.35 mm flat on the bed again
    core = core + md.Manifold.extrude(core.slice(0.35), 0.35); v, f = (o := core.to_mesh()).vert_properties[:, :3], o.tri_verts
  gap = unsupported(core)  # before the joint is cut: its ceiling is a short bridge
  assert gap <= 10, (name, gap)  # the app's per-face overhang budget; serve.py leaves these parts to this check
  with tempfile.TemporaryDirectory() as d:
    tm.Trimesh(v, f).export(os.path.join(d, 'core.stl'))
    scad = os.path.join(d, 'cut.scad')
    open(scad, 'w').write(f'use <{ROOT}/scad/parts.scad>\ndifference() {{ import("core.stl"); {cut} }}\n'.replace('\\', '/'))
    subprocess.run([OPENSCAD, '--backend', 'manifold', '-o', os.path.join(d, 'cut.stl'), scad], check=True, capture_output=True)
    t = tm.load_mesh(os.path.join(d, 'cut.stl'), process=True)
  b = manifold(t.vertices, t.faces).decompose()
  print(name, "bodies", sorted(round(x.volume(), 2) for x in b)); b = [max(b, key=lambda x: x.volume())]; assert b[0].status() == md.Error.NoError, name
  over = roof(b[0]) if 'rib_hole' in cut else 9; assert over > 0.75, (name, 'only', round(over, 1), 'mm over the socket')  # the daisy centre shipped with 0.4
  o = max(b[0].simplify(0.005).decompose(), key=lambda x: x.volume()).to_mesh()  # drops zero-thickness slivers left by the cut
  v, f = o.vert_properties[:, :3].astype('<f4'), o.tri_verts.astype('<u4')
  _, same = np.unique(v, axis=0, return_inverse=True); again = np.bincount(same.ravel())[same.ravel()] > 1
  v[again] -= 0.004 * tm.Trimesh(v, f, process=False).vertex_normals[again]  # skins that only touch: an STL would weld them
  v[:, 2] = np.maximum(v[:, 2], 0)  # float noise from the cut leaves a few vertices at -0.002; the bed is z = 0
  shells = tm.Trimesh(v, f, process=True).split(only_watertight=False); whole = max(shells, key=lambda p: len(p.faces))
  rest = [p.volume for p in shells if p is not whole]  # negative: a sealed hollow, filled in by leaving its shell out
  assert whole.is_watertight and sum(x for x in rest if x > 0) < 0.1 and min(rest, default=0) > -2, (name, 'a second body or a big hollow', rest)
  v, f = np.array(whole.vertices, '<f4'), np.array(whole.faces, '<u4')  # without the sculpt's pinhead bubbles
  sock = (np.hypot(v[:, 0], v[:, 1]) <= sock_r) & (v[:, 2] <= sock_z)
  order = np.concatenate([np.flatnonzero(sock), np.flatnonzero(~sock)])
  v, f = v[order], np.argsort(order).astype('<u4')[f]
  blob = np.array([len(v), sock.sum()], '<u4').tobytes() + v.tobytes() + f.tobytes()
  path = os.path.join(APP, f'garden-{name}.js')
  with open(path, 'w', newline='\n') as js:
    js.write(HEAD.format(title) + 'export default "' + base64.b64encode(blob).decode() + '";\n')
  print(name, len(f), 'faces', round(gap, 1), 'mm2 unsupported', int(sock.sum()), 'socket verts', 'vol', round(b[0].volume()), 'extents', np.ptp(v, 0).round(1), round(os.path.getsize(path) / 1e6, 2), 'MB')
