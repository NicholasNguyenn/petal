// Replace one rounded preset in the repo with a solver result. Usage: node setpreset.mjs <presets.js> <roses> <result.json>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [file, n, result, rise] = process.argv.slice(2), r = JSON.parse(fs.readFileSync(result));
const { roundedPresets: P } = await import(pathToFileURL(file).href + '?' + Date.now());
const clean = ({ runs, ...s }) => s;
P[n] = { ...P[n], vase: r.vase, dome: r.dome, stems: r.stems.map(clean), fillers: r.fillers.map(clean) };
const head = fs.readFileSync(file, 'utf8').split('export const roundedPresets')[0];
fs.writeFileSync(file, head + 'export const roundedPresets = ' + JSON.stringify(P, null, 2) + ';\n');
console.log('preset', n, 'written; vase', JSON.stringify(P[n].vase));
