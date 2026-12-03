import assert from 'node:assert/strict';
import { start } from './model.js';
import { looseArrangement, looseKit } from './settle.js';
import { assemblySteps } from './assembly-steps.js';

const flowers = start(), kit = looseKit(flowers, looseArrangement(flowers));
const check = (rows, builds = kit.builds, options) => {
  const guide = assemblySteps({ flowers, builds, rows }, options);
  assert.deepEqual(guide.steps.map(s => s.number), guide.steps.map((_, i) => i + 1));
  // Every printed part is used exactly as often as the kit prints it.
  const used = rows.map(() => 0);
  for (const s of guide.steps) for (const p of s.parts) used[p.row] += p.qty * s.times;
  assert.deepEqual(used, rows.map(r => r.qty));
  // Every stem is built in exactly one stem step (or printed in one piece) and stood up in exactly one placing step, after it is built.
  const stems = guide.steps.filter(s => s.kind === 'stem'), ones = guide.groups.filter(g => g.one).flatMap(g => g.members);
  const built = [...stems.flatMap(s => s.variants.flatMap(v => guide.groups[v.group].members)), ...ones], placed = guide.steps.filter(s => s.kind === 'place').flatMap(s => s.stems);
  assert.deepEqual([...built].sort((a, b) => a - b), builds.map((_, i) => i));
  assert.deepEqual([...placed].sort((a, b) => a - b), builds.map((_, i) => i));
  for (const s of guide.steps.filter(s => s.kind === 'place')) for (const i of s.stems) assert.ok(ones.includes(i) || stems.some(t => t.number < s.number && t.variants.some(v => guide.groups[v.group].members.includes(i))));
  // The stems are numbered #1, #2… down the lists, and each list pictures one of its own stems.
  assert.deepEqual(stems.flatMap(s => s.variants.map(v => v.tag)), stems.flatMap(s => s.variants).map((_, k) => k + 1));
  assert.ok(stems.every(s => s.variants.some(v => v.group === s.group) && s.count === s.variants.reduce((n, v) => n + guide.groups[v.group].members.length, 0)));
  // Each head design is built once, before any stem, as many times as stems use it.
  const heads = guide.steps.filter(s => s.kind === 'heads');
  assert.ok(heads.every(h => h.number <= heads.length));
  assert.deepEqual(heads.flatMap(h => h.heads).sort((a, b) => a - b), guide.heads.map((_, k) => k));
  guide.heads.forEach((h, k) => assert.equal(h.count, guide.groups.filter(g => g.head === k).reduce((n, g) => n + g.members.length, 0)));
  return guide;
};
const vase = check(kit.rows);
assert.ok(vase.steps.length < kit.builds.length, `${vase.steps.length} steps for ${kit.builds.length} stems`);
const into = vase.steps.find(s => s.kind === 'place');
assert.ok(into.vase && into.parts.some(p => kit.rows[p.row].geometry.piece === 'vase'));
// Stems of one kind share one list (the three roses), and one-piece lavenders skip the build.
const lists = vase.steps.filter(s => s.kind === 'stem'), species = s => s.variants.map(v => flowers[vase.groups[v.group].members[0]]?.species);
assert.deepEqual(lists.filter(s => species(s).includes('rose')).map(species), [['rose', 'rose', 'rose']]);
assert.ok(!lists.some(s => species(s).includes('lavender')) && vase.groups.some(g => g.one));
// A long list splits into even steps of at most perStep stems.
assert.ok(check(kit.rows, kit.builds, { perStep: 2 }).steps.filter(s => s.kind === 'stem').every(s => s.variants.length <= 2));
const bunch = check(kit.rows.filter(r => r.geometry.piece !== 'vase'));  // the hand-tied presentation prints no vase
assert.ok(!bunch.steps.some(s => s.parts.some(p => bunch && kit.rows.filter(r => r.geometry.piece !== 'vase')[p.row].geometry.piece === 'vase')) && bunch.steps.at(-1).kind === 'finish');
// Identical stems are built once and counted for each copy; identical heads are one step.
const twin = assemblySteps({ flowers: [flowers[0], { ...flowers[0], id: 99 }], builds: [kit.builds[0], kit.builds[0]], rows: kit.rows });
assert.equal(twin.groups.length, 1); assert.deepEqual(twin.groups[0].members, [0, 1]);
assert.equal(twin.steps.filter(s => s.kind === 'heads').length, 1); assert.equal(twin.heads[0].count, 2);
assert.deepEqual(twin.steps.filter(s => s.kind === 'stem').map(s => [s.variants.length, s.count]), [[1, 2]]);
// Fitted stems can have fractional lengths ("103.2 mm slim stem").
const odd = r => r.geometry.piece === 'slim_stem' && r.geometry.length === 75 && !r.geometry.solid;
check(kit.rows.map(r => odd(r) ? { ...r, geometry: { ...r.geometry, length: 75.5 } } : r), kit.builds.map(b => ({ ...b, steps: b.steps.map(s => s.replace(/^75 mm slim stem$/, '75.5 mm slim stem')) })));
assert.throws(() => assemblySteps({ flowers: [], builds: [], rows: [] }));
console.log(`Assembly steps: ${vase.steps.length} steps for ${kit.builds.length} stems use every kit part exactly once.`);
