import * as THREE from 'three';
import {WRAPS,normalizeWrap} from './wraps.js';

function paperMap(style) {
  const p=WRAPS[style],c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
  g.fillStyle=p.paper;g.fillRect(0,0,1024,1024);
  let seed=73;const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<11000;i++){g.fillStyle=i%2?'#fff8e813':'#442a160a';g.fillRect(random()*1024,random()*1024,1+random()*3,1);}
  if(style==='newspaper') {
    g.fillStyle='#57584d99';
    for(let col=0;col<3;col++)for(let row=0;row<40;row++){
      const x=30+col*330,y=24+row*24;
      let at=x;while(at<x+285){const w=8+random()*30;g.fillRect(at,y,Math.min(w,x+285-at),7.5);at+=w+4;}
      if(row%19===0)g.fillRect(x,y-9,275,5);
    }
  }
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;return map;
}
// One sheet in three shapes with the same grid: open (the collar round the flowers), and as morph targets the closed
// parcel gathered under its ribbon and the wide flare it passes through while it falls open.
// The open wrap is one clean cone from the tied waist, just wide enough to miss every flower on the way up.
export function wrapCone({radius,height,waist,waistR,clearance}) {
  // It widens only as far up as the widest flowers, then stands straight against them.
  let full=height;for(let y=waist+(height-waist)*.5,most=0;y<=height*1.2;y+=2)if(clearance(y)>most+.5){most=clearance(y);full=y;}
  const rise=y=>1-Math.pow(1-Math.max(0,Math.min(1,(y-waist)/(full-waist))),1.6);
  let rim=radius;
  for(let y=waist+(height-waist)*.2;y<=height*1.2;y+=2)rim=Math.max(rim,waistR+(clearance(y)-waistR)/rise(y));
  return y=>waistR+(rim-waistR)*rise(y);
}
const parcelBody = radius => Math.max(38,Math.min(60,radius));
const FOOT = .2;   // share of the rows below the tied waist, where the paper flares out again and the bouquet stands
function sheet({radius,height,waist,waistR,closedHeight,clearance,reach,cone},{start,end,topLeft,topRight,back=false,layer=0,phase=0}) {
  const n=96,rows=44,uv=[],colors=[],indices=[],shapes={open:[],closed:[],flared:[]},body=parcelBody(radius);
  const parcel=new THREE.SplineCurve([[0,waistR],[.18,.58*body],[.38,.86*body],[.56,body],[.7,.86*body],[.79,.4*body],[.84,7],[.92,16],[1,25]].map(p=>new THREE.Vector2(...p)));
  for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
    const u=i/n,v=j/rows,a=start+(end-start)*u,k=Math.max(0,(v-FOOT)/(1-FOOT)),put=(to,r,y)=>to.push(Math.sin(a)*r,y,Math.cos(a)*r);
    if(v<=FOOT){
      const y=waist*v/FOOT,skirt=Math.pow(1-v/FOOT,1.5),r=Math.max(waistR*(1+.8*skirt)*(1+.07*skirt*Math.sin(a*9+phase)),clearance(y))+layer;
      for(const to of Object.values(shapes))put(to,r,y);
    }else{
      const upper=THREE.MathUtils.smoothstep(k,.05,.9),fold=.09*Math.sin(2*a+.6)+.035*Math.sin(5*a+phase*3);
      const free=Math.pow(Math.abs(2*u-1),6),edge=Math.pow(k,8);
      // Separate diagonal cuts make a real lap at the front, rather than a circular rim.
      const top=height*(back?1+.2*Math.pow(Math.sin(Math.PI*u),.8):THREE.MathUtils.lerp(topLeft,topRight,u)+.05*Math.sin(Math.PI*u)+.03*Math.sin(a*7+phase*3)+.018*Math.sin(a*13+phase));
      const y=waist+(top-waist)*k-height*.05*edge*(.65+.35*Math.sin(a+phase));
      const r=cone(y)*(1+(.2*(fold+.09)+.04*free*k+.05*edge)*upper);
      put(shapes.open,Math.max(r,clearance(y))+radius*upper*.035*(1+Math.sin(a*11+phase))+layer,y);
      const p=parcel.getPoint(k),pinch=THREE.MathUtils.smoothstep(p.x,.45,.84),ruff=THREE.MathUtils.smoothstep(p.x,.86,1);
      put(shapes.closed,p.y*(1+.05*Math.sin(2*a+.6)*(1-pinch)+(.13*pinch+.12*ruff)*Math.sin(a*11+phase))+layer*(1-.5*pinch),waist+(closedHeight-waist)*p.x+3*ruff*Math.sin(a*7+phase*2));
      // Falling open it is a loose cone, still creased where it was gathered, its lip uneven and lower at the front.
      const lip=closedHeight*(.7-.1*Math.cos(a)+.035*Math.sin(3*a+phase*4)+.02*Math.sin(8*a+phase)),crease=.055*Math.sin(a*11+phase)+.03*Math.sin(a*5+phase*2);
      put(shapes.flared,(waistR+(reach-waistR)*Math.pow(k,.95))*(1+(fold*.6+crease)*upper+.05*edge)+layer,waist+(lip-waist)*k);
    }
    uv.push(u*(end-start)/Math.PI,v);
    // A little diffuse occlusion keeps the broad gathers readable.
    const shade=1-.1*THREE.MathUtils.smoothstep(k,.1,.9)*Math.exp(-Math.pow((a-.35)/.3,2))-.16*Math.exp(-Math.pow((v-FOOT)/.07,2));colors.push(shade,shade,shade);
    if(j<rows&&i<n){const q=j*(n+1)+i,b=q+n+1;indices.push(q,q+1,b,q+1,b+1,b);}
  }
  const shaped=positions=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();return g;};
  const geometry=shaped(shapes.open),closed=shaped(shapes.closed),flared=shaped(shapes.flared);
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.morphAttributes.position=[closed.attributes.position,flared.attributes.position];
  geometry.morphAttributes.normal=[closed.attributes.normal,flared.attributes.normal];
  return geometry;
}
function ribbonStrip(points,width,material) {
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),vertices=[],indices=[];
  for(let i=0;i<=36;i++){
    const t=i/36,p=curve.getPoint(t),d=curve.getTangent(t),normal=new THREE.Vector3(-d.y,d.x,0).normalize().multiplyScalar(width/2);
    vertices.push(p.x+normal.x,p.y+normal.y,p.z,p.x-normal.x,p.y-normal.y,p.z);
    if(i<36){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();return new THREE.Mesh(geometry,material);
}
// A bow facing +z about its knot: two loops that can be drawn in, and two loose tails.
function bow(ribbon,size=1) {
  const group=new THREE.Group(),loops=new THREE.Group();
  loops.add(ribbonStrip([[0,0,0],[-8,10,3],[-17,10,2],[-15,1,1],[-7,-1,2],[0,0,0]],3,ribbon),ribbonStrip([[0,0,0],[9,9,2],[18,7,3],[14,-1,1],[6,-1,2],[0,0,0]],3,ribbon));
  const tails=[ribbonStrip([[0,-1,0],[-5,-8,3],[-13,-19,2]],3.2,ribbon),ribbonStrip([[1,-1,0],[8,-8,4],[14,-17,2]],3.2,ribbon)];
  const knot=new THREE.Mesh(new THREE.SphereGeometry(2.5,16,12),ribbon);knot.scale.set(1.15,.8,.7);
  group.add(loops,...tails,knot);group.scale.setScalar(size);group.userData={loops,tails};return group;
}
// The gift's paper. `reach` is how wide the paper falls before it settles round the flowers.
// userData.shape(closed, flared) blends the paper; userData.tie is the parcel's top ribbon, which the scene undoes.
export function createGiftWrap(value,{radius=55,height=120,waist=24,closedHeight=230,clearance=()=>0,reach=radius*1.4,tag=null}={}) {
  const style=normalizeWrap(value),p=WRAPS[style],group=new THREE.Group(),map=paperMap(style);
  map.wrapS=THREE.RepeatWrapping;
  const printed=style==='newspaper',paper={roughness:.95,envMapIntensity:.6,vertexColors:true};
  const front=new THREE.MeshStandardMaterial({...paper,map,side:THREE.FrontSide}),back=new THREE.MeshStandardMaterial({...paper,map:printed?map:null,color:printed?'#ffffff':p.inside,side:THREE.BackSide});
  const waistR=Math.max(radius*.2,clearance(waist)),size={radius,height,waist,waistR,closedHeight,clearance,reach,cone:wrapCone({radius,height,waist,waistR,clearance})},morphs=[];
  for(const spec of [
    {start:.43*Math.PI,end:1.57*Math.PI,back:true},
    {start:-.64*Math.PI,end:.15*Math.PI,topLeft:1.06,topRight:.86,layer:1.2,phase:.4},
    {start:-.25*Math.PI,end:.65*Math.PI,topLeft:.8,topRight:1.06,layer:2.6,phase:1.4},
  ]){
    const geometry=sheet(size,spec);
    for(const material of [front,back]){const m=new THREE.Mesh(geometry,material);m.castShadow=material===front;m.receiveShadow=true;m.frustumCulled=false;morphs.push(m);group.add(m);}
  }
  const ribbon=new THREE.MeshStandardMaterial({color:p.ribbon,roughness:.55,envMapIntensity:.7,side:THREE.DoubleSide});
  const band=(r,wide,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,wide,64,1,true),ribbon);m.position.y=y;m.castShadow=true;return m;};
  const r=waistR+4,low=bow(ribbon,Math.max(.75,Math.min(1.1,radius/55)));low.position.set(0,waist,r+1.4);group.add(band(r,3.6,waist),low);
  const neck=waist+(closedHeight-waist)*.835,tie=new THREE.Group(),loop=band(10.5,4.2,neck),top=bow(ribbon,1.25);
  tie.position.set(0,neck,12);tie.add(top);if(tag){tie.add(tag);top.userData.tails.forEach((m,i)=>{m.rotation.z=i?.75:-.75;});}
  group.add(loop,tie);
  // The tag hangs over the parcel's shoulder on its own cord and rests against the widest part.
  const drop=new THREE.Vector3(0,waist+(closedHeight-waist)*.66-neck,parcelBody(radius)*1.03-4),cord=ribbonStrip([[0,0,2],[0,drop.y*.3,drop.z*.8],[0,drop.y,drop.z]],1.3,ribbon);tie.add(cord);
  group.userData={tie,tag,cord,drop,loop,loops:top.userData.loops,tieHome:tie.position.clone(),neck,shape:(closed,flared)=>{for(const m of morphs){m.morphTargetInfluences[0]=closed;m.morphTargetInfluences[1]=flared;}}};
  tie.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  return group;
}
