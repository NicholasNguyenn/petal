import assert from 'node:assert/strict';
import { READY_MADE, RECIPES, readyMade, shapeOf, storedLayout, threeIdeas, ideasLike } from './ready-made.js';
import { LIMITS, bodyOf } from './model.js';
import { overlap } from './geometry.js';
import { vaseContact, looseKit } from './settle.js';
import { OCCASIONS } from './occasions.js';
import { PALETTES, SIZES, sizeOf } from './builder-guide.js';

// Verify the saved poses independently of the solver's reported contacts.
function checkClear(id, flowers, layout) {
  const bodies = [
    ...flowers.map(f => bodyOf(f, layout.at.get(f.id))),
    ...layout.fillers.map(p => bodyOf({ kind: p.kind }, p)),
  ];
  for (const [i, body] of bodies.entries()) {
    assert.ok(!(vaseContact(body, layout.vase)?.depth > 1e-6), `${id}: stem ${i + 1} touches vase`);
    for (let j = 0; j < i; j++) {
      assert.ok(overlap(body, bodies[j]) <= 1e-6, `${id}: stems ${i + 1} and ${j + 1} overlap`);
    }
  }
}

// Every ready-made opens with a layout in hand, so picking one never waits on the settle worker.
// A mixed one failing here means model.js changed its flowers: rerun `node solve-ready-made.mjs`.
for (const { id } of READY_MADE) {
  const pick = readyMade(id);
  assert.ok(pick.flowers.length > 0 && pick.flowers.length <= LIMITS.flowers, `${id}: 1 to 40 flowers`);
  assert.ok(pick.layout, `${id}: has a stored or posed layout`);
  checkClear(id, pick.flowers, pick.layout);
  const { total } = looseKit(pick.flowers, pick.layout);
  assert.ok(Math.abs(total - pick.pieces) <= 3, `${id}: says about ${pick.pieces} pieces, prints ${total}`);
  assert.equal(new Set(pick.flowers.map(f => f.id)).size, pick.flowers.length, `${id}: unique flower ids`);
  for (const f of pick.flowers) assert.ok(pick.layout.at.get(f.id), `${id}: flower ${f.id} has a pose`);
}
assert.equal(new Set(READY_MADE.map(r => shapeOf(r.make()))).size, READY_MADE.length, 'each ready-made is a different bouquet');
for (const { id, pick, messages } of OCCASIONS) {
  assert.ok(READY_MADE.some((r) => r.id === pick), `${id}: opens a ready-made bouquet`);
  assert.equal(new Set(messages).size, 3, `${id}: three message ideas`);
}
// Each rose set also has a stored natural layout in the short vase, found by flower shape whatever the ids and
// colours, so the Tall/Short vase choice switches without settling.
for (const pick of READY_MADE.filter((r) => r.rounded)) {
  const flowers = pick.make().map((f) => ({ ...f, id: f.id + 1000, color: 'white' })), layout = storedLayout(flowers);
  assert.ok(layout, `${pick.id}: stored short-vase layout`);
  checkClear(pick.id + " short", flowers, layout);
  for (const f of flowers) assert.ok(layout.at.get(f.id), `${pick.id}: flower ${f.id} placed on its new id`);
}
assert.equal(storedLayout([{ id: 1, species: 'rose', mm: 99, width: 1, stage: 'open', form: 0 }]), null, 'no match for other shapes');
// Show me three: every recipe opens without settling, a press shows three different bouquets of the size asked for, and none
// comes back until each recipe has been seen in every palette.
for (const r of RECIPES) { const f = r.make(), layout = storedLayout(f); assert.ok(layout, `${r.id}: stored layout`); assert.equal(sizeOf(f.length), r.size, `${r.id}: is ${r.size}`); if (!r.rounded) checkClear(r.id, f, layout); }
for (const [size] of SIZES) {
  const n = RECIPES.filter((r) => r.size === size).length, seen = [];
  for (let round = 0; round * 3 + 3 <= n * PALETTES.length; round++) {
    const three = threeIdeas(size, 'lilac', round);
    for (const key of ['id', 'palette']) assert.equal(new Set(three.map((i) => i[key])).size, 3, `${size} press ${round + 1}: three different ${key}s`);
    assert.ok(three.every((i) => i.layout && i.flowers.every((f) => i.layout.at.get(f.id))));
    seen.push(...three.map((i) => `${i.id} ${i.palette}`));
  }
  assert.equal(new Set(seen).size, seen.length, `${size}: nothing repeats`); assert.ok(seen[0].endsWith(' lilac'), 'starts from the colors in use');
  const [one] = threeIdeas(size, '', 0);
  for (let round = 0; round < 9; round++) { const like = ideasLike(one, round); assert.equal(new Set([one, ...like].map((i) => `${i.id} ${i.palette}`)).size, 4, `${size}: three others like it`); assert.ok(like[2].palette === one.palette && like[0].id === one.id); }
}
console.log('ready-made ok');
