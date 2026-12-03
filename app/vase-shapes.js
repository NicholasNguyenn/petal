// Vase body shapes for the Arrangement step. A shape redraws only the body below the neck, and only outward: the
// neck and lip the stems were solved against stay exactly as designed and the inside is never smaller at any
// height, so a shape swaps in without re-settling (the approach of docs/prototypes/vase/vaseshape.mjs and
// baluster.mjs). Walls stay within 45° and profiles within 48 points, so the vase still prints in spiral-vase mode
// and passes serve.py.
export const VASE_SHAPES = ['baluster', 'pear', 'urn', 'straight'];
// The shipped vases: the tall crown vases are balusters, the short vase for mixed bouquets a straight bottle.
export const designedShape = (vase) => (vase.profile.at(-1)[1] > 150 ? 'baluster' : 'straight');

const radiusAt = (prof, z) => {
  for (let i = 1; i < prof.length; i++) { const [r1, z1] = prof[i - 1], [r2, z2] = prof[i]; if (z <= z2) return r1 + ((r2 - r1) * (z - z1)) / (z2 - z1); }
  return prof.at(-1)[0];
};
const ease = (t) => t * t * (3 - 2 * t);           // smoothstep: steepest mid-way, at 1.5x its average slope
const rise = (t) => Math.sin((Math.PI / 2) * t);   // steepest at the start, at π/2 its average slope

// peak: where the body is widest, as a fraction of the body's height (pulled down when the shoulder needs room to
// stay within 45°); foot and waist radii are fractions of the widest; extra: mm wider than the designed body.
// Proportions follow the user's baluster reference (foot 0.77, waist 0.68 at 15%, widest at 72-75%).
const SHAPES = {
  baluster: { peak: 0.75, foot: 0.77, waist: [0.15, 0.68], extra: 6 },
  pear: { peak: 0.3, foot: 0.84, extra: 10 },
  urn: { peak: 0.5, foot: 0.74, waist: [0.12, 0.64], extra: 8 },
  straight: { peak: 1, foot: 1, extra: 0, linear: true },
};

// The vase reshaped, or null if this shape cannot fit around it within the limits.
export function shapeVase(vase, shape) {
  const spec = SHAPES[shape], old = vase.profile;
  if (!spec) return null;
  const H = old.at(-1)[1], upper = old.filter(([, z]) => z > 0.7 * H), N = Math.min(...upper.map(([r]) => r));
  const zN = upper.find(([r]) => r <= N + 0.01)[1];   // the neck, kept as designed with everything above it
  const below = old.filter(([, z]) => z < zN), M = Math.max(...below.map(([r]) => r));
  const steep = spec.linear ? 1 / 0.9 : 1.55;          // shoulder length per mm of radius lost
  let B = M + spec.extra;
  if (zN - steep * (B - N) < 8) B = N + (zN - 8) / steep;
  const zp = Math.max(8, Math.min(spec.peak * zN, zN - steep * (B - N)));
  const F = spec.foot * B, [wf, wr] = spec.waist || [0, spec.foot], zw = wf * zN, W = wr * B;
  const design = (z) => {
    if (z >= zp) { const t = (z - zp) / (zN - zp); return B + (N - B) * (spec.linear ? t : ease(t)); }
    if (zw && z <= zw) return F + (W - F) * ease(z / zw);
    const z0 = zw || 0, r0 = zw ? W : F;
    return r0 + (B - r0) * rise((z - z0) / (zp - z0));
  };
  // Sample at every designed height (so the new outline covers the old one between points) plus enough even steps.
  const keep = old.filter(([, z]) => z >= zN), zs = new Set(below.map(([, z]) => z));
  const extra = Math.max(6, 40 - zs.size - keep.length);
  for (const z of [zp, zw, ...Array.from({ length: extra }, (_, k) => 6 + ((zN - 6) * (k + 0.5)) / extra)]) {
    if (z > 0 && z < zN && [...zs].every((y) => Math.abs(y - z) > 1.5)) zs.add(Math.round(z * 100) / 100);
  }
  const z = [...zs].sort((a, b) => a - b), r = z.map((h) => Math.ceil(Math.max(design(h), radiusAt(old, h)) * 100) / 100);
  const pts = [...z.map((h, i) => [r[i], h]), ...keep], fixed = z.length;
  // Keep walls within 45° by widening only (never inside the designed outline); the neck and lip never move.
  for (let pass = 0, moved = true; moved && pass < 60; pass++) {
    moved = false;
    for (let i = 1; i < pts.length; i++) {
      const dz = pts[i][1] - pts[i - 1][1];
      if (pts[i][0] - pts[i - 1][0] > dz + 1e-9 && i - 1 < fixed) { pts[i - 1][0] = Math.ceil((pts[i][0] - dz) * 100) / 100; moved = true; }
      if (pts[i - 1][0] - pts[i][0] > dz + 1e-9 && i < fixed) { pts[i][0] = Math.ceil((pts[i - 1][0] - dz) * 100) / 100; moved = true; }
    }
  }
  const ok = pts.length <= 48 && pts[0][1] === 0 && pts[1][1] > vase.floor
    && pts.every((p, i) => !i || (p[1] > pts[i - 1][1] && Math.abs(p[0] - pts[i - 1][0]) <= p[1] - pts[i - 1][1] + 1e-9))
    && old.every(([oldR, h]) => radiusAt(pts, h) >= oldR - 1e-6);
  return ok ? { ...vase, profile: pts } : null;
}
