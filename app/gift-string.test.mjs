import assert from 'node:assert/strict';
import { recordString, LIE } from './gift-string.js';
import { OPENING } from './gift-timeline.js';
const radius = y => y < 25 ? 20 : y < 190 ? 62 * Math.sin(Math.PI * (y - 10) / 200) : 8, paper = Float32Array.from({ length: 120 }, (_, b) => radius(b * 2));
for (const to of [[-104, 104], [-52, 92]]) {   // where the tag lands on a wide screen and on a phone
  const s = recordString({ neck: 185, hang: [0, 140, 64], skin: () => paper, to }), at = (t, ...stir) => s.pose(t, new Float32Array(s.count * 3), ...stir);
  const length = p => { let n = 0; for (let i = 3; i < p.length; i += 3) n += Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2], p[i + 2] - p[i - 1]); return n / (s.link * (s.count - 1)); };
  for (let t = 0; t < OPENING; t += 1 / 30) {
    const p = at(t); assert.ok(p.every(Number.isFinite) && Math.abs(length(p) - 1) < .09, `${t.toFixed(2)} s: one length of string (${length(p).toFixed(3)})`);
    for (let i = 1; i < p.length; i += 3) assert.ok(p[i] > .5 && (t < 1.9 || p[i] < 25), `${t.toFixed(2)} s: above the table, and off the paper in time`);
  }
  // The hanging line never jolts from one drawn frame to the next, until the tag lands.
  for (let t = 1 / 60; t < .7; t += 1 / 60) { const [a, b, c] = [at(t - 1 / 60), at(t), at(t + 1 / 60)]; for (let i = 0; i < 60; i++) assert.ok(b[i - i % 3 + 1] < 12 || Math.abs(a[i] - 2 * b[i] + c[i]) < 2.5, `no jolt at ${t.toFixed(2)} s`); }
  const a = at(0), b = at(1 / 60); for (let i = 0; i < a.length; i++) assert.ok(Math.abs(a[i] - b[i]) < 1.5, 'nothing lurches as it is tapped');
  const end = at(OPENING); assert.deepEqual([...at(3)], [...end], 'it lies still'); assert.ok(Math.hypot(end[0] - to[0], end[2] - to[1]) < 1, 'the tag lands in its place');
  for (let i = 2; i < s.count; i++) { const x = end[i * 3] - end[0], z = end[i * 3 + 2] - end[2], a = x * Math.cos(LIE) - z * Math.sin(LIE), b = x * Math.sin(LIE) + z * Math.cos(LIE); assert.ok(end[i * 3 + 1] < 4 && !(Math.abs(a) < 29 && b > 6 && b < 38), 'all of it on the table, clear of the name'); }
  const swung = at(0, .15, -.5); assert.ok(Math.abs(swung[0] - at(0)[0]) > 4 && Math.abs(length(swung) - 1) < .09, 'the tag swings on its line');
}
const t0 = performance.now(); recordString({ neck: 185, hang: [0, 140, 64], skin: () => paper }); console.log(`ok gift string: one length, no jolts, lands clear of the name (worked out once, ${(performance.now() - t0).toFixed(0)} ms)`);
