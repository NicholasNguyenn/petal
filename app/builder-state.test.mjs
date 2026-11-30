import assert from 'node:assert/strict';
import { start, naturalRoses } from './model.js';
import { normalizeBuilder, encodeBuilder, decodeBuilder } from './builder-state.js';
for (const flowers of [[], start(), naturalRoses()]) {
  const state = { flowers, loose: true, rounded: true, said: 'Zoë 🌷', changes: ['make the roses peach'] };
  assert.deepEqual(decodeBuilder(encodeBuilder(state)), normalizeBuilder(state));
}
for (const bad of ['oops', '{}', '{"kind":"petal-bouquet","version":2}', 'x'.repeat(100001)]) assert.throws(() => decodeBuilder(bad));
assert.throws(() => normalizeBuilder({flowers:[{id:1,species:'unknown'}]}));
const broken = start(); broken.push({...broken[0]}); assert.throws(() => normalizeBuilder({flowers:broken}));
assert.equal(normalizeBuilder({flowers:[],said:'x'.repeat(600)}).said.length,500);
console.log('Bouquet files: exact round trips, empty designs, Unicode and malformed/unsupported data pass.');
