// Give every rounded preset's vase the baluster silhouette around its solved profile. Usage: node setbaluster.mjs <presets.js>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { balusterOver } from './baluster.mjs';
const file = process.argv[2], { roundedPresets: P } = await import(pathToFileURL(file).href + '?' + Date.now());
const solved = JSON.parse(fs.readFileSync(new URL('./solved-profiles.json', import.meta.url)));
for (const n in P) {
  const { ease, ...v } = balusterOver(solved[n], P[n].vase.color || 'slate'), w = 2 * Math.max(...v.profile.map(([r]) => r));
  P[n].vase = { ...P[n].vase, ...v };
  console.log(n, `height ${v.profile.at(-1)[1]}, widest ${w.toFixed(0)} mm (height/width ${(v.profile.at(-1)[1] / w).toFixed(2)}), bulge kept ${ease}`);
}
const head = fs.readFileSync(file, 'utf8').split('export const roundedPresets')[0];
fs.writeFileSync(file, head + 'export const roundedPresets = ' + JSON.stringify(P, null, 2) + ';\n');
