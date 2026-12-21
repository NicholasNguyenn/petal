# Fit the two Meshy tulips: python -I fit_tulips.py <folder with the Meshy downloads>  (writes the fitted STLs there; half cup then gets its keyed socket from scad/tulip-half-joint.scad)
# Open cup: 45 mm wide, well down to a 2 mm floor at the axis with the 5.4 mm slide hole (stamens press onto the peg).
# Half cup: 36 mm wide, solid core so the joint socket (added in OpenSCAD) has material.
import sys
import os
# trimesh, manifold3d, numpy, scipy: set PETAL_MESH_LIB to a folder holding them, or pip install them
sys.path[:0]=[os.environ.get('PETAL_MESH_LIB',r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
W=sys.argv[1]
def load(name,width):
  m=max(tm.load_mesh(W+'/'+name,process=True).split(only_watertight=False),key=lambda b:len(b.faces))
  k=width/max(m.extents[:2]); c=m.bounds.mean(0)
  return md.Manifold(md.Mesh(vert_properties=np.array((m.vertices-[c[0],c[1],m.bounds[0,2]])*k,dtype='f'),tri_verts=np.array(m.faces,dtype='uint32')))
cyl=lambda r,h,z=0: md.Manifold.cylinder(h,r,r,96).translate((0,0,z))
def axis_solid(a,z): return (a.slice(z) ^ md.CrossSection.circle(0.6,24)).area()>0.05
def save(a,name):
  a=max(a.decompose(),key=lambda b:b.volume()); o=a.to_mesh(); t=tm.Trimesh(o.vert_properties[:,:3],o.tri_verts,process=True)
  t.export(W+'/'+name); n=t.face_normals; z=t.triangles_center[:,2]
  over=t.area_faces[(n[:,2]<-0.707)&(z>0.4)].sum()
  print(name,'watertight',t.is_watertight,'extents',t.extents.round(1),'vol',round(t.volume),'~g',round(t.volume*1.24/1000,1),'overhang>45deg mm2',round(over))
  return t
op=load('Meshy_AI_Pink_Petal_Vase_20261221_generate.stl',45)
# solid 2 mm foot disc (Meshy foot is dished underneath), then a well from the 2 mm floor up into the cup for the stamens cap
op=op+cyl(10,2.0)-cyl(5.2,12,2.0)-cyl(2.7,10,-5)-md.Manifold.cylinder(0.5,3.2,2.7,96).translate((0,0,-0.01))
save(op,'tulip-open-45mm.stl')
hf=load('Meshy_AI_Blush_Tulip_Vessel_20261221_generate.stl',36)
cav=next(z for z in np.arange(0.5,30,0.25) if not axis_solid(hf,z)); print('half cup cavity starts at z',cav)
hf=hf+cyl(5.5,12.5,0)
save(hf,'tulip-half-36mm-core.stl')
