import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LAVENDER,lavenderFlorets,DAISY_CENTER,stemShapes,design} from './model.js';
import {segDist} from './geometry.js';
const scad=readFileSync(new URL('../scad/parts.scad',import.meta.url),'utf8');
for(const [key,value]of Object.entries(LAVENDER)){
 const name=key==='topScale'?'TOP_SCALE':key.toUpperCase();
 assert.equal(Number(scad.match(new RegExp(`^LAVENDER_${name} = ([0-9.]+);`,'m'))[1]),value,`shared lavender ${name}`);
}
for(const [key,name]of [['diameter','D'],['height','H'],['foot','FOOT'],['roofD','ROOF_D']])assert.equal(Number(scad.match(new RegExp(`^DAISY_${name} = ([0-9.]+);`,'m'))[1]),DAISY_CENTER[key]);
for(const length of [60,165,240,300])for(const bend of [0,20,35]){
 const p={thin:true,loose:true,len:length,length,bend,dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},socket:{x:0,y:0,z:0}},shapes=stemShapes(p,false,'lavender').shapes,b=bend*Math.PI/180;
 const buds=lavenderFlorets(length);assert.equal(buds.length,LAVENDER.nodes*3+1);
 assert.ok(Math.max(...buds.slice(0,3).map(q=>Math.abs(q.x)+q.rx))>Math.max(...buds.slice(-4).map(q=>Math.abs(q.x)+q.rx)),'spike tapers');
 for(const q of buds)for(const [depth,scale]of [[0,1],[LAVENDER.thick,LAVENDER.topScale]])for(let k=0;k<20;k++){
  const a=k*Math.PI/10,turn=q.angle*Math.PI/180,dx=q.rx*Math.cos(a)*scale,dz=q.ry*Math.sin(a)*scale;
  const across=q.x+dx*Math.cos(turn)-dz*Math.sin(turn),along=dx*Math.sin(turn)+dz*Math.cos(turn),arc=b*q.s/length;
  const x=(b?length/b*(1-Math.cos(arc)):0)+across*Math.cos(arc)+along*Math.sin(arc),z=(b?length/b*Math.sin(arc):q.s)-across*Math.sin(arc)+along*Math.cos(arc),point=[x,-depth,z];
  assert.ok(shapes.some(s=>segDist(point,point,s.a,s.b)<=s.r+1e-8),`lavender ${length}/${bend} collision bounds hold printed floret`);
 }
}
for(const stage of ['open','half','bud'])for(const mm of [40,55,110]){
 const flower={species:'daisy',stage,width:1,mm,form:0},head=design(flower).find(p=>p.role==='bloom');
 assert.ok(head.tiers.every(t=>t.flat&&t.petal.curl>0),'daisy cupping remains bed-backed');
 assert.ok(head.tiers.every(t=>t.n<=12),'rays keep a distinct outline');
}
console.log('Floral profiles: print constants, tapered whorls, curved-stem collision containment and supported daisy cupping pass.');

for(const stage of ['half','bud'])for(const form of [0,2]){
 const head=mm=>design({species:'tulip',stage,form,width:1,mm}).find(p=>p.role==='bloom');
 assert.ok(head(110).tiers.every((t,i)=>t.petal.curl<head(45).tiers[i].petal.curl),'large closed cups ease their inward curl');
 assert.equal(head(110).core[2][0],11,'large tulip roots have an inner shoulder');
}

const roofTop=6.39+(5.6-DAISY_CENTER.roofD)/2+.01;
const roofWall=DAISY_CENTER.foot+DAISY_CENTER.height*Math.sqrt(1-(DAISY_CENTER.roofD/DAISY_CENTER.diameter)**2)-roofTop;
assert.ok(roofWall>=1.2,'daisy socket ceiling retains at least 1.2 mm of material');

// Inspect the actual preview mesh: the narrow face belongs above the print bed.
// A cylinder's native +Y top must face -Y in the flat flower's drawing frame.
globalThis.matchMedia=()=>({matches:true});
const {buildFlower}=await import('./garden.js');
const pose={x:0,y:0,z:183,socket:{x:0,y:0,z:0},dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},bend:0,loose:true,thin:true,len:180,length:180};
const spike=buildFlower({id:1,species:'lavender',color:'lavender'},pose,0);spike.updateMatrixWorld(true);
const meshes=[];spike.traverse(o=>{if(o.geometry?.parameters?.radiusTop===LAVENDER.topScale)meshes.push(o);});
const florets=lavenderFlorets(180);assert.equal(meshes.length,florets.length);
for(let i=0;i<meshes.length;i++){
 const m=meshes[i],q=florets[i],position=m.geometry.attributes.position,values=[[],[]],a=-q.angle*Math.PI/180;
 for(let j=0;j<position.count;j++){
  const point=m.position.clone().set(position.getX(j),position.getY(j),position.getZ(j)).applyMatrix4(m.matrixWorld);
  const dx=point.x-q.x,dz=point.z-q.s,r=Math.hypot((dx*Math.cos(a)-dz*Math.sin(a))/q.rx,(dx*Math.sin(a)+dz*Math.cos(a))/q.ry);
  if(Math.abs(point.y)<1e-6)values[0].push(r);if(Math.abs(point.y+LAVENDER.thick)<1e-6)values[1].push(r);
 }
 assert.ok(Math.abs(Math.max(...values[0])-1)<1e-6,'printed floret has its wide face on the bed');
 assert.ok(Math.abs(Math.max(...values[1])-LAVENDER.topScale)<1e-6,'preview and print share the narrow raised face');
}
const daisy=buildFlower({id:2,species:'daisy',stage:'open',width:1,mm:55,form:0,color:'white'},{...pose,thin:false,slim:true,collarLeaf:0,collarLeafZ:120},0);
let ray;daisy.traverse(o=>{if(!ray&&o.userData.petal)ray=o;});
const v=26*13+6,n=27*13;
assert.ok(Math.abs(ray.geometry.attributes.position.getZ(v)-(1.9+.075*29))<1e-6,'preview ray includes the printed lengthwise rise');
assert.ok(Math.abs(ray.geometry.attributes.position.getZ(v+n))<1e-8,'preview ray underside lies on the print bed');
console.log('Actual preview mesh matches the printed floret taper and bed-backed daisy rays.');

const legacy={species:'tulip',mm:80,width:1,form:0};
assert.deepEqual(design(legacy),design({...legacy,stage:'open'}),'omitted legacy stage still means open');
