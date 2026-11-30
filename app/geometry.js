// Collision geometry: capsules (a segment swept by a radius; a ball is a capsule of zero length) and how
// deeply two sets of them overlap. No flower knowledge here: app/model.js builds the shapes from the same
// numbers that draw the preview and print the parts.
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const clamp01 = (t) => Math.max(0, Math.min(1, t));
const len = (a) => Math.hypot(a[0], a[1], a[2]);

export const capsule = (a, b, r) => ({ a, b, r });
export const ball = (c, r) => ({ a: c, b: c, r });

// Closest distance between segments p1-q1 and p2-q2 (Ericson, Real-Time Collision Detection, 5.1.9).
export function closestPoints(p1, q1, p2, q2) {
  const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2);
  const a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r);
  let s = 0, t = 0;
  if (a > 1e-12 || e > 1e-12) {
    if (a <= 1e-12) t = clamp01(f / e);
    else {
      const c = dot(d1, r);
      if (e <= 1e-12) s = clamp01(-c / a);
      else {
        const b = dot(d1, d2), den = a * e - b * b;
        s = den > 1e-12 ? clamp01((b * f - c * e) / den) : 0;
        t = (b * s + f) / e;
        if (t < 0) { t = 0; s = clamp01(-c / a); } else if (t > 1) { t = 1; s = clamp01((b - c) / a); }
      }
    }
  }
  return [add(p1, mul(d1, s)), add(p2, mul(d2, t))];
}
export const segDist = (p1, q1, p2, q2) => { const [a, b] = closestPoints(p1, q1, p2, q2); return len(sub(a, b)); };

// How far two capsules overlap, counting `gap` mm of required clearance (positive = too close).
export const depth = (A, B, gap = 0) => A.r + B.r + gap - segDist(A.a, A.b, B.a, B.b);

// A set of shapes with a bounding ball, so far-apart parts are skipped cheaply.
export function body(shapes, label = '') {
  const pts = shapes.flatMap((s) => [s.a, s.b]), c = mul(pts.reduce(add, [0, 0, 0]), 1 / pts.length);
  return { label, shapes, c, r: Math.max(...shapes.map((s) => Math.max(len(sub(s.a, c)), len(sub(s.b, c))) + s.r)) };
}

// The deepest overlap between two bodies (or -Infinity when their bounding balls are clear).
// Only shapes that reach the other body's bounding ball are paired, and a pair whose ends are too far apart to
// touch is skipped before the exact segment distance.
export function overlap(A, B, gap = 0) {
  if (len(sub(A.c, B.c)) > A.r + B.r + gap) return -Infinity;
  const near = (S, O) => S.shapes.filter((s) => len(sub(s.a, O.c)) <= s.r + O.r + gap + len(sub(s.b, s.a))).map((s) => [s, s.r + len(sub(s.b, s.a))]);
  const bs = near(B, A);
  let worst = -Infinity;
  for (const [s, sr] of near(A, B)) for (const [t, tr] of bs) if (len(sub(s.a, t.a)) <= sr + tr + gap) worst = Math.max(worst, depth(s, t, gap));
  return worst;
}
