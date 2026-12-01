import assert from 'node:assert/strict';
import { start } from './model.js';
import { looseArrangement, looseKit } from './settle.js';
import { assemblySteps } from './assembly-steps.js';

const flowers = start(), kit = looseKit(flowers, looseArrangement(flowers));
const check = rows => {
  const guide = assemblySteps({ flowers, builds: kit.builds, rows });
  // One action per step: at most one kind of part, and only a head as a finished sub-assembly.
  for (const s of guide.steps) {
    assert.ok(s.parts.length <= 1, `step ${s.number} adds one kind of part`);
    assert.ok(s.add.length <= 1 || (s.kind === 'mount' && s.assembled), `step ${s.number} is one action`);
  }
  assert.deepEqual(guide.steps.map(s => s.number), guide.steps.map((_, i) => i + 1));
  // Every printed part is used exactly as often as the kit prints it.
  const used = rows.map(() => 0);
  for (const s of guide.steps) for (const p of s.parts) used[p.row] += p.qty * s.times;
  assert.deepEqual(used, rows.map(r => r.qty));
  // Every stem is built once, as part of one group, and placed once.
  assert.deepEqual(guide.groups.flatMap(g => g.members).sort((a, b) => a - b), kit.builds.map((_, i) => i));
  assert.equal(guide.steps.filter(s => s.kind === 'place').length, guide.groups.length);
  // Head layers come before the stem, the stem bottom up, then the head goes on and the stem goes in.
  const order = { head: 0, stem: 1, mount: 2, vase: 3, place: 4, finish: 5 };
  guide.groups.forEach((_, g) => { const k = guide.steps.filter(s => s.group === g).map(s => order[s.kind]); assert.deepEqual(k, [...k].sort((a, b) => a - b)); });
  return guide;
};
const vase = check(kit.rows);
assert.ok(vase.steps.some(s => s.kind === 'vase'));
const bunch = check(kit.rows.filter(r => r.geometry.piece !== 'vase'));  // the hand-tied presentation prints no vase
assert.ok(!bunch.steps.some(s => s.kind === 'vase') && bunch.steps.at(-1).kind === 'finish');
// Identical stems are built once and counted for each copy.
const twin = assemblySteps({ flowers: [flowers[0], { ...flowers[0], id: 99 }], builds: [kit.builds[0], kit.builds[0]], rows: kit.rows.map(r => ({ ...r })) });
assert.equal(twin.groups.length, 1); assert.deepEqual(twin.groups[0].members, [0, 1]);
assert.ok(twin.steps.filter(s => s.parts.length).every(s => s.times === 2 || s.kind === 'vase'));
// Fitted stems can have fractional lengths ("103.2 mm slim stem").
const odd = r => r.geometry.piece === 'slim_stem' && r.geometry.length === 75 && !r.geometry.solid;
const fractional = assemblySteps({ flowers, builds: kit.builds.map(b => ({ ...b, steps: b.steps.map(s => s.replace(/^75 mm slim stem$/, '75.5 mm slim stem')) })),
  rows: kit.rows.map(r => odd(r) ? { ...r, geometry: { ...r.geometry, length: 75.5 } } : r) });
assert.ok(fractional.steps.some(s => s.text.includes('75.5 mm extension')));
assert.throws(() => assemblySteps({ flowers: [], builds: [], rows: [] }));
console.log(`Assembly steps: ${vase.steps.length} one-action steps in ${vase.groups.length} groups use every kit part exactly once.`);
