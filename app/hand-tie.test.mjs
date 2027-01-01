import assert from 'node:assert/strict';
import {start,pinkRoses,stemShapes,stemPlan,bodyOf} from './model.js';
import {overlap} from './geometry.js';
import {readyMade} from './ready-made.js';
import {settle,moreSprigs,withSprigs} from './settle.js';
import {roundedArrangement} from './dome.js';
import {handTieArrangement} from './hand-tie.js';
const vec=p=>[p.x,p.y,p.z],distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
for(const flowers of [start('one daisy and one tulip and one lavender'),pinkRoses(12)]){
 const base=flowers.length===12?roundedArrangement(flowers):settle(flowers),before=JSON.stringify([...base.at]),r=handTieArrangement(flowers,base);
 assert.equal(JSON.stringify([...base.at]),before,'base vase poses remain untouched');assert.equal(handTieArrangement(flowers,base),r,'repeated presentation switches reuse poses');
 const fresh=handTieArrangement(flowers,{...base});assert.deepEqual(fresh,r,'deterministic gathering');
 const entries=[...flowers.map(f=>[f,base.at.get(f.id),r.at.get(f.id)]),...base.fillers.map(p=>[p,p,r.fillers.find(q=>q.peg===p.peg)])];
 for(const [item,old,p]of entries){
  assert.ok(p,'all flowers and fillers retained');assert.deepEqual(vec(p),vec(old),'crown head mounts stay fixed');
  assert.ok(distance(stemShapes(p,true,item.kind||item.species).end,vec(p))<1e-6,'printed rigid stem still ends at its flower mount');
  if(!p.thin)assert.deepEqual(stemPlan(p),stemPlan(old),'same printable lengths, bends and joints');
  const t=(r.handTied.height-p.socket.z)/p.dir.z;
  assert.ok(distance(vec(p.tie),vec(p.socket).map((x,i)=>x+vec(p.dir)[i]*t))<1e-6,'shaft passes through its assigned grip point');
  assert.ok(Math.abs(Math.hypot(...vec(p.top||p.dir))-1)<1e-6,'orientation remains a unit vector');
 }
 const poses=entries.map(e=>e[2]);for(let i=0;i<poses.length;i++)for(let j=0;j<i;j++)assert.ok(distance(vec(poses[i].tie),vec(poses[j].tie))>=8.5-1e-6,'grip points leave space for printed shafts');
 assert.ok(r.collisions.every(c=>c.depth>.05),'remaining predicted contacts are reported honestly');
}
// Extra baby's breath leaves the tied bunch as it was, and only sprigs that touch nothing stay in it.
{const {flowers,layout}=readyMade('lilac-meadow');layout.more=moreSprigs(flowers,layout);
 const plain=handTieArrangement(flowers,layout),full=handTieArrangement(flowers,withSprigs(layout,'more')),extra=full.fillers.slice(plain.fillers.length);
 assert.deepEqual(full.at,plain.at);assert.deepEqual(full.collisions,plain.collisions);assert.ok(extra.length>=3,`${extra.length} of ${layout.more.length} extra sprigs fit the tied bunch`);
 const bodies=[...flowers.map(f=>bodyOf(f,full.at.get(f.id))),...full.fillers.map(p=>bodyOf(p,p))];
 for(let i=bodies.length-extra.length;i<bodies.length;i++)for(let j=0;j<i;j++)assert.equal(overlap(bodies[i],bodies[j])>1e-9,false);}
assert.deepEqual(handTieArrangement([],{at:new Map(),fillers:[]}),{at:new Map(),fillers:[]});
console.log('Hand-tied poses: deterministic compact grip, unchanged crown/printed parts, exact rigid endpoints, vase isolation and truthful contacts pass.');
