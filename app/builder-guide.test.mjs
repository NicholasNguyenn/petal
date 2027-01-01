import assert from 'node:assert/strict';
import {start,pinkRoses,COLORS,SPECIES} from './model.js';
import {canRound} from './dome.js';
import {setFlowerCount,applyPalette,colorBouquet,colorGroups,PALETTES,crownFlowers,supportsCrown} from './builder-guide.js';
const input=start('two daisies and one tulip'),original=JSON.stringify(input),more=setFlowerCount(input,'rose',3);
assert.equal(more.length,6);assert.deepEqual(more.slice(0,3),input);
assert.equal(new Set(more.map(f=>f.id)).size,6);assert.ok(more.slice(3).every(f=>f.species==='rose'));
const less=setFlowerCount(more,'rose',1);assert.deepEqual(less.map(f=>f.id),more.slice(0,4).map(f=>f.id));
assert.equal(setFlowerCount(input,'daisy',2),input,'no-op does not create an undo edit');
for(const count of [-1,1.5,41,NaN])assert.throws(()=>setFlowerCount(input,'rose',count));
assert.throws(()=>setFlowerCount(more,'daisy',40));assert.throws(()=>setFlowerCount(input,'toString',1));
const pink=applyPalette(more,'pink');assert.deepEqual(pink.map(f=>({...f,color:''})),more.map(f=>({...f,color:''})),'palette preserves all geometry and IDs');
const recolored=colorBouquet(more,'yellow','daisy');assert.ok(recolored.filter(f=>f.species==='daisy').every(f=>f.color==='yellow'));assert.equal(recolored.find(f=>f.species==='tulip').color,'pink');
assert.throws(()=>colorBouquet(input,'unknown'));assert.throws(()=>applyPalette(input,'unknown'));
for(const p of PALETTES){assert.deepEqual(Object.keys(p.colors).sort(),Object.keys(SPECIES).sort(),`${p.name} dresses every kind`);assert.ok([...p.swatches,...Object.values(p.colors).flat()].every(c=>Object.hasOwn(COLORS,c)),`${p.name} uses real colors`);}
const mixed=start('three pink roses, two red roses and one tulip'),label=rows=>rows.map(r=>`${r.text} ${r.count}`);
assert.deepEqual(label(colorGroups(mixed)),['All flowers 6','All roses 5','Pink roses 3','Red roses 2','Pink tulip 1']);
const pinks=colorGroups(mixed).find(r=>r.text==='Pink roses').scope,reds=colorBouquet(mixed,'red',pinks);assert.deepEqual(reds.map(f=>f.color),['red','red','red','red','red','pink']);
assert.deepEqual(label(colorGroups(reds,pinks)).slice(2,4),['Red roses 3','Red roses 2'],'flowers being recolored stay a row of their own');assert.deepEqual(label(colorGroups(reds)),['All flowers 6','Red roses 5','Pink tulip 1']);
for(const n of [12,18,24,30]){const roses=start(`${n} peach roses`),crown=crownFlowers(roses);assert.ok(canRound(crown));assert.deepEqual(crown.map(f=>[f.id,f.color]),roses.map(f=>[f.id,f.color]));}
const existing=pinkRoses(12);assert.equal(crownFlowers(existing),existing,'a verified existing crown keeps its exact flowers');
assert.equal(supportsCrown(more),false);assert.throws(()=>crownFlowers(start('three roses')));
assert.equal(JSON.stringify(input),original,'edits never mutate the prior undo state');
console.log('Guided builder: quantities, IDs, limits, palettes, selective colors and verified crown conversion pass.');
