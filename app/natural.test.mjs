import assert from 'node:assert/strict';
import {naturalRoses,pinkRoses,bodyOf,stemShapes} from './model.js';
import {roundedArrangement,canRound} from './dome.js';
import {overlap} from './geometry.js';
import {vaseContact,rememberLoose,looseKit} from './settle.js';
const f=naturalRoses(),classic=pinkRoses(30),r=roundedArrangement(f),earlier=roundedArrangement(classic),counts=key=>f.reduce((m,q)=>(m[q[key]]=(m[q[key]]||0)+1,m),{});
assert.deepEqual(counts('stage'),{half:12,open:12,bud:6});assert.deepEqual(counts('color'),{pink:19,blush:8,berry:3});assert.equal(classic.filter(f=>f.stage==='bud').length,18);
assert.ok(canRound(f)&&canRound(classic));const neck=v=>Math.min(...v.profile.filter(([,z])=>z>200).map(([r])=>r))-v.wall;
assert.ok(neck(r.vase)<.75*neck(earlier.vase),'a substantially tighter neck with all30roses retained');assert.equal(r.vase.profile.at(-1)[1],245);
assert.equal(r.fillers.filter(p=>p.kind==='sprig').length,4);assert.ok(r.fillers.filter(p=>p.kind==='foliage').length>=2);
const all=[...classic.map(item=>({item,p:earlier.at.get(item.id)})),...earlier.fillers.map(p=>({item:{kind:p.kind},p}))],B=all.map(({item,p})=>bodyOf(item,p));
for(let i=0;i<B.length;i++){assert.ok(!vaseContact(B[i],earlier.vase),'earlier comparison keeps its checked vase clearance');for(let j=0;j<i;j++)assert.ok(overlap(B[i],B[j])<1e-6,'earlier comparison remains collision-free');}
rememberLoose(f,r);const kit=looseKit(f);assert.equal(new Set(kit.rows.filter(q=>q.part==='foliage').map(q=>q.name)).size,2,'distinct foliage pieces have distinct build labels');assert.notEqual(kit.builds.at(-1).steps.at(-1),kit.builds.at(-2).steps.at(-1));
console.log('ok natural rose mix, grouped palette, tighter neck, fillers and preserved comparison');
