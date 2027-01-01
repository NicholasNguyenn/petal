import assert from 'node:assert/strict';
import { planPlates, palette, estimate, rough, EDGE, GAP } from './print-planner.js';
import { naturalRoses, readRequest } from './model.js';
const row = (file, color, qty, size, extra = {}) => ({ file, name: file, color, qty, size_mm: size, piece: 'head', ...extra });
const weighed = [row('petals', 'pink', 3, [9, 9, 9], { grams: 20 }), row('stem', 'green', 10, [8, 8, 90], { grams: 3 }), row('coupon', 'any', 1, [9, 9, 9], { grams: 10 })];
assert.deepEqual(estimate(weighed, 25), { grams: 100, colors: { pink: 60, green: 40 }, low: 5, high: 12.5, perKg: 25, cost: 2.5 }, 'the fit test counts toward a color the kit uses');
assert.equal(estimate([row('old', 'pink', 1, [9, 9, 9])]), null, 'no weights, no guess');
assert.deepEqual([.3, 17.6, 93, 747].map(rough), [1, 18, 95, 750]);
const printer = { width: 220, depth: 220, height: 250 };
const rows = [row('test', 'any', 2, [20, 12, 10], { fit_test: true }), row('pink', 'pink', 12, [50, 50, 35]), row('stems', 'green', 80, [8, 8, 128], { piece: 'slim_stem' }), row('vase', 'slate', 1, [105, 105, 245], { piece: 'vase' })];
const single = planPlates(rows, printer), multi = planPlates(rows, { ...printer, automatic: true, slots: 4 });
assert.equal(single.blocked.length, 0);
assert.equal(single.totalParts, 95);
assert.deepEqual(single, planPlates(rows, printer), 'deterministic layout');
assert.equal(single.plates[0].kind, 'fit');
assert.ok(single.plates.filter(p => p.kind === 'vase').every(p => p.parts.length === 1));
assert.ok(single.plates.every(p => p.colors.length === 1));
assert.ok(multi.plates.every(p => p.colors.length <= 4));
assert.ok(multi.plates.some(p => p.kind === 'parts' && p.tower));
assert.equal(palette(rows).length, 3, 'fit tests need no extra filament color');
const small = planPlates(rows, { width: 180, depth: 180, height: 180 });
assert.equal(small.blocked.length, 1);
assert.equal(small.blocked[0].file, 'vase', 'check Z as well as the plate footprint');
assert.equal(planPlates(rows.filter(r => r.piece !== 'vase'), { width: 180, depth: 180, height: 180 }).blocked.length, 0);
const rotated = planPlates([row('long', 'green', 1, [60, 100, 2])], { width: 120, depth: 80, height: 100 });
assert.equal(rotated.blocked.length, 0); assert.equal(rotated.plates[0].parts[0].rotated, true);
assert.equal(planPlates([row('long sprig', 'green', 1, [209, 209, 3])], printer).blocked.length, 0, 'a part alone needs the plate edge, not a gap as well');
assert.equal(planPlates([row('wide', 'pink', 3, [300, 300, 2])], printer).blocked.length, 3);
assert.throws(() => planPlates(rows, { ...printer, width: 0 }));
assert.throws(() => planPlates(rows, { ...printer, automatic: true, slots: 1 }));
assert.throws(() => planPlates([row('bad', 'pink', 1, [NaN, 30, 4])], printer));
const overlap = (a, b) => a.x < b.x + b.width - 1e-6 && a.x + a.width > b.x + 1e-6 && a.y < b.y + b.depth - 1e-6 && a.y + a.depth > b.y + 1e-6;
for (const automatic of [false, true]) {
  const stress = Array.from({ length: 40 }, (_, i) => row(`piece-${i}`, ['pink','green','white','berry','cream'][i % 5], 3, [8 + i * 13 % 57, 9 + i * 23 % 67, 2 + i]));
  const plan = planPlates(stress, { ...printer, automatic, slots: 3 });
  assert.equal(plan.blocked.length, 0);
  const identities = new Set();
  for (const plate of plan.plates) for (const [i, p] of plate.parts.entries()) {
    assert.ok(!identities.has(`${p.file}|${p.copy}`)); identities.add(`${p.file}|${p.copy}`);
    assert.ok(p.x >= EDGE && p.y >= EDGE && p.x + p.width <= printer.width - EDGE && p.y + p.depth <= printer.depth - EDGE);
    for (const q of plate.parts.slice(i + 1)) {
      assert.ok(!overlap(p, q), 'packed part bounds do not overlap');
      const spaced = { ...p, x: p.x - GAP / 2 + 1e-5, y: p.y - GAP / 2 + 1e-5, width: p.width + GAP - 2e-5, depth: p.depth + GAP - 2e-5 };
      assert.ok(!overlap(spaced, q), 'leave spacing for brims');
    }
    if (plate.tower) assert.ok(!overlap(p, { ...plate.tower, width: plate.tower.w, depth: plate.tower.h }));
    assert.ok(plate.colors.length <= (automatic ? 3 : 1));
  }
  assert.equal(identities.size, 120, 'every copy is accounted for exactly once');
}
const restored = naturalRoses(); restored[0].id = 100000;
const after = readRequest('add a tulip', restored);
assert.ok(after.ok); assert.equal(new Set(after.flowers.map(f => f.id)).size, after.flowers.length);
assert.ok(after.flowers.find(f => f.species === 'tulip').id > 100000, 'returning from export keeps new IDs unique');
console.log('Print planner: dimensions, height, color slots, separate settings, non-overlap, spacing, determinism and resumed IDs pass.');

const largeAuto = planPlates([row('large', 'white', 1, [230, 230, 4])], { width: 256, depth: 256, height: 256, automatic: true, slots: 4 });
assert.equal(largeAuto.blocked.length, 0, 'large pieces can use a single-color plate on a multicolor printer');
assert.equal(largeAuto.plates[0].singleColor, true); assert.equal(largeAuto.plates[0].tower, undefined);
