// The assembly guide's steps, LEGO style: the loose kit's stem-by-stem builds (settle.js looseKit, the same order
// as the Replay build's pieceTiming) split into one action per step. Identical stems are built once, "×3".
// Pure: no DOM, so node can check that every printed part is used exactly as often as the kit prints it.
import { design } from './model.js';

const cap = t => t[0].toUpperCase() + t.slice(1);
const mm = v => String(Math.round(v * 10) / 10);  // fitted lengths can be 64.635: say 64.6
const HEAD = new Set(['sepals', 'bloom', 'center']);
const geometryKey = p => JSON.stringify([{ piece: p.piece, ...(p.tiers && { tiers: p.tiers, scale: p.scale }), ...(p.core && { core: p.core }) }, p.color]);

// The kit row each step's part comes from, and a short caption for its picture.
function partFor(step, rows, item) {
  const find = test => { const row = rows.findIndex(r => test(r.geometry || {}, r)); if (row < 0) throw new Error(`No kit part for "${step}".`); return row; };
  let m;
  if ((m = step.match(/^([\d.]+) mm slim stem(, solid bottom)?/))) return { row: find(g => g.piece === 'slim_stem' && g.length === +m[1] && !!g.solid === !!m[2]), qty: 1, caption: `${mm(m[1])} mm` };
  if ((m = step.match(/^([\d.]+) degree stem bend/))) return { row: find(g => g.piece === 'bend' && g.angle === +m[1]), qty: 1, caption: `${m[1]}°` };
  if (/^leaf ring/.test(step)) return { row: find(g => g.piece === 'leaf'), qty: 1, caption: 'leaf' };
  if ((m = step.match(/^([\d.]+)° connector/))) return { row: find(g => g.piece === 'head_connector' && g.angle === +m[1]), qty: 1, caption: `${m[1]}°` };
  if ((m = step.match(/^([\d.]+) mm flat /))) return { row: find((g, r) => /^thin_/.test(g.piece) && g.length === +m[1] && g.piece === (item.species === 'lavender' ? 'thin_lavender' : 'thin_sprig') && r.color === (item.color || 'green')), qty: 1, caption: `${mm(m[1])} mm` };
  if (step === 'hub onto the stem tip') return { row: find(g => g.piece === 'sprig_hub'), qty: 1, caption: 'hub' };
  if ((m = step.match(/^(\d+) floret fins/))) return { row: find(g => g.piece === 'sprig_fin'), qty: +m[1], caption: 'fin' };
  if ((m = step.match(/^foliage spray( \w+)?$/))) return { row: find((g, r) => g.piece === 'slim_foliage' && r.name === `Foliage sprays${m[1] || ''}`), qty: 1, caption: 'spray' };
  if (HEAD.has(step)) {
    const piece = design(item).find(q => (q.role || q.piece) === step), key = geometryKey(piece);
    return { row: find((g, r) => JSON.stringify([r.geometry, r.color]) === key), qty: 1, caption: step === 'bloom' ? item.species : step === 'center' ? 'center' : 'sepals' };
  }
  throw new Error(`Unknown assembly step "${step}".`);
}

function say(step, item, first) {
  let m;
  const name = item.species || 'flower';
  if ((m = step.match(/^([\d.]+) mm slim stem, solid bottom/))) return `Start with the ${mm(m[1])} mm bottom stem, solid end down.`;
  if ((m = step.match(/^([\d.]+) mm slim stem/))) return `Push a ${mm(m[1])} mm extension onto the top until it clicks.`;
  if ((m = step.match(/^([\d.]+) degree stem bend/))) return `Add the ${mm(m[1])}° bend with its key facing outward.`;
  if ((m = step.match(/^leaf ring at ([\d.]+) degrees/))) return `Slip a leaf ring onto the top, turned ${mm(m[1])}° around the stem. The next part clamps it.`;
  if ((m = step.match(/^([\d.]+)° connector/))) return `Add the ${mm(m[1])}° connector: stem groove inward, flower side facing out.`;
  if ((m = step.match(/^([\d.]+) mm flat (.+), without a foot/))) return `Take the ${mm(m[1])} mm flat ${m[2].toLowerCase()}. It is printed in one piece.`;
  if (step === 'hub onto the stem tip') return 'Press the hub onto the stem tip.';
  if ((m = step.match(/^(\d+) floret fins/))) return `Slide the ${m[1]} floret fins down into the hub slots.`;
  if (step === 'sepals') return 'Start the head with the sepal star, points up.';
  if (step === 'bloom') return first ? `Start the head with the ${name} petals, open side up.` : `Press the ${name} petals into the sepal star.`;
  if (step === 'center') return 'Press the center into the middle of the petals.';
  return cap(step) + '.';
}

// guide({ flowers, builds, rows }): builds and rows as the export bundle carries them (looseKit(), then
// presentationKit()). builds[i] is flowers[i]; the fillers follow. Returns the groups and the numbered steps.
export function assemblySteps({ flowers, builds, rows }) {
  if (!Array.isArray(flowers) || !flowers.length || !Array.isArray(builds) || builds.length < flowers.length) throw new Error('Return to your bouquet and export it again to make its assembly guide.');
  const groups = [], byKey = new Map();
  builds.forEach((b, i) => {
    const item = flowers[i] || { kind: b.label === 'Foliage' ? 'foliage' : 'sprig' };
    const look = item.species ? [item.species, item.color, item.mm, item.width, item.stage, item.form] : [b.label];
    const key = JSON.stringify([look, b.steps]);
    if (!byKey.has(key)) {
      const label = item.species ? [cap(item.species), item.color !== item.species && item.color, item.species !== 'lavender' && `${item.mm} mm`].filter(Boolean).join(' · ') : b.label === 'Foliage' ? 'Foliage spray' : b.label;
      byKey.set(key, { label, item, build: b, members: [] }); groups.push(byKey.get(key));
    }
    byKey.get(key).members.push(i);
  });
  const vaseRow = rows.findIndex(r => r.geometry?.piece === 'vase'), steps = [];
  const add = (group, kind, text, part, view) => steps.push({ number: steps.length + 1, group, kind, text, parts: part ? [part] : [], times: part && kind !== 'vase' ? groups[group].members.length : 1, ...view });
  groups.forEach((g, gi) => {
    const s = g.build.steps, head = s.map((t, i) => HEAD.has(t) ? i : -1).filter(i => i >= 0), top = head.length ? head : s.map((t, i) => /^foliage spray/.test(t) ? i : -1).filter(i => i >= 0);
    const stem = s.map((_, i) => i).filter(i => !top.includes(i));
    // 1. The head's layers, stacked on the table before it meets the stem.
    if (top.length > 1) top.forEach((i, k) => add(gi, 'head', say(s[i], g.item, k === 0), partFor(s[i], rows, g.item), { view: 'head', base: top.slice(0, k), add: [i] }));
    // 2. The stem, bottom up, one piece at a time.
    stem.forEach((i, k) => add(gi, 'stem', say(s[i], g.item, k === 0), partFor(s[i], rows, g.item), { view: 'stem', base: stem.slice(0, k), add: [i] }));
    // 3. The head onto the stem (a one-piece head or spray goes straight on).
    if (top.length) {
      const onto = s.some(t => /connector/.test(t)) ? 'the connector' : 'the top of the stem', what = top.length > 1 ? 'the finished head' : `the ${s[top[0]] === 'bloom' ? `${g.item.species} head` : 'foliage spray'}`;
      add(gi, 'mount', `Press ${what} onto ${onto}.`, top.length > 1 ? null : partFor(s[top[0]], rows, g.item), { view: 'stem', base: stem, add: top, assembled: top.length > 1 });
    }
    // 4. Into the vase. The vase itself comes out just before the first stem goes in.
    if (gi === 0 && vaseRow >= 0) add(gi, 'vase', 'Set the printed vase on a flat table.', { row: vaseRow, qty: 1, caption: 'vase' }, { view: 'bouquet', base: [], add: [] });
    const n = g.members.length, where = vaseRow >= 0 ? 'in the vase' : 'into the bunch';
    add(gi, 'place', n > 1 ? `Stand ${n === 2 ? 'both' : `all ${n}`} ${where}, leaning out where the picture shows.` : `Stand it ${where}, leaning out where the picture shows.`, null, { view: 'bouquet', base: [], add: [] });
  });
  add(groups.length - 1, 'finish', 'Done. Turn the vase and nudge any stem by hand until the bouquet looks even.', null, { view: 'bouquet', base: [], add: [] });
  return { groups: groups.map(g => ({ label: g.label, members: g.members, steps: g.build.steps })), steps };
}
