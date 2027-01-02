// Finished bouquets to choose from: three for an occasion (occasions.js), or three of any size ("Show me three" in
// builder-guide.js). Each opens without the live settle: the rose sets pose the solved crowns in dome-presets.js (~2 ms),
// and the mixed ones carry a layout solved ahead of time in ready-made-layouts.js, found by flower shape, so any palette
// fits. After changing settle.js or model.js, run `node solve-ready-made.mjs`.
import { start, pinkRoses, naturalRoses, MIX } from './model.js';
import { applyPalette, PALETTES } from './builder-guide.js';
import { OCCASIONS } from './occasions.js';
import { roundedArrangement } from './dome.js';
import { layouts } from './ready-made-layouts.js';

// Fixed ids, so a mixed bouquet always matches its stored layout.
const numbered = flowers => flowers.map((f, i) => ({ ...f, id: i + 1 }));

// Picked by eye from about forty.
export const RECIPES = [
  { id: 'single-rose', size: 'small', make: () => numbered(start('one rose')).map((f) => ({ ...f, mm: 75 })) },
  { id: 'bud-vase', size: 'small', make: () => numbered(start('one peach ranunculus, one anemone and one lavender')) },
  { id: 'small-roses', size: 'small', make: () => numbered(start('four roses and one lavender')) },
  { id: 'small-peonies', size: 'small', make: () => numbered(start('two peonies, two roses and one tulip')) },
  { id: 'small-garden', size: 'small', make: () => numbered(start('two roses, two ranunculus and one tulip')) },
  { id: 'small-tulips', size: 'small', make: () => numbered(start('three tulips and two lavender')) },
  { id: 'small-cosmos', size: 'small', make: () => numbered(start('three cosmos and two lavender')) },
  { id: 'small-sunflowers', size: 'small', make: () => numbered(start('three sunflowers and two lavender')) },
  { id: 'peonies', size: 'medium', make: () => numbered(start('five peonies, four roses and three lavender')) },
  { id: 'anemones', size: 'medium', make: () => numbered(start('four peonies, four anemones, two roses and two lavender')) },
  { id: 'garden-mix', size: 'medium', make: () => numbered(start()) },
  { id: 'red-dozen', size: 'medium', rounded: true, make: () => pinkRoses(12) },
  { id: 'lilac-meadow', size: 'medium', make: () => numbered(start('five tulips, four daisies and five lavender')) },
  { id: 'sunny-day', size: 'medium', make: () => numbered(start('five sunflowers, four roses and three lavender')) },
  { id: 'quiet-white', size: 'medium', make: () => numbered(start(MIX)) },
  { id: 'large-garden', size: 'large', make: () => numbered(start('eight roses, six ranunculus and four tulips')) },
  { id: 'large-peonies', size: 'large', make: () => numbered(start('six peonies, six anemones, three tulips and three lavender')) },
  { id: 'peach-cream', size: 'large', rounded: true, make: () => pinkRoses(18) },
  { id: 'large-sunflowers', size: 'large', make: () => numbered(start('six sunflowers, seven roses and five lavender')) },
  { id: 'large-dahlias', size: 'large', make: () => numbered(start('two dahlias, six anemones, six roses and four lavender')) },
  { id: 'large-tulips', size: 'large', make: () => numbered(start('ten tulips and eight ranunculus')) },
  { id: 'large-daisies', size: 'large', make: () => numbered(start('seven roses, five daisies, four ranunculus and two lavender')) },
  { id: 'large-meadow', size: 'large', make: () => numbered(start('seven tulips, six daisies and five lavender')) },
  { id: 'grand-garden', size: 'very large', make: () => numbered(start('twelve roses, ten ranunculus and eight tulips')) },
  { id: 'grand-peonies', size: 'very large', make: () => numbered(start('ten peonies, twelve roses and eight tulips')) },
  { id: 'pink-crown', size: 'very large', rounded: true, make: () => naturalRoses() },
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
// Three for an occasion: a small, a medium and a large bouquet, in its flowers and its colors. `round` counts the presses.
export function occasionIdeas(id, round = 0) {
  const { palettes, recipes } = OCCASIONS.find((o) => o.id === id);
  return Object.entries(recipes).map(([size, ids], k) => {   // the palette steps on with the recipe, and skips one each time the recipes come round
    const at = round % ids.length, lap = Math.floor(round / ids.length);
    return { ...idea(RECIPES.find((r) => r.id === ids[at]), PALETTES.find((p) => p.id === palettes[(at + lap + k) % palettes.length])), size };
  });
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

// One bouquet by name, as its recipe makes it, with its solved layout.
export function readyMade(id) {
  const recipe = RECIPES.find(r => r.id === id), flowers = recipe.make();
  return { ...recipe, flowers, layout: recipe.rounded ? roundedArrangement(flowers) : storedLayout(flowers) };
}
