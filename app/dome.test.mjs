import assert from 'node:assert/strict';
import {readRequest,pinkRoses,naturalRoses,bodyOf,stemPlan,stemShapes,SLIM,headShapes,kinkLength} from './model.js';
import {overlap,segDist} from './geometry.js';
import {vaseContact,rememberLoose,looseKit,packLayout} from './settle.js';
import {roundedArrangement,canRound,canStandTall,tallArrangement,tallVase} from './dome.js';
import {normalizeGift} from './gift-data.js';
import {roundedPresets} from './dome-presets.js';
import {domeMetrics} from './silhouette.js';
// 12, 18 and 24 roses settle like any bouquet (solve-ready-made.mjs); the 30-rose crown is an older routed one with bent
// stems. The settled ones turn their blooms toward the viewer, so they may stray further from the dome's own facing.
for(const n of [12,18,24,30]){
 const routed=n===30;
 const f=n===30?naturalRoses():pinkRoses(n),r=roundedArrangement(f),ps=f.map(f=>r.at.get(f.id)),world=[...f.map((item,i)=>({item,p:ps[i]})),...r.fillers.map(p=>({item:{kind:p.kind},p}))],bodies=world.map(({item,p})=>bodyOf(item,p));
 assert.deepEqual(roundedArrangement(f),r,'deterministic rounded layout');
 assert.equal(ps.length,n);if(routed)assert.equal(r.fillers.filter(p=>p.kind==='sprig').length,4);
 for(const [i,{item,p}]of world.entries()){
  for(const shape of bodies[i].shapes)assert.ok([...shape.a,...shape.b,shape.r].every(Number.isFinite),'finite printed-part coordinates');
  assert.ok(!(vaseContact({...bodies[i],vase:r.vase})?.depth>=1e-6),`vase clearance ${n}/${i}`);
  for(let j=0;j<i;j++)assert.ok(overlap(bodies[i],bodies[j])<1e-6,`pair clearance ${n}/${i}/${j}: ${overlap(bodies[i],bodies[j])}`);
  const end=stemShapes(p,false,item.kind||item.species).end;assert.ok(Math.hypot(end[0]-p.x,end[1]-p.y,end[2]-p.z)<1e-7,`preview and printed stem endpoint ${n}/${i}: ${Math.hypot(end[0]-p.x,end[1]-p.y,end[2]-p.z)}`);
  assert.ok(p.head.z<=p.top.z+1e-8,'head never bends back upward');
  if(p.slim){const plan=stemPlan(p);assert.ok(plan.filter(q=>q.piece==='stem').every(q=>q.length>=30&&q.length<=120));assert.ok(Math.abs(plan.at(-1).end-p.length-kinkLength(p.kink)-(p.collarLeaf===undefined?0:2))<1e-7);}
 }
 const heads=f.map((item,i)=>bodies[i].shapes.slice(-headShapes(item).length));
 for(let i=0;i<n;i++){const leaves=stemShapes(ps[i],true,'rose').leaves||[];assert.ok(leaves.every(a=>heads[i].every(b=>segDist(a.a,a.b,b.a,b.b)>=a.r+b.r-1e-7)),'leaf clears its own flower');}
 if(r.dome)for(const cap of [...heads.flat(),...r.fillers.filter(p=>p.kind==='sprig').flatMap(p=>bodyOf({kind:'sprig'},p).shapes.slice(6))])for(const point of[cap.a,cap.b]){const d=point.map((v,i)=>(v-r.dome.c[i])/(i===2?r.dome.stretch:1));assert.ok(Math.hypot(...d)+cap.r<=r.dome.r+1e-5,'printed blooms and white florets remain inside the crown envelope');}
 const tops=heads.map(a=>Math.max(...a.flatMap(q=>[q.a[2]+q.r,q.b[2]+q.r]))),top=Math.max(...tops);
 for(let i=0;i<n;i++){if(tops[i]>top-1)assert.ok(ps[i].head.z>=Math.cos(Math.PI/(routed?6:4)),'tallest printed blooms face up');if(ps[i].head.z<Math.cos(Math.PI/4))assert.ok(tops[i]<top-5,'tilted blooms remain below the crown');}
 const m=domeMetrics(f,r);console.log(n,JSON.stringify({...m,leaves:ps.filter(p=>p.collarLeaf!==undefined).length,foliage:r.fillers.filter(p=>p.kind==='foliage').length}));
 assert.ok(m.fill>=.74&&m.fill<=.825,'rounded silhouette fill (0.825 max since 2026-11-17, user-approved for the 245 mm vase)');assert.ok(m.shoulder>=.62&&m.shoulder<=.78,'rounded shoulders');assert.ok(m.aspect>=1.3&&m.aspect<=1.8,'crown proportions');assert.ok(m.rank<(routed?-.85:-.7));assert.ok(m.meanAim<(routed?20:40)&&m.maxAim<(routed?40:55));assert.ok(m.gap<6,'dense blooms');assert.ok(m.touching>=n/3,'at least a third nearly touch');
 rememberLoose(f,r);const kit=looseKit(f),vase=kit.rows.find(q=>q.part==='vase');assert.deepEqual(vase.geometry.profile,r.vase.profile);assert.equal(kit.builds.length,world.length);assert.equal(kit.rows.some(q=>q.part==='bend'),routed);
 const renamed=f.map((f,i)=>({...f,id:100+i,color:'cream'}));assert.ok(canRound(renamed));assert.equal(roundedArrangement(renamed).at.size,n);assert.ok(!canRound(f.map((q,i)=>i? q:{...q,mm:q.mm+1})));
}
// Vase contact uses each vase's own rim: a part touching a 200 mm vase's wall at 150 mm is a contact (it used to be
// skipped above the default 105 mm rim).
{const tall=roundedPresets['12'].vase,[r]=tall.profile.find(([,z])=>z>=140),probe={shapes:[{a:[r-2,0,150],b:[r+3,0,150],r:1}]};
 assert.ok(tall.profile.at(-1)[1]>150&&vaseContact(probe,tall),'contact above 105 mm on a tall vase');}
// Any bouquet, lavender too, stands in the tall vase: a mix settles live there, its lowest heads resting just above the 245 mm rim, and a
// gift keeps it tall with its stems. A rose set keeps its verified crown.
{const f=readRequest('three roses, four daisies, two tulips',[]).flowers,r=tallArrangement(f),rim=r.vase.profile.at(-1)[1];
 assert.equal(r.vase,tallVase(f));assert.equal(rim,245);assert.ok(r.residual<=0.1,`tall mix clears (${r.residual})`);
 assert.ok(f.every(x=>r.at.get(x.id).z>rim+10),'heads stand above the tall rim');
 const g=normalizeGift({v:1,flowers:f,loose:true,rounded:true,stems:packLayout(f,r)});assert.ok(g.rounded&&g.stems,'a tall gift keeps its stems');
 {const l=readRequest('one rose and two lavender',[]).flowers,t=tallArrangement(l);
  assert.ok(canStandTall(l)&&t.residual<=0.1&&l.every(x=>t.at.get(x.id).z>rim+10),'lavender spikes stand above the tall rim');}
 assert.equal(tallArrangement(pinkRoses(12)).layout,'rounded');}
// Thick mixes and odd rose counts clear too, in the wide-necked vase past 24 stems (the 30-rose crown's vase jams them).
for(const [q,most] of [['20 roses, 6 tulips, 6 daisies and 4 lavender',.05],['28 roses',.05],['15 roses',.05]]){const f=readRequest(q,[]).flowers,r=tallArrangement(f);assert.ok(r.residual<=most,`${q} clears the tall vase (${r.residual})`);}
console.log('ok rounded rose presets, density, silhouette, printable routes and the tall vase for any bouquet');
