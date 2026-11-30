// Coverage of the crown outline by height band (bottom / middle / top thirds), same projection as crownCoverage.
import { pinkRoses, bodyOf, headShapes } from '../../app/model.js';
import { roundedArrangement } from '../../app/dome.js';

const hull = (ps) => { ps.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = (qs) => { const h = []; for (const p of qs) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(p); } return h.slice(0, -1); }; return half(ps).concat(half([...ps].reverse())); };
const inside = (poly, x, y) => poly.every((p, i) => { const q = poly[(i + 1) % poly.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) >= 0; });

export function bands(flowers, pose, { extra = [], cell = 2.5, n = 3 } = {}) {
  const caps = flowers.flatMap((f) => bodyOf(f, pose.at.get(f.id)).shapes.slice(-headShapes(f).length));
  const fill = extra; // capsules that count as cover but don't shape the outline (fillers' heads)
  const out = Array.from({ length: n }, () => 0), cnt = Array.from({ length: n }, () => 0);
  for (let view = 0; view < 8; view++) {
    const az = (-84.7 + view * 45) * Math.PI / 180, el = Math.PI / 6;
    const project = (p) => [-p[0] * Math.sin(az) + p[1] * Math.cos(az), p[2] * Math.cos(el) - (p[0] * Math.cos(az) + p[1] * Math.sin(az)) * Math.sin(el)];
    const shapes = caps.map((c) => ({ a: project(c.a), b: project(c.b), r: c.r }));
    const cover = shapes.concat(fill.map((c) => ({ a: project(c.a), b: project(c.b), r: c.r })));
    const outline = [];
    for (let a = 0; a < 2 * Math.PI; a += Math.PI / 32) {
      const x = Math.cos(a), y = Math.sin(a); let best = null, value = -Infinity;
      for (const c of shapes) for (const p of [c.a, c.b]) { const v = p[0] * x + p[1] * y + c.r; if (v > value) { value = v; best = [p[0] + x * c.r, p[1] + y * c.r]; } }
      outline.push(best);
    }
    const [neck, z] = pose.vase.profile.at(-1);
    for (let a = 0; a < 2 * Math.PI; a += Math.PI / 16) outline.push([neck * Math.cos(a), z * Math.cos(el) + neck * Math.sin(a) * Math.sin(el)]);
    const poly = hull(outline), ys = poly.map((p) => p[1]), xs = poly.map((p) => p[0]);
    const y0 = Math.min(...ys), y1 = Math.max(...ys), x0 = Math.min(...xs), x1 = Math.max(...xs);
    for (let y = y0 + cell / 2; y < y1; y += cell) for (let x = x0 + cell / 2; x < x1; x += cell) {
      if (!inside(poly, x, y)) continue;
      const b = Math.min(n - 1, Math.floor(((y - y0) / (y1 - y0)) * n));
      cnt[b]++;
      if (cover.some((c) => { const dx = c.b[0] - c.a[0], dy = c.b[1] - c.a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - c.a[0]) * dx + (y - c.a[1]) * dy) / L)) : 0; return (x - c.a[0] - t * dx) ** 2 + (y - c.a[1] - t * dy) ** 2 <= c.r * c.r; })) out[b]++;
    }
  }
  return out.map((v, i) => v / cnt[i]);
}

if (process.argv[1].endsWith('crown-bands.mjs')) for (const count of [12, 18, 24, 30]) {
  const fl = pinkRoses(count), pose = roundedArrangement(fl);
  console.log(count, 'bottom / middle / top:', bands(fl, pose).map((v) => (100 * v).toFixed(0) + '%').join(' / '));
}
