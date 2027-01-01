import assert from 'node:assert/strict';
import { READY_MADE, readyMade, shapeOf, storedLayout } from './ready-made.js';
import { LIMITS, bodyOf } from './model.js';
import { overlap } from './geometry.js';
import { vaseContact, looseKit } from './settle.js';
import { OCCASIONS } from './occasions.js';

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
console.log('ready-made ok');
