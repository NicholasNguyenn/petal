// Redraw each rounded preset's vase as a smooth pear form (foot, low swelling body, shoulder, the existing neck, a
// flared lip), never narrower than the profile the stems were solved against.
// Usage: node vaseshape.mjs <presets.js> <body extra mm> <flare mm> <flutes> [only roses]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [file, bodyExtra, flare, flutes, only] = process.argv.slice(2);
const { roundedPresets: P } = await import(pathToFileURL(file).href + '?' + Date.now());
const SOLVED = new URL('./solved-profiles.json', import.meta.url);
if (!fs.existsSync(SOLVED)) fs.writeFileSync(SOLVED, JSON.stringify(Object.fromEntries(Object.keys(P).map((n) => [n, P[n].vase.profile]))));
const solved = JSON.parse(fs.readFileSync(SOLVED));
const at = (prof, z) => { for (let i = 1; i < prof.length; i++) { const [r1, z1] = prof[i - 1], [r2, z2] = prof[i]; if (z <= z2) return r1 + ((r2 - r1) * (z - z1)) / (z2 - z1); } return prof.at(-1)[0]; };
const smooth = (t) => t * t * (3 - 2 * t);
for (const n of Object.keys(P)) {
  if (only && n !== only) continue;
  const v = P[n].vase, old = solved[n], lip = old.at(-1)[1], neck = Math.min(...old.filter(([, z]) => z > lip - 15).map(([r]) => r));
  const foot = old[0][0], body = neck + +bodyExtra, peak = 0.27 * lip, shoulder = 0.8 * lip, neckTop = lip - 6;
  const design = (z) => {
    if (z <= 6) return foot + 1.5 - z * 0.08;                                           // foot ring
    if (z <= peak) return foot + 1 + (body - foot - 1) * Math.sin((Math.PI / 2) * ((z - 6) / (peak - 6)));
    if (z <= shoulder) return neck + (body - neck) * (1 - smooth((z - peak) / (shoulder - peak)) ** 1.15);
    if (z <= neckTop) return neck;
    return neck + (+flare * (z - neckTop)) / (lip - neckTop);                           // flared lip, straight to stay under 45°
  };
  const zs = [0, 6, ...Array.from({ length: 32 }, (_, k) => 6 + ((lip - 12 - 6) * (k + 1)) / 32), lip - 6, lip];
  const prof = zs.map((z) => [Math.round(Math.max(design(z), at(old, z)) * 100) / 100, Math.round(z * 100) / 100]);
  const bad = prof.findIndex((p, i) => i && Math.abs(p[0] - prof[i - 1][0]) > p[1] - prof[i - 1][1] + 1e-9);
  if (bad > 0) throw new Error(`${n}: slope over 45° at z ${prof[bad][1]}`);
  if (prof[1][1] <= v.floor) throw new Error(`${n}: floor must sit inside the first segment`);
  P[n].vase = { ...v, profile: prof, flutes: +flutes, fluteDepth: +flutes ? v.fluteDepth || 0.03 : 0 };
  console.log(n, 'neck', neck, 'body', body.toFixed(1), 'diameter', (2 * Math.max(...prof.map(([r]) => r))).toFixed(0), 'points', prof.length);
}
const head = fs.readFileSync(file, 'utf8').split('export const roundedPresets')[0];
fs.writeFileSync(file, head + 'export const roundedPresets = ' + JSON.stringify(P, null, 2) + ';\n');
