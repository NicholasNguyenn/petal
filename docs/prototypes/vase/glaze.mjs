// Set every rounded preset's vase glaze. Usage: node glaze.mjs <presets.js> <glaze name>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [file, color] = process.argv.slice(2), { roundedPresets: P } = await import(pathToFileURL(file).href + '?' + Date.now());
for (const n in P) P[n].vase.color = color;
const head = fs.readFileSync(file, 'utf8').split('export const roundedPresets')[0];
fs.writeFileSync(file, head + 'export const roundedPresets = ' + JSON.stringify(P, null, 2) + ';\n');
