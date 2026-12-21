# Tulip stamen cluster from its own Meshy sculpt: python -I fit_stamens.py <meshy.stl> <out.stl> [plug diameter 11.6]
# Scales so the drum plug is 11.6 mm wide (cup well r 6.0, 0.2 mm clearance) and flattens the underside.
# scad/tulip-stamens-joint.scad then cuts the 6.4 mm rib socket into the plug from below.
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
src, dst = sys.argv[1], sys.argv[2]; PLUG = float(sys.argv[3]) if len(sys.argv) > 3 else 11.6
m = max(tm.load_mesh(src, process=True).split(only_watertight=False), key=lambda b: len(b.faces))
a = md.Manifold(md.Mesh(vert_properties=np.array(m.vertices - [0, 0, m.bounds[0, 2]], dtype='f'), tri_verts=np.array(m.faces, dtype='uint32')))
b = a.slice(0.1 * m.extents[2]).bounds()  # plug footprint, 10% up
k = PLUG / max(b[2] - b[0], b[3] - b[1]); cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
a = a.translate((-cx, -cy, 0)).scale((k, k, k)).trim_by_plane((0, 0, 1), 0.05).translate((0, 0, -0.05))
o = a.to_mesh(); t = tm.Trimesh(o.vert_properties[:, :3], o.tri_verts); t.export(dst)
print('scale', round(k, 4), 'size', t.extents.round(2), 'vol', round(t.volume), 'plug top ~', round(0.4 * t.extents[2], 1))
