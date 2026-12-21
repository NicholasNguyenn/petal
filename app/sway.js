// Stems that give way when touched, and heads that bump instead of passing through each other. garden.js drives
// this each frame; it is decorative motion and never changes the solved bouquet. Millimetres and seconds, in the
// garden's root frame (z up the vase).
// A swaying stem turns rigidly about its foot. Its state holds turn (a rotation vector: axis × angle), spin (how
// fast turn changes), a damped spring (k, c), the foot, lever (foot to tip) and L2 = |lever|², and held, which
// keeps it awake while something touches it.
import * as THREE from 'three';

export const SWAY_MAX = 0.08;   // rad, about 4.6°
const TAU = Math.PI * 2, BUMP_PASSES = 3, BOUNCE = 0.2;
const axis = new THREE.Vector3(), q = new THREE.Quaternion(), acc = new THREE.Vector3(), pull = new THREE.Vector3();

// A still stem's spring. Longer stems swing a little slower, and i varies each one slightly so neighbours don't
// move in step. Null for a stem too short to sway.
export function swayState(foot, tip, i = 0) {
  const lever = tip.clone().sub(foot), L2 = lever.lengthSq();
  if (L2 < 400) return null;
  const hz = THREE.MathUtils.clamp(2.1 - Math.sqrt(L2) / 400, 1.2, 1.9) * (0.92 + 0.16 * ((i * 0.618) % 1));
  const k = (TAU * hz) ** 2;
  return { turn: new THREE.Vector3(), spin: new THREE.Vector3(), k, c: 2 * 0.2 * Math.sqrt(k), foot: foot.clone(), lever, L2, held: false };
}

// Where a stem turns. A stem standing in a vase levers on its mouth, so a stem that crosses the mouth's height
// (mouthZ) turns about the point where it crosses it: there it can't move, so it never cuts through the neck, and
// the part below swings inside the vase out of sight. Without a vase (mouthZ null), or for a stem that doesn't
// reach the mouth, it turns about its foot.
export function swayPivot(foot, tip, mouthZ = null) {
  if (mouthZ === null || !(foot.z < mouthZ && tip.z > mouthZ)) return foot.clone();
  return foot.clone().lerp(tip, (mouthZ - foot.z) / (tip.z - foot.z));
}

// One spring step of dt seconds. A stem being touched is also drawn toward the turn rate carry (rad/s), as
// strongly as grip. The turn never passes SWAY_MAX.
export function stepSway(s, dt, carry = null, grip = 0) {
  acc.copy(s.turn).multiplyScalar(-s.k).addScaledVector(s.spin, -s.c);
  if (carry && grip) acc.addScaledVector(pull.copy(carry).sub(s.spin), grip);
  s.spin.addScaledVector(acc, dt);
  s.turn.addScaledVector(s.spin, dt);
  const angle = s.turn.length();
  if (angle > SWAY_MAX) { s.turn.multiplyScalar(SWAY_MAX / angle); s.spin.multiplyScalar(0.6); }
}

// The turn that moves a point at lever l from the foot by the vector v (its part square to l): l × v / |l|².
export const turnFor = (out, l, v) => out.crossVectors(l, v).divideScalar(l.lengthSq());

// Where a point that stands at point with its stem upright is now, with the stem turned by s (null: upright).
export function turned(out, point, s) {
  const angle = s ? s.turn.length() : 0;
  out.copy(point);
  if (angle < 1e-7) return out;
  q.setFromAxisAngle(axis.copy(s.turn).divideScalar(angle), angle);
  return out.sub(s.foot).applyQuaternion(q).add(s.foot);
}

// Bumps. balls: [{ crown: { c, r }, s }], where a crown is a ball round a head (or a filler's leaves) with its
// stem upright, and s is that stem's state, or null while it's still. Two crowns may never come closer than they
// stood at rest, or than their balls touching if they stood further apart. An overlap is split between the two
// stems, each turned just enough to move its crown half the way out, and a closing speed bounces back softly.
// wake(ball) gives a still stem a state when it's bumped, so a push passes along the bunch. Returns how many
// overlaps it resolved.
const n = new THREE.Vector3(), la = new THREE.Vector3(), lb = new THREE.Vector3(), ta = new THREE.Vector3(), tb = new THREE.Vector3(), v = new THREE.Vector3();
export function bumpCrowns(balls, wake) {
  let contacts = 0;
  for (const b of balls) b.at ||= new THREE.Vector3();
  for (let pass = 0; pass < BUMP_PASSES; pass++) {
    for (const b of balls) turned(b.at, b.crown.c, b.s);
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const A = balls[i], B = balls[j];
      if (!A.s && !B.s) continue;
      const touch = A.crown.r + B.crown.r, rest = A.crown.c.distanceTo(B.crown.c);
      if (rest > touch + 80) continue;   // too far apart to meet within SWAY_MAX
      const d = A.at.distanceTo(B.at), allowed = Math.min(rest, touch);
      if (d >= allowed - 0.05) continue;
      A.s ||= wake(A); B.s ||= wake(B);
      if (!A.s || !B.s) continue;
      if (d > 1e-6) n.subVectors(A.at, B.at).divideScalar(d); else n.copy(A.at).sub(A.s.foot).normalize();
      // Each crown's lever from its foot, and how fast the two are closing along the line between them.
      la.subVectors(A.at, A.s.foot); lb.subVectors(B.at, B.s.foot);
      const closing = v.crossVectors(A.s.spin, la).dot(n) - v.crossVectors(B.s.spin, lb).dot(n);
      const half = (allowed - d) / 2, kick = closing < 0 ? (-(1 + BOUNCE) * closing) / 2 : 0;
      turnFor(ta, la, n); turnFor(tb, lb, n);
      A.s.turn.addScaledVector(ta, half); A.s.spin.addScaledVector(ta, kick);
      B.s.turn.addScaledVector(tb, -half); B.s.spin.addScaledVector(tb, -kick);
      A.s.held = B.s.held = true;
      turned(A.at, A.crown.c, A.s); turned(B.at, B.crown.c, B.s);
      contacts++;
    }
  }
  return contacts;
}
