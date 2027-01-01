import assert from 'node:assert/strict';
import { arrival, unwrap, bloom, petalFall, stir, ARRIVAL, OPENING, UNWRAP_AT, videoLength } from './gift-timeline.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-3, `${a} ≈ ${b}`);
const down = arrival(ARRIVAL); near(down.y, 0); near(down.turn, 0); near(down.press, 0);
const start = unwrap(0); near(start.closed, 1); near(start.flared, 0); near(start.bow, 1); near(start.fall, 0);
const end = unwrap(OPENING); for (const key of ['closed', 'flared', 'bow']) near(end[key], 0); for (const key of ['fall', 'camera', 'note']) near(end[key], 1);
for (let t = 0; t < OPENING; t += .02) { const p = unwrap(t); assert.ok(p.closed >= 0 && p.flared >= 0 && p.closed + p.flared <= 1 + 1e-9, 'paper shapes blend'); }
assert.ok(unwrap(1).closed > .99 && unwrap(1.1).slip > .85 && unwrap(.7).bow < .01, 'the string is off before the paper moves');
assert.ok(unwrap(3).note === 0, 'the note waits for the flowers');
for (const reach of [0, .5, 1]) { const b = bloom(OPENING, reach); near(b.scale, 1); near(b.spread, 1); }
for (let t = 1; t < OPENING; t += .05) { const b = bloom(t, 1); assert.ok(b.spread < .9 || b.scale > .97, 'a flower is full height before it leans over the paper'); }
assert.ok(bloom(2, 0).scale > bloom(2, 1).scale, 'the middle opens first');
near(petalFall(OPENING, 1.3).down, 1);
for (let t = 0; t < 12; t += .017) assert.ok(Object.values(arrival(t)).every(Number.isFinite));
let was = stir(0); for (let t = 0; t < 20; t += 1 / 60) { const now = stir(t); assert.ok(Math.abs(now.sway - was.sway) < .03 && Math.abs(now.bob - was.bob) < .25, 'the string never jumps'); was = now; }
for (const t of [6, 9, 30.3]) assert.ok(Object.values(stir(t)).every(v => Math.abs(v) < 1e-9), 'and then it sits still');
assert.equal(videoLength(0), 8); assert.equal(videoLength(120) < 12, true); assert.equal(videoLength(400), 22);
assert.ok(videoLength(0) > UNWRAP_AT + OPENING + 1, 'the shortest video ends on the open bouquet');
console.log('ok gift timing: set down, bow before paper, flowers from the middle, then the note');
