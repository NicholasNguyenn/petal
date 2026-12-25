import assert from 'node:assert/strict';
import {stemFrame,stemShapes,leafPoint,SLIM,KINK,connectorOffset,pinkRoses,LAYER,bodyOf,headShapes} from './model.js';
import {segDist} from './geometry.js';
import {rememberLoose,looseKit} from './settle.js';
const rad=a=>a*Math.PI/180;
for(const kink of [15,30])for(const length of [150,180,255,270]){
 const lean=rad(24),k=rad(kink),bend=45,phi=lean+k+rad(bend),p={socket:{x:0,y:0,z:5},dir:{x:Math.sin(lean),y:0,z:Math.cos(lean)},out:{x:Math.cos(lean),y:0,z:-Math.sin(lean)},head:{x:Math.sin(phi),y:0,z:Math.cos(phi)},top:{x:Math.sin(lean+k),y:0,z:Math.cos(lean+k)},loose:true,slim:true,thin:false,length,kink,bend,lean:24,peg:0};
 const W=stemFrame(p),o=connectorOffset(bend),end=W(o.x,0,length+30+o.z);Object.assign(p,{x:end[0],y:end[1],z:end[2]});const B=stemShapes(p,false,'rose');assert.ok(Math.hypot(...end.map((v,i)=>v-B.end[i]))<1e-8);
 const place=q=>[p.socket.x+p.out.x*q[0]+p.dir.x*q[2],q[1],p.socket.z+p.out.z*q[0]+p.dir.z*q[2]];
 const r=KINK.arc/k;
 for(let step=0;step<=60;step++)for(let j=0;j<48;j++){
  const t=k*step/60,a=j*Math.PI/24,x=r*(1-Math.cos(t))+4*Math.cos(a)*Math.cos(t),y=4*Math.sin(a),z=SLIM.first+KINK.straight+r*Math.sin(t)-4*Math.cos(a)*Math.sin(t),q=place([x,y,z]);
  assert.ok(B.shapes.some(s=>segDist(q,q,s.a,s.b)<=s.r+1e-7),'printed bend tube lies in collision capsules');
 }
 const f=pinkRoses()[0], local=headShapes(f), carried=bodyOf(f,p).shapes.slice(-local.length);
 for(let i=0;i<local.length;i++)for(const end of ['a','b']) { const q=local[i][end],want=[p.x+Math.cos(phi)*q[0]+Math.sin(phi)*q[2],p.y+q[1],p.z-Math.sin(phi)*q[0]+Math.cos(phi)*q[2]];assert.ok(Math.hypot(...want.map((v,j)=>v-carried[i][end][j]))<1e-8,'head collision frame is a rigid kink-plus-connector rotation'); }
 rememberLoose([f],{at:new Map([[f.id,p]]),fillers:[],collisions:[],residual:0});const kit=looseKit([f]),row=kit.rows.find(r=>r.part==='bend');assert.equal(row.geometry.angle,kink);assert.equal(row.qty,1);assert.equal(kit.rows.filter(r=>r.part==='stem').reduce((n,r)=>n+r.qty*r.geometry.length,0),length);assert.match(kit.builds[0].steps[1],/stem bend/);assert.match(kit.builds[0].steps[2],/slim stem/);
 p.collarLeaf=45;p.collarLeafZ=length+30;const E=W(o.x,0,length+30+LAYER+o.z);Object.assign(p,{x:E[0],y:E[1],z:E[2]});const leafy=stemShapes(p,false,'rose');assert.ok(Math.hypot(...E.map((v,i)=>v-leafy.end[i]))<1e-8);
 for(let i=0;i<48;i++)for(const z of [0,LAYER]){
  const a=i*Math.PI/24,t=Math.PI/4;
  for(const [x,y,h] of [[5.5*Math.cos(a),5.5*Math.sin(a),z],...[-1,0,1].map(v=>leafPoint(null,i/47,v,z===0))]){
   const q=W(x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t),p.collarLeafZ+h);
   assert.ok(leafy.leaves.some(s=>segDist(q,q,s.a,s.b)<=s.r+1e-7),'upper leaf follows the bent frame');
  }
 }
}
console.log('ok bent stem frames, tube coverage and printable kit order');

// A routed bend is carried by the same physical rod plan used by the preview and kit.
const {splitRun,stemPlan}=await import('./model.js');
const {poseStem}=await import('./settle.js');
for(const length of [30,120,121.2,149.4,150,239.4,240,270,300]){
 const run=splitRun(length);assert.ok(run.every(n=>n>=30&&n<=120));assert.ok(Math.abs(run.reduce((a,b)=>a+b,0)-length)<1e-8);
}
assert.throws(()=>splitRun(29.9),RangeError);assert.deepEqual(splitRun(0),[]);
for(const bendAt of [114,120,162.6,222])for(const upper of [0,30,75])for(const kink of [15,30]){
 const f=pinkRoses()[0],input={item:f,index:0,x:0,y:0,sx:.2,sy:.1,length:bendAt+upper,bendAt,kink,angle:45,domeRoute:true};
 const p=poseStem(input),plan=stemPlan(p),curve=plan.find(q=>q.piece==='bend'),W=stemFrame(p),body=stemShapes(p,false,'rose');
 assert.equal(curve.start,bendAt);assert.equal(plan.at(-1).end,p.length+30);
 assert.ok(Math.hypot(...body.end.map((v,i)=>v-[p.x,p.y,p.z][i]))<1e-8);
 for(const part of plan.filter(q=>q.piece==='stem'))for(let i=0;i<=20;i++)for(let j=0;j<12;j++){
  const a=j*Math.PI/6,point=W(2.4*Math.cos(a),2.4*Math.sin(a),part.start+4+(part.length-4)*i/20);
  assert.ok(body.shapes.some(q=>segDist(point,point,q.a,q.b)<=q.r+1e-7),'routed rods follow their actual printed plan');
 }
 rememberLoose([f],{at:new Map([[f.id,p]]),fillers:[],collisions:[],residual:0});
 const kit=looseKit([f]);assert.ok(Math.abs(kit.rows.filter(r=>r.part==='stem').reduce((n,r)=>n+r.qty*r.geometry.length,0)-p.length)<1e-8);
 const steps=kit.builds[0].steps,at=steps.findIndex(s=>s.includes('stem bend'));assert.equal(at,plan.findIndex(q=>q.piece==='bend'));
}
console.log('ok variable bend height, printed run coverage and assembly plans');

// A leaf below a routed bend lifts its socket, rather than extending its tilted output.
for(const bendAt of [162.6,222])for(const upper of [0,60]){
 const p=poseStem({item:pinkRoses()[0],index:0,x:0,y:0,sx:.2,sy:.1,angle:45,kink:30,bendAt,length:bendAt+upper,domeRoute:true,collarLeaf:90,collarLeafZ:120});
 const plan=stemPlan(p),bend=plan.find(q=>q.piece==='bend'),end=stemShapes(p,false,'rose').end;
 assert.equal(bend.start,bendAt+LAYER);assert.ok(Math.hypot(end[0]-p.x,end[1]-p.y,end[2]-p.z)<1e-8,'the preview includes a leaf below its bend');
}
