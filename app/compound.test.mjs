import assert from 'node:assert/strict';
import {stemPlan,stemShapes,stemFrame,pinkRoses,kinkLength} from './model.js';
import {poseStem,rememberLoose,looseKit} from './settle.js';
import {segDist} from './geometry.js';
const rad=a=>a*Math.PI/180;
for(const kink of [45,60])for(const upper of [0,30,90])for(const lean of [0,12]){
 const item=pinkRoses()[0],p=poseStem({item,index:0,x:0,y:0,sx:Math.tan(rad(lean)),sy:0,az:0,kink,angle:0,domeRoute:true,bendAt:255,length:255+upper}),plan=stemPlan(p),caps=stemShapes(p,false,'rose').shapes;
 assert.equal(plan.filter(q=>q.piece==='bend').length,2);assert.ok(plan.filter(q=>q.piece==='bend').every(q=>q.angle>0&&q.angle<=30));assert.equal(plan.at(-1).end,p.length+kinkLength(kink));
 let origin=[0,0,p.socket.z],angle=rad(lean);
 const world=([x,y,z])=>[origin[0]+x*Math.cos(angle)+z*Math.sin(angle),y,origin[2]-x*Math.sin(angle)+z*Math.cos(angle)];
 const inside=q=>assert.ok(caps.some(c=>segDist(q,q,c.a,c.b)<=c.r+1e-6),'each real printed bend/rod surface stays inside its collision capsules');
 for(const piece of plan){
  if(piece.piece==='stem'){
   for(let z=4;z<=piece.length;z+=3)for(let a=0;a<2*Math.PI;a+=Math.PI/8)inside(world([2.4*Math.cos(a),2.4*Math.sin(a),z]));
   origin=world([0,0,piece.length]);
  }else if(piece.piece==='bend'){
   const k=rad(piece.angle),r=20/k;
   for(let j=0;j<=40;j++)for(let a=0;a<2*Math.PI;a+=Math.PI/8){const t=k*j/40;inside(world([r*(1-Math.cos(t))+4*Math.cos(a)*Math.cos(t),4*Math.sin(a),10+r*Math.sin(t)-4*Math.cos(a)*Math.sin(t)]));}
   origin=world([r*(1-Math.cos(k)),0,10+r*Math.sin(k)]);angle+=k;
  }
 }
 assert.ok(Math.hypot(origin[0]-p.x,origin[1]-p.y,origin[2]-p.z)<1e-7,'assembled printed endpoint matches preview');
 assert.ok(Math.abs(Math.cos(angle)-p.top.z)<1e-8);
 rememberLoose([item],{at:new Map([[item.id,p]]),fillers:[],residual:0,collisions:[]});const kit=looseKit([item]);assert.equal(kit.rows.filter(r=>r.part==='bend').reduce((n,r)=>n+r.qty,0),2);
}
console.log('ok compound bends: actual printed surfaces, endpoints, directions and kit quantities');

// A leaf may introduce a new rod cut, provided both neighboring pieces can hold their sockets.
for(const kink of [30,45,60])for(const leafZ of [252,258,300+30*Math.ceil(kink/30)+45]){
 const p=poseStem({item:pinkRoses()[0],index:0,x:0,y:0,sx:0,sy:0,az:0,kink,angle:0,bendAt:300,length:390,domeRoute:true,collarLeaf:25,collarLeafZ:leafZ});
 const plan=stemPlan(p);assert.equal(plan.filter(q=>q.piece==='leaf').length,1);assert.ok(plan.filter(q=>q.piece==='stem').every(q=>q.length>=30&&q.length<=120));
 let x=0,z=p.socket.z,t=0;
 for(const q of plan){if(q.piece==='bend'){const a=rad(q.angle),r=20/a,u=r*(1-Math.cos(a)),v=10+r*Math.sin(a);x+=u*Math.cos(t)+v*Math.sin(t);z+=-u*Math.sin(t)+v*Math.cos(t);t+=a;}else{const len=q.piece==='leaf'?2:q.length;x+=len*Math.sin(t);z+=len*Math.cos(t);}}
 assert.ok(Math.hypot(x-p.x,z-p.z)<1e-7,'new leaf cuts preserve the actual assembled endpoint');
 assert.ok(Math.hypot(...stemShapes(p,false,'rose').end.map((v,i)=>v-[p.x,p.y,p.z][i]))<1e-7);
}
console.log('ok leaf positions create printable cuts before or after compound bends');
