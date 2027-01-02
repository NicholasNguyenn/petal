import assert from 'node:assert/strict';
import {start,pinkRoses,COLORS,SPECIES} from './model.js';
import {canRound} from './dome.js';
import {setFlowerCount,applyPalette,colorBouquet,colorGroups,mixBouquet,sentenceOf,SIZES,sizeOf,PALETTES,crownFlowers,supportsCrown} from './builder-guide.js';
const input=start('two daisies and one tulip'),original=JSON.stringify(input),more=setFlowerCount(input,'rose',3);
assert.equal(more.length,6);assert.deepEqual(more.slice(0,3),input);
assert.equal(new Set(more.map(f=>f.id)).size,6);assert.ok(more.slice(3).every(f=>f.species==='rose'));
const less=setFlowerCount(more,'rose',1);assert.deepEqual(less.map(f=>f.id),more.slice(0,4).map(f=>f.id));
assert.equal(setFlowerCount(input,'daisy',2),input,'no-op does not create an undo edit');
for(const count of [-1,1.5,41,NaN])assert.throws(()=>setFlowerCount(input,'rose',count));
assert.throws(()=>setFlowerCount(more,'daisy',40));assert.throws(()=>setFlowerCount(input,'toString',1));
assert.deepEqual(setFlowerCount(start('two pink roses and one yellow rose'),'rose',7).map(f=>f.color),['pink','pink','yellow','pink','pink','yellow','pink'],'more of a kind come in its colors');
const pink=applyPalette(more,'pink');assert.deepEqual(pink.map(f=>({...f,color:''})),more.map(f=>({...f,color:''})),'palette preserves all geometry and IDs');
const recolored=colorBouquet(more,'yellow','daisy');assert.ok(recolored.filter(f=>f.species==='daisy').every(f=>f.color==='yellow'));assert.equal(recolored.find(f=>f.species==='tulip').color,'pink');
assert.throws(()=>colorBouquet(input,'unknown'));assert.throws(()=>applyPalette(input,'unknown'));
for(const p of PALETTES){assert.ok(Object.keys(SPECIES).every(s=>p.colors[s]?.length),`${p.name} dresses every kind`);assert.ok([...p.swatches,...Object.values(p.colors).flat()].every(c=>Object.hasOwn(COLORS,c)),`${p.name} uses real colors`);}
const mixed=start('three pink roses, two red roses and one tulip'),label=rows=>rows.map(r=>`${r.text} ${r.count}`);
assert.deepEqual(label(colorGroups(mixed)),['All flowers 6','All roses 5','Pink roses 3','Red roses 2','Pink tulip 1']);
const pinks=colorGroups(mixed).find(r=>r.text==='Pink roses').scope,reds=colorBouquet(mixed,'red',pinks);assert.deepEqual(reds.map(f=>f.color),['red','red','red','red','red','pink']);
assert.deepEqual(label(colorGroups(reds,pinks)).slice(2,4),['Red roses 3','Red roses 2'],'flowers being recolored stay a row of their own');assert.deepEqual(label(colorGroups(reds)),['All flowers 6','Red roses 5','Pink tulip 1']);
for(const n of [12,18,24,30]){const roses=start(`${n} peach roses`),crown=crownFlowers(roses);assert.ok(canRound(crown));assert.deepEqual(crown.map(f=>[f.id,f.color]),roses.map(f=>[f.id,f.color]));}
const existing=pinkRoses(12);assert.equal(crownFlowers(existing),existing,'a verified existing crown keeps its exact flowers');
assert.equal(supportsCrown(more),false);assert.throws(()=>crownFlowers(start('three roses')));
// The sentence: its words match the bouquet, and changing one keeps what it didn't name.
{
  const say=f=>{const s=sentenceOf(f);return `A ${s.size} bouquet of ${s.kinds} in ${s.colors}`;},tally=f=>Object.keys(SPECIES).map(s=>f.filter(x=>x.species===s).length).filter(Boolean).sort((x,y)=>y-x);
  for(const [word,n]of SIZES){assert.equal(sizeOf(n),word);assert.equal(mixBouquet(start('two roses and one tulip'),['rose','tulip'],n).length,n);}
  const roses=applyPalette(start('12 red roses'),'berry');assert.equal(say(roses),'A medium bouquet of roses in red & berry');
  const two=mixBouquet(roses,['rose','tulip'],12);assert.equal(say(two),'A medium bouquet of roses and tulips in red & berry');assert.deepEqual(tally(two),[6,6]);
  assert.deepEqual(two.filter(f=>f.species==='rose').map(f=>f.id),roses.slice(0,6).map(f=>f.id),'the roses that stay are the same roses');
  const uneven=start('eight roses, three tulips and one daisy'),large=mixBouquet(uneven,['rose','tulip','daisy'],18);assert.deepEqual(tally(large),[12,5,1],'proportions hold');
  assert.deepEqual(tally(mixBouquet(uneven,['rose','tulip','daisy'],5)),[3,1,1],'no kind is lost');
  const plain=colorBouquet(start('two roses'),'coral');assert.ok(mixBouquet(plain,['rose','daisy'],5).every(f=>f.color==='coral'),'new flowers take the colors there are');
  assert.equal(say(mixBouquet([],['tulip'],12)).slice(0,28),'A medium bouquet of tulips i');
  const all=mixBouquet(roses,Object.keys(SPECIES),5);const every=Object.keys(SPECIES).length;assert.equal(all.length,every);assert.ok(say(all).includes(` and ${every-2} more in `));
  for(const kinds of [['rose'],['rose','lavender','daisy']])for(let n=3;n<=40;n++){const f=mixBouquet(uneven,kinds,n);assert.equal(f.length,n);assert.equal(new Set(f.map(x=>x.id)).size,n);}
}
assert.equal(JSON.stringify(input),original,'edits never mutate the prior undo state');
console.log('Guided builder: quantities, IDs, limits, palettes, selective colors and verified crown conversion pass.');
