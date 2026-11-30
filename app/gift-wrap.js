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
function sheet(radius,height,start,end,phase) {
  const n=80,rows=28,positions=[],uv=[],indices=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
    const u=i/n,v=j/rows,a=start+(end-start)*u;
    const upper=THREE.MathUtils.smoothstep(v,.14,.9);
    // Broad shared folds keep the overlapping sheets from cutting through each other.
    const fold=.23*Math.sin(2*a+.55)-.18*Math.exp(-Math.pow((a-.3)/.62,2));
    const curl=Math.pow(v,12),corner=(1+Math.cos(u*Math.PI*2))*.5;
    const angle=a+.035*Math.sin(2*a+.55)*upper;
    const r=radius*(.12+.88*Math.pow(v,.9))*(1+fold*upper+.09*curl*Math.sin(2*a+.8)+.065*Math.pow(v,6)*Math.pow(Math.abs(2*u-1),3));
    const top=height*(.5+.25*(1-Math.cos(a))+.04*Math.sin(2*a+.4));
    const y=(v<=.16?height*v:height*.16+(top-height*.16)*(v-.16)/.84)+height*.1*corner*Math.pow(v,8)-height*.035*curl*Math.sin(2*a+.8)-height*.035*Math.pow(v,8)*Math.sin(3*a+phase);
    positions.push(Math.sin(angle)*r,y,Math.cos(angle)*r);uv.push(u,v);
    if(j<rows&&i<n){const k=j*(n+1)+i,b=k+n+1;indices.push(k,k+1,b,k+1,b+1,b);}
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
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
export function createGiftWrap(value,{radius=55,height=120}={}) {
  const style=normalizeWrap(value),p=WRAPS[style],group=new THREE.Group(),map=paperMap(style);
  const outer=new THREE.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.18,roughness:.98,envMapIntensity:.7,side:THREE.FrontSide,flatShading:false});
  const inner=new THREE.MeshStandardMaterial({map:style==='newspaper'?map:null,color:style==='newspaper'?'#ffffff':p.inside,emissiveMap:style==='newspaper'?map:null,emissive:style==='newspaper'?'#ffffff':p.inside,emissiveIntensity:.16,roughness:1,envMapIntensity:.6,side:THREE.BackSide,flatShading:false});
  for(const [start,end,phase,scale] of [[.43*Math.PI,1.57*Math.PI,.5,1],[-.62*Math.PI,.13*Math.PI,1.1,1.045],[-.12*Math.PI,.64*Math.PI,2.3,1.09]]){
    const geometry=sheet(radius*scale,height,start,end,phase);
    group.add(new THREE.Mesh(geometry,outer),new THREE.Mesh(geometry,inner));
  }
  const ribbon=new THREE.MeshStandardMaterial({color:p.ribbon,roughness:.7,envMapIntensity:.45,side:THREE.DoubleSide});
  const waist=height*.16,r=radius*.30;
  const band=new THREE.Mesh(new THREE.CylinderGeometry(r,r,3.4,64,1,true),ribbon);band.position.y=waist;group.add(band);
  const bow=new THREE.Group();bow.position.set(0,waist,r+1.8);const s=Math.max(.65,Math.min(1.1,radius/55));bow.scale.setScalar(s);
  bow.add(ribbonStrip([[0,0,0],[-8,10,3],[-17,10,2],[-15,1,1],[-7,-1,2],[0,0,0]],2.6,ribbon));
  bow.add(ribbonStrip([[0,0,0],[9,9,2],[18,7,3],[14,-1,1],[6,-1,2],[0,0,0]],2.6,ribbon));
  bow.add(ribbonStrip([[0,-1,0],[-3,-9,3],[-8,-20,2]],3.1,ribbon),ribbonStrip([[1,-1,0],[6,-9,4],[8,-17,2]],3.1,ribbon));
  const knot=new THREE.Mesh(new THREE.SphereGeometry(2.5,12,8),ribbon);knot.scale.set(1.15,.8,.7);bow.add(knot);group.add(bow);
  return group;
}
