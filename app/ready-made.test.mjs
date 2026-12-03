import assert from 'node:assert/strict';
import { READY_MADE, readyMade, shapeOf, storedLayout } from './ready-made.js';
import { LIMITS } from './model.js';

// Every ready-made opens with a layout in hand, so picking one never waits on the settle worker.
// A mixed one failing here means model.js changed its flowers: rerun `node solve-ready-made.mjs`.
assert.ok(READY_MADE.length >= 4 && READY_MADE.length <= 5, 'four or five ready-made bouquets');
for (const { id } of READY_MADE) {
  const pick = readyMade(id);
  assert.ok(pick.flowers.length > 0 && pick.flowers.length <= LIMITS.flowers, `${id}: 1 to 40 flowers`);
  assert.ok(pick.layout, `${id}: has a stored or posed layout`);
  assert.equal(new Set(pick.flowers.map(f => f.id)).size, pick.flowers.length, `${id}: unique flower ids`);
  for (const f of pick.flowers) assert.ok(pick.layout.at.get(f.id), `${id}: flower ${f.id} has a pose`);
}
assert.equal(new Set(READY_MADE.map(r => shapeOf(r.make()))).size, READY_MADE.length, 'each ready-made is a different bouquet');
// Each rose set also has a stored natural layout in the short vase, found by flower shape whatever the ids and
// colours, so the Tall/Short vase choice switches without settling.
for (const pick of READY_MADE.filter((r) => r.rounded)) {
  const flowers = pick.make().map((f) => ({ ...f, id: f.id + 1000, color: 'white' })), layout = storedLayout(flowers);
  assert.ok(layout, `${pick.id}: stored short-vase layout`);
  for (const f of flowers) assert.ok(layout.at.get(f.id), `${pick.id}: flower ${f.id} placed on its new id`);
}
assert.equal(storedLayout([{ id: 1, species: 'rose', mm: 99, width: 1, stage: 'open', form: 0 }]), null, 'no match for other shapes');
console.log('ready-made ok');
