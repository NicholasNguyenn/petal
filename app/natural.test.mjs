import assert from 'node:assert/strict';
import {naturalRoses,pinkRoses,bodyOf,stemShapes} from './model.js';
import {roundedArrangement,canRound} from './dome.js';
import {overlap} from './geometry.js';
import {vaseContact,rememberLoose,looseKit} from './settle.js';
const f=naturalRoses(),classic=pinkRoses(30),r=roundedArrangement(f),earlier=roundedArrangement(classic),counts=key=>f.reduce((m,q)=>(m[q[key]]=(m[q[key]]||0)+1,m),{});
assert.deepEqual(counts('stage'),{half:15,open:13,bud:2});assert.deepEqual(counts('color'),{pink:19,blush:8,berry:3});assert.equal(classic.filter(f=>f.stage==='bud').length,18);
assert.ok(canRound(f)&&canRound(classic));assert.equal(r.vase.profile.at(-1)[1],245);
assert.ok(r.fillers.some(p=>p.kind==='sprig'));
const all=[...classic.map(item=>({item,p:earlier.at.get(item.id)})),...earlier.fillers.map(p=>({item:{kind:p.kind},p}))],B=all.map(({item,p})=>bodyOf(item,p));
for(let i=0;i<B.length;i++){assert.ok(!vaseContact(B[i],earlier.vase),'earlier comparison keeps its checked vase clearance');for(let j=0;j<i;j++)assert.ok(overlap(B[i],B[j])<1e-6,'earlier comparison remains collision-free');}
const leafy={...r,fillers:r.fillers.map((p,i)=>({...p,kind:'foliage',thin:false,foliageLeaves:[[39-6*i,16,17,0]]}))},kit=looseKit(f,leafy);assert.equal(new Set(kit.rows.filter(q=>q.part==='foliage').map(q=>q.name)).size,2,'distinct foliage pieces have distinct build labels');assert.notEqual(kit.builds.at(-1).steps.at(-1),kit.builds.at(-2).steps.at(-1));
console.log('ok natural rose mix, grouped palette, fillers and preserved comparison');
