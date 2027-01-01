// Ready-made bouquets for the stage picker. Each one opens without the live settle: the rose sets pose the
// solved crowns in dome-presets.js (colours are free there; ~2 ms), and the mixed bouquets carry a layout solved
// ahead of time in ready-made-layouts.js. After changing settle.js or model.js, run `node solve-ready-made.mjs`.
import { start, pinkRoses, naturalRoses, MIX } from './model.js';
import { applyPalette } from './builder-guide.js';
import { roundedArrangement } from './dome.js';
import { layouts } from './ready-made-layouts.js';

const recolor = (flowers, colors) => flowers.map((f, i) => ({ ...f, color: colors[i % colors.length] }));
// Fixed ids, so a mixed bouquet always matches its stored layout.
const numbered = flowers => flowers.map((f, i) => ({ ...f, id: i + 1 }));

// `pieces` is about how many parts the kit prints (ready-made.test.mjs keeps it true).
export const READY_MADE = [
  { id: 'pink-crown', name: 'Pink crown', note: '30 roses', pieces: 210, rounded: true, make: () => naturalRoses() },
  { id: 'red-dozen', name: 'Red dozen', note: '12 roses', pieces: 85, rounded: true, make: () => recolor(pinkRoses(12), ['red', 'red', 'berry']) },
  { id: 'peach-cream', name: 'Peach & cream', note: '18 roses', pieces: 120, rounded: true, make: () => applyPalette(pinkRoses(18), 'sunshine') },
  { id: 'garden-mix', name: 'Garden mix', note: '13 mixed stems', pieces: 85, make: () => numbered(start()) },
  { id: 'lilac-meadow', name: 'Lilac meadow', note: '14 mixed stems', pieces: 55, make: () => numbered(applyPalette(start('five tulips, four daisies and five lavender'), 'lilac')) },
  { id: 'sunny-day', name: 'Sunny day', note: '12 mixed stems', pieces: 65, make: () => numbered(start('three yellow roses, four daisies, three yellow tulips and two peach ranunculus')) },
  { id: 'quiet-white', name: 'Quiet white', note: '12 mixed stems', pieces: 65, make: () => numbered(start(MIX)).map((f) => ({ ...f, color: f.species === 'ranunculus' ? 'cream' : 'white' })) },
  // Small first prints.
  { id: 'bud-vase', name: 'Bud vase', note: '3 mixed stems', pieces: 15, make: () => numbered(start('one peach ranunculus, one anemone and one lavender')) },
  { id: 'single-rose', name: 'Single rose', note: 'one stem', pieces: 7, make: () => numbered(start('one rose')).map((f) => ({ ...f, mm: 75 })) },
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
