import assert from 'node:assert/strict';
import { start, naturalRoses } from './model.js';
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
for(const filler of ['none','more'])assert.equal(decodeBuilder(encodeBuilder({...legacy,filler})).filler,filler);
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
