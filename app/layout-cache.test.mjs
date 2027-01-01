import assert from 'node:assert/strict';
import { loadLayout, saveLayout } from './layout-cache.js';
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }; };
const result = (n) => ({ at: new Map([[n, { x: n, y: 0, z: 1 }]]), fillers: [], collisions: [], residual: 0, vase: { profile: [[1, 0]] } });

const s = store();
saveLayout(s, 'a', result(1));
const back = loadLayout(s, 'a');
assert.ok(back.at instanceof Map && back.at.get(1).x === 1, 'round-trips the Map of positions');
assert.equal(loadLayout(s, 'missing'), null);
saveLayout(s, 'more', { ...result(2), more: [{ kind: 'sprig' }] }); assert.equal(loadLayout(s, 'more').more.length, 1, 'extra sprigs are kept with their layout');
for (let i = 0; i < 8; i++) saveLayout(s, `k${i}`, result(i));
assert.equal(loadLayout(s, 'k0'), null, 'keeps only the newest six');
assert.ok(loadLayout(s, 'k7'));
s.setItem('petal:layouts:v10', '{not json');
assert.equal(loadLayout(s, 'k7'), null, 'corrupt storage falls back to settling');
s.setItem('petal:layouts:v10', JSON.stringify([['bad', { at: 'nope', fillers: [] }]]));
assert.equal(loadLayout(s, 'bad'), null, 'malformed entry is ignored');
const full = { getItem: () => null, setItem: () => { throw new Error('quota'); }, removeItem: () => {} };
saveLayout(full, 'a', result(1));  // must not throw
console.log('Layout cache: round-trip, cap of six, corrupt and full storage handled.');
