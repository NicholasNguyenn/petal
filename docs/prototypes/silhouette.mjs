import { pinkRoses } from '../../app/model.js';
import { settle } from '../../app/settle.js';
// Silhouette of the crown from 8 sides: blooms as balls (radius mm/2 at the bloom centre). For each view, the top
// envelope over x, from the lowest bloom's bottom. fill = envelope area / bounding box (a half-ellipse dome is
// pi/4 = 0.79, a square 1.0); shoulder = envelope height at 70% of the half-width over the full height (dome 0.71).
export function silhouette(fl, pose) {
  const b = fl.map((f) => { const p = pose.at.get(f.id); return { r: f.mm / 2, q: ['x', 'y', 'z'].map((k) => p[k] + p.head[k] * 0.35 * f.mm) }; });
  const base = Math.min(...b.map((x) => x.q[2] - x.r));
  let fill = 0, shoulder = 0, aspect = 0;
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 8, u = (q) => q[0] * Math.cos(a) + q[1] * Math.sin(a);
    const lo = Math.min(...b.map((x) => u(x.q) - x.r)), hi = Math.max(...b.map((x) => u(x.q) + x.r)), top = Math.max(...b.map((x) => x.q[2] + x.r)) - base;
    const env = (X) => Math.max(0, ...b.map((x) => { const d = X - u(x.q); return Math.abs(d) < x.r ? x.q[2] + Math.sqrt(x.r * x.r - d * d) - base : 0; }));
    let area = 0; for (let X = lo; X <= hi; X += 1) area += env(X);
    const mid = (lo + hi) / 2, half = (hi - lo) / 2;
    fill += area / ((hi - lo) * top) / 8; shoulder += (env(mid - 0.7 * half) + env(mid + 0.7 * half)) / 2 / top / 8; aspect += (hi - lo) / top / 8;
  }
  return { fill, shoulder, aspect };
}
if (process.argv[1].endsWith("silhouette.mjs") && process.argv[2]) for (const n of process.argv.slice(2).map(Number)) {
  const fl = pinkRoses(n), s = silhouette(fl, settle(fl));
  console.log(`${n} roses: fill ${s.fill.toFixed(2)} (dome 0.79, square 1.0), shoulder ${s.shoulder.toFixed(2)} (dome 0.71), width/height ${s.aspect.toFixed(2)}`);
}
