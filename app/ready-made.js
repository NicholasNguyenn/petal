// Ready-made bouquets for the stage picker. Each one opens without the live settle: the rose sets pose the
// solved crowns in dome-presets.js (colours are free there; ~2 ms), and the mixed bouquets carry a layout solved
// ahead of time in ready-made-layouts.js. After changing settle.js or model.js, run `node solve-ready-made.mjs`.
import { start, pinkRoses, naturalRoses } from './model.js';
import { applyPalette } from './builder-guide.js';
import { roundedArrangement } from './dome.js';
import { layouts } from './ready-made-layouts.js';

const recolor = (flowers, colors) => flowers.map((f, i) => ({ ...f, color: colors[i % colors.length] }));
// Fixed ids, so a mixed bouquet always matches its stored layout.
const numbered = flowers => flowers.map((f, i) => ({ ...f, id: i + 1 }));

export const READY_MADE = [
  { id: 'pink-crown', name: 'Pink crown', note: '30 roses', rounded: true, make: () => naturalRoses() },
  { id: 'red-dozen', name: 'Red dozen', note: '12 roses', rounded: true, make: () => recolor(pinkRoses(12), ['red', 'red', 'berry']) },
  { id: 'peach-cream', name: 'Peach & cream', note: '18 roses', rounded: true, make: () => applyPalette(pinkRoses(18), 'sunshine') },
  { id: 'garden-mix', name: 'Garden mix', note: '13 mixed stems', make: () => numbered(start()) },
  { id: 'lilac-meadow', name: 'Lilac meadow', note: '14 mixed stems', make: () => numbered(applyPalette(start('five tulips, four daisies and five lavender'), 'lilac')) },
];

// A stored layout for any bouquet whose flowers have the same shapes in the same order (colours and ids may
// differ), with its positions moved onto these flowers' ids. Null when none matches.
const geometry = (fs) => JSON.stringify(fs.map((f) => [f.species, f.mm, f.width, f.stage, f.form]));
export function storedLayout(flowers) {
  const want = geometry(flowers);
  for (const { flowers: saved, result } of Object.values(layouts)) {
    if (saved.length !== flowers.length || geometry(saved) !== want) continue;
    const at = new Map(result.at);
    return { ...result, at: new Map(flowers.map((f, i) => [f.id, at.get(saved[i].id)])) };
  }
  return null;
}

export const shapeOf = flowers => JSON.stringify(flowers.map(f => [f.species, f.color, f.mm, f.width, f.stage, f.form]));

// The bouquet, plus its solved layout (for a mixed one, only while the stored layout still matches these flowers).
export function readyMade(id) {
  const pick = READY_MADE.find(r => r.id === id), flowers = pick.make(), solved = layouts[id];
  const layout = pick.rounded ? roundedArrangement(flowers)
    : solved && JSON.stringify(solved.flowers) === JSON.stringify(flowers) ? { ...solved.result, at: new Map(solved.result.at) } : null;
  return { ...pick, flowers, layout };
}
