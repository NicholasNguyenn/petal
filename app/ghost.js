// The loader's ghost: a flat, pale outline of the bouquet on its way (main.js bloom()), with one bloom per flower in its
// place and size. Blooms take their colors one by one as the work goes on.
import { COLORS, SPECIES } from './model.js';

const r1 = (v) => Math.round(v * 10) / 10;
// A round bloom with `n` soft petals, `deep` being how far the edge dips between them.
const petals = (r, n, deep) => `M${Array.from({ length: 6 * n }, (_, i) => { const a = (i * Math.PI) / (3 * n), R = r * (1 - deep + deep * Math.abs(Math.cos((n * a) / 2))); return `${r1(R * Math.cos(a))} ${r1(R * Math.sin(a))}`; }).join('L')}Z`;
const POINTED = new Set(['daisy', 'sunflower', 'dahlia', 'cosmos']), EYE = { daisy: 'yellow', sunflower: 'brown', anemone: 'ink', cosmos: 'yellow' };

// The blooms' places: a dome over the vase's neck, the middle ones in front. x and y in a 240 by 300 picture.
export function ghostBlooms(flowers) {
  const n = flowers.length, wide = Math.min(92, 34 + 11 * Math.sqrt(n)), tall = wide * 0.8, mid = 176 - tall - 14;
  const size = (f) => (f.species === 'lavender' ? 26 : f.mm || 55), area = flowers.reduce((a, f) => a + size(f) ** 2, 0);
  const k = n ? Math.min(0.62, Math.sqrt((1.25 * 4 * wide * tall) / area) / 2) : 0;   // radius per mm of bloom, to fill the dome whatever the count
  return flowers.map((f, i) => {
    const out = n === 1 ? 0 : Math.sqrt((i + 0.5) / n), a = i * 2.39996 - 1.2;
    return { f, x: r1(120 + out * wide * 0.82 * Math.cos(a)), y: r1(mid + out * tall * 0.8 * Math.sin(a)), r: r1(size(f) * k), out };
  }).sort((a, b) => b.out - a.out);
}
export function ghostBouquet(flowers) {
  const blooms = ghostBlooms(flowers);
  return `<g class="ghost-stems">${blooms.map(({ x, y }) => `<path d="M${r1(120 + (x - 120) * 0.12)} 186Q${r1(120 + (x - 120) * 0.3)} ${r1((y + 186) / 2)} ${x} ${y}"/>`).join('')}</g>
<path class="ghost-vase" d="M104 176h32c-1 15 5 23 18 35 13 13 18 29 15 47-2 14-8 24-16 30H87c-8-6-14-16-16-30-3-18 2-34 15-47 13-12 19-20 18-35Z"/>
${blooms.map(({ f, x, y, r }) => {
    const color = COLORS[f.color] || COLORS[SPECIES[f.species].color], eye = COLORS[EYE[f.species] || f.heart];
    const shape = f.species === 'lavender' ? `<ellipse rx="${r1(r * 0.55)}" ry="${r1(r * 1.7)}"/>` : `<path d="${petals(r, POINTED.has(f.species) ? 12 : 7, POINTED.has(f.species) ? 0.22 : 0.1)}"/>`;
    return `<g class="ghost-bloom" transform="translate(${x} ${y})">${shape}<g class="ghost-color" style="fill:${color}">${shape}${f.species === 'lavender' ? '' : eye ? `<circle r="${r1(r * 0.36)}" style="fill:${eye}"/>` : `<path class="ghost-fold" d="${petals(r1(r * 0.58), 5, 0.14)}"/>`}</g></g>`;
  }).join('\n')}`;
}
