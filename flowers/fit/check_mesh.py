# Gate between Meshy and fitting, and again after fitting: python -I check_mesh.py a.stl [b.stl ...]
# Pass: 1 body, watertight, bed contact > 0 at z 0.2, no sealed void (axis profile has no empty band
# under a solid band unless it is a hole you cut), overhang > 45 deg small and only where you expect it.
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
for f in sys.argv[1:]:
  t = tm.load_mesh(f); parts = t.split(only_watertight=False)
  print(os.path.basename(f), '| bodies', len(parts), '| watertight', t.is_watertight, '| mm', t.extents.round(1), '| ~g PLA', round(abs(t.volume) * 1.24e-3, 1))
  m = md.Manifold(md.Mesh(vert_properties=np.array(t.vertices - [0, 0, t.bounds[0, 2]], dtype='f'), tri_verts=np.array(t.faces, dtype='uint32')))
  print('  bed contact mm2 at z0.2:', round(m.slice(0.2).area()))
  n, z = t.face_normals, t.triangles_center[:, 2] - t.bounds[0, 2]; k = (n[:, 2] < -0.707) & (z > 0.4)
  h, e = np.histogram(z[k], bins=np.arange(0, t.extents[2] + 4, 4), weights=t.area_faces[k])
  print('  overhang>45deg mm2 by z band:', {int(a): round(v) for a, v in zip(e, h) if v > 5})
  prof = []
  for zz in np.arange(0.2, t.extents[2], 1.0):
    s = m.slice(zz); fill = (s ^ md.CrossSection.circle(3, 48)).area() / (np.pi * 9)
    prof.append('#' if fill > 0.9 else '+' if fill > 0.1 else '.')
  print('  axis r<3 fill per mm from bed (# solid, + partly, . empty):', ''.join(prof))
