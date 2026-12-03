import assert from 'node:assert/strict';
import { start, readRequest, pinkRoses, VASE, HOLDER, SLIM, bodyOf, headShapes, design, stemShapes, connectorOffset, connectorPoint, LAYER, vaseFor, slimPieces } from './model.js';
import { segDist } from './geometry.js';
import { settle, rememberLoose, looseKit, innerRadius, vaseContact, crown, domeNormal, WARM_STEPS } from './settle.js';

for (const request of ['one tulip', 'two daisies and one tulip', 'three roses and two dahlias', '12 lavender', undefined]) {
  const flowers = start(request), before = JSON.stringify(flowers), result = settle(flowers);
  assert.ok(result.residual < 1, `${request || 'opening bouquet'}: residual ${result.residual}`);
  assert.equal(JSON.stringify(flowers), before, 'settling must not edit the request');
  assert.equal(result.at.size, flowers.length, 'keep every requested flower');
  for (const f of flowers) {
    const p = result.at.get(f.id), r = p.thin ? 2.3 : SLIM.shaftD / 2;
    assert.ok(p.bend === 0 || (p.bend >= 45 && p.bend <= 70 && p.bend % 5 === 0), 'printable connector turn');
    if (!p.thin) {
      assert.ok(VASE.floor + (SLIM.first - SLIM.topH - SLIM.shoulder) * p.dir.z > VASE.profile.at(-1)[1], 'first upper collar clears the neck');
      assert.ok(Math.abs(p.dir.x * p.head.x + p.dir.y * p.head.y + p.dir.z * p.head.z - Math.cos(p.bend * Math.PI / 180)) < 1e-10);
    }
    const end = stemShapes(p, false, f.species).end;
    assert.ok(Math.hypot(end[0] - p.x, end[1] - p.y, end[2] - p.z) < 1e-8, 'printed stem/connector ends at head');
    for (let z = VASE.floor + 4; z <= VASE.profile.at(-1)[1]; z += 0.5) {
      const h = z - p.socket.z;
      const x = p.socket.x + p.dir.x / p.dir.z * h, y = p.socket.y + p.dir.y / p.dir.z * h;
      assert.ok(Math.hypot(x, y) + r / p.dir.z <= innerRadius(z) + 0.02, `${f.species} stays in the vase at ${z}`);
    }
    assert.ok((vaseContact(bodyOf(f, p))?.depth || 0) < 1, 'whole flower clears vase');
  }
  assert.deepEqual(settle(flowers), result, 'same request settles identically');
  // Also test an independent request with fresh flower IDs: identities cannot change the pose.
  const fresh = settle(start(request));
  assert.deepEqual([...fresh.at.values()], [...result.at.values()]);
  rememberLoose(flowers, result);
  const kit = looseKit(flowers);
  assert.equal(kit.rows.filter((r) => r.part === 'vase').length, 1);
  assert.ok(kit.rows.every((r) => !['bend', 'foot', 'insert', 'bucket', 'leaf'].includes(r.part)));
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

const roses = pinkRoses(), rosePose = settle(roses);
assert.ok(rosePose.residual < 1);
assert.ok(rosePose.fillers.some((p) => p.kind === 'sprig'), 'white sprigs fill the pink rose crown');
assert.equal(rosePose.residual, 0, 'packed rose dome finishes without reported contacts');
// Fitted petals, cups and collars (2026-11-12) leave room for all four sprays in the denser dome.
assert.equal(rosePose.fillers.filter((p) => p.kind === 'sprig').length, 4, 'all four white sprays fit among the packed roses');
const bloomCentres = roses.map((f) => {
  const p = rosePose.at.get(f.id);
  return { r: f.mm / 2, q: [p.x + p.head.x * 0.35 * f.mm, p.y + p.head.y * 0.35 * f.mm, p.z + p.head.z * 0.35 * f.mm] };
});
const nearestGaps = bloomCentres.map((a, i) => Math.min(...bloomCentres.filter((_, j) => j !== i)
  .map((b) => Math.hypot(...a.q.map((v, k) => v - b.q[k])) - a.r - b.r)));
assert.ok(nearestGaps.reduce((sum, gap) => sum + gap, 0) / nearestGaps.length < 13, 'packed roses close the gaps between blooms');
assert.ok(Math.max(...bloomCentres.map((c) => c.q[2])) < 290, 'top roses stay below the old tall column');
assert.deepEqual(settle(roses), rosePose, 'packed rose dome is deterministic');
const meanBloom = roses.reduce((s, f) => s + f.mm, 0) / roses.length;  // buds, half-open and open roses mixed
assert.ok(Math.max(...[...rosePose.at.values()].map((p) => p.z)) - Math.min(...[...rosePose.at.values()].map((p) => p.z)) < 2.6 * meanBloom, 'rose dome stays within about two and a half bloom diameters tall');
assert.ok(Math.min(...[...rosePose.at.values()].map((p) => p.z)) - VASE.profile.at(-1)[1] < 60, 'lower flowers cover the bare stems above the vase');
// Dome: each head faces its cap normal (upright centre, outward rim), give or take wobble and 5Â° connector steps.
for (const [name, pose] of [['pink roses', rosePose], ['opening bouquet', settle(start())]]) {
  const heads = [...pose.at.values()].filter((p) => !p.thin), dome = crown(heads);
  const off = heads.map((p) => { const n = domeNormal(p, dome); return Math.acos(Math.min(1, n[0] * p.head.x + n[1] * p.head.y + n[2] * p.head.z)) * 180 / Math.PI; });
  assert.ok(off.reduce((a, b) => a + b) / off.length < 20 && Math.max(...off) < 40, `${name} heads follow the dome: ${off.map(Math.round)}`);
  assert.ok(heads.some((p) => p.bend === 0) && heads.some((p) => p.bend >= 45), `${name}: upright centre and outward rim`);
}
const d = connectorOffset().x, mouth = connectorPoint([-d, 0, SLIM.mouthZ]), top = connectorPoint([0, 0, SLIM.printTop]);
assert.ok(Math.hypot(...mouth) < 1e-12);
assert.ok(Math.hypot(top[0] - d, top[1], top[2] - SLIM.connectorRise) < 1e-12, 'print and assembled connector frames agree');
assert.ok(SLIM.shaftD <= 0.6 * HOLDER.stemD);
for (const f of [roses[0], roses[1]]) {
  const piece = design(f).find((p) => p.core), shapes = headShapes(f);
  for (let z = 0; z <= piece.core.at(-1)[1]; z += 0.5) {
    let i = 1; while (piece.core[i][1] < z) i++;
    const [r0, h0] = piece.core[i - 1], [r1, h1] = piece.core[i], radius = r0 + (r1 - r0) * (z - h0) / (h1 - h0);
    for (let a = 0; a < 72; a++) for (const fraction of [0, 0.5, 1]) {
      const q = [radius * fraction * Math.cos(a * Math.PI / 36) * piece.scale, radius * fraction * Math.sin(a * Math.PI / 36) * piece.scale, z * piece.scale + piece.z];
      assert.ok(shapes.some((s) => segDist(q, q, s.a, s.b) <= s.r + 0.001), 'collision model contains the printed support cup');
    }
  }
}
console.log(`ok pink rose crown (${rosePose.residual.toFixed(3)} mm, ${rosePose.fillers.length} fillers)`);

// Leaves reuse the proven slide ring and lift the upper stem by exactly its printed thickness.
const leafy = [...rosePose.at.values()].filter((p) => p.collarLeaf !== undefined);
assert.ok(leafy.length >= 4, 'dark leaves frame the rose canopy without extra neck stems');
for (const p of leafy) {
  const f = roses.find((f) => rosePose.at.get(f.id) === p), end = stemShapes(p, true, f.species).end;
  assert.ok(Math.hypot(end[0] - p.x, end[1] - p.y, end[2] - p.z) < 1e-8, 'leaf ring lift matches assembled head position');
  assert.ok(p.collarLeafZ >= SLIM.first && p.collarLeafZ <= p.length);
  // Sample the printed ring disk and the hull's widest ellipse, including its top and bottom.
  const leaf = stemShapes(p, true, f.species).leaves, d = p.dir, x = p.out, y = { x: d.y*x.z-d.z*x.y, y: d.z*x.x-d.x*x.z, z: d.x*x.y-d.y*x.x };
  const a = p.collarLeaf * Math.PI / 180;
  for (let k = 0; k < 96; k++) for (const z of [0, LAYER]) {
    const t = k * Math.PI / 48;
    for (const [xx, yy] of [[5.5*Math.cos(t), 5.5*Math.sin(t)], [22+15*Math.cos(t), 6.3*Math.sin(t)], [46+0.6*Math.cos(t),0.6*Math.sin(t)]]) {
      const u=xx*Math.cos(a)-yy*Math.sin(a), v=xx*Math.sin(a)+yy*Math.cos(a), h=p.collarLeafZ+z;
      const q=[p.socket.x+x.x*u+y.x*v+d.x*h,p.socket.y+x.y*u+y.y*v+d.y*h,p.socket.z+x.z*u+y.z*v+d.z*h];
      assert.ok(leaf.some((s) => segDist(q,q,s.a,s.b) <= s.r+1e-8), 'leaf collision shapes contain printed silhouette');
    }
  }
}
rememberLoose(roses, rosePose);
const roseKit = looseKit(roses);
assert.equal(roseKit.rows.filter((r) => r.part === 'leaf').reduce((n,r) => n+r.qty,0),leafy.length);
assert.equal(roseKit.builds.filter((b) => b.steps.some((s) => s.startsWith('leaf ring'))).length,leafy.length);

// Eighteen roses use a wider vase and keep the original dome/clearance targets.
const fullRoses = pinkRoses(18), fullInput = JSON.stringify(fullRoses), fullPose = settle(fullRoses), fullVase = vaseFor(fullRoses);
assert.equal(JSON.stringify(fullRoses), fullInput);
assert.equal(fullPose.at.size, 18);
assert.equal(fullPose.residual, 0, '18-rose preset finishes without reported contacts');
assert.equal(fullPose.fillers.filter((p) => p.kind === 'sprig').length, 4);
assert.ok([...fullPose.at.values()].filter((p) => p.collarLeaf !== undefined).length >= 4);
const fullHeads = [...fullPose.at.values()], fullDome = crown(fullHeads);
const fullOff = fullHeads.map((p) => { const n = domeNormal(p, fullDome); return Math.acos(Math.min(1, n[0]*p.head.x+n[1]*p.head.y+n[2]*p.head.z))*180/Math.PI; });
assert.ok(fullOff.reduce((a,b) => a+b)/fullOff.length < 20 && Math.max(...fullOff) < 40);
const fullMean = fullRoses.reduce((n,f) => n+f.mm,0)/fullRoses.length;
assert.ok(Math.max(...fullHeads.map((p) => p.z))-Math.min(...fullHeads.map((p) => p.z)) < 2.6*fullMean);
assert.ok(Math.min(...fullHeads.map((p) => p.z))-fullVase.profile.at(-1)[1] < 60);
const fullCentres = fullRoses.map((f) => { const p=fullPose.at.get(f.id); return {r:f.mm/2,q:['x','y','z'].map((k) => p[k]+p.head[k]*0.35*f.mm)}; });
const fullGaps = fullCentres.map((a,i) => Math.min(...fullCentres.filter((_,j) => j!==i).map((b) => Math.hypot(...a.q.map((v,k) => v-b.q[k]))-a.r-b.r)));
assert.ok(fullGaps.reduce((a,b) => a+b)/fullGaps.length < 13);
assert.ok(Math.max(...fullCentres.map((p) => p.q[2])) < 290);
for (const f of fullRoses) {
  const p=fullPose.at.get(f.id), end=stemShapes(p,true,f.species).end;
  assert.ok(p.bend===0 || p.bend>=45 && p.bend<=70 && p.bend%5===0);
  assert.ok(Math.hypot(end[0]-p.x,end[1]-p.y,end[2]-p.z) < 1e-8);
  assert.ok((vaseContact(bodyOf(f,p),fullVase)?.depth || 0) < 0.05);
}
for (const p of [...fullHeads,...fullPose.fillers]) for (let z=fullVase.floor+4;z<=fullVase.profile.at(-1)[1];z+=0.5) {
  const h=(z-p.socket.z)/p.dir.z, r=p.thin?2.3:SLIM.shaftD/2;
  assert.ok(Math.hypot(p.socket.x+p.dir.x*h,p.socket.y+p.dir.y*h)+r/p.dir.z <= innerRadius(z,fullVase)+0.02);
}
for (let length=150;length<=270;length+=3) { const ps=slimPieces(length); assert.equal(ps.reduce((a,b) => a+b),length); assert.ok(ps.every((n) => n>=30 && n<=120)); }
assert.deepEqual(settle(fullRoses),fullPose,'larger preset is deterministic');
assert.deepEqual(settle(roses),rosePose,'wider vase configuration does not leak into the12-rose baseline');
rememberLoose(fullRoses,fullPose);
const fullKit=looseKit(fullRoses);
assert.deepEqual(fullKit.rows.find((r) => r.part==='vase').geometry,{piece:'vase',...fullVase});
assert.equal(fullKit.builds.length,fullRoses.length+fullPose.fillers.length);
assert.ok(fullKit.rows.filter((r) => r.part==='stem').every((r) => r.geometry.length>=30 && r.geometry.length<=120));
console.log(`ok18-rose crown (${fullPose.residual.toFixed(3)}mm,${fullPose.fillers.length}fillers)`);

// 24 roses stand in the wide-neck vase: clean, all four sprays, heads on the dome and the gaps closed.
{
  const { WIDE_VASE } = await import('./model.js');
  const wide = pinkRoses(24), pose = settle(wide), heads = [...pose.at.values()], dome = crown(heads);
  assert.equal(vaseFor(wide), WIDE_VASE);
  assert.equal(pose.at.size, 24);
  assert.equal(pose.residual, 0, '24-rose preset finishes without reported contacts');
  assert.equal(pose.fillers.filter((p) => p.kind === 'sprig').length, 4);
  const off = heads.map((p) => { const n = domeNormal(p, dome); return Math.acos(Math.min(1, n[0] * p.head.x + n[1] * p.head.y + n[2] * p.head.z)) * 180 / Math.PI; });
  assert.ok(off.reduce((a, b) => a + b) / off.length < 20 && Math.max(...off) < 40, `24 roses follow the dome: ${off.map(Math.round)}`);
  const c = wide.map((f) => { const p = pose.at.get(f.id); return { r: f.mm / 2, q: ['x', 'y', 'z'].map((k) => p[k] + p.head[k] * 0.35 * f.mm) }; });
  const gaps = c.map((a, i) => Math.min(...c.filter((_, j) => j !== i).map((b) => Math.hypot(...a.q.map((v, k) => v - b.q[k])) - a.r - b.r)));
  assert.ok(gaps.reduce((a, b) => a + b) / gaps.length < 13 && Math.max(...c.map((p) => p.q[2])) < 290);
  assert.ok(Math.min(...heads.map((p) => p.z)) - WIDE_VASE.profile.at(-1)[1] < 60);
  console.log(`ok 24-rose crown (${pose.residual.toFixed(3)} mm, ${pose.fillers.length} fillers)`);
}

// 30 roses stand in the wide-mouthed jar: clean, all four sprays, the gaps closed. With this many the heads tilt
// a little further from a perfect dome; the user accepted a 22° mean (2026-11-13) where 20° couldn't be met cleanly.
{
  const { JAR_VASE } = await import('./model.js');
  const jar = pinkRoses(30), pose = settle(jar), heads = [...pose.at.values()], dome = crown(heads);
  assert.equal(vaseFor(jar), JAR_VASE);
  assert.equal(pose.at.size, 30);
  assert.equal(pose.residual, 0, '30-rose preset finishes without reported contacts');
  assert.equal(pose.fillers.filter((p) => p.kind === 'sprig').length, 4);
  const off = heads.map((p) => { const n = domeNormal(p, dome); return Math.acos(Math.min(1, n[0] * p.head.x + n[1] * p.head.y + n[2] * p.head.z)) * 180 / Math.PI; });
  assert.ok(off.reduce((a, b) => a + b) / off.length < 22 && Math.max(...off) < 40, `30 roses follow the dome: ${off.map(Math.round)}`);
  const c = jar.map((f) => { const p = pose.at.get(f.id); return { r: f.mm / 2, q: ['x', 'y', 'z'].map((k) => p[k] + p.head[k] * 0.35 * f.mm) }; });
  const gaps = c.map((a, i) => Math.min(...c.filter((_, j) => j !== i).map((b) => Math.hypot(...a.q.map((v, k) => v - b.q[k])) - a.r - b.r)));
  assert.ok(gaps.reduce((a, b) => a + b) / gaps.length < 13);
  // The roses facing up are the tallest (the user, 2026-11-14), so this crown rises past the smaller ones' 290 mm.
  const tallest = jar.map((f) => { const p = pose.at.get(f.id); return { up: p.head.z >= Math.cos(Math.PI / 6), z: p.z + p.head.z * 0.35 * f.mm }; }).sort((a, b) => b.z - a.z);
  const k = Math.min(3, tallest.filter((h) => h.up).length);
  assert.ok(k > 0 && tallest.slice(0, k).every((h) => h.up), 'the tallest roses of the 30-rose dome face up');
  assert.ok(Math.min(...heads.map((p) => p.z)) - JAR_VASE.profile.at(-1)[1] < 60);
  console.log(`ok 30-rose crown (${pose.residual.toFixed(3)} mm, ${pose.fillers.length} fillers)`);
}

// Warm start: an edit settles from the layout on screen. A removal keeps the other flowers where they were,
// clean and in a quarter of the passes; an add ends as clean as a full settle (warm, or by falling back to one);
// a packed rose dome ignores the previous layout.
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
    assert.ok((vaseContact(bodyOf(f, p))?.depth || 0) < 1, 'whole flower clears vase');
  }
  const more = readRequest('add one tulip', flowers).flowers, added = settle(more, { previous: shown });
  assert.equal(added.at.size, more.length);
  assert.ok(added.residual < 0.1, `warm add residual ${added.residual}`);
  const roses = pinkRoses(12);
  assert.deepEqual(settle(roses, { previous: settle(pinkRoses(12).slice(1)) }), settle(roses), 'a rose dome always settles from scratch');
  console.log(`ok warm start (removal ${warm.residual.toFixed(3)} mm in ${warm.iterations} passes, add ${added.residual.toFixed(3)} mm in ${added.iterations})`);
}
