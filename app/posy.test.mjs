import assert from 'node:assert/strict';
import { posy, gaps, mixed, tuck, brim } from './posy.js';
assert.equal(gaps(posy([{ r: 20, h: 28 }]), [20], 5).length, 5);
for (const n of [1, 2, 3, 7, 12, 30, 48]) {
  const heads = Array.from({ length: n }, (_, i) => ({ r: [25, 20, 16][i % 3], h: 28 })), { radius, places } = posy(heads);
  assert.deepEqual(posy(heads), posy(heads), 'the same flowers always tie the same way');
  for (const p of places) { assert.ok([p.x, p.y, p.z, ...p.dir].every(Number.isFinite)); assert.ok(p.tilt < 1.6, `${n}: nothing faces the floor`); assert.ok(p.z > 40, `${n}: heads stay above the tie`); }
  let worst = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) {
    const c = p => [p.x + p.dir[0] * 15.4, p.y + p.dir[1] * 15.4, p.z + p.dir[2] * 15.4], a = c(places[i]), b = c(places[j]);
    worst = Math.max(worst, 1 - Math.hypot(...a.map((x, k) => x - b[k])) / (heads[i].r + heads[j].r));
  }
  assert.ok(worst < .3, `${n}: heads touch but don't run through each other (${worst.toFixed(2)})`);
  console.log(n, 'dome radius', radius.toFixed(0), 'worst overlap', worst.toFixed(2), 'widest tilt', (Math.max(...places.map(p => p.tilt)) * 57.3).toFixed(0));
}
assert.deepEqual(mixed(['a', 'a', 'a', 'a', 'b', 'b'], x => x), ['a', 'b', 'a', 'a', 'b', 'a']);
console.log('ok posy: even, touching, outward-facing heads');
const sampled = [[30, 90], [60, 100], [100, 120], [90, 140], [40, 180]], paper = tuck(sampled, 25, 12);
for (const [r, y] of sampled) if (y < paper.height) assert.ok(r <= 12 + (paper.rim - 12) * (y - 25) / (paper.height - 25) + 1e-9, 'no flower pokes through the paper');
assert.ok(paper.height <= 120 && paper.rim >= 80, 'the paper ends under the widest flowers'); assert.ok(tuck([[20, 100]], 25, 12).height === 96, 'one flower: up to its base');
// The paper's edge passes under every petal that leans out past it, and rises where there is none.
const petals = [[0, 60, 100], [.4, 70, 90], [3, 58, 130], [3.1, 20, 40]], wall = y => 12 + .5 * y, edge = brim(petals, wall);
for (const [a, r, y] of petals) if (r > wall(y)) assert.ok(edge(a) < y, 'the paper stops below the petal');
assert.ok(edge(1.7) > 100 && edge(.4) < 90, 'and rises between them'); assert.equal(brim([[0, 5, 50]], wall)(0) > 30, true);
