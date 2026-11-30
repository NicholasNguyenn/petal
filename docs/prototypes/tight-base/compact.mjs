// Compact a solved rounded layout: pull every rose head toward the crown centre by `scale`, relax until nothing
// touches, then refit sprays, foliage and leaf rings (as Codex's compact-existing.mjs did for the Nov 16 presets).
// Usage: node compact.mjs <roses> <solved.json> <scale> <out.json>
import fs from 'node:fs';
import { pinkRoses } from './app/model.js';
import { poseStem, relaxStems, stemWorld, vaseContact, deepestContact } from './app/settle.js';
import { fillWhite, fitLeaves, fitFoliage } from './app/compact-ball.js';
import { domeMetrics, crownCoverage, baseCoverage } from './app/silhouette.js';
import { bodyOf, stemShapes } from './app/model.js';
const [n, file, scale, out] = process.argv.slice(2), src = JSON.parse(fs.readFileSync(file)), fl = pinkRoses(+n), vase = src.vase, C = src.dome.c, R = src.dome.r;
const rnd = (x) => Math.round(x * 1000) / 1000;
const stems = src.stems.map((s, i) => { const { collarLeaf, collarLeafZ, ...q } = s; return { ...q, item: fl[i], index: i, vase }; });
const goals = stems.map((s) => { const p = poseStem(s); return { x: C[0] + (p.x - C[0]) * scale, y: C[1] + (p.y - C[1]) * scale, z: C[2] + (p.z - C[2]) * scale }; });
for (let step = 0; step < 500; step++) {
  if (step < 300) stems.forEach((s, i) => {
    const p = poseStem(s), g = goals[i], k = 0.025; s.x += (g.x - p.x) * k; s.y += (g.y - p.y) * k;
    const shift = Math.max(-0.4, Math.min(0.4, ((g.z - p.z) * k) / p.dir.z)); s.length = rnd(s.length + shift); if (s.kink) s.bendAt = rnd(s.bendAt + shift);
  });
  relaxStems(stems);
}
const worst = (st) => { const w = st.map(stemWorld); let m = 0; for (let i = 0; i < w.length; i++) { const v = vaseContact(w[i].B); if (v) m = Math.max(m, v.depth); for (let j = 0; j < i; j++) { const c = deepestContact(w[i].B, w[j].B); if (c) m = Math.max(m, c.depth); } } return m; };
const packed = { stems, placed: stems.map(stemWorld) };
const white = fillWhite(packed, vase, C, R) || fillWhite(packed, vase, C, R); fitFoliage(packed, vase); fitLeaves(packed, C, R);
const r = { vase, dome: src.dome, at: new Map(), fillers: [] };
for (const s of packed.stems) { const p = poseStem(s); if (s.item.kind) r.fillers.push(p); else r.at.set(s.item.id, p); }
const m = domeMetrics(fl, r), cov = crownCoverage(fl, r), green = [...fl.flatMap((f) => (stemShapes(r.at.get(f.id), true, 'rose').leaves || []).slice(-1)), ...r.fillers.filter((p) => p.kind === 'foliage').flatMap((p) => bodyOf({ kind: 'foliage' }, p).shapes.slice(-4))];
console.log(`scale ${scale}: residual ${worst(packed.stems).toFixed(4)} sprays ${r.fillers.filter((p) => p.kind === 'sprig').length} (white ${white})`);
console.log(`fill ${m.fill.toFixed(3)} shoulder ${m.shoulder.toFixed(3)} aspect ${m.aspect.toFixed(2)} aim ${m.meanAim.toFixed(1)} ${m.maxAim.toFixed(1)} rank ${m.rank.toFixed(3)} gap ${m.gap.toFixed(2)} touching ${m.touching} collar ${(m.lowest - vase.profile.at(-1)[1]).toFixed(1)}`);
console.log(`coverage mean ${(100 * cov.mean).toFixed(1)} front ${(100 * cov.front).toFixed(1)} worst ${(100 * cov.worst).toFixed(1)} base ${(100 * baseCoverage(fl, r, green)).toFixed(1)}`);
fs.writeFileSync(out, JSON.stringify({ vase, dome: src.dome, stems: packed.stems.filter((s) => !s.item.kind).sort((a, b) => a.index - b.index).map(({ item, vase, index, ...s }) => s), fillers: packed.stems.filter((s) => s.item.kind).map(({ item, vase, index, ...s }) => ({ ...s, kind: item.kind })) }));
