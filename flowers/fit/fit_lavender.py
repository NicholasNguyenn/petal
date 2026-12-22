# Fit the Meshy lavender spike: python -I fit_lavender.py <folder with the Meshy download>  (writes the fitted STL there)
# The sculpt stands on a 1.5 mm disc and a bare stalk; both go, so the purple part starts at its lowest whorl,
# where it meets the green connector (the seam falls on the colour change). Scaled to 60 mm tall (about 15 mm
# wide, stalk about 3 mm), with a solid core inside the lowest whorl so the keyed socket (pack_app.py) has walls.
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
W = sys.argv[1]
CUT, HEIGHT, CORE_R, CORE_H = 3.9, 60, 4.2, 10.5  # cut in the download's mm (top of the bare stalk), then final mm
m = max(tm.load_mesh(os.path.join(W, 'Meshy_lavender_spike.stl'), process=True).split(only_watertight=False), key=lambda b: len(b.faces))
c = m.bounds.mean(0)
a = md.Manifold(md.Mesh(vert_properties=np.array(m.vertices - [c[0], c[1], m.bounds[0, 2]], dtype='f'), tri_verts=np.array(m.faces, dtype='uint32')))
top = a.bounding_box()[5]
a = (a ^ md.Manifold.cube((40, 40, top), True).translate((0, 0, CUT + top / 2))).translate((0, 0, -CUT))
a = a.scale((HEIGHT / (top - CUT),) * 3) + md.Manifold.cylinder(CORE_H, CORE_R, CORE_R, 96)
a = max(a.decompose(), key=lambda b: b.volume())
o = a.to_mesh(); t = tm.Trimesh(o.vert_properties[:, :3], o.tri_verts, process=True)
t.export(os.path.join(W, 'lavender-spike-60mm-core.stl'))
print('lavender-spike-60mm-core.stl watertight', t.is_watertight, 'extents', t.extents.round(1), 'vol', round(t.volume), '~g', round(t.volume * 1.24e-3, 1))
