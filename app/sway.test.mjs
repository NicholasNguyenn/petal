import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SWAY_MAX, swayState, swayPivot, cutGeometry, hitBall, hitRod, stepSway, turnFor, turned, bumpCrowns } from './sway.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// Two upright 300 mm stems with a 30 mm ball of a head on each, centres gap mm apart.
function pair(gap) {
  return [-gap / 2, gap / 2].map((x, i) => ({ foot: V(x, 0, 0), tip: V(x, 0, 300), crown: { c: V(x, 0, 310), r: 30 }, i, s: null }));
}
const wake = (b) => (b.s = swayState(b.foot, b.tip, b.i));
// Run t seconds at 60 frames a second, as garden.js does: springs first, then bumps. Returns the closest the two
// crowns came and the most either stem turned.
function run(balls, t) {
  let closest = Infinity, most = 0;
  for (let f = 0; f < t * 60; f++) {
    for (const b of balls) if (b.s) stepSway(b.s, 1 / 60);
    bumpCrowns(balls, wake);
    const [a, b] = balls.map((x) => turned(new THREE.Vector3(), x.crown.c, x.s));
    closest = Math.min(closest, a.distanceTo(b));
    for (const x of balls) if (x.s) most = Math.max(most, x.s.turn.length());
  }
  return { closest, most };
}
// Fling stem A toward B (+x) as a quick brush past it would.
const fling = (b, speed = 1.2) => { wake(b); turnFor(b.s.spin, b.s.lever, V(speed * 300, 0, 0)); };

// Heads already touching at rest can't come any closer: A's swing pushes B instead, which starts swaying.
{
  const balls = pair(50);
  fling(balls[0]);
  const { closest, most } = run(balls, 4);
  assert.ok(closest > 50 - 0.5, `touching heads came ${closest.toFixed(2)} mm apart, closer than the 50 mm they stood`);
  assert.ok(balls[1].s && most > 0.01, 'the bumped neighbour woke and moved');
  for (const b of balls) assert.ok(b.s.turn.length() < 2e-3, 'both settle back upright');
}

// Heads standing apart can close the gap until their balls touch, but no further.
{
  const balls = pair(68);
  fling(balls[0], 2);
  const { closest } = run(balls, 4);
  assert.ok(closest < 62, `A should reach B (closest ${closest.toFixed(2)} mm)`);
  assert.ok(closest > 60 - 0.5, `the balls overlapped: ${closest.toFixed(2)} mm apart, less than 60`);
}

// A swing away from a neighbour leaves it still (until the spring brings A back past upright into it), and one
// too far off to meet is never touched.
{
  const balls = pair(50);
  fling(balls[0], -1.2);
  run(balls, 0.25);
  assert.equal(balls[1].s, null, 'swinging away does not bump');
  run(balls, 2);
  assert.ok(balls[1].s, 'the swing back does');
  const far = pair(200);
  fling(far[0], 3);
  run(far, 2);
  assert.equal(far[1].s, null, 'a head 200 mm off is never touched');
}

// A stem being carried by the pointer follows it, but never past SWAY_MAX.
{
  const s = swayState(V(0, 0, 0), V(0, 0, 300));
  const carry = turnFor(new THREE.Vector3(), s.lever, V(3000, 0, 0));
  let most = 0;
  for (let f = 0; f < 30; f++) { stepSway(s, 1 / 60, carry, 10); most = Math.max(most, s.turn.length()); }
  assert.ok(most > 0.05 && most <= SWAY_MAX + 1e-9, `turn peaked at ${most.toFixed(3)} rad`);
  assert.ok(turned(new THREE.Vector3(), V(0, 0, 300), s).x > 0, 'the tip moves the way the pointer does');
}
// A stem in a vase turns about where it passes the mouth, so at full sway it doesn't move there (it would cut
// through the neck by about 8 mm if it turned about its foot). Without a vase, or below the mouth, the foot.
{
  const foot = V(10, 0, 4), tip = V(40, 0, 304), mouth = 105;
  const pivot = swayPivot(foot, tip, mouth), atMouth = foot.clone().lerp(tip, (mouth - 4) / 300);
  assert.ok(pivot.distanceTo(atMouth) < 1e-9 && pivot.z === mouth, 'the pivot is where the stem crosses the mouth');
  for (const [from, label, limit] of [[pivot, 'mouth', 1e-6], [foot, 'foot', Infinity]]) {
    const s = swayState(from, tip);
    s.turn.set(0, SWAY_MAX, 0);   // the most a stem turns
    const moved = turned(V(0, 0, 0), atMouth, s).distanceTo(atMouth);
    if (limit === Infinity) assert.ok(moved > 7, `about the foot the stem moved ${moved.toFixed(2)} mm at the mouth`);
    else assert.ok(moved < limit, `about the ${label} the stem moved ${moved.toFixed(4)} mm at the mouth`);
  }
  assert.deepEqual(swayPivot(foot, tip, null), foot, 'no vase: the foot');
  assert.deepEqual(swayPivot(foot, V(40, 0, 90), mouth), foot, 'a stem that ends below the mouth: the foot');
}
// Cut at the mouth, the part below holds still, so a full sway can't swing the foot out through the vase. The two
// parts meet at the cut and keep the whole surface between them.
{
  const area = (g) => { const a = g.attributes.position, p = [0, 1, 2].map(() => V(0, 0, 0)); let sum = 0;
    for (let i = 0; i < a.count; i += 3) { p.forEach((q, k) => q.fromBufferAttribute(a, i + k)); sum += p[1].sub(p[0]).cross(p[2].sub(p[0])).length() / 2; }
    return sum; };
  const stem = new THREE.CylinderGeometry(2.5, 2.5, 300, 20).rotateX(Math.PI / 2), lean = new THREE.Matrix4().makeRotationY(0.1).setPosition(20, 0, 154);
  const [above, below] = [true, false].map((side) => cutGeometry(stem, lean, 105, side));
  const z = [above, below].map((g) => { const b = g.clone().applyMatrix4(lean); b.computeBoundingBox(); return b.boundingBox; });
  assert.ok(Math.abs(z[0].min.z - 105) < 1e-3 && Math.abs(z[1].max.z - 105) < 1e-3, 'both parts end at the mouth');
  assert.ok(Math.abs(area(above) + area(below) - area(stem.toNonIndexed())) < 0.1, 'nothing is lost at the cut');
}
// The mouse's simple shapes: a ray meets a stretched, moved ball and a rod at the right distance, or misses.
{
  const ray = (x) => new THREE.Ray(V(x, 0, 100), V(0, 0, -1)), toUnit = new THREE.Matrix4().makeScale(30, 30, 10).setPosition(5, 0, 20).invert();
  assert.ok(Math.abs(hitBall(ray(5), toUnit) - 70) < 1e-6 && hitBall(ray(36), toUnit) === Infinity, 'the ball');
  assert.equal(hitBall(new THREE.Ray(V(5, 0, 100), V(0, 0, 1)), toUnit), Infinity, 'a ball behind the eye is missed');
  assert.ok(Math.abs(hitRod(ray(2), V(0, -50, 20), V(0, 50, 20), 2.5) - 80) < 1e-6 && hitRod(ray(3), V(0, -50, 20), V(0, 50, 20), 2.5) === Infinity, 'the rod');
}
console.log('Swaying stems settle upright, follow the pointer within SWAY_MAX, and bumped heads never pass through each other.');
