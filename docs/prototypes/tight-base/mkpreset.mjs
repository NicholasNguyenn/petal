// Writes a dome-presets.js with one count's stems and fillers replaced by a tuck result. Usage: node mkpreset.mjs <roses> <tuck.json> <out.js>
import fs from 'node:fs';
import { roundedPresets } from './app/dome-presets.js';
const [n, file, out] = process.argv.slice(2), r = JSON.parse(fs.readFileSync(file));
const clean = ({ runs, ...s }) => s;
const next = { ...roundedPresets, [n]: { ...roundedPresets[n], ...(r.vase && { vase: r.vase }), ...(r.dome && { dome: r.dome }), stems: r.stems.map(clean), fillers: r.fillers.map(clean) } };
fs.writeFileSync(out, '// Capsule-checked rounded rose arrangements. Dimensions are in millimetres.\nexport const roundedPresets = ' + JSON.stringify(next, null, 2) + ';\n');
