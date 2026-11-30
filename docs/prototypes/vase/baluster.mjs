// A baluster vase after the user's reference (a guanyin-style porcelain vase): flared foot, slim low waist, body
// widening to a high shoulder, short narrow neck, flared mouth. Radii are measured from the reference as fractions
// of its height, then scaled so its neck matches the stems' neck; a spiral-vase wall must stay within 45°, so the
// bulge is eased back if a wide neck makes the shoulder turn too sharp.
// Usage: node baluster.mjs <height mm> <neck radius mm> [glaze]   -> prints the vase JSON
export const REF = [[0, 0.165], [0.025, 0.163], [0.06, 0.152], [0.15, 0.146], [0.3, 0.17], [0.45, 0.192], [0.6, 0.208], [0.72, 0.215],
  [0.8, 0.205], [0.86, 0.172], [0.9, 0.138], [0.92, 0.13], [0.95, 0.134], [1, 0.157]];
const NECK = 0.13;
// Catmull-Rom through the reference points (z/H, r/H), sampled by height.
function curve(t) {
  let i = REF.findIndex(([z], k) => k > 0 && z >= t); if (i < 1) i = REF.length - 1;
  const p = (k) => REF[Math.max(0, Math.min(REF.length - 1, k))], [p0, p1, p2, p3] = [p(i - 2), p(i - 1), p(i), p(i + 1)];
  const u = (t - p1[0]) / (p2[0] - p1[0]), h = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u ** 3);
  return h(p0[1], p1[1], p2[1], p3[1]);
}
export function baluster(H, neck, color = 'slate', wall = 0.8, floor = 4) {
  const zs = [0, 6, ...Array.from({ length: 36 }, (_, k) => 6 + ((H - 6) * (k + 1)) / 36)];
  for (let ease = 1; ease > 0.3; ease -= 0.02) {
    const scale = neck / NECK, prof = zs.map((z) => [Math.round((neck + (curve(z / H) - NECK) * scale * ease) * 100) / 100, Math.round(z * 100) / 100]);
    if (prof.every((p, i) => !i || Math.abs(p[0] - prof[i - 1][0]) <= 0.95 * (p[1] - prof[i - 1][1]))) return { profile: prof, wall, floor, flutes: 0, color, ease: Math.round(ease * 100) / 100 };
  }
  throw new Error('no printable baluster for this height and neck');
}
if (process.argv[1].split(/[\\/]/).pop() === 'baluster.mjs') {
  const [H, neck, color] = process.argv.slice(2), v = baluster(+H, +neck, color);
  const widest = Math.max(...v.profile.map(([r]) => r)), narrowest = Math.min(...v.profile.filter(([, z]) => z > 0.85 * +H).map(([r]) => r));
  console.error(`height ${H}, neck ${narrowest}, widest ${(2 * widest).toFixed(0)} mm (height/width ${(+H / (2 * widest)).toFixed(2)}), bulge kept ${v.ease}`);
  const { ease, ...vase } = v; console.log(JSON.stringify(vase));
}

// The same silhouette fitted around a solved profile: its height and neck stay, and it never goes narrower than the
// profile the stems were solved against.
export function balusterOver(solved, color = 'slate', wall = 0.8, floor = 4) {
  const H = solved.at(-1)[1], neck = Math.min(...solved.filter(([, z]) => z > H - 15).map(([r]) => r));
  const at = (z) => { for (let i = 1; i < solved.length; i++) { const [r1, z1] = solved[i - 1], [r2, z2] = solved[i]; if (z <= z2) return r1 + ((r2 - r1) * (z - z1)) / (z2 - z1); } return solved.at(-1)[0]; };
  const zs = [0, 6, ...Array.from({ length: 36 }, (_, k) => 6 + ((H - 6) * (k + 1)) / 36)];
  for (let ease = 1; ease > 0.3; ease -= 0.02) {
    const prof = zs.map((z) => [Math.round(Math.max(neck + (curve(z / H) - NECK) * (neck / NECK) * ease, at(z)) * 100) / 100, Math.round(z * 100) / 100]);
    if (prof.every((p, i) => !i || Math.abs(p[0] - prof[i - 1][0]) <= 0.95 * (p[1] - prof[i - 1][1]))) return { profile: prof, wall, floor, flutes: 0, color, ease: Math.round(ease * 100) / 100 };
  }
  throw new Error('no printable baluster around this profile');
}
