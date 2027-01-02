import assert from 'node:assert/strict';
import { start, addFlowers, pinkRoses, naturalRoses, VASE, HOLDER, SLIM, bodyOf, headShapes, design, stemShapes, leafPoint, connectorOffset, connectorPoint, LAYER, vaseFor, slimPieces } from './model.js';
import { segDist, overlap } from './geometry.js';
import { domeMetrics, crownCoverage } from './silhouette.js';
import { settle, rememberLoose, looseKit, innerRadius, vaseContact, crown, domeNormal, WARM_STEPS, ballast, moreSprigs, withSprigs, needsSprigs, bouquetSize } from './settle.js';
import { readyMade } from './ready-made.js';
import { roundedArrangement } from './dome.js';

for (const request of ['one tulip', 'two daisies and one tulip', 'three roses and two dahlias', '12 lavender', undefined]) {
  const flowers = start(request), before = JSON.stringify(flowers), result = settle(flowers);
  assert.ok(result.residual < 1, `${request || 'opening bouquet'}: residual ${result.residual}`);
  assert.equal(JSON.stringify(flowers), before, 'settling must not edit the request');
  assert.equal(result.at.size, flowers.length, 'keep every requested flower');
  for (const f of flowers) {
    const p = result.at.get(f.id), r = p.thin ? 2.3 : SLIM.shaftD / 2;
    assert.ok(p.bend === 0 || (p.bend >= 45 && p.bend <= 70 && p.bend % 5 === 0), 'printable connector turn');
    if (!p.thin) {
      assert.ok(Math.abs(p.dir.x * p.head.x + p.dir.y * p.head.y + p.dir.z * p.head.z - Math.cos(p.bend * Math.PI / 180)) < 1e-10);
    }
    const end = stemShapes(p, false, f.species).end;
    assert.ok(Math.hypot(end[0] - p.x, end[1] - p.y, end[2] - p.z) < 1e-8, 'printed stem/connector ends at head');
    for (let z = VASE.floor + 4; z <= VASE.profile.at(-1)[1]; z += 0.5) {
      const h = z - p.socket.z;
      const x = p.socket.x + p.dir.x / p.dir.z * h, y = p.socket.y + p.dir.y / p.dir.z * h;
      assert.ok(Math.hypot(x, y) + r / p.dir.z <= innerRadius(z, result.vase) + 0.02, `${f.species} stays in the vase at ${z}`);
    }
    assert.ok((vaseContact(bodyOf(f, p), result.vase)?.depth || 0) < 1, 'whole flower clears vase');
  }
  assert.deepEqual(settle(flowers), result, 'same request settles identically');
  // Also test an independent request with fresh flower IDs: identities cannot change the pose.
  const fresh = settle(start(request));
  assert.deepEqual([...fresh.at.values()], [...result.at.values()]);
  rememberLoose(flowers, result);
  const kit = looseKit(flowers);
  assert.equal(kit.rows.filter((r) => r.part === 'vase').length, 1);
  assert.ok(kit.rows.every((r) => !['bend', 'foot', 'insert', 'bucket'].includes(r.part)));
  assert.ok(kit.rows.filter((r) => r.geometry.piece.startsWith('thin_')).every((r) => r.geometry.bend === 0 && r.geometry.loose));
  assert.equal(kit.builds.length, flowers.length + result.fillers.length);
  const stemLength = kit.rows.filter((r) => r.part === 'stem').reduce((sum, r) => sum + r.qty * r.geometry.length, 0);
  const all = [...result.at.values(), ...result.fillers];
  assert.equal(stemLength, all.filter((p) => !p.thin).reduce((sum, p) => sum + p.length, 0));
  assert.equal(kit.rows.filter((r) => r.geometry.solid).reduce((sum, r) => sum + r.qty, 0), all.filter((p) => !p.thin).length);
  assert.equal(kit.rows.filter((r) => r.part === 'head_connector').reduce((sum, r) => sum + r.qty, 0), all.filter((p) => p.bend > 0).length);
  console.log(`ok loose ${request || 'opening bouquet'} (${result.residual.toFixed(3)} mm)`);
}
assert.equal(settle([]).at.size, 0);
assert.equal(looseKit([]).total, 0);

// The short vase: any bouquet packs into a low dome resting on its bowl's rim (docs/bouquet-style.md, section 1c).
const roses = pinkRoses(), rosePose = settle(roses);
assert.deepEqual(settle(roses), rosePose, 'the low dome is deterministic');
for (const [name, flowers, done] of [['12 roses', roses, rosePose], ['18 roses', pinkRoses(18)], ['24 roses', pinkRoses(24)], ['30 roses', pinkRoses(30)], ['opening bouquet', start()],
  ['big mix', start('14 roses, 4 tulips, 4 daisies and 2 lavender')]]) {
  const pose = done || settle(flowers), shape = domeMetrics(flowers, pose), cover = crownCoverage(flowers, pose).mean, rim = pose.vase.profile.at(-1)[1];
  assert.equal(pose.at.size, flowers.length, `${name}: keeps every flower`);
  assert.ok(pose.residual < 0.1, `${name}: residual ${pose.residual}`);
  assert.deepEqual(pose.vase, vaseFor(flowers));
  assert.ok(shape.lowest - rim > -30 && shape.lowest - rim < 40, `${name}: the lowest blooms rest near the rim (${shape.lowest - rim})`);
  assert.ok(shape.aspect > 1 && shape.aspect < 2.1, `${name}: about as wide as tall or wider, tulip and lavender tips included (${shape.aspect})`);
  assert.ok(shape.fill < 0.92 && cover > 0.7, `${name}: a full dome (fill ${shape.fill}, cover ${cover})`);
  for (const p of [...pose.at.values(), ...pose.fillers]) for (let z = pose.vase.floor + 4; z <= rim; z += 0.5) {
    const h = (z - p.socket.z) / p.dir.z, r = p.thin ? 2.3 : SLIM.shaftD / 2;
    assert.ok(Math.hypot(p.socket.x + p.dir.x * h, p.socket.y + p.dir.y * h) + r / p.dir.z <= innerRadius(z, pose.vase) + 0.05, `${name}: stems stay inside the bowl`);
  }
  console.log(`ok ${name} in the bowl (${pose.residual.toFixed(3)} mm, ${pose.fillers.length} fillers, fill ${shape.fill.toFixed(2)}, cover ${(cover * 100).toFixed(0)}%)`);
}
// Ballast: more for a steeper tip, none once the foot is wide enough, and the kit's vase row carries it.
{ const f = roses, g = [5, 15, 25].map((tilt) => ballast(f, rosePose, tilt)), wide = { ...rosePose, vase: { ...rosePose.vase, profile: rosePose.vase.profile.map(([r, z], k) => (k ? [r, z] : [300, z])) } };
  assert.ok(g[0] === 0 && g[1] > 0 && g[1] < g[2], `ballast grows with the tilt it must survive (${g})`); assert.equal(ballast(f, wide), 0);
  rememberLoose(f, rosePose); assert.equal(looseKit(f).rows.find((r) => r.part === 'vase').ballast, g[1]); }
{ const few = start('3 roses, 2 tulips and 1 daisy'), best = settle(few), first = settle(few, { seed: 0 }); assert.ok(best.residual <= 0.05 && best.look >= first.look, 'the best-looking of the tries is kept'); }
const d = connectorOffset().x, mouth = connectorPoint([-d, 0, SLIM.mouthZ]), top = connectorPoint([0, 0, SLIM.printTop]);
assert.ok(Math.hypot(...mouth) < 1e-12);
assert.ok(Math.hypot(top[0] - d, top[1], top[2] - SLIM.connectorRise) < 1e-12, 'print and assembled connector frames agree');
assert.ok(SLIM.shaftD <= 0.6 * HOLDER.stemD);

// Leaves reuse the proven slide ring and lift the upper stem by exactly its printed thickness.
const leafy = [...rosePose.at.values()].filter((p) => p.collarLeaf !== undefined);
for (const p of leafy) {
  const f = roses.find((f) => rosePose.at.get(f.id) === p), end = stemShapes(p, true, f.species).end;
  assert.ok(Math.hypot(end[0] - p.x, end[1] - p.y, end[2] - p.z) < 1e-8, 'leaf ring lift matches assembled head position');
  assert.ok(p.collarLeafZ >= SLIM.first && p.collarLeafZ <= p.length);
  // Sample the printed ring disk and the cupped blade, including its top and bottom.
  const leaf = stemShapes(p, true, f.species).leaves, d = p.dir, x = p.out, y = { x: d.y*x.z-d.z*x.y, y: d.z*x.x-d.x*x.z, z: d.x*x.y-d.y*x.x };
  const a = p.collarLeaf * Math.PI / 180;
  const check = ([xx, yy, z]) => {
    const u=xx*Math.cos(a)-yy*Math.sin(a), v=xx*Math.sin(a)+yy*Math.cos(a), h=p.collarLeafZ+z;
    const q=[p.socket.x+x.x*u+y.x*v+d.x*h,p.socket.y+x.y*u+y.y*v+d.y*h,p.socket.z+x.z*u+y.z*v+d.z*h];
    assert.ok(leaf.some((s) => segDist(q,q,s.a,s.b) <= s.r+1e-8), 'leaf collision shapes contain printed silhouette');
  };
  for (let k = 0; k < 96; k++) for (const z of [0, LAYER]) {
    const t = k * Math.PI / 48;
    check([5.5*Math.cos(t), 5.5*Math.sin(t), z]);
  }
  for (let i = 0; i <= 24; i++) for (let j = -8; j <= 8; j++) for (const under of [true, false])
    check(leafPoint(null, i / 24, j / 8, under));
}
rememberLoose(roses, rosePose);
const roseKit = looseKit(roses);
assert.equal(roseKit.rows.filter((r) => r.part === 'leaf').reduce((n,r) => n+r.qty,0),leafy.length);
assert.equal(roseKit.builds.filter((b) => b.steps.some((s) => s.startsWith('leaf ring'))).length,leafy.length);

for (let length=150;length<=270;length+=3) { const ps=slimPieces(length); assert.equal(ps.reduce((a,b) => a+b),length); assert.ok(ps.every((n) => n>=30 && n<=120)); }
assert.deepEqual(roseKit.rows.find((r) => r.part==='vase').geometry,{piece:'vase',...rosePose.vase});

// Baby's breath amounts. More adds sprigs that touch nothing, on straight stems of at most 300 mm, and moves nothing;
// None only leaves the sprigs out. A crown with no room gets none.
for (const [id, least] of [['pink-crown', 3], ['garden-mix', 3], ['lilac-meadow', 4], ['red-dozen', 0]]) {
  const { flowers, layout } = readyMade(id), before = JSON.stringify([...layout.at, layout.fillers]), more = moreSprigs(flowers, layout);
  assert.ok(more.length >= least, `${id}: ${more.length} extra sprigs`);
  assert.equal(JSON.stringify([...layout.at, layout.fillers]), before, 'nothing that was there moves');
  assert.deepEqual(moreSprigs(flowers, layout), more, 'the same bouquet gets the same sprigs');
  const full = withSprigs({ ...layout, more }, 'more'), bodies = [...flowers.map((f) => bodyOf(f, full.at.get(f.id))), ...full.fillers.map((p) => bodyOf(p, p))], first = bodies.length - more.length, rim = layout.vase.profile.at(-1)[1];
  more.forEach((p, k) => {
    assert.ok(p.len <= 300 && p.bend === 0 && p.thin && p.z > rim, 'a straight printable stem that clears the rim');
    assert.ok(!vaseContact(bodies[first + k], layout.vase), 'clear of the vase');
    for (let j = 0; j < first + k; j++) assert.equal(overlap(bodies[first + k], bodies[j]) > 1e-9, false, `${id}: sprig ${k} touches ${bodies[j].label}`);
  });
  const none = withSprigs(layout, 'none'), count = (l) => looseKit(flowers, l).rows.filter((r) => r.part === 'sprig_puff').reduce((n, r) => n + r.qty, 0);
  assert.equal(none.at, layout.at); assert.deepEqual(none.fillers, layout.fillers.filter((p) => p.kind === 'foliage')); assert.equal(withSprigs(layout, 'some'), layout);
  const own = layout.fillers.length - none.fillers.length, sprigs = (n) => withSprigs({ ...layout, more }, n).fillers.filter((p) => p.kind === 'sprig').length;
  for (let n = 0; n <= own + more.length + 1; n++) assert.equal(sprigs(n), Math.min(n, own + more.length), `${id}: ${n} sprigs asked for`);
  assert.deepEqual([needsSprigs({ ...layout, more, searched: false }, own + more.length), needsSprigs({ ...layout, more, searched: false }, own + more.length + 1), needsSprigs({ ...layout, more, searched: true }, 'more')], [false, true, false], 'it looks for room only when asked for more than it has found');
  assert.deepEqual(layout.more ?? more, more, `${id}: the stored sprigs are the ones found`);
  assert.deepEqual([count(none), count(full) - count(layout)], [0, 7 * more.length], 'the kit follows the amount');
  const a = bouquetSize(flowers, layout), lift = (p) => ({ ...p, x: p.x + 40, z: p.z + 50, socket: { ...p.socket, x: p.socket.x + 40, z: p.socket.z + 50 } });
  assert.ok(a.tall_mm > rim + 60 && a.tall_mm < 500 && a.wide_mm > 150 && a.wide_mm < 400, `${id} is ${a.tall_mm} x ${a.wide_mm} mm`);
  assert.deepEqual(bouquetSize(flowers, { ...layout, at: new Map([...layout.at].map(([k, p]) => [k, lift(p)])), fillers: layout.fillers.map(lift) }), { ...a, tall_mm: a.tall_mm + 50 }, 'size is measured from the table, and sideways moves change nothing');
  console.log(`ok ${id}: ${more.length} extra sprigs, ${a.tall_mm} x ${a.wide_mm} mm`);
}
assert.equal(bouquetSize([], { at: new Map(), fillers: [] }), null);
// Warm start: an edit settles from the layout on screen. A removal keeps the other flowers where they were,
// clean and in a quarter of the passes; an add ends as clean as a full settle (warm, or by falling back to one);
// and an edit that changes the bowl settles from scratch.
{
  const flowers = start(), shown = settle(flowers);
  let dropped = false;
  const fewer = flowers.filter((f) => dropped || f.species !== 'rose' || !(dropped = true));
  const warm = settle(fewer, { previous: shown });
  assert.equal(warm.iterations, WARM_STEPS, 'a removal settles warm');
  assert.equal(warm.at.size, fewer.length);
  assert.ok(warm.residual < 0.1, `warm removal residual ${warm.residual}`);
  assert.deepEqual(settle(fewer, { previous: shown }), warm, 'the same edit settles identically');
  for (const f of fewer) {
    const p = warm.at.get(f.id), was = shown.at.get(f.id);
    assert.ok(Math.hypot(p.x - was.x, p.y - was.y, p.z - was.z) < 25, `${f.species} stays near where it was`);
    assert.ok(p.bend === 0 || (p.bend >= 45 && p.bend <= 70 && p.bend % 5 === 0), 'printable connector turn');
    assert.ok((vaseContact(bodyOf(f, p), warm.vase)?.depth || 0) < 1, 'whole flower clears vase');
  }
  const more = addFlowers(flowers, 'tulip', 1), added = settle(more, { previous: shown });
  assert.equal(added.at.size, more.length);
  assert.ok(added.residual < 0.1, `warm add residual ${added.residual}`);
  // The opening crown with two roses taken out takes them and one more back among the others, without starting over.
  const all = naturalRoses(), crowned = roundedArrangement(all);
  let list = all.slice(0, 28), now = settle(list, { previous: crowned, vase: crowned.vase });
  for (let n = 29; n <= 31; n++) {
    const before = now; list = addFlowers(list, 'rose', 1); now = settle(list, { previous: before, vase: crowned.vase });
    const p = now.at.get(list.at(-1).id), tops = [...before.at.values()].map((q) => q.z);
    assert.equal(now.iterations, WARM_STEPS, `rose ${n} finds room`); assert.ok(now.residual < 0.1);
    assert.ok(p.z < Math.max(...tops) + 15 && p.z > Math.min(...tops) - 15, `rose ${n} sits level with the others`);
  }
  const roses = pinkRoses(12);
  assert.deepEqual(settle(roses, { previous: settle(pinkRoses(12).slice(1)) }), settle(roses), 'a rose edit that changes the bowl settles from scratch');
  console.log(`ok warm start (removal ${warm.residual.toFixed(3)} mm in ${warm.iterations} passes, add ${added.residual.toFixed(3)} mm in ${added.iterations})`);
}
