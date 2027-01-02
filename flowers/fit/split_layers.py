# Split a fitted one-part bloom into two press-together petal layers: outer petals, and the heart that holds them on.
#   python -I flowers/fit/split_layers.py [dahlia peony ranunculus]  (from the repo root, after fit_daisy_whole.py --solid)
# The outer petals keep a thin floor that slides over the head peg; the heart drops in from above, sits on that floor and
# grips the rest of the peg. Each cut follows a gap the sculpt already has, so the seam hides between petals. The outer
# part is then cleared (GAP) everywhere the heart passes on its way down. pack_app.py cuts the joints.
import os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
OUT = os.path.join(os.path.dirname(__file__), '..', 'out'); GAP, DZ = 0.15, 0.2
# name: (fitted STL, floor mm, heart width, heart outline). The outline is turned round the axis: (radius, height) pairs up
# from the foot, no flatter than 40 degrees where it cuts plastic, so the heart prints without supports. A petal it clips
# goes back to the part it is attached to. Heart width under 1 slims the heart to pass rims that close over it.
BLOOMS = {
  'dahlia': ('dahlia-whole-70mm-core.stl', 1.4, 1, [(14.4, 1.4), (20.2, 8.6), (40, 8.7), (40, 40)]),
  'peony': ('peony-whole-70mm-core.stl', 1.4, 1, [(13.5, 1.4), (13.5, 3.2), (16.5, 6.4), (24.3, 9.8), (26, 14), (26, 40)]),
  'ranunculus': ('ranunculus-whole-50mm-core.stl', 1.2, 0.93, [(8.5, 1.2), (8.5, 3.4), (10.8, 5.9), (16.3, 11.8), (16.3, 22), (15, 27), (14.4, 30), (14.4, 40)]),
}
add = lambda parts: md.Manifold.batch_boolean(parts, md.OpType.Add)
big = lambda parts: max(parts, key=lambda p: p.volume())
def main(names):
  for name in names:
    src, floor, slim, edge = BLOOMS[name]; m = tm.load_mesh(os.path.join(OUT, src))
    a = md.Manifold(md.Mesh(vert_properties=np.array(m.vertices, 'f'), tri_verts=np.array(m.faces, 'uint32'))).simplify(0.01)
    tool = md.Manifold.revolve(md.CrossSection([[(0, floor)] + edge + [(0, 40)]]), 192); inner, outer = a ^ tool, a - tool
    ins, outs = inner.decompose(), outer.decompose(); heart, rest = big(ins), big(outs)  # a cut-off tip goes back to its petal
    heart, rest = big(add([heart] + [p for p in outs if p is not rest]).decompose()), add([rest] + [p for p in ins if p is not heart])
    heart = heart.scale((slim, slim, 1)); way, room, top = md.CrossSection(), [], heart.bounding_box()[5]
    for z in np.arange(floor, top, DZ):  # everything the heart passes on its way down, plus the gap
      way = (way + heart.slice(z + 0.01) + heart.slice(z + DZ / 2) + heart.slice(z + DZ - 0.01)).simplify(0.01)
      room.append(md.Manifold.extrude(way.offset(GAP, md.JoinType.Round), DZ).translate((0, 0, z)))
    lost = rest.volume(); rest = rest - add(room); rest = big(rest.decompose())
    print(name, 'heart', round(heart.volume()), 'outer', round(rest.volume()), 'cleared', round(lost - rest.volume()), 'mm3, clash', round((heart ^ rest).volume(), 3))
    for p, part in ((heart.translate((0, 0, -floor)), 'heart-core'), (rest, 'outer')):
      o = p.to_mesh(); tm.Trimesh(o.vert_properties[:, :3], o.tri_verts).export(os.path.join(OUT, f'{name}-{part}.stl'))
if __name__ == '__main__': main(sys.argv[1:] or BLOOMS)
