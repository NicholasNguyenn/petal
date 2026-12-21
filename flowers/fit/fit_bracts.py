# Daisy calyx cup (Meshy) for the green connector: python -I fit_bracts.py <meshy.stl> <ring.stl> <out.stl> [rim width 28]
# The cup's flat seat lands on the connector top (z 20); its 45-degree fill makes it support-free; the tips are cut
# to follow the daisy ring's underside with 0.3 mm clearance, and nothing rises above z 20 under the ring floor
# (r 13), so the ring still sits flat on the column. scad/new-parts.scad bract_connector() unions it with
# head_connector() and keeps the socket and stem path clear.
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
src, ring_stl, out = sys.argv[1:4]; W = float(sys.argv[4]) if len(sys.argv) > 4 else 28.0
TOP, FLOOR_R, GAP = 20.0, 13.0, 0.3
m = tm.load_mesh(src, process=True)
if len(m.faces) > 90000:
  import fast_simplification as fs
  vv, ff = fs.simplify(m.vertices, m.faces, 1 - 80000 / len(m.faces)); m = tm.Trimesh(vv, ff, process=True)
m = max(m.split(only_watertight=False), key=lambda b: len(b.faces))
k = W / m.extents[:2].max(); c = m.bounds.mean(0); v = (m.vertices - [c[0], c[1], m.bounds[0, 2]]) * k
seat = v[np.hypot(v[:, 0], v[:, 1]) < 1.0, 2].max()  # the flat seat is the highest point on the axis
v[:, 2] += TOP - seat
a = md.Manifold(md.Mesh(vert_properties=np.array(v, dtype='f'), tri_verts=np.array(m.faces, dtype='uint32')))
a = a.trim_by_plane((0, 0, 1), 6.0)  # drop the stem stub: the connector column is the stem here
def fill45(t, top, dz=0.2):  # same as fit_daisy_whole.py: each layer holds the layer above shrunk by dz
  slabs, prev = [t], None
  for z in np.arange(top, 0, -dz):
    cs = t.slice(z)
    if prev is not None: cs = (cs + prev.offset(-dz, md.JoinType.Miter)).simplify(0.02)
    if cs.is_empty():  # below the cup the wedge has shrunk to nothing (manifold3d crashes on empty sections)
      if prev is not None: break
      continue
    slabs.append(md.Manifold.extrude(cs, dz).translate((0, 0, max(z - dz, 0)))); prev = cs
  return md.Manifold.batch_boolean(slabs, md.OpType.Add)
cup = fill45(a, a.bounding_box()[5])
r = tm.load_mesh(ring_stl)
ring = md.Manifold(md.Mesh(vert_properties=np.array(r.vertices + [0, 0, TOP - GAP], dtype='f'), tri_verts=np.array(r.faces, dtype='uint32')))
cup = cup - ring - md.Manifold.cylinder(10, FLOOR_R + GAP, FLOOR_R + GAP, 128).translate((0, 0, TOP))
cup = max(cup.decompose(), key=lambda b: b.volume()); o = cup.to_mesh()
t = tm.Trimesh(o.vert_properties[:, :3], o.tri_verts); t.export(out)
print(out, 'extents', t.extents.round(1), 'z', t.bounds[:, 2].round(1), 'vol', round(cup.volume()), '~g', round(cup.volume() * 1.24 / 1000, 1))
