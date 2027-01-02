# Sculpt-whole-then-cut daisy: one Meshy mesh -> white petal ring + yellow beaded centre.
#   python -I fit_daisy_whole.py <meshy.stl> <out folder> [width 55] [cut mm] [centre radius mm]
#   --name=sunflower-whole names the files for another flat flower (default daisy-whole).
#   --stretch=17.3,1.25 makes the petals longer: 1.25 times from radius 17.3 mm outward, then back to the full width.
#   --tall=1.3 makes the whole flower 1.3 times taller, for a centre too low to cover the peg (8 mm above its floor).
#   --floor=12.5 widens the hidden 2 mm floor to radius 12.5 mm, to close gaps between the petal roots.
#   --row=15,2 lays a second copy of the petals under the first, turned 15 deg and 2 mm lower, to close gaps.
#   --thick=0.5 thickens the petals downward by 0.5 mm, for a sculpt whose rims are under 1.2 mm.
#   --widen=0.15 thickens upright petals by 0.15 mm on every side.
#   --groove=1.5,3 fills slots narrower than 1.5 mm up to 3 mm below the petal rims beside them, out of sight.
#   --solid=8,10.5 makes one part instead of two: no centre is cut out, and a core of radius 8 x 10.5 mm gives the
#   socket walls (pack_app.py cuts it). Pass 0 as the centre radius.
#   --probe prints the radial top/bottom profile to pick cut and centre radius by eye.
# Ring: cut flat at the petal undersides (cut), overhangs filled at 45 deg (no supports), 2 mm floor
# under the centre, 5.4 mm slide hole. Centre: the dome inside radius rc, solid from z 2 up, sits on the
# ring floor; scad/daisy-centre-joint.scad then cuts its rib socket (6 mm of peg above the floor).
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
args = [a for a in sys.argv[1:] if not a.startswith('--')]; probe = '--probe' in sys.argv
opt = lambda k, d=None: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
SOLID, WIDEN, GROOVE = opt('solid'), float(opt('widen', 0)), opt('groove')
NAME, STRETCH, ROW, THICK = opt('name', 'daisy-whole'), opt('stretch'), opt('row'), float(opt('thick', 0))
src, out = args[0], args[1]; D = float(args[2]) if len(args) > 2 else 55.0
m = max(tm.load_mesh(src, process=True).split(only_watertight=False), key=lambda b: len(b.faces))
if len(m.faces) > 90000:  # Meshy gives ~300k faces; 80k keeps every bead at 55 mm and fits in minutes, not hours
  import fast_simplification as fs
  vv, ff = fs.simplify(m.vertices, m.faces, 1 - 80000 / len(m.faces)); m = tm.Trimesh(vv, ff, process=True)
  m = max(m.split(only_watertight=False), key=lambda b: len(b.faces))
log = lambda *a: print(*a, flush=True)
log('faces', len(m.faces), 'watertight', m.is_watertight)
k = D / m.extents[:2].max(); c = m.bounds.mean(0); v = (m.vertices - [c[0], c[1], m.bounds[0, 2]]) * k
v[:, 2] *= float(opt('tall', 1))
if STRETCH:
  r0, s = map(float, STRETCH.split(',')); r = np.hypot(v[:, 0], v[:, 1]); far = r > r0
  v[far, :2] *= ((r0 + (r[far] - r0) * s) / r[far])[:, None]; v[:, :2] *= D / np.ptp(v[:, :2], axis=0).max()
if probe:
  r = np.hypot(v[:, 0], v[:, 1])
  for a in np.arange(0, D / 2, 1.0):
    s = v[(r >= a) & (r < a + 1), 2]
    if len(s): print(f'r {a:4.0f}-{a+1:<3.0f} top {s.max():5.2f}  bottom {s.min():5.2f}')
  sys.exit()
CUT, RC = float(args[3]), float(args[4]); GAP, FLOOR, SLIDE_D = 0.15, 2.0, 5.4
cyl = lambda r, h, z=0: md.Manifold.cylinder(h, r, r, 128).translate((0, 0, z))
a = md.Manifold(md.Mesh(vert_properties=np.array(v, dtype='f'), tri_verts=np.array(m.faces, dtype='uint32')))
if THICK:
  a = md.Manifold.batch_boolean([a] + [a.translate((0, 0, -d)) for d in np.linspace(0, THICK, 3)[1:]], md.OpType.Add)
if WIDEN:
  a = md.Manifold.batch_boolean([a] + [a.translate((WIDEN * np.cos(w), WIDEN * np.sin(w), 0)) for w in np.arange(8) * np.pi / 4], md.OpType.Add)
if GROOVE:
  gap, deep = map(float, GROOVE.split(',')); dz = 0.2; r = md.JoinType.Round
  shut = lambda z: a.slice(z).offset(gap / 2, r).offset(-gap / 2, r)
  a = md.Manifold.batch_boolean([a] + [md.Manifold.extrude(s, dz).translate((0, 0, z)) for z in np.arange(0, a.bounding_box()[5] - deep, dz)
    if not (s := (shut(z + dz / 2) ^ shut(z + deep)).simplify(0.01)).is_empty()], md.OpType.Add)
t = a.translate((0, 0, -CUT)).trim_by_plane((0, 0, 1), 0); whole = t
if ROW:
  turn, down = map(float, ROW.split(','))
  t = t + (t - cyl(RC - 1, 60)).rotate((0, 0, turn)).translate((0, 0, -down)).trim_by_plane((0, 0, 1), 0)
top = t.bounding_box()[5]
def fill45(t, top, dz=0.2):
  # lightest support-free solid: every layer holds the layer above shrunk by dz (45 deg), so overhangs
  # get a sloped wedge under them instead of a full column down to the bed
  slabs, prev = [t], None
  for z in np.arange(top, 0, -dz):
    cs = t.slice(z)
    if prev is not None: cs = (cs + prev.offset(-dz, md.JoinType.Miter)).simplify(0.02)  # miter + simplify: round joins grow the outline every layer
    slabs.append(md.Manifold.extrude(cs, dz).translate((0, 0, max(z - dz, 0)))); prev = cs
  return md.Manifold.batch_boolean(slabs, md.OpType.Add)
def fill_down(t, top, dz=0.2):  # height-field: solid straight down to the bed
  return md.Manifold.batch_boolean([t] + [md.Manifold.extrude(t.trim_by_plane((0, 0, 1), z).project(), z) for z in np.arange(dz, top, dz)], md.OpType.Add)
def save(p, name):
  p = max(p.decompose(), key=lambda b: b.volume()); o = p.to_mesh()
  tm.Trimesh(o.vert_properties[:, :3], o.tri_verts).export(os.path.join(out, name)); print(name, 'height', round(p.bounding_box()[5], 2), 'vol', round(p.volume()))
if SOLID:
  log('fill45'); save(fill45(t, top) + cyl(*map(float, SOLID.split(','))), f'{NAME}-{round(D)}mm-core.stl'); sys.exit()
log('fill45'); ring = fill45(t, top) + cyl(float(opt('floor', RC + 1.5)), FLOOR)  # solid floor disc under the centre
ring = ring - cyl(RC + GAP, 60, FLOOR) - cyl(SLIDE_D / 2, 20, -5) - md.Manifold.cylinder(0.5, 3.2, 2.7, 96).translate((0, 0, -0.01))
log('cut ring'); fill = fill_down(whole ^ cyl(RC + 1, 60, 0), top)
log('centre'); cap = (fill ^ cyl(RC - GAP, 60, FLOOR)).translate((0, 0, -FLOOR))
save(ring, f'{NAME}-ring-{round(D)}mm.stl'); save(cap, f'{NAME}-centre-core-{round(D)}mm.stl')
