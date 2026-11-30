// Re-solve a rounded crown on a lower, wider-wrapping surface. Env: EDGE STRETCH CZ NECK. Usage: node ball.mjs <roses> [out.json]
import fs from 'node:fs';
import { pinkRoses } from './app/model.js';
import { settleDome } from './app/compact-ball.js';
import { domeMetrics, crownCoverage, baseCoverage } from './app/silhouette.js';
import { bodyOf, stemShapes } from './app/model.js';
import { bands } from '../band.mjs';
const n = +process.argv[2], out = process.argv[3], fl = pinkRoses(n), t = performance.now();
const r = settleDome(fl);
const m = domeMetrics(fl, r), cov = crownCoverage(fl, r), b = bands(fl, r);
const green = [...fl.flatMap((f) => (stemShapes(r.at.get(f.id), true, 'rose').leaves || []).slice(-1)), ...r.fillers.filter((p) => p.kind === 'foliage').flatMap((p) => bodyOf({ kind: 'foliage' }, p).shapes.slice(-4))];
console.log('seconds', ((performance.now() - t) / 1000).toFixed(0), '| dome', JSON.stringify(r.dome), '| sprays', r.fillers.filter((p) => p.kind === 'sprig').length, 'foliage', r.fillers.filter((p) => p.kind === 'foliage').length);
console.log('fill', m.fill.toFixed(3), 'shoulder', m.shoulder.toFixed(3), 'aspect', m.aspect.toFixed(2), 'aim', m.meanAim.toFixed(1), m.maxAim.toFixed(1), 'rank', m.rank.toFixed(3), 'gap', m.gap.toFixed(2), 'touching', m.touching, 'outlier', m.outlier.toFixed(1), 'backwards', m.backwards, 'collar', (m.lowest - r.vase.profile.at(-1)[1]).toFixed(1), 'height', m.height.map(Math.round));
console.log('coverage mean', (100 * cov.mean).toFixed(1), 'front', (100 * cov.front).toFixed(1), 'worst', (100 * cov.worst).toFixed(1), '| bottom/middle/top', b.map((v) => (100 * v).toFixed(0)).join(' / '), '| base with leaves', (100 * baseCoverage(fl, r, green)).toFixed(1));
if (out) fs.writeFileSync(out, JSON.stringify({ vase: r.vase, dome: r.dome, stems: r.stems.filter((s) => !s.item.kind).sort((a, b) => a.index - b.index).map(({ item, vase, index, ...s }) => s), fillers: r.stems.filter((s) => s.item.kind).map(({ item, vase, index, ...s }) => ({ ...s, kind: item.kind })) }));
