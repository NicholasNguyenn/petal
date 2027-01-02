import assert from 'node:assert/strict';
import { RECIPES, readyMade, storedLayout, threeIdeas, ideasLike, occasionIdeas } from './ready-made.js';
import { LIMITS, SPRIG_JOIN, bodyOf, sprigPieces } from './model.js';
import { overlap } from './geometry.js';
import { vaseContact, withSprigs, jointed, looseKit } from './settle.js';
import { assemblySteps } from './assembly-steps.js';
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

// Every recipe opens with a layout in hand, so picking one never waits on the settle worker.
// One failing here means model.js changed its flowers: rerun `node solve-ready-made.mjs`.
for (const { id } of RECIPES) {
  const pick = readyMade(id);
  assert.ok(pick.flowers.length > 0 && pick.flowers.length <= LIMITS.flowers, `${id}: 1 to 40 flowers`);
  assert.equal(sizeOf(pick.flowers.length), pick.size, `${id}: is ${pick.size}`);
  assert.ok(pick.layout, `${id}: has a stored or posed layout`);
  checkClear(id, pick.flowers, pick.layout);
  assert.equal(new Set(pick.flowers.map(f => f.id)).size, pick.flowers.length, `${id}: unique flower ids`);
  for (const f of pick.flowers) assert.ok(pick.layout.at.get(f.id), `${id}: flower ${f.id} has a pose`);
  // Its baby's breath, all of it: a stem too long for a small bed prints as two pieces, and the sleeve that joins them touches nothing.
  const full = withSprigs(pick.layout, 12), joined = jointed(pick.flowers, full), long = joined.fillers.filter((p) => p.joint);
  assert.equal(long.length, full.fillers.filter((p) => p.kind === 'sprig' && p.len > SPRIG_JOIN.piece).length);
  if (!long.length) { assert.equal(joined, full); continue; }
  checkClear(`${id} joined`, pick.flowers, joined); assert.deepEqual(joined.collisions, full.collisions);
  for (const p of long) { const [a, b] = sprigPieces(p); assert.ok(Math.min(a, b) >= 60 && Math.max(a, b) <= 225 && a + b + 8 === p.len, `${id}: ${a} + ${b} of ${p.len} mm`); }
  const kit = looseKit(pick.flowers, joined), used = kit.rows.map(() => 0);
  for (const s of assemblySteps({ flowers: pick.flowers, ...kit }).steps) for (const q of s.parts) used[q.row] += q.qty * s.times;
  assert.deepEqual(used, kit.rows.map((r) => r.qty), `${id}: the guide uses every printed part once`);
}
// Every occasion shows a small, a medium and a large bouquet, ready to open, and six presses repeat nothing.
for (const { id, messages } of OCCASIONS) {
  const seen = [];
  for (let round = 0; round < 6; round++) {
    const three = occasionIdeas(id, round);
    assert.deepEqual(three.map((i) => i.size), ['small', 'medium', 'large'], id);
    for (const i of three) assert.ok(i.layout && sizeOf(i.flowers.length) === i.size, `${id}: ${i.id} opens as a ${i.size} bouquet`);
    seen.push(...three.map((i) => `${i.id} ${i.palette}`));
  }
  assert.equal(new Set(seen).size, seen.length, `${id}: nothing repeats in six presses`);
  assert.equal(new Set(messages).size, 3, `${id}: three message ideas`);
}
// Each rose set also has a stored natural layout in the short vase, found by flower shape whatever the ids and
// colours, so the Tall/Short vase choice switches without settling.
for (const pick of RECIPES.filter((r) => r.rounded)) {
  const flowers = pick.make().map((f) => ({ ...f, id: f.id + 1000, color: 'white' })), layout = storedLayout(flowers);
  assert.ok(layout, `${pick.id}: stored short-vase layout`);
  checkClear(pick.id + " short", flowers, layout);
  for (const f of flowers) assert.ok(layout.at.get(f.id), `${pick.id}: flower ${f.id} placed on its new id`);
}
assert.equal(storedLayout([{ id: 1, species: 'rose', mm: 99, width: 1, stage: 'open', form: 0 }]), null, 'no match for other shapes');
// Show me three: a press shows three different bouquets of the size asked for, and none comes back until each recipe
// has been seen in every palette.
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
