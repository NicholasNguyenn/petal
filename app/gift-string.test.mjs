import assert from 'node:assert/strict';
import { createString, LIE } from './gift-string.js';
import { OPENING } from './gift-timeline.js';
const radius = y => y < 25 ? 20 : y < 190 ? 62 * Math.sin(Math.PI * (y - 10) / 200) : 8, paper = Float32Array.from({ length: 120 }, (_, b) => radius(b * 2));
const s = createString({ neck: 185, hang: [0, 140, 64], skin: () => paper }), p = s.points, home = p.slice();
const far = (i, j) => Math.hypot(...[0, 1, 2].map(k => p[i * 3 + k] - p[j * 3 + k]));
const sound = when => {
  let length = 0; for (let i = 1; i < s.count; i++) length += far(i - 1, i);
  assert.ok(p.every(Number.isFinite), when); assert.ok(Math.abs(length / (s.link * (s.count - 1)) - 1) < .08, `${when}: one length of string, never stretched or shrunk (${length.toFixed(0)})`);
  for (let i = 0; i < s.count; i++) assert.ok(p[i * 3 + 1] > .5, `${when}: above the table`);
};
sound('tied');
// A jolt sideways leaves the string behind, and it comes back to hang where it was.
s.move([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 12, 0, 0, 1], [0, -1, 0]); s.swing(1 / 60); assert.ok(p[0] > 4, 'the tag swings');
for (let i = 0; i < 300; i++) s.swing(1 / 60); assert.ok(Math.abs(p[0]) < 6 && Math.abs(p[1] - home[1]) < 6, 'and settles');
for (let t = 0; t < OPENING; t += 1 / 30) { s.to(t); sound(`${t.toFixed(2)} s`); if (t > 1.7) for (let i = 0; i < s.count; i++) assert.ok(p[i * 3 + 1] < 25, `off the paper by ${t.toFixed(2)} s`); }
s.to(OPENING); assert.ok(Math.hypot(p[0] + 104, p[2] - 104) < 1, 'the tag lands in its place'); for (let i = 0; i < s.count; i++) assert.ok(p[i * 3 + 1] < 4, 'all of it lies on the table');
// On a phone the tag lands closer in; the string still leaves the name clear.
for (const to of [[-104, 104], [-52, 92]]) {
  s.reset(); s.to(OPENING, to); for (let i = 2; i < s.count; i++) { const x = p[i * 3] - p[0], z = p[i * 3 + 2] - p[2], a = x * Math.cos(LIE) - z * Math.sin(LIE), b = x * Math.sin(LIE) + z * Math.cos(LIE); assert.ok(!(Math.abs(a) < 29 && b > 6 && b < 38), 'nothing lies across the tag'); }
}
s.reset(); assert.deepEqual([...p], [...home]); const t0 = performance.now(); s.to(OPENING); console.log(`ok gift string: keeps its length, swings, runs off and lands (skip takes ${(performance.now() - t0).toFixed(0)} ms, ${s.count} points)`);
