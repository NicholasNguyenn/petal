# Fit the Meshy daisy petal ring to Petal's joint: flat-bottom relief, 2.6 mm hub, 5.4 mm slide hole,
# 0.6 mm pocket (17.6 mm) for the yellow centre so its foot sits at z = 2.0 (6 mm of peg left).
import sys
import os
# trimesh, manifold3d, numpy, scipy: set PETAL_MESH_LIB to a folder holding them, or pip install them
sys.path[:0]=[os.environ.get('PETAL_MESH_LIB',r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
src,dst=sys.argv[1],sys.argv[2]; D=float(sys.argv[3]) if len(sys.argv)>3 else 55.0
CUT=3.35*D/55; HUB_R,HUB_H,POCKET_Z,POCKET_R,SLIDE_D=11.5,2.6,2.0,8.8,5.4
m=max(tm.load_mesh(src,process=True).split(only_watertight=False),key=lambda b:len(b.faces))
k=D/m.extents[:2].max(); c=m.bounds.mean(0)
a=md.Manifold(md.Mesh(vert_properties=np.array((m.vertices-[c[0],c[1],m.bounds[0,2]])*k,dtype='f'),tri_verts=np.array(m.faces,dtype='uint32')))
t=a.translate((0,0,-CUT)).trim_by_plane((0,0,1),0)
top=t.bounding_box()[5]
# Height-field fill: under every point of the surface, solid down to the bed, so no overhangs.
fill=t
for z in np.arange(0.2,top,0.2):
  above=t.trim_by_plane((0,0,1),z).project()
  fill=fill+md.Manifold.extrude(above,z)
cyl=lambda r,h,z=0: md.Manifold.cylinder(h,r,r,96).translate((0,0,z))
part=fill+cyl(HUB_R,HUB_H)
part=part-cyl(SLIDE_D/2,20,-5)-md.Manifold.cylinder(0.5,SLIDE_D/2+0.5,SLIDE_D/2,96).translate((0,0,-0.01))
part=part-cyl(POCKET_R,60,POCKET_Z)
bodies=part.decompose(); part=max(bodies,key=lambda b:b.volume())
out=part.to_mesh(); r=tm.Trimesh(out.vert_properties[:,:3],out.tri_verts,process=True)
r.export(dst)
print('bodies',len(bodies),'watertight',r.is_watertight,'faces',len(r.faces),'extents',r.extents.round(2),'volume mm3',round(r.volume,1),'~grams PLA',round(r.volume*1.24/1000,1))
