// Collision geometry: capsules (a segment swept by a radius; a ball is a capsule of zero length) and how
// deeply two sets of them overlap. No flower knowledge here: app/model.js builds the shapes from the same
// numbers that draw the preview and print the parts.
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const clamp01 = (t) => Math.max(0, Math.min(1, t));

export const capsule = (a, b, r) => ({ a, b, r });
export const ball = (c, r) => ({ a: c, b: c, r });

// Closest points of segments p1-q1 and p2-q2 (Ericson, Real-Time Collision Detection, 5.1.9), as the
// parameters s and t along each, written into out[0] and out[1]. No arrays are made: collision checks call this
// millions of times per bouquet, and the arithmetic matches closestPoints() exactly.
export function segParams(p1, q1, p2, q2, out) {
  const d1x = q1[0] - p1[0], d1y = q1[1] - p1[1], d1z = q1[2] - p1[2];
  const d2x = q2[0] - p2[0], d2y = q2[1] - p2[1], d2z = q2[2] - p2[2];
  const rx = p1[0] - p2[0], ry = p1[1] - p2[1], rz = p1[2] - p2[2];
  const a = d1x * d1x + d1y * d1y + d1z * d1z, e = d2x * d2x + d2y * d2y + d2z * d2z, f = d2x * rx + d2y * ry + d2z * rz;
  let s = 0, t = 0;
  if (a > 1e-12 || e > 1e-12) {
    if (a <= 1e-12) t = clamp01(f / e);
    else {
      const c = d1x * rx + d1y * ry + d1z * rz;
      if (e <= 1e-12) s = clamp01(-c / a);
      else {
        const b = d1x * d2x + d1y * d2y + d1z * d2z, den = a * e - b * b;
        s = den > 1e-12 ? clamp01((b * f - c * e) / den) : 0;
        t = (b * s + f) / e;
        if (t < 0) { t = 0; s = clamp01(-c / a); } else if (t > 1) { t = 1; s = clamp01((b - c) / a); }
      }
    }
  }
  out[0] = s; out[1] = t;
}
const ST = new Float64Array(2);
export function closestPoints(p1, q1, p2, q2) {
  segParams(p1, q1, p2, q2, ST);
  return [add(p1, mul(sub(q1, p1), ST[0])), add(p2, mul(sub(q2, p2), ST[1]))];
}
export function segDist(p1, q1, p2, q2) {
  segParams(p1, q1, p2, q2, ST);
  const s = ST[0], t = ST[1];
  return Math.hypot(p1[0] + (q1[0] - p1[0]) * s - (p2[0] + (q2[0] - p2[0]) * t), p1[1] + (q1[1] - p1[1]) * s - (p2[1] + (q2[1] - p2[1]) * t),
    p1[2] + (q1[2] - p1[2]) * s - (p2[2] + (q2[2] - p2[2]) * t));
}
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

// How far two capsules overlap, counting `gap` mm of required clearance (positive = too close).
export const depth = (A, B, gap = 0) => A.r + B.r + gap - segDist(A.a, A.b, B.a, B.b);

// A set of shapes with a bounding ball, so far-apart parts are skipped cheaply.
// Plain loops and sqrt (settling builds bodies hundreds of thousands of times; the ball only skips pairs).
export function body(shapes, label = '') {
  let x = 0, y = 0, z = 0, r = -Infinity;
  for (const { a, b } of shapes) { x += a[0]; y += a[1]; z += a[2]; x += b[0]; y += b[1]; z += b[2]; }
  const k = 1 / (2 * shapes.length), cx = x * k, cy = y * k, cz = z * k, c = [cx, cy, cz];
  for (const { a, b, r: sr } of shapes) {
    const ax = a[0] - cx, ay = a[1] - cy, az = a[2] - cz, bx = b[0] - cx, by = b[1] - cy, bz = b[2] - cz;
    const d = Math.sqrt(Math.max(ax * ax + ay * ay + az * az, bx * bx + by * by + bz * bz)) + sr;
    if (d > r) r = d;
  }
  return { label, shapes, c, r };
}

// The deepest overlap between two bodies (or -Infinity when their bounding balls are clear).
// Only shapes that reach the other body's bounding ball are paired, and a pair whose ends are too far apart to
// touch is skipped before the exact segment distance. Callers compare near misses (negative depths) too, so
// exactly those pairs count. Runs of 8 near shapes share a ball holding each one's reach (its end a plus its
// length and radius); two runs whose balls are clear hold no pair that passes, so they are skipped whole.
const RUN = 8;
export function overlap(A, B, gap = 0) {
  if (dist(A.c, B.c) > A.r + B.r + gap) return -Infinity;
  const near = (S, O) => {
    const shapes = [], reach = [], runs = [];
    for (const s of S.shapes) { const l = dist(s.b, s.a); if (dist(s.a, O.c) <= s.r + O.r + gap + l) { shapes.push(s); reach.push(s.r + l); } }
    for (let from = 0; from < shapes.length; from += RUN) {
      const to = Math.min(shapes.length, from + RUN), c = [0, 0, 0];
      for (let i = from; i < to; i++) for (let k = 0; k < 3; k++) c[k] += shapes[i].a[k] / (to - from);
      let R = 0;
      for (let i = from; i < to; i++) R = Math.max(R, dist(shapes[i].a, c) + reach[i]);
      runs.push({ from, to, c, R });
    }
    return { shapes, reach, runs };
  };
  const as = near(A, B), bs = near(B, A);
  let worst = -Infinity;
  for (const ra of as.runs) for (const rb of bs.runs) {
    if (dist(ra.c, rb.c) > ra.R + rb.R + gap + 1e-6) continue;
    for (let i = ra.from; i < ra.to; i++) {
      const s = as.shapes[i], sr = as.reach[i];
      for (let j = rb.from; j < rb.to; j++) { const t = bs.shapes[j]; if (dist(s.a, t.a) <= sr + bs.reach[j] + gap) worst = Math.max(worst, depth(s, t, gap)); }
    }
  }
  return worst;
}
