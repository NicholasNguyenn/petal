// The assembly guide's steps, LEGO style, kept short: the loose kit's stem-by-stem builds (settle.js looseKit, in
// the Replay build's piece order) become one step per way of building a head ("Heads A–T"), one step per kind of
// flower's stems (a numbered list of every stem's pieces, left to right, beside one of them as an exploded stack)
// and one step per handful of stems going into the vase. Stems printed in one piece skip straight to the vase.
// Pure: no DOM, so node can check that every printed part is used exactly as often as the kit prints it.
import { design, pieceGeometry, LAYERED } from './model.js';

const cap = t => t[0].toUpperCase() + t.slice(1);
const mm = v => String(Math.round(v * 10) / 10);  // fitted lengths can be 64.635: say 64.6
const HEAD = new Set(['sepals', 'bloom', 'heart', 'center', 'stamens']);
const geometryKey = p => JSON.stringify([pieceGeometry(p), p.color]);
const letter = i => String.fromCharCode(65 + (i % 26)) + (i >= 26 ? Math.floor(i / 26) + 1 : '');

// The kit row each step's part comes from, and a short caption for its picture.
function partFor(step, rows, item) {
  const find = test => { const row = rows.findIndex(r => test(r.geometry || {}, r)); if (row < 0) throw new Error(`No kit part for "${step}".`); return row; };
  let m;
  if ((m = step.match(/^([\d.]+) mm slim stem(, solid bottom)?/))) return { row: find(g => g.piece === 'slim_stem' && g.length === +m[1] && !!g.solid === !!m[2]), qty: 1, caption: `${mm(m[1])} mm${m[2] ? ' base' : ''}` };
  if ((m = step.match(/^([\d.]+) degree stem bend/))) return { row: find(g => g.piece === 'bend' && g.angle === +m[1]), qty: 1, caption: `${mm(m[1])}° bend` };
  if (/^leaf ring/.test(step)) { const a = step.match(/^leaf ring at ([\d.]+) degrees/); return { row: find(g => g.piece === 'leaf'), qty: 1, caption: 'leaf', chip: a ? `${mm(a[1])}° leaf` : 'leaf' }; }
  if ((m = step.match(/^([\d.]+)° connector/))) return { row: find(g => g.piece === 'head_connector' && g.angle === +m[1]), qty: 1, caption: `${mm(m[1])}° joint` };
  if ((m = step.match(/^([\d.]+) mm flat /))) return { row: find((g, r) => /^thin_/.test(g.piece) && g.length === +m[1] && g.piece === (item.species === 'lavender' ? 'thin_lavender' : 'thin_sprig') && r.color === (item.color || 'green')), qty: 1, caption: `${mm(m[1])} mm` };
  if (step === 'sleeve onto the stem') return { row: find(g => g.piece === 'sprig_sleeve'), qty: 1, caption: 'sleeve' };
  if (step === 'branch onto the stem tip') return { row: find(g => g.piece === 'sprig_branch'), qty: 1, caption: 'branch' };
  if ((m = step.match(/^(\d+) puffs/))) return { row: find(g => g.piece === 'sprig_puff'), qty: +m[1], caption: 'puff', chip: `${m[1]} puffs` };
  if ((m = step.match(/^foliage spray( \w+)?$/))) return { row: find((g, r) => g.piece === 'slim_foliage' && r.name === `Foliage sprays${m[1] || ''}`), qty: 1, caption: 'spray' };
  if (HEAD.has(step)) {
    const piece = design(item).find(q => (q.role || q.piece) === step), key = geometryKey(piece);
    return { row: find((g, r) => JSON.stringify([r.geometry, r.color]) === key), qty: 1, caption: step === 'heart' ? 'inner petals' : step === 'bloom' ? LAYERED[item.species] ? 'outer petals' : [item.color !== item.species && item.color, item.species].filter(Boolean).join(' ') : step === 'center' || step === 'stamens' ? step : 'sepals' };
  }
  throw new Error(`Unknown assembly step "${step}".`);
}
// Identical parts in one step share one callout picture: "2x 30° bend".
const merge = parts => [...parts.reduce((m, p) => m.set(p.row, m.has(p.row) ? { ...p, qty: m.get(p.row).qty + p.qty } : p), new Map()).values()];

// What to say for a stem step: the order is in the list and the picture; the text adds only what they can't.
function sayStem(lists, item, { head, many, pictured }) {
  const all = lists.flat(), notes = [many ? `Build every stem in the list: press its pieces together left to right${head ? ', head last' : ''}. The picture shows #${pictured}.` : head ? `Press together in order, head ${head} last.` : 'Press together in order.'];
  if (all.some(t => /stem bend/.test(t))) notes.push('Bends: key facing out.');
  const leaves = all.map(t => t.match(/^leaf ring at ([\d.]+) degrees/)).filter(Boolean).map(m => `${mm(m[1])}°`);
  if (leaves.length) notes.push(many ? 'Turn each leaf ring to its angle; the next piece clamps it.' : `Leaf ring${leaves.length > 1 ? 's' : ''} at ${leaves.join(' and ')}; the next piece clamps ${leaves.length > 1 ? 'each' : 'it'}.`);
  if (all.some(t => /connector/.test(t))) notes.push('Joint: groove in, flower out.');
  if (all.includes('sleeve onto the stem')) notes.push('A sleeve joins a long stem’s two pieces. Turn their flat sides the same way.');
  if (all.some(t => /puffs/.test(t))) notes.push('Hold the twig, not the collar, as you press each puff on.');
  return notes.join(' ');
}
const sayHead = (layers, item, names, many) => `${many ? `Every ${item.species} head (${names})` : `Head ${names}`}: ${layers.map(t => t === 'sepals' ? 'sepal star' : t === 'center' || t === 'stamens' ? t : LAYERED[item.species] ? `${t === 'heart' ? 'inner' : 'outer'} petals` : `${item.species} petals`).join(', then ')}, pressed together in order.${many ? ' Build each as many times as shown.' : ''}`;
// Split a list into the fewest runs of at most `size`, as even as they can be.
const runs = (list, size) => { const n = Math.ceil(list.length / size); return Array.from({ length: n }, (_, k) => list.slice(Math.round(k * list.length / n), Math.round((k + 1) * list.length / n))); };

// assemblySteps({ flowers, builds, rows }): builds and rows as the export bundle carries them (looseKit(), then
// presentationKit()). builds[i] is flowers[i]; the fillers follow. Up to `perStep` different stems share a stem
// step; at most `handful` stems go into the vase per step.
export function assemblySteps({ flowers, builds, rows }, { handful = 8, perStep = 10 } = {}) {
  if (!Array.isArray(flowers) || !flowers.length || !Array.isArray(builds) || builds.length < flowers.length) throw new Error('Return to your bouquet and export it again to make its assembly guide.');
  // Identical stems are one entry, built ×N.
  const groups = [], byKey = new Map();
  builds.forEach((b, i) => {
    const item = flowers[i] || { kind: b.label === 'Foliage' ? 'foliage' : 'sprig' };
    const look = item.species ? [item.species, item.color, item.mm, item.width, item.stage, item.form, item.heart] : [b.label];
    const key = JSON.stringify([look, b.steps]);
    if (!byKey.has(key)) {
      const name = item.species ? cap(item.species) : b.label === 'Foliage' ? 'Foliage spray' : b.label;
      const label = item.species ? [name, item.color !== item.species && item.color, item.species !== 'lavender' && `${item.mm} mm`].filter(Boolean).join(' · ') : name;
      const s = b.steps, top = s.map((t, k) => HEAD.has(t) ? k : -1).filter(k => k >= 0), one = s.length === 1 && /mm flat/.test(s[0]);
      byKey.set(key, { name, label, item, look, steps: s, top, one, lean: b.lean, members: [] }); groups.push(byKey.get(key));
    }
    byKey.get(key).members.push(i);
  });
  // Upright stems first (the middle of the bouquet), then outward, so each handful lands around the last.
  groups.sort((a, b) => a.lean - b.lean);
  // Heads with more than one layer are built first, one per look: "Head A", ×N.
  const heads = [], byLook = new Map();
  groups.forEach(g => {
    if (g.top.length < 2) return;
    const key = JSON.stringify(g.look);
    if (!byLook.has(key)) { byLook.set(key, { name: letter(heads.length), group: g, count: 0 }); heads.push(byLook.get(key)); }
    g.head = byLook.get(key); g.head.count += g.members.length;
  });
  const steps = [], add = step => steps.push({ number: steps.length + 1, ...step });
  // Heads built the same way (same flower, same layers) share one step: one worked example, then every variant ×N.
  const ways = new Map();
  heads.forEach((h, k) => { const key = JSON.stringify([h.group.item.species, h.group.top.map(i => h.group.steps[i])]); if (!ways.has(key)) ways.set(key, []); ways.get(key).push(k); });
  for (const list of ways.values()) {
    const first = heads[list[0]], names = list.length > 1 ? `${first.name}–${heads[list.at(-1)].name}` : first.name;
    add({ kind: 'heads', heads: list, group: groups.indexOf(first.group), times: 1, text: sayHead(first.group.top.map(i => first.group.steps[i]), first.group.item, names, list.length > 1),
      parts: merge(list.flatMap(k => heads[k].group.top.map(i => ({ ...partFor(heads[k].group.steps[i], rows, heads[k].group.item), qty: heads[k].count, at: i })))) });
  }
  // Then the stems, one step per kind of flower: every stem numbered #1, #2… and listed with its pieces in order,
  // the one with the most pieces pictured as a numbered exploded stack.
  const kinds = new Map();
  for (const g of groups) if (!g.one) { const k = g.item.species || g.name; if (!kinds.has(k)) kinds.set(k, []); kinds.get(k).push(g); }
  let tag = 0;
  for (const list of kinds.values()) for (const run of runs(list, perStep)) {
    const variants = run.map(g => {
      g.tag = ++tag;
      const pieces = g.steps.map((_, k) => k).filter(k => !(g.head && g.top.includes(k))).map(k => ({ ...partFor(g.steps[k], rows, g.item), at: k }));
      return { group: groups.indexOf(g), tag: g.tag, count: g.members.length, parts: merge(pieces), chips: [...pieces.map(p => p.chip || p.caption), ...(g.head ? [`head ${g.head.name}`] : [])] };
    });
    const shown = run.reduce((best, g) => g.steps.length > best.steps.length ? g : best), many = run.length > 1;
    add({ kind: 'stem', group: groups.indexOf(shown), variants, times: 1, count: variants.reduce((n, v) => n + v.count, 0), head: shown.head ? heads.indexOf(shown.head) : undefined,
      label: many ? `${shown.name} stems #${variants[0].tag}–#${variants.at(-1).tag}` : `#${shown.tag} ${shown.label}`,
      text: sayStem(run.map(g => g.steps), shown.item, many ? { many, head: run.some(g => g.head), pictured: shown.tag } : { head: shown.head?.name }),
      parts: merge(variants.flatMap(v => v.parts.map(p => ({ ...p, qty: p.qty * v.count })))) });
  }
  // Then into the vase, a handful at a time; a stem printed in one piece comes straight from the kit.
  const vaseRow = rows.findIndex(r => r.geometry?.piece === 'vase'), where = vaseRow >= 0 ? 'in the vase' : 'into the bunch';
  for (const hand of runs(groups.flatMap(g => g.members.map(i => [i, g])), handful)) {
    const first = vaseRow >= 0 && !steps.some(s => s.kind === 'place'), n = hand.length;
    const ones = hand.filter(([, g]) => g.one).map(([, g]) => ({ ...partFor(g.steps[0], rows, g.item), at: 0 }));
    add({ kind: 'place', stems: hand.map(([i]) => i), vase: first, times: 1, parts: merge([...(first ? [{ row: vaseRow, qty: 1, caption: 'vase' }] : []), ...ones]),
      text: `${first ? `Set the vase on a flat table${rows[vaseRow].ballast ? ` and pour in about ${rows[vaseRow].ballast} g of dry sand, gravel or coins, so it doesn't tip over` : ''}. ` : ''}Stand ${n === 1 ? 'this stem' : n === 2 ? 'both' : `these ${n}`} ${where} by their numbers, leaning out where the picture shows.` });
  }
  add({ kind: 'finish', times: 1, parts: [], text: 'Done. Turn the vase and nudge any stem by hand until the bouquet looks even.' });
  return { groups: groups.map(g => ({ name: g.name, label: g.label, members: g.members, steps: g.steps, top: g.top, one: g.one, tag: g.tag, head: g.head ? heads.indexOf(g.head) : undefined })), heads: heads.map(h => ({ name: h.name, count: h.count, group: groups.indexOf(h.group) })), steps };
}
