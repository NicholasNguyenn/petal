// Write a leaf collar into each rounded preset's vase; drop any stem leaf ring that dips into the collar's leaves.
// Usage: node addcollar.mjs <repo dome-presets.js path>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { bare } from './scan-lower.mjs';
const file = process.argv[2], repo = (p) => pathToFileURL(file.replace(/dome-presets\.js$/, p)).href;
const { roundedPresets: P } = await import(pathToFileURL(file).href);
const { pinkRoses, bodyOf, collarShapes } = await import(repo('model.js'));
const { poseStem, stemWorld, vaseContact, deepestContact } = await import(repo('settle.js'));
const { segDist } = await import(repo('geometry.js'));
const REACH = { 12: 50, 18: 50, 24: 46, 30: 46 };
for (const n of Object.keys(P)) {
  const spec = P[n], flowers = pinkRoses(+n), vase = { ...spec.vase, collar: { leaves: 12, reach: REACH[n], width: 24 } }, plates = collarShapes(vase);
  spec.vase = vase;
  spec.stems = spec.stems.map((s, i) => {
    if (s.collarLeaf === undefined) return s;
    const B = bodyOf(flowers[i], poseStem({ ...s, item: flowers[i], index: i, vase }));
    if (B.shapes.every((a) => plates.every((q) => segDist(a.a, a.b, q.a, q.b) >= a.r + q.r))) return s;
    const { runs, ...q } = bare({ ...s, item: flowers[i], index: i, vase }); delete q.item; delete q.index; delete q.vase;
    console.log(n, 'rose', i, 'leaf ring removed (dips into the collar)');
    return q;
  });
  // the whole arrangement must still be contact-free
  const all = [...spec.stems.map((s, i) => ({ ...s, item: flowers[i], index: i, vase })), ...spec.fillers.map((s, i) => ({ ...s, item: { kind: s.kind }, index: +n + i, vase }))].map(stemWorld);
  let worst = 0; for (let i = 0; i < all.length; i++) { const v = vaseContact(all[i].B); if (v) worst = Math.max(worst, v.depth); for (let j = 0; j < i; j++) { const c = deepestContact(all[i].B, all[j].B); if (c) worst = Math.max(worst, c.depth); } }
  console.log(n, 'collar reach', REACH[n], '| deepest contact', worst.toFixed(4));
  if (worst > 1e-6) process.exit(1);
}
const head = fs.readFileSync(file, 'utf8').split('export const roundedPresets')[0];
fs.writeFileSync(file, head + 'export const roundedPresets = ' + JSON.stringify(P, null, 2) + ';\n');
console.log('written');
