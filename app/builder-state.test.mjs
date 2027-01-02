import assert from 'node:assert/strict';
import { start, naturalRoses } from './model.js';
import { alike, packHistory, resumeHistory, HISTORY_MAX, readShelf, shelve, shelfName, editFlowers, duplicateFlower } from './builder-state.js';
import { normalizeBuilder, encodeBuilder, decodeBuilder, presentationKit, normalizePresentation, needsLooseKit, normalizeVaseStyle, styledVase, sizeWords } from './builder-state.js';
for (const flowers of [[], start(), naturalRoses()]) {
  const state = { flowers, loose: true, rounded: true, said: 'Zoë 🌷', changes: ['make the roses peach'] };
  assert.deepEqual(decodeBuilder(encodeBuilder(state)), normalizeBuilder(state));
}
for (const bad of ['oops', '{}', '{"kind":"petal-bouquet","version":2}', 'x'.repeat(100001)]) assert.throws(() => decodeBuilder(bad));
assert.throws(() => normalizeBuilder({flowers:[{id:1,species:'unknown'}]}));
const broken = start(); broken.push({...broken[0]}); assert.throws(() => normalizeBuilder({flowers:broken}));
assert.equal(normalizeBuilder({flowers:[],said:'x'.repeat(600)}).said.length,500);
console.log('Bouquet files: exact round trips, empty designs, Unicode and malformed/unsupported data pass.');

const legacy={flowers:start('two daisies and one tulip'),loose:false,rounded:false};
const migrated=normalizeBuilder(legacy);assert.equal(migrated.loose,true);assert.equal(migrated.presentation,'vase');assert.deepEqual(migrated.flowers,legacy.flowers);
const bouquet={...legacy,presentation:'bouquet'};assert.equal(decodeBuilder(encodeBuilder(bouquet)).presentation,'bouquet');assert.equal(decodeBuilder(encodeBuilder(bouquet)).loose,true);
assert.equal(normalizePresentation('pegged'),'vase');assert.equal(normalizeBuilder({flowers:[]}).loose,true);
const kit={rows:[{qty:2,geometry:{piece:'slim_stem'}},{qty:1,geometry:{piece:'vase'}}],total:3,builds:[{label:'one stem'}]};
const bare=presentationKit(kit,'bouquet');assert.equal(bare.total,2);assert.equal(bare.rows.length,1);assert.equal(bare.builds,kit.builds);assert.equal(kit.rows.length,2,'kit filtering does not mutate the saved vase kit');assert.equal(presentationKit(kit,'vase'),kit);
console.log('Builder migration: old pegged designs become loose stems; vase/bouquet choice survives files; bare kit omits vase.');

assert.equal(needsLooseKit({rows:kit.rows}),true,'old kits without a mode must be prepared again');
for(const piece of ['insert','bucket','foot'])assert.equal(needsLooseKit({mode:'loose',rows:[{geometry:{piece}}]}),true);
assert.equal(needsLooseKit({mode:'loose',rows:kit.rows}),false);
assert.equal(needsLooseKit({mode:'loose',rows:bare.rows}),false);
for(const filler of ['none','more',0,5])assert.equal(decodeBuilder(encodeBuilder({...legacy,filler})).filler,filler);
assert.equal(migrated.filler,'some','older files keep their baby\'s breath');assert.equal(normalizeBuilder({flowers:[],filler:'more'}).filler,'more');
assert.equal(sizeWords({tall_mm:412,wide_mm:298}),'about 41 cm (16 in) tall and 30 cm (12 in) across');assert.equal(sizeWords(null),'');
// Vase finish: only known glazes and a boolean ribbed survive; unset keeps the designed vase.
assert.deepEqual(normalizeVaseStyle({glaze:'sage',ribbed:false,extra:1}),{glaze:'sage',ribbed:false});
assert.deepEqual(normalizeVaseStyle({glaze:'red',ribbed:'yes'}),{},'flower colours are not glazes');
assert.deepEqual(decodeBuilder(encodeBuilder({...legacy,vase:{glaze:'blush'}})).vase,{glaze:'blush'});
assert.deepEqual(normalizeBuilder(legacy).vase,{},'older files keep the designed vase');
const designed={profile:[[45,0],[18,105]],wall:.8,floor:4,flutes:24,fluteDepth:.03};
assert.deepEqual(styledVase(designed,{}),designed);
const smooth=styledVase(designed,{glaze:'slate',ribbed:false});assert.equal(smooth.color,'slate');assert.equal(smooth.flutes,0);assert.deepEqual(smooth.profile,designed.profile,'only the outside changes');
assert.equal(styledVase({...designed,flutes:0},{ribbed:true}).flutes,24,'ribbing a smooth crown vase uses the standard ribs');
assert.equal(designed.flutes,24,'styling does not mutate the designed vase');

// Undo and redo survive a reload, whole: occasion, vase and all.
const step=(words,more={})=>({flowers:start(words),vase:{},...more}), one=step('two red roses',{occasion:'love',vase:{glaze:'sage'}}), two=step('two daisies'), three=step('two tulips');
const back=resumeHistory(packHistory(two,[one],[three]),two);
assert.deepEqual(back.undo,[normalizeBuilder(one)]);assert.equal(back.undo[0].occasion,'love');assert.deepEqual(back.redo,[normalizeBuilder(three)]);
assert.deepEqual(resumeHistory(packHistory(two,[one],[]),one),{undo:[],redo:[]},'an unsaved sent bouquet is not in its own past');
assert.equal(resumeHistory(packHistory(two,[one],[]),three).undo.length,2,'opening another bouquet keeps the last one within Undo');
assert.equal(JSON.parse(packHistory(two,Array(90).fill(one),[])).undo.length,HISTORY_MAX);
for(const bad of [null,'oops','{}','{"now":{"flowers":[]},"undo":[{}],"redo":[]}'])assert.deepEqual(resumeHistory(bad,one),{undo:[],redo:[]});
assert.ok(alike(one,{...one,said:'x',name:'y',occasion:''}));assert.ok(!alike(one,{...one,vase:{}}));assert.ok(!alike(null,one));
assert.equal(normalizeBuilder({...two,occasion:'nonsense'}).occasion,'');

// The shelf drops what it can't read and never loads a picture from elsewhere.
const entry=(id,saved,more={})=>({id,name:id,saved,picture:'data:image/webp;base64,AA',bouquet:normalizeBuilder(one),...more});
assert.deepEqual(readShelf(JSON.stringify([entry('a',1),{id:'b',bouquet:{flowers:[{}]}},null,{},entry('',2)])),[entry('a',1)]);
assert.equal(readShelf(JSON.stringify([entry('a',1,{picture:'https://example.com/x.png'})]))[0].picture,'');
assert.deepEqual([readShelf(null),readShelf('oops'),readShelf('{}')],[[],[],[]]);
assert.deepEqual(shelve([entry('b',3),entry('a',1)],entry('a',2)).map(e=>e.id),['b','a']);
assert.equal(shelfName(one),'Love roses');assert.equal(shelfName({flowers:one.flowers}),'Red roses');assert.equal(shelfName({flowers:start()}),'Mixed bouquet');
assert.equal(shelfName({flowers:one.flowers},['Red roses','Red roses 2']),'Red roses 3');assert.equal(shelfName({flowers:start('two lavender')}),'Lavender');

// Edits from the flower tag: limits hold, the rest of the bouquet and its order stay put, and every result is a valid bouquet.
const mix=start('three red roses, two white daisies and one lavender'), roses=mix.filter(f=>f.species==='rose').map(f=>f.id), valid=flowers=>{normalizeBuilder({flowers});return flowers;};
for(const species of Object.keys((await import('./model.js')).SPECIES)){
  const next=valid(editFlowers(mix,mix.map(f=>f.id),{species}));
  assert.deepEqual(next.map(f=>[f.id,f.color]),mix.map(f=>[f.id,f.color]),'a swap keeps color and place');assert.ok(next.every(f=>f.species===species));
}
let big=mix;for(let i=0;i<12;i++)big=valid(editFlowers(big,roses,{mm:10,width:.25}));
assert.ok(big.filter(f=>f.species==='rose').every(f=>f.mm===110&&f.width===1.5));assert.deepEqual(big.slice(3),mix.slice(3));
assert.deepEqual(editFlowers(mix,[mix[3].id],{width:.25}),mix,'daisy petals keep their width');
assert.equal(editFlowers(mix,roses,{remove:true}).length,3);assert.equal(editFlowers(mix,[roses[0]],{color:'pink'}).filter(f=>f.color==='pink').length,1);
const twin=valid(duplicateFlower(mix,mix[1].id));assert.deepEqual({...twin[2],id:0},{...mix[1],id:0});assert.equal(twin.length,7);
const full=start('40 roses');assert.equal(duplicateFlower(full,full[0].id),full);
console.log('Undo history, My bouquets and flower-tag edits: reloads, limits, names and unreadable entries pass.');
