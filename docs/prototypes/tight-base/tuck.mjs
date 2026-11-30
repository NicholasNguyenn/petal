// Tuck the crown's base in toward the vase lip (a ball on the vase instead of a cap on a stalk of stems), then
// clear contacts and refit fillers. Usage: node tuck.mjs <roses> <drop mm> <extra drop at base> <tuck mm at base> [out]
import fs from 'node:fs';
import { source, bare, check } from './scan-lower.mjs';
import { poseStem, relaxStems, stemWorld } from './app/settle.js';
import { fillWhite, fitLeaves, fitFoliage } from './app/compact-pack.js';
import { domeMetrics, crownCoverage } from './app/silhouette.js';
import { bands } from '../band.mjs';

const [n, drop, extra, tuck] = process.argv.slice(2, 6).map(Number), out = process.argv[6];
const rnd = (x) => Math.round(x * 1000) / 1000, start = source(n), vase = start.spec.vase;
const stems = start.stems.slice(0, n).map(bare).map((s) => ({ ...s, vase }));
const heads = stems.map(poseStem), zTop = Math.max(...heads.map((p) => p.z)), zLow = Math.min(...heads.map((p) => p.z));
const goals = heads.map((p) => {
  const u = (zTop - p.z) / (zTop - zLow), rho = Math.hypot(p.x, p.y), k = rho > 1 ? (rho - tuck * u * u) / rho : 1;
  return { x: p.x * k, y: p.y * k, z: p.z - drop * u - extra * u * u };
});
for (let step = 0; step < 600; step++) {
  if (step < 400) for (let i = 0; i < n; i++) {
    const s = stems[i], p = poseStem(s), g = goals[i], spring = 0.025;
    s.x += (g.x - p.x) * spring; s.y += (g.y - p.y) * spring;
    const shift = Math.max(-0.4, Math.min(0.4, ((g.z - p.z) * spring) / p.dir.z));
    s.length = rnd(s.length + shift); if (s.kink) s.bendAt = rnd(s.bendAt + shift);
  }
  relaxStems(stems);
}
const res = check(stems);
console.log('residual', res.max.toFixed(4), res.pair);
const C = start.spec.dome.c, R = start.spec.dome.r, packed = { stems, placed: stems.map(stemWorld) };
console.log('white', fillWhite(packed, vase, C, R) || fillWhite(packed, vase, C, R)); fitFoliage(packed, vase); console.log('leaves', fitLeaves(packed, C, R));
const r = { ...start.spec, at: new Map(), fillers: [], vase, flowers: start.flowers };
for (const s of packed.stems) { const p = poseStem(s); if (s.item.kind) r.fillers.push(p); else r.at.set(s.item.id, p); }
const m = domeMetrics(r.flowers, r), cov = crownCoverage(r.flowers, r), b = bands(r.flowers, r);
console.log('final residual', check(packed.stems).max.toFixed(4), '| sprays', r.fillers.filter((p) => p.kind === 'sprig').length, 'foliage', r.fillers.filter((p) => p.kind === 'foliage').length);
console.log('fill', m.fill.toFixed(3), 'shoulder', m.shoulder.toFixed(3), 'aspect', m.aspect.toFixed(2), 'aim', m.meanAim.toFixed(1), m.maxAim.toFixed(1), 'rank', m.rank.toFixed(3), 'gap', m.gap.toFixed(2), 'touching', m.touching, 'outlier', m.outlier.toFixed(1), 'collar', (m.lowest - vase.profile.at(-1)[1]).toFixed(1));
console.log('coverage mean', (100 * cov.mean).toFixed(1), 'front', (100 * cov.front).toFixed(1), 'worst', (100 * cov.worst).toFixed(1), '| bottom/middle/top', b.map((v) => (100 * v).toFixed(0)).join(' / '));
if (out) fs.writeFileSync(out, JSON.stringify({ stems: packed.stems.filter((s) => !s.item.kind).map(({ item, vase, index, ...s }) => s), fillers: packed.stems.filter((s) => s.item.kind).map(({ item, vase, index, ...s }) => ({ ...s, kind: item.kind })) }));
