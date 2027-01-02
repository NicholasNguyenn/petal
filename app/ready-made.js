// Ready-made bouquets for the stage picker. Each one opens without the live settle: the rose sets pose the
// solved crowns in dome-presets.js (colours are free there; ~2 ms), and the mixed bouquets carry a layout solved
// ahead of time in ready-made-layouts.js. After changing settle.js or model.js, run `node solve-ready-made.mjs`.
import { start, pinkRoses, naturalRoses, MIX } from './model.js';
import { applyPalette, PALETTES } from './builder-guide.js';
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
  { id: 'garden-mix', name: 'Garden mix', note: '13 mixed stems', pieces: 60, make: () => numbered(start()) },
  { id: 'lilac-meadow', name: 'Lilac meadow', note: '14 mixed stems', pieces: 55, make: () => numbered(applyPalette(start('five tulips, four daisies and five lavender'), 'lilac')) },
  { id: 'sunny-day', name: 'Sunny day', note: '12 mixed stems', pieces: 55, make: () => numbered(start('five sunflowers, four peach roses and three white lavender')) },
  { id: 'quiet-white', name: 'Quiet white', note: '12 mixed stems', pieces: 65, make: () => numbered(start(MIX)).map((f) => ({ ...f, color: f.species === 'ranunculus' ? 'cream' : 'white' })) },
  // Small first prints.
  { id: 'bud-vase', name: 'Bud vase', note: '3 mixed stems', pieces: 15, make: () => numbered(start('one peach ranunculus, one anemone and one lavender')) },
  { id: 'single-rose', name: 'Single rose', note: 'one stem', pieces: 7, make: () => numbered(start('one rose')).map((f) => ({ ...f, mm: 75 })) },
];

// "Show me three" (builder-guide.js) offers these recipes in any palette: some ready-mades, and the ones below, picked
// by eye from about forty. Their layouts come from solve-ready-made.mjs too.
export const RECIPES = [
  { id: 'small-roses', size: 'small', make: () => numbered(start('four roses and one lavender')) },
  { id: 'small-peonies', size: 'small', make: () => numbered(start('two peonies, two roses and one tulip')) },
  { id: 'small-garden', size: 'small', make: () => numbered(start('two roses, two ranunculus and one tulip')) },
  { id: 'small-tulips', size: 'small', make: () => numbered(start('three tulips and two lavender')) },
  { id: 'small-cosmos', size: 'small', make: () => numbered(start('three cosmos and two lavender')) },
  { id: 'small-sunflowers', size: 'small', make: () => numbered(start('three sunflowers and two lavender')) },
  { id: 'peonies', size: 'medium', make: () => numbered(start('five peonies, four roses and three lavender')) },
  { id: 'anemones', size: 'medium', make: () => numbered(start('four peonies, four anemones, two roses and two lavender')) },
  ...['garden-mix', 'red-dozen', 'lilac-meadow', 'sunny-day', 'quiet-white'].map((id) => ({ ...READY_MADE.find((r) => r.id === id), size: 'medium' })),
  { id: 'large-garden', size: 'large', make: () => numbered(start('eight roses, six ranunculus and four tulips')) },
  { id: 'large-peonies', size: 'large', make: () => numbered(start('six peonies, six anemones, three tulips and three lavender')) },
  { ...READY_MADE.find((r) => r.id === 'peach-cream'), size: 'large' },
  { id: 'large-sunflowers', size: 'large', make: () => numbered(start('six sunflowers, seven roses and five lavender')) },
  { id: 'large-dahlias', size: 'large', make: () => numbered(start('two dahlias, six anemones, six roses and four lavender')) },
  { id: 'large-tulips', size: 'large', make: () => numbered(start('ten tulips and eight ranunculus')) },
  { id: 'large-daisies', size: 'large', make: () => numbered(start('seven roses, five daisies, four ranunculus and two lavender')) },
  { id: 'large-meadow', size: 'large', make: () => numbered(start('seven tulips, six daisies and five lavender')) },
  { id: 'grand-garden', size: 'very large', make: () => numbered(start('twelve roses, ten ranunculus and eight tulips')) },
  { id: 'grand-peonies', size: 'very large', make: () => numbered(start('ten peonies, twelve roses and eight tulips')) },
  { ...READY_MADE.find((r) => r.id === 'pink-crown'), size: 'very large' },
  { id: 'grand-sunflowers', size: 'very large', make: () => numbered(start('nine sunflowers, twelve roses and nine tulips')) },
  { id: 'grand-dahlias', size: 'very large', make: () => numbered(start('three dahlias, nine peonies, nine anemones, five roses and four lavender')) },
  { id: 'grand-lavender', size: 'very large', make: () => numbered(start('twelve roses, eight ranunculus, six tulips and four lavender')) },
  { id: 'grand-daisies', size: 'very large', make: () => numbered(start('ten roses, eight daisies, seven tulips and five ranunculus')) },
];
const wrap = (n, size) => ((n % size) + size) % size;
function idea(recipe, palette) {
  const flowers = applyPalette(recipe.make(), palette.id), rounded = !!recipe.rounded;
  return { id: recipe.id, palette: palette.id, flowers, rounded, layout: rounded ? roundedArrangement(flowers) : storedLayout(flowers) };
}
// Three finished bouquets of one size, each of other flowers in other colors. The first starts from the palette in
// use. `round` counts the presses; no bouquet comes back before every recipe has been shown in all eight palettes.
export function threeIdeas(size, paletteId, round = 0) {
  const recipes = RECIPES.filter((r) => r.size === size), from = Math.max(0, PALETTES.findIndex((p) => p.id === paletteId));
  // Recipe and palette step on together. They meet again after `lap` bouquets, and then the palette skips one.
  const n = PALETTES.length, lap = [...Array(n)].map((_, k) => (k + 1) * recipes.length).find((m) => m % n === 0);
  return [0, 1, 2].map((k) => { const i = 3 * round + k; return idea(recipes[i % recipes.length], PALETTES[(from + i + Math.floor(i / lap)) % n]); });
}
// Three near one of those: the same flowers in two other palettes, then other flowers in the same one.
export function ideasLike({ id, palette }, round = 0) {
  const own = RECIPES.find((r) => r.id === id), others = RECIPES.filter((r) => r.size === own.size && r !== own), at = PALETTES.findIndex((p) => p.id === palette);
  const near = (k) => PALETTES[wrap(at + 1 + (2 * round + k) % (PALETTES.length - 1), PALETTES.length)];
  return [idea(own, near(0)), idea(own, near(1)), idea(others[round % others.length], PALETTES[at])];
}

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
