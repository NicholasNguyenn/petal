// Bouquet state, the scripted request reader, printable designs and kit counting. No DOM, so it can be tested alone.
import { gardenRose, gardenCapsules, meshDims } from './garden-shape.js';
import { OCCASIONS } from './occasions.js';
import { add, sub, mul, capsule, ball as orb, body, overlap, closestPoints } from './geometry.js';
// ponytail: a small phrase reader stands in for the AI until model access exists; replace readRequest.

export const COLORS = {
  red: '#b81d3a', pink: '#e768a1', blush: '#efacc9', berry: '#c94a87', peach: '#f5a97a', coral: '#ef7f5f',
  white: '#fbf8f0', cream: '#f7e6bd', yellow: '#f7c21c', lavender: '#a896dc', purple: '#7d5bbf', ink: '#2b2638',
};

export const SPECIES = {
  rose: { plural: 'roses', color: 'red', bloomMm: 55, sepals: true, leaves: 1, center: false, shape: 'round', order: 1 },
  dahlia: { plural: 'dahlias', color: 'peach', bloomMm: 70, sepals: true, leaves: 1, center: false, shape: 'pointed', order: 0 },
  tulip: { plural: 'tulips', color: 'pink', bloomMm: 45, sepals: false, leaves: 1, center: false, shape: 'pointed', order: 2 },
  daisy: { plural: 'daisies', color: 'white', bloomMm: 55, sepals: false, leaves: 1, center: true, shape: 'round', order: 3 },
  lavender: { plural: 'lavender', color: 'lavender', bloomMm: null, sepals: false, leaves: 0, center: false, shape: null, order: 4 },
  // center: true is the daisy's; an object sizes another printed center ({ d, h, ring, color }; centerSize()).
  ranunculus: { plural: 'ranunculus', color: 'coral', bloomMm: 50, sepals: true, leaves: 1, center: false, shape: 'round', order: 5 },
  anemone: { plural: 'anemones', color: 'white', bloomMm: 60, sepals: false, leaves: 1, center: { d: 13, h: 8.5, ring: 2.6, color: 'ink' }, shape: 'round', order: 6 },
  cosmos: { plural: 'cosmos', color: 'berry', bloomMm: 60, sepals: false, leaves: 1, center: { d: 14, h: 8.5, ring: 0, color: 'yellow' }, shape: 'round', order: 7 },
};

export const LIMITS = { flowers: 40, minMm: 40, maxMm: 110, minWidth: 0.75, maxWidth: 1.5 };
export const EXAMPLE = 'three roses, four daisies, two tulips, one dahlia and three lavender';
// Flowers that look right in any color, for requests that name only colors. Quiet white has this mix too, so it opens
// with a stored layout (ready-made.js).
export const MIX = 'five roses, four ranunculus and three tulips';

const WORDS = { a: 1, an: 1, zero: 0, no: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12 };
const NUMBER = `\\d+|${Object.keys(WORDS).join('|')}`;
const SPECIES_WORDS = Object.entries(SPECIES).flatMap(([k, s]) => [[k, k], [s.plural, k]]);

let nextId = 1;
// The k-th flower of a species in a bouquet; default sizes step through SIZES, so no two neighbours match.
// Every species comes in at least three variants, as in LEGO's rose bouquets: open, half-open and bud (for daisies,
// double, single and young). The k-th flower of a species cycles through them, bigger when open, smaller as a
// bud, with SIZES varying neighbours a little more.
export const STAGES = ['open', 'half', 'bud'];
const STAGE_SIZE = { open: 1.1, half: 0.95, bud: 0.8 };
// Each stage also comes in three forms (see vary()); the j-th flower of a species and stage takes form j % 3.
export const FORMS = ['classic', 'relaxed', 'tight'];
// Tulips come as cups and buds: a fresh tulip is a closed cup, and one opens flat only in warmth or past its
// best. Open is still a stage to pick on the flower's tag.
const flower = (species, color, k = 0) => {
  const stages = species === 'tulip' ? ['half', 'half', 'bud'] : STAGES, stage = stages[k % stages.length], base = SPECIES[species].bloomMm;
  const mm = base && Math.min(LIMITS.maxMm, Math.max(LIMITS.minMm, Math.round((base * STAGE_SIZE[stage] * SIZES[k % SIZES.length]) / 5) * 5));
  return { id: nextId++, species, color: color || SPECIES[species].color, width: 1, mm, stage, form: Math.floor(k / STAGES.length) % FORMS.length };
};
const speciesOf = (word) => (SPECIES_WORDS.find(([w]) => w === word) || [])[1];
const fail = (message) => ({ ok: false, message });
const label = (species, n) => (n === 1 ? species : SPECIES[species].plural);

// ---- the holder ----
// A printed bucket holds an insert just below its rim (z = soil; the rim is at z = 3). Each stem plugs onto
// a peg on the insert. Pegs lean out along lines from a focal point below the insert, so stems fan out
// without crossing and heads land on a dome. They lean at most 40°, so they print without supports, and
// the outermost stems clear the rim. Above the rim, a stem's second segment can be a bent piece (up to
// 30°), so outer heads curve out to 70° from upright. Lengths in mm; the same numbers drive
// scad/parts.scad insert() and bend().
// Pegs spread over the insert out to 37 mm and lean at most 25°, so the bouquet stays tall and narrow like
// LEGO's botanical bouquets in a vase; bends add up to 30° for the outer flowers.
export const HOLDER = { soil: -10, rim: 3, rimInner: 54.4, focal: 80, maxLean: 25, maxBend: 30, boss: 4, segment: 30, stemD: 8 };
// Shared by the loose preview, settling constraints and exported vase. z=0 is the print bed.
export const VASE = { profile: [[45, 0], [49, 8], [49, 25], [18, 92], [18, 105]], wall: 0.8, floor: 4, flutes: 24, fluteDepth: 0.03 };
// The vase's ribs: shallow vertical flutes that only bulge outward (by up to depth × the radius), so the inside is
// never smaller than the round profile every collision check uses. No flutes is a plain round vase.
// Vase glazes (vase.color), kept apart from the flower colors.
export const GLAZES = { cream: '#f7e6bd', porcelain: '#f3f1ec', sage: '#9db49a', slate: '#4e5f70', blush: '#e9c2c4' };
export const vaseFlutes = (v) => ({ count: v.flutes || 0, depth: v.fluteDepth || 0 });
export const fluted = (r, angle, { count, depth }) => r * (1 + (depth * (1 + Math.cos(count * angle))) / 2);
// How wide a head is, petal tip to petal tip, and the radius of the dome a bouquet's heads cover.
export const headWide = (f) => 2 * Math.max(...headShapes(f).flatMap((c) => [c.a, c.b].map((p) => Math.hypot(p[0], p[1]) + c.r)));
export const domeRadius = (flowers) => Math.sqrt(flowers.reduce((n, f) => n + (headWide(f) / 2) ** 2, 0) / (1.5 * (1 - Math.cos(80 * Math.PI / 180))));
// The short vase: a round-bellied bowl on the same 105 mm height as VASE, whose mouth follows its dome in 4 mm
// steps, so most single-flower edits keep the same vase. Straight stems need the wide mouth to fan out low. The foot
// stays nearly as wide as the belly: heads weigh far more than the shell, so a narrow one tips over.
function bowl(mouth) {
  const H = 105, belly = Math.max(37, mouth + 11), foot = belly - 7, ease = (t) => t * t * (3 - 2 * t), at = (r, z) => [Math.round(r * 100) / 100, Math.round(z * 100) / 100];
  return { ...VASE, profile: [...[0, 1, 2, 3].map((k) => at(foot + 7 * Math.sin(k * Math.PI / 6), 0.38 * H * k / 3)),
    ...[1, 2, 3, 4, 5, 6].map((k) => at(belly + (mouth - belly) * ease(k / 6), H * (0.38 + k / 12))), [mouth, H - 4], [mouth + 1.5, H]] };
}
export const vaseFor = (flowers) => flowers.length ? bowl(Math.min(72, Math.max(24, Math.round(0.11 * domeRadius(flowers)) * 4))) : VASE;
// Loose stems keep the proven keyed joint in short collars, with a slimmer shaft between them.
// The first 120 mm piece puts its upper collar above the neck, where it cannot choke the bundle.
export const SLIM = { shaftD: 4.8, collarD: 8, socketH: 10, shoulder: 16, topH: 4, first: 120,
  headAngle: 70, connectorRise: 15, printTop: 20, mouthZ: 5, inputTop: 12,
  foliageHubH: 12, foliageLeaves: [[39, 16, 17, 0], [33, 14, 27, 106], [29, 12, 32, 237]] };
// Each collar swells out of the shaft along a soft S-curve (scad slim_stem()), so a joint reads as a thickening of the
// stem, not a ring: 16 mm long, less on a short piece. slimRadius(t) is its radius a share t of the way to the shaft.
export const slimTaper = (length) => Math.min(SLIM.shoulder, (length - SLIM.socketH - SLIM.topH) / 2);
export const slimRadius = (t) => SLIM.shaftD / 2 + (SLIM.collarD - SLIM.shaftD) / 4 * (1 + Math.cos(Math.PI * t));
// The curve as collision capsules, [from, to, radius] in mm from the collar: each is as wide as the curve where it
// starts, and stops short so its round end meets the curve where the next one takes over.
const taperCaps = (length) => { const H = slimTaper(length), at = [0, 0.2, 0.45, 0.68, 1]; return at.slice(1).map((t, k) => { const r = slimRadius(at[k]); return [at[k] * H, Math.max(at[k] * H, t * H - Math.sqrt(r * r - slimRadius(t) ** 2)), r]; }); };
export const connectorOffset = (angle = SLIM.headAngle) => ({ x: SLIM.connectorRise * Math.tan(angle * Math.PI / 360), z: SLIM.connectorRise });
// After the first piece, the rest splits into as few pieces of at most 120 mm as it takes, in even 15 mm steps,
// so none is shorter than its two joint collars allow (30 mm). A final 3 mm trim can shorten the last piece.
export function slimPieces(length) {
  const left = length - SLIM.first, n = Math.ceil(left / 120), each = Math.ceil(left / n / 15) * 15;
  return [SLIM.first, ...Array.from({ length: n }, (_, k) => (k < n - 1 ? each : left - each * (n - 1)))];
}
// The adapter is printed head-peg up. Transform its print coordinates into the incoming stem frame.
export function connectorPoint(q, angle = SLIM.headAngle) {
  const a = angle * Math.PI / 180, d = connectorOffset(angle).x, x = q[0] + d, z = q[2] - SLIM.mouthZ;
  return [-Math.cos(a) * x + Math.sin(a) * z, -q[1], Math.sin(a) * x + Math.cos(a) * z];
}
const NATURAL_PINKS = ["pink","blush","pink","pink","berry","blush","blush","blush","pink","berry","pink","pink","blush","berry","pink","pink","pink","pink","pink","pink","pink","blush","blush","pink","blush","pink","pink","pink","pink","pink"];
// The natural 30-rose crown uses fuller blooms (15% larger) and only two buds, so heads close the gaps and hide the stem collar.
const NATURAL_GROW = 1.15;
export function pinkRoses(count = 12, {classic = true} = {}) {
  const natural=count===30&&!classic;
  // Keep the original sets for loose/pegged comparison. The rounded 30-rose study uses more open blooms.
  const sizes = [40, 55, 65, 45, 60, 55, 40, 65, 50, 60, 45, 55, ...(count >= 18 ? [40, 45, 40, 45, 40, 40] : []), ...(count >= 24 ? [45, 50, 40, 50, 45, 40] : []), ...(count === 30 ? [40, 45, 50, 40, 45, 50] : [])];
  const flowers = start(`${sizes.length} pink roses`), seen = {};
  const order=[...sizes.keys()].sort((a,b)=>sizes[b]-sizes[a]||a-b);
  return flowers.map((f, i) => {
    const stage = natural ? (order.indexOf(i)<13?'open':order.indexOf(i)<28?'half':'bud') : sizes[i] >= 60 ? 'open' : sizes[i] >= 50 ? 'half' : 'bud';
    seen[stage] = (seen[stage] ?? -1) + 1;
    return { ...f, mm: natural?Math.round((stage==='half'?Math.max(45,sizes[i]):sizes[i])*NATURAL_GROW):sizes[i], width: natural&&sizes[i]<=45?1.25:sizes[i] <= 45 ? 0.75 : 1, stage, form: seen[stage] % FORMS.length, color: natural?NATURAL_PINKS[i]:['blush', 'pink', 'berry', 'pink'][i % 4] };
  });
}
export const naturalRoses = (count = 30) => pinkRoses(count,{classic:false});
const rad = (d) => (d * Math.PI) / 180;

// ---- arranging, after florists' rules ----
// From the INFLIBNET floral-arrangement chapter (ebooks.inflibnet.ac.in/hsp02/chapter/floral-arrangement):
// the arrangement stands about 1.5 times its container; large, fully open blooms sit low and near the
// center; buds and smaller flowers go on the top and sides; stems are cut to different lengths; long,
// slender line flowers reach outward; flowers cover the container's rim. In a round bucket bouquet that
// becomes three rings of pegs, from the middle out:
//   top    line flowers (lavender) and the smallest blooms, on the longest stems
//   focal  the largest blooms, lower and near the center
//   collar the rest, bent out over the rim on the shortest stems
const BUCKET_H = 95;
// The source asks for at least 1.5x the container; LEGO bouquets in a vase stand about 2-2.5x, so 2.2x.
const TOP = HOLDER.rim + 2.2 * BUCKET_H;  // where the tallest heads reach
const RING_HEIGHT = { top: 1, focal: 0.55, collar: 0.3 };  // fraction of the height above the rim
const JITTER = [0, 28, -28, 14, -14, 40, -40];  // mm, so neighbouring stems differ in length and heads layer
const SIZES = [1, 0.85, 1.12, 0.92, 1.2];  // default bloom sizes vary like buds and open blooms

// Gap fillers, after LEGO's own arranging guide (lego.com, "How to build a spring bouquet with LEGO
// Botanicals"): foliage behind or around the focal flowers to fill empty spaces, small multi-stem filler
// flowers between them, leafy pieces a little taller or lower than the blooms. Their designer said fullness
// comes from greenery (Brick Fanatics interview, 10280 Flower Bouquet). Added automatically, about 0.8 per
// bloom: sprigs on the inner pegs, foliage on the outer ones. Arms and leaves lean at most 40°, so they print
// without supports. Sprig arms are [length, lean, azimuth]; foliage leaves [length, width, lean, azimuth].
export const FILLER = {
  sprig: { name: "Baby's breath", color: 'white' },  // a spray on a thin flat stem: see SPRIG and THIN
  foliage: { name: 'Foliage sprays', color: 'green', reach: 26, r: 16,
    leaves: [[58, 21, 14, 0], [50, 19, 27, 106], [46, 17, 32, 237]] },
};

// A stem bends a little more than its peg leans, in 15° steps, so the bent pieces stay interchangeable.
// Long stems stay straight and medium ones bend at most 15°, so the bouquet stays tall and narrow; only the
// short outer stems bend 30° to tip their heads out over the rim, as in LEGO bouquets.
export const bendFor = (lean, segments = 2) => {
  const b = Math.min(HOLDER.maxBend, Math.round((1.2 * lean) / 15) * 15);
  return segments >= 5 ? 0 : segments >= 3 ? Math.min(15, b) : b;
};

// Where a stem ends, in its own frame: z up the peg, x the way the peg leans. The first segment is
// straight (it passes the rim), then a leaf ring, then the bent segment (10 mm straight, a 20 mm arc).
// The printed pieces of one stem, bottom up, in 30 mm units: { start, units, bent }. A joint is only needed
// where something sits: the first leaf ring (after unit 1), the bent piece (unit 2 on its own) and the second
// leaf ring (after unit 2). Between joints, runs print as few pieces as possible, each at most 4 units
// (120 mm), about as tall as an 8 mm rod prints upright without wobbling.
export function stemPieces(segments, bend = 0, leaves = false) {
  const cuts = new Set([0, segments]);
  if (leaves) cuts.add(1);
  if (bend) { cuts.add(1); cuts.add(2); }
  if (leafRings(segments, leaves) > 1) cuts.add(2);
  const at = [...cuts].sort((a, b) => a - b), out = [];
  for (let k = 0; k + 1 < at.length; k++) {
    const run = at[k + 1] - at[k], n = Math.ceil(run / 4);
    for (let j = 0, start = at[k]; j < n; j++) {
      const units = Math.floor(run / n) + (j < run % n ? 1 : 0);
      out.push({ start, units, bent: Boolean(bend) && start === 1 });
      start += units;
    }
  }
  return out;
}

// Stems of 4 or more segments get a second leaf ring just above the bend, so tall stems aren't bare (LEGO
// bouquets hang leaves along their stems).
export const leafRings = (segments, leaves) => (leaves ? (segments >= 4 ? 2 : 1) : 0);
export function stemEnd(segments, bend, leaves) {
  const S = HOLDER.segment, b = rad(bend), up = (segments - 2) * S + (leafRings(segments, leaves) > 1 ? LAYER : 0);
  let x = 0, z = HOLDER.boss + S + (leaves ? LAYER : 0) + 10;
  if (bend) { x = (20 / b) * (1 - Math.cos(b)); z += (20 / b) * Math.sin(b); } else z += 20;
  return { x: x + Math.sin(b) * up, z: z + Math.cos(b) * up };
}

// Peg i of n. Pegs spread evenly over the insert; each leans away from the focal point below it.
// `fan` is the most a peg leans (25° by default; wider when crowded). Pegs always spread over the same 37 mm of
// insert, so a wider fan leans them more rather than moving them outward.
const PEG_SPREAD = HOLDER.focal * Math.tan(rad(HOLDER.maxLean));
function pegAt(i, n, fan = HOLDER.maxLean) {
  const rho = n === 1 ? 0 : PEG_SPREAD * Math.sqrt((i + 0.5) / n);
  const l = Math.atan((rho * Math.tan(rad(fan))) / PEG_SPREAD), lean = (l * 180) / Math.PI, azimuth = (i * 137.508) % 360, a = rad(azimuth);
  return { i, lean, azimuth, a,
    dir: { x: Math.sin(l) * Math.cos(a), y: Math.sin(l) * Math.sin(a), z: Math.cos(l) },
    socket: { x: rho * Math.cos(a), y: rho * Math.sin(a), z: HOLDER.soil },
    side: { x: Math.cos(l) * Math.cos(a), y: Math.cos(l) * Math.sin(a), z: -Math.sin(l) } };
}

// A placement: where the stem on peg `pg` ends (`end`, in its frame) and which way the top faces.
function settle(pg, end, bend, more) {
  const t = rad(pg.lean + bend), at = (k) => pg.socket[k] + pg.side[k] * end.x + pg.dir[k] * end.z;
  return { x: at('x'), y: at('y'), z: at('z'), socket: pg.socket, dir: pg.dir, out: pg.side, lean: pg.lean, bend, azimuth: pg.azimuth, peg: pg.i,
    head: { x: Math.sin(t) * Math.cos(pg.a), y: Math.sin(t) * Math.sin(pg.a), z: Math.cos(t) }, ...more };
}

// A stacked stem on peg i of n, with `segments` 30 mm segments (and a leaf ring after the first, if it has one).
function place(leaves, i, n, segments, ring, fan) {
  const pg = pegAt(i, n, fan), bend = bendFor(pg.lean, segments);
  return settle(pg, stemEnd(segments, bend, leaves), bend, { segments, ring });
}

// ---- thin flowers: lavender and baby's breath, printed flat and standing in a foot (print test 5) ----
// One flat piece, stem and blooms together, so a 4 mm stem can be long and curve outward in its own plane.
// Its tab slides into a foot on the insert peg; the stem starts at the top of the foot. Lengths come in
// 25 mm steps (step k = 40 + 25k mm, so k runs 2 to 8 like segments: 90 to 240 mm, printed across the bed's
// diagonal) and curves in 5° steps, so similar stems share a print.
export const THIN = { foot: 16.5, maxBend: 35 };
export const thinLen = (k) => 40 + 25 * k;
// Long flat stems curve over their whole length, so a gentle curve (about half the peg's lean) is plenty.
const thinBend = (lean) => Math.min(THIN.maxBend, Math.round((0.5 * lean) / 5) * 5);
function placeThin(i, n, k, ring, fan) {
  const pg = pegAt(i, n, fan), bend = thinBend(pg.lean), len = thinLen(k), b = rad(bend);
  const end = bend ? { x: (len / b) * (1 - Math.cos(b)), z: THIN.foot + (len / b) * Math.sin(b) } : { x: 0, z: THIN.foot + len };
  return settle(pg, end, bend, { len, segments: 0, thin: true, ring });
}

// The whole bouquet: blooms on a golden-angle spiral of pegs, filled ring by ring, with fillers on pegs
// spread evenly between them. Returns { at: id -> placement, fillers: [placement + kind] }. A placement is
// { x, y, z (head base), socket (on the insert), dir (unit, along the peg), out (unit, the way it leans),
// lean, bend, azimuth (degrees), segments, ring, peg, head (unit, the way the head faces) }.
const arranged = new Map();
const arrangementKey=flowers=>JSON.stringify(flowers.map(f=>[f.id,f.species,f.color,f.width,f.mm,f.stage,f.form]));
export function rememberArrangement(flowers,result) {
  if(arranged.size>16)arranged.clear();
  arranged.set(arrangementKey(flowers),result);
}
export function arrange(flowers) {
  const key=arrangementKey(flowers);
  if (!arranged.has(key)) { if (arranged.size > 16) arranged.clear(); arranged.set(key, roomy(flowers)); }
  return arranged.get(key);
}

// Crowded bouquets fan wider: arrange with pegs leaning up to 25° (tall and narrow), and if anything still
// collides, 30°, 35° and 40° (the most a peg prints at), keeping the first that clears, else the fewest collisions.
function roomy(flowers) {
  let best = null;
  for (const fan of [25, 30, 35, 40]) {
    const a = arrangeOnce(flowers, fan), n = clashesIn(flowers, a).length;
    if (!best || n < best.n) best = { a, n };
    if (!n) break;
  }
  return best.a;
}

export const arrangementSeed = (flowers) => arrangeOnce(flowers, HOLDER.maxLean, true);
// Just each flower's ring and peg direction from the arrangement, without its collision search: all that
// settle.js starts loose stems from ({ at: id -> { ring, azimuth } }, the same values arrangementSeed gives).
export const seedPegs = (flowers) => ({ at: new Map(flowers.length ? pegPlan(flowers).pegs.map(([f, ring, i]) => [f.id, { ring, azimuth: (i * 137.508) % 360 }]) : []), fillers: [] });
// Which ring and peg each flower takes: blooms on a golden-angle spiral of N pegs, fillers on pegs between them.
function pegPlan(flowers) {
  const n = flowers.length;
  const m = Math.min(40 - n, Math.round(0.8 * n)), N = n + m;
  const fillerPegs = new Set(Array.from({ length: m }, (_, k) => Math.floor(((k + 0.5) * N) / m)));
  const bloomPegs = Array.from({ length: N }, (_, j) => j).filter((j) => !fillerPegs.has(j));

  const nTop = Math.max(1, Math.round(0.25 * n)), nFocal = Math.round(0.4 * n);
  const lines = flowers.filter((f) => f.species === 'lavender');
  const blooms = flowers.filter((f) => f.species !== 'lavender').sort((a, b) => a.mm - b.mm || a.id - b.id);  // small to large
  const top = [...lines, ...blooms].slice(0, nTop);
  const rest = [...blooms.filter((f) => !top.includes(f)), ...lines.filter((f) => !top.includes(f))];
  const focal = blooms.filter((f) => !top.includes(f)).slice(-nFocal);
  // Within a ring, repeats spread around the bouquet (florists distribute them): each flower takes the free
  // peg farthest around from the pegs its kind and color already hold.
  const az = (j) => (j * 137.508) % 360, apart = (a, b) => { const d = Math.abs(az(a) - az(b)) % 360; return Math.min(d, 360 - d); };
  const spread = (members, ring, slots) => {
    const free = [...slots], held = new Map();
    return [...members].sort((a, b) => a.species.localeCompare(b.species) || a.id - b.id).map((f) => {
      const kind = `${f.species}|${f.color}`, mine = held.get(kind) || [];
      const score = (j) => (mine.length ? Math.min(...mine.map((k) => apart(j, k))) : -j);
      const j = free.reduce((best, c) => (score(c) > score(best) ? c : best));
      free.splice(free.indexOf(j), 1);
      held.set(kind, [...mine, j]);
      return [f, ring, j];
    });
  };
  const collar = rest.filter((f) => !focal.includes(f));
  const pegs = [...spread(top, 'top', bloomPegs.slice(0, nTop)), ...spread(focal, 'focal', bloomPegs.slice(nTop, nTop + focal.length)),
    ...spread(collar, 'collar', bloomPegs.slice(nTop + focal.length))];
  return { N, fillerPegs, pegs };
}
function arrangeOnce(flowers, fan, seedOnly = false) {
  const n = flowers.length, at = new Map(), fillers = [];
  if (!n) return { at, fillers };
  const { N, fillerPegs, pegs } = pegPlan(flowers);
  const put = (f, ring, i, k) => (f.species === 'lavender' ? placeThin(i, N, k, ring, fan) : place(SPECIES[f.species].leaves, i, N, k, ring, fan));

  // Each ring has a height; stems start at the length that lands their head nearest it.
  const span = TOP - HOLDER.rim;
  const items = pegs.map(([f, ring, i], k) => {
    const want = HOLDER.rim + RING_HEIGHT[ring] * span - (f.species === 'lavender' ? 0 : 0.3 * f.mm) + JITTER[k % JITTER.length];  // lavender ends at its tip
    let best = 2;
    for (let s = 3; s <= 8; s++) if (Math.abs(put(f, ring, i, s).z - want) < Math.abs(put(f, ring, i, best).z - want)) best = s;
    return { f, ring, i, want, k: best };
  });

  // Collisions, avoided with the capsule model (bodyOf). While any stem collides, try lengthening or
  // shortening one colliding stem by one or two steps, and keep the change that most lowers
  // 1000 x (collision depth in mm) + (distance from its target height / 25 mm)^2 + 0.15 x its length step.
  // Heights stay as near the florist targets as the collisions allow; stems that don't collide don't move.
  // (Also choosing bends was tried: it barely helped and widened the bouquet.)
  const memo = new Map();
  const look = (it, k) => {
    const key = `${it.f.id}|${it.i}|${k}`;
    if (!memo.has(key)) { const p = put(it.f, it.ring, it.i, k); memo.set(key, { p, B: bodyOf(it.f, p, false) }); }  // leaves come after
    return memo.get(key);
  };
  const pairs = new Map();
  const pair = (it, k, o) => {
    const mine = `${it.f.id}|${it.i}|${k}`, theirs = `${o.f.id}|${o.i}|${o.k}`, key = it.f.id < o.f.id ? `${mine}|${theirs}` : `${theirs}|${mine}`;
    if (!pairs.has(key)) pairs.set(key, Math.max(0, overlap(look(it, k).B, look(o, o.k).B, CLEAR)));
    return pairs.get(key);
  };
  const hits = (it, k) => items.reduce((s, o) => (o === it ? s : s + pair(it, k, o)), Math.max(0, bucketDepth(look(it, k).B)));
  const cost = (it, k) => 1000 * hits(it, k) + ((look(it, k).p.z - it.want) / 25) ** 2 + 0.15 * k;
  // ponytail: a 1.5 s cap keeps a crowded 30-flower request from freezing the page; it may leave collisions,
  // which collisions() then reports. (Trading pegs within a ring was tried: no bouquet improved.)
  for (const f of flowers) if (f.species !== 'lavender') headShapes(f);  // built (and cached) before the clock starts
  const deadline = seedOnly ? Infinity : Date.now() + 1500;
  for (let round = 0; round < 80 && Date.now() < deadline; round++) {
    let best = null, gain = 1e-6;
    for (const it of items.filter((o) => hits(o, o.k) > 0)) {
      const now = cost(it, it.k);
      for (const dk of [-2, -1, 1, 2]) {
        const k = it.k + dk;
        if (k >= 2 && k <= 8 && now - cost(it, k) > gain) { gain = now - cost(it, k); best = [it, k]; }
      }
    }
    if (!best) break;
    best[0].k = best[1];
  }
  // Leaves last: each leaf ring turns (in 30° steps, nearest its usual direction first) to the angle that
  // clears everything else; if none does, to the one that overlaps least.
  const placed = items.map((it) => { at.set(it.f.id, { ...look(it, it.k).p }); return bodyOf(it.f, at.get(it.f.id)); });
  items.forEach((it, n) => {
    const p = at.get(it.f.id), rings = leafRings(p.segments, Boolean(SPECIES[it.f.species].leaves));
    for (let j = 0; j < rings; j++) {
      let best = null;
      for (const a of [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]) {
        p.leafTurn = j ? [p.leafTurn[0], a] : [a, 0];
        const L = body(stemShapes(p, true, it.f.species).leaves);  // only the leaves move
        const worst = Math.max(bucketDepth(L), ...placed.map((o, m) => (m === n ? -Infinity : overlap(L, o, CLEAR))));
        if (!best || worst < best.worst) best = { worst, turn: [...p.leafTurn] };
        if (worst <= 0) break;
      }
      p.leafTurn = best.turn;
      placed[n] = bodyOf(it.f, p);
    }
  });
  if (seedOnly) return { at, fillers };  // deterministic iteration budget; loose mode has no automatic fillers

  // Fillers sit between the blooms: sprigs at 65% of the bouquet's height, between the focal flowers;
  // foliage low at 20%, spreading out over the rim as in LEGO bouquets. Each takes the stem length nearest
  // that height that collides with nothing placed so far; a filler that can't fit anywhere is left out.
  for (const [q, i] of [...fillerPegs].entries()) {
    const kind = i < N / 2 ? 'sprig' : 'foliage', reach = kind === 'sprig' ? 0 : FILLER.foliage.reach;
    const want = HOLDER.rim + (kind === 'sprig' ? 0.65 : 0.2) * span - reach + JITTER[q % JITTER.length];
    const make = (k) => (kind === 'sprig' ? placeThin(i, N, k, 'filler', fan) : place(false, i, N, k, 'filler', fan));
    const fits = [2, 3, 4, 5, 6, 7].map(make).filter((p) => p.z <= TOP - reach).sort((a, b) => Math.abs(a.z - want) - Math.abs(b.z - want))
      .map((p) => ({ p, B: bodyOf({ kind }, p) }))
      .find(({ B }) => bucketDepth(B) <= 0 && placed.every((o) => overlap(B, o, CLEAR) <= 0));
    if (!fits) continue;
    placed.push(fits.B);
    fillers.push({ ...fits.p, kind });
  }
  return { at, fillers };
}

// Every predicted collision in the arranged bouquet, deepest first: [{ a, b, depth (mm, clearance included) }].
// Empty means no two parts come within CLEAR mm and nothing pokes into the bucket.
export const collisions = (flowers) => clashesIn(flowers, arrange(flowers));
function clashesIn(flowers, { at, fillers }) {
  const out = [];
  const bodies = [...flowers.map((f) => bodyOf(f, at.get(f.id))), ...fillers.map((p) => bodyOf(p, p))];
  bodies.forEach((A, i) => {
    if (bucketDepth(A) > 0) out.push({ a: A.label, b: 'bucket', depth: bucketDepth(A) });
    for (const B of bodies.slice(i + 1)) { const d = overlap(A, B, CLEAR); if (d > 0) out.push({ a: A.label, b: B.label, depth: d }); }
  });
  return out.sort((x, y) => y.depth - x.depth);
}

export const layout = (flowers) => arrange(flowers).at;

// ---- collisions: one model for predicting, avoiding and reporting them ----
// Every part is a set of capsules (app/geometry.js), built from the same numbers that draw the preview and
// print the parts, and sized to contain them: a petal is four balls along its midrib, each as wide as the
// petal there (cup and thickness included); a stem is capsules along its axis; a leaf, bud spike or branch is
// a capsule; a blossom cluster a ball. Printed parts can't pass through each other, so two parts collide when
// they come within CLEAR mm. app/model.test.mjs checks the balls really contain sampled petal surfaces and
// that the stem capsules end where the heads sit.
export const CLEAR = 1;
export const DAISY_CENTER={diameter:17,height:8.5,foot:1.2,roofD:1.6};
// Lavender: whorls of five domed florets fanned up and out, set apart low on the spike and crowding toward a
// two-floret tip. A floret is the cap of an ellipsoid (rx across, ry along, thick + sink tall) centred sink below
// the bed, so its edge rises steeply from the bed and it peaks at thick. Mirrored in parts.scad (floral.test.mjs).
export const LAVENDER={span:70,nodes:11,reach:4.6,rx:1.6,ry:3.2,thick:4,sink:.6};
// [reach fraction, rise along the stem, outward angle, size] for the outer pair, inner pair and middle floret.
const LAVENDER_FAN=[[1,.3,34,1],[.5,1.5,12,.95],[0,2.6,0,.92]];
export function lavenderFlorets(length){
  const span=Math.min(LAVENDER.span,length-25),buds=[];
  for(let k=0;k<LAVENDER.nodes;k++){
    const t=k/(LAVENDER.nodes-1),s=length-span-3+span*(1-Math.pow(1-t,1.5)),taper=1-.42*t,lean=k%2?4:-4,reach=LAVENDER.reach*(1-.5*t);
    for(const [f,rise,angle,size] of LAVENDER_FAN)for(const side of f?[-1,1]:[1])
      buds.push({s:s+rise*taper,x:side*f*reach,rx:LAVENDER.rx*taper*size,ry:LAVENDER.ry*taper*size,angle:-side*angle*(1-.3*t)+lean});  // positive angle tips the top toward -x
  }
  buds.push({s:length-2.6,x:0,rx:1.15,ry:2.1,angle:0},{s:length-.9,x:0,rx:.95,ry:1.7,angle:0});
  return buds;
}

// Baby's breath, built like the rest from parts that press together: a green branch whose collar pushes onto the flat stem's tip,
// and a white puff pressed onto each of its twigs. Every puff is the same print, a clump of balls of mixed sizes with a
// ribbed hole in its flat underside. Sizes in mm. Mirrored in scad/parts.scad (app/model.test.mjs checks).
export const SPRIG = { twig: 2.2, collar: 8.4, collarH: 9.5, socket: 6, hole: 2.5, seat: 5, puff: 6.35, mid: 3.2 };  // a ball of radius `puff`, `mid` above its underside, holds a puff
SPRIG.root = SPRIG.collarH - SPRIG.socket;
// From the collar's top: where the branch forks [x, y, z], and its twigs' tips [x, y, z, their fork, or -1 for the root].
export const SPRIG_FORKS = [[5.8, 2.1, 12.5], [-4.7, 4, 12.5], [-1.1, -6.1, 12.5]];
export const SPRIG_TIPS = [[0.4, -0.3, 30.5, -1], [14.4, -2.5, 22.5, 0], [8.9, 10.6, 26, 0], [-5, 13.7, 22.5, 1], [-13.7, 2.4, 26, 1], [-9.4, -11.2, 22.5, 2], [4.8, -13.1, 26, 2]];
// A puff's balls [x, y, z, radius] from the middle of its underside, which cuts the lowest ones flat.
export const PUFF_BALLS = [[3.2, 0.0, 1.7, 2.6], [1.1, 3.3, 1.2, 2.0], [-2.5, 2.0, 1.6, 2.5], [-3.0, -2.1, 1.2, 2.0], [0.9, -3.4, 1.5, 2.4], [0.8, 0.7, 6.6, 2.7], [-1.8, -0.7, 5.3, 2.1]];
// The spray's joints on a placed stem, whose tip is `tip` and points `up`: forks, twig tips, and each puff's seat, axis and middle.
function sprigAt(tip, up, side) {
  const across = cross(up, side), root = add(tip, mul(up, SPRIG.root)), place = ([x, y, z]) => add(root, add(mul(up, z), add(mul(side, x), mul(across, y))));
  const forks = SPRIG_FORKS.map(place), tips = SPRIG_TIPS.map(place);
  return { root, forks, tips, puffs: tips.map((t, i) => { const d = sub(t, forks[SPRIG_TIPS[i][3]] || root); return add(t, mul(d, (SPRIG.mid - SPRIG.seat) / Math.hypot(...d))); }) };
}
// A baby's breath's own pieces as kit rows (add(key, row, qty)) and build steps; shared by both modes.
export const sprigTop = (add) => {
  add('sprig_branch', { part: 'sprig_branch', name: "Baby's breath branches", detail: `${SPRIG_TIPS.length} twigs`, color: 'green', geometry: { piece: 'sprig_branch' } }, 1);
  add('sprig_puff', { part: 'sprig_puff', name: "Baby's breath puffs", detail: '', color: 'white', geometry: { piece: 'sprig_puff' } }, SPRIG_TIPS.length);
};
export const SPRIG_STEPS = ['branch onto the stem tip', `${SPRIG_TIPS.length} puffs onto the twigs`];
const vec = (o) => [o.x, o.y, o.z];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// A head's shapes in its own frame (z up its axis, as garden.js bloom() draws it), for its own form.
const headShapeCache = new Map();
export function headShapes(f) {
  const key = JSON.stringify([f.species, f.width, f.mm, f.stage, f.form || 0]);
  if (headShapeCache.has(key)) return headShapeCache.get(key);
  const out = formShapes(f);
  if (headShapeCache.size > 96) headShapeCache.clear();
  headShapeCache.set(key, out);
  return out;
}
// A rose's overlapping petals share one collision body. Group mesh cells by
// height and angle, then enclose each group in a radial capsule. Including all
// eight corners encloses both skins and every triangle joining them.
function roseCapsules({ tiers, scale, z }) {
  const [nu, nv] = petalGrid(tiers[0].petal), bands = new Map();
  // 5 mm layers, 15° sectors. Inset each endpoint before fitting the rounded cap.
  const sectors = 24, step = 2 * Math.PI / sectors;
  for (const { petal, phase } of tiers) {
    const c = Math.cos(rad(phase)), s = Math.sin(rad(phase));
    const row = i => Array.from({ length: nv + 1 }, (_, j) => [false, true].map(under => {
      const [h, y, x] = rosePoint(petal, i / nu, 2 * j / nv - 1, under);
      return [(-x * c - y * s) * scale, (y * c - x * s) * scale, h * scale];
    }));
    let lo = row(0);
    for (let i = 1; i <= nu; i++) {
      const hi = row(i);
      for (let j = 0; j < nv; j++) {
        const a = lo[j][0], b = hi[j + 1][1];
        const k = Math.round(Math.atan2(a[1] + b[1], a[0] + b[0]) / step);
        const layer = Math.floor((a[2] + b[2]) / 10), key = layer * sectors + (k + sectors) % sectors;
        if (!bands.has(key)) bands.set(key, { c: Math.cos(k * step), s: Math.sin(k * step), points: [] });
        bands.get(key).points.push(...lo[j], ...lo[j + 1], ...hi[j], ...hi[j + 1]);
      }
      lo = hi;
    }
  }
  return [...bands.entries()].sort(([a], [b]) => a - b).map(([, { c, s, points }]) => {
    let low = Infinity, high = 0, end = 0;
    for (const [x, y, h] of points) {
      low = Math.min(low, h); high = Math.max(high, h); end = Math.max(end, x * c + y * s);
    }
    const mid = (low + high) / 2;
    end = Math.max(0, end - 2.5);
    let r2 = 0;
    for (const [x, y, h] of points) {
      const d = Math.max(0, x * c + y * s - end);
      r2 = Math.max(r2, d * d + (y * c - x * s) ** 2 + (h - mid) ** 2);
    }
    return capsule([0, 0, z + mid], [end * c, end * s, z + mid], Math.sqrt(r2) + HEAD_PAD);
  });
}


function formShapes(f) {
  const out = [];
  for (const piece of design(f)) {
    if (piece.piece === 'center') { const c = centerSize(piece); out.push(orb([0, 0, piece.z + 5], Math.max(10, Math.hypot(c.d / 2 + c.ring, 5) + 0.5))); continue; }
    if (piece.dims?.garden) { out.push(...gardenCapsules(piece.dims, piece.z, HEAD_PAD)); continue; }
    if (!piece.tiers) continue;
    const s = piece.scale;
    if (piece.core) out.push(...coreShapes(piece.core, s, piece.z));
    if (piece.tiers.some((t) => !t.flat)) out.push(capsule([0, 0, piece.z], [0, 0, piece.z + 10 * s], 6 * s));  // the hub
    if (piece.tiers[0].petal.rose) { out.push(...roseCapsules(piece)); continue; }
    for (const t of piece.tiers) for (let i = 0; i < t.n; i++) out.push(...petalCapsules(t, rad((i * 360) / t.n + t.phase), s, piece.z));
  }
  return out;
}

// The support cup (scad/parts.scad head(): CORE rotate-extruded and scaled), fitted like the petals: 16 meridians
// of capsules set CORE_INSET mm inside its flared side hold its whole surface (side, bottom and top, sampled about
// 1 mm apart; each point grows its nearest capsule, plus half the sample spacing and HEAD_PAD), and the largest
// ball that fits inside it fills the middle with the hub. Another part can't reach the inside without crossing
// that surface, where the contact is found. (A ring of balls before reached about 2 mm past the flare and its
// central ball 4 mm below the head's base.)
const CORE_K = 16, CORE_INSET = 3, CORE_STEP = 1;
function coreShapes(core, s, z0) {
  const top = core.at(-1)[1] * s, outline = [[0, 0], ...core.map(([r, z]) => [r * s, z * s]), [0, top]];
  const edges = outline.slice(1).map((q, i) => [outline[i], q]);  // bottom, side, top: not the axis
  const d2 = ([r, z], [[r1, z1], [r2, z2]]) => { const dr = r2 - r1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((r - r1) * dr + (z - z1) * dz) / (dr * dr + dz * dz || 1))); return Math.hypot(r - r1 - t * dr, z - z1 - t * dz); };
  let ball = { c: 0, r: 0 };
  for (let c = 0; c <= top; c += 0.25) { const r = Math.min(...edges.map((e) => d2([0, c], e))); if (r > ball.r) ball = { c, r }; }
  // Each meridian starts on the bottom at the hub (radius 6, as headShapes' hub capsule), then follows the side inset.
  const side = [[6 * s, 0], ...outline.slice(1, -1).map(([r, z]) => [Math.max(0, r - CORE_INSET * s), z])];
  const caps = Array.from({ length: CORE_K }, (_, k) => {
    const a = (2 * Math.PI * k) / CORE_K, P = ([r, z]) => [r * Math.cos(a), r * Math.sin(a), z0 + z];
    return side.slice(1).map((q, j) => ({ a: P(side[j]), b: P(q), r: 0, k }));
  });
  const grow = (p, ang) => {
    if (Math.hypot(p[0], p[1], p[2] - z0 - ball.c) <= ball.r || (Math.hypot(p[0], p[1]) <= 6 * s && p[2] - z0 <= 10 * s)) return;  // inside the ball or hub
    const k0 = Math.round((ang * CORE_K) / (2 * Math.PI));
    let best = null, bd = Infinity;
    for (const dk of [-1, 0, 1]) for (const c of caps[(((k0 + dk) % CORE_K) + CORE_K) % CORE_K]) {
      const [, e] = closestPoints(p, p, c.a, c.b), d = Math.hypot(...sub(p, e));
      if (d < bd) { bd = d; best = c; }
    }
    best.r = Math.max(best.r, bd);
  };
  const pts = [];  // (r, z) samples along the outline
  for (const [[r1, z1], [r2, z2]] of edges) { const n = Math.max(1, Math.ceil(Math.hypot(r2 - r1, z2 - z1) / CORE_STEP)); for (let i = 0; i <= n; i++) pts.push([r1 + ((r2 - r1) * i) / n, z1 + ((z2 - z1) * i) / n]); }
  const rMax = Math.max(...outline.map((q) => q[0]));
  // Samples at most CORE_STEP apart around the cup too, so every surface point is within CORE_STEP / sqrt 2 of one.
  const turns = Math.ceil((2 * Math.PI * rMax) / CORE_STEP);
  for (let k = 0; k < turns; k++) {
    const ang = (2 * Math.PI * k) / turns;
    for (const [r, z] of pts) grow([r * Math.cos(ang), r * Math.sin(ang), z0 + z], ang);
  }
  const extra = CORE_STEP * Math.SQRT1_2 + HEAD_PAD;
  return [orb([0, 0, z0 + ball.c], ball.r), ...caps.flat().filter((c) => c.r > 0).map((c) => ({ ...capsule(c.a, c.b, c.r + extra), core: true }))];
}

// A printed petal point, exactly as scad/parts.scad petal_pt() makes it: a shell's underside is thicker where a
// cupped edge is steep; a flat petal fills from the bed (floor, in petal coordinates) up to its top.
function printedPoint(p, u, v, under, floor) {
  if (floor === undefined) return petalPoint(p, u, v, under);
  const [x, y] = petalPoint(p, u, v);
  return [x, y, under ? floor : floor + p.thick + p.cup * v * v * petalPoint(p, u, 1)[1] + p.curl*p.len*u*u];
}
// Thin capsules that hug one printed petal. Rows across the petal every HEAD_ROW mm run along its mid-surface. Each cell of the printed 26 x 12 mesh goes to its nearest capsule, which
// grows to hold all eight corners of the cell: a capsule is convex, so the whole printed petal lies inside, and
// HEAD_PAD more keeps neighbours that far apart. (Balls as wide as the petal, before, reached 41-58% past a
// bloom's real radius and kept packed roses a centimetre apart.)
export const HEAD_PAD = 0.25;
const HEAD_ROW = 6;
export const petalGrid = p => p.rose ? [16, 24] : [26, 12];
function petalCapsules(t, ph, s, z0) {
  const [NU, NV] = petalGrid(t.petal);
  const c = Math.cos(rad(t.tilt)), sn = Math.sin(rad(t.tilt)), cp = Math.cos(ph), sp = Math.sin(ph), floor = t.flat ? -t.h : undefined;
  const place = ([x, y, z]) => { const px = x * c - z * sn + t.r, pz = x * sn + z * c + t.h; return [s * (px * cp - y * sp), s * (px * sp + y * cp), s * pz + z0]; };
  const at = (u, v, under) => place(printedPoint(t.petal, u, v, under, floor)), mid = (u, v) => mul(add(at(u, v, false), at(u, v, true)), 0.5);
  const rows = Math.max(2, Math.ceil((s * t.petal.len) / HEAD_ROW));
  // A row is split into enough capsules (up to 4) that the cup bows under 0.75 mm off each one.
  const caps = Array.from({ length: rows }, (_, k) => {
    const u = (k + 0.5) / rows, n = Math.min(4, Math.max(1, Math.ceil(Math.sqrt((s * t.petal.cup * petalPoint(t.petal, u, 1)[1]) / 0.75))));
    const pts = Array.from({ length: n + 1 }, (_, j) => mid(u, -1 + (2 * j) / n));
    return pts.slice(1).map((q, j) => ({ a: pts[j], b: q, r: 0 }));
  }).flat();
  const grid = [false, true].map((under) => Array.from({ length: NU + 1 }, (_, i) => Array.from({ length: NV + 1 }, (_, j) => at(i / NU, (j / NV) * 2 - 1, under))));
  const dist = (q, k) => { const [, e] = closestPoints(q, q, k.a, k.b); return Math.hypot(...sub(q, e)); };
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const corners = [0, 1].flatMap((b) => [grid[b][i][j], grid[b][i + 1][j], grid[b][i][j + 1], grid[b][i + 1][j + 1]]);
    const centre = mul(corners.reduce((n, q) => add(n, q), [0, 0, 0]), 1 / 8);
    const k = caps.reduce((best, cap) => (dist(centre, cap) < dist(centre, best) ? cap : best));
    k.r = Math.max(k.r, ...corners.map((q) => dist(q, k)));
  }
  return caps.filter((k) => k.r > 0).map((k) => capsule(k.a, k.b, k.r + HEAD_PAD));
}

// One stem's shapes in the world, along the same path as stemEnd() / placeThin() and garden.js; `end` is
// where its top lands (the placement's x, y, z).
// A bent outer stem (p.kink, degrees): the holder's bent piece (scad bend(): a 10 mm socket, then a 20 mm arc, both
// as thick as a collar) sits on the first slim piece's peg and turns the rest of the stem toward p.out. stemFrame(p)
// maps a point x, y across and z along the stem's path (through the bend) to the world, as garden.js draws it.
export const KINK = { straight: 10, arc: 20 };
export const bendAngles = angle => angle ? angle <= 30 ? [angle] : [30, angle - 30] : [];
export const kinkLength = angle => bendAngles(angle).length * (KINK.straight + KINK.arc);
export function stemFrame(p) {
  const out = vec(p.out), dir = vec(p.dir), across = cross(dir, out), base = vec(p.socket), k = rad(p.kink || 0), start = (p.bendAt ?? SLIM.first) + (p.domeRoute && p.collarLeafZ <= p.bendAt ? LAYER : 0) + KINK.straight;
  if ((p.kink || 0) > 30) return (x, y, z) => {
    let origin=base, d=dir, o=out, used=0;
    const straight=(length)=>{ origin=add(origin,mul(d,length)); used+=length; };
    const lower=(p.bendAt ?? SLIM.first)+(p.domeRoute && p.collarLeafZ <= p.bendAt ? LAYER : 0);
    if(z<=lower) return add(add(add(base,mul(out,x)),mul(across,y)),mul(dir,z));
    straight(lower);
    for(const angle of bendAngles(p.kink)){
      if(z<=used+KINK.straight) return add(add(add(origin,mul(o,x)),mul(across,y)),mul(d,z-used));
      straight(KINK.straight);
      const r=KINK.arc/rad(angle), t=Math.min(KINK.arc,z-used)/r;
      origin=add(add(origin,mul(d,r*Math.sin(t))),mul(o,r*(1-Math.cos(t))));
      const nd=add(mul(d,Math.cos(t)),mul(o,Math.sin(t)));o=sub(mul(o,Math.cos(t)),mul(d,Math.sin(t)));d=nd;
      if(z<=used+KINK.arc) return add(add(origin,mul(o,x)),mul(across,y));
      used+=KINK.arc;
    }
    return add(add(add(origin,mul(o,x)),mul(across,y)),mul(d,z-used));
  };
  return (x, y, z) => {
    if (!k || z <= start) return add(add(add(base, mul(out, x)), mul(across, y)), mul(dir, z));
    const r = KINK.arc / k, t = Math.min(z - start, KINK.arc) / r, rest = Math.max(0, z - start - KINK.arc);
    const d2 = add(mul(dir, Math.cos(t)), mul(out, Math.sin(t))), o2 = sub(mul(out, Math.cos(t)), mul(dir, Math.sin(t)));
    const origin = add(add(base, mul(dir, start + r * Math.sin(t))), mul(out, r * (1 - Math.cos(t))));
    return add(add(add(origin, mul(o2, x)), mul(across, y)), mul(d2, rest));
  };
}

// Actual printed runs for a routed dome stem. Every piece stays30–120mm; a bend may join directly to a head.
export function splitRun(length) {
  if (length < 1e-6) return [];
  const parts=[];let left=Number(length.toFixed(3));
  while(left>120+1e-6){const n=Math.ceil(left/120),first=Math.min(120,left-30*(n-1));parts.push(Number(first.toFixed(3)));left=Number((left-first).toFixed(3));}
  if(left<30-1e-6) throw new RangeError('stem run is too short for its socket');
  parts.push(Number(left.toFixed(3)));return parts;
}
export function stemPlan(p) {
  const cut=(length,leaf)=>leaf>1e-6&&leaf<length-1e-6?[...splitRun(leaf),...splitRun(length-leaf)]:splitRun(length);
  const lowerEnd=p.kink?p.bendAt:p.length,leaf=p.collarLeaf===undefined?-1:p.collarLeafZ;
  const lower=p.domeRoute?cut(lowerEnd,leaf<=lowerEnd?leaf:-1):slimPieces(p.length),upper=p.domeRoute&&p.kink?cut(p.length-p.bendAt,leaf-p.bendAt-kinkLength(p.kink)):[];
  const plan=[];let z=0;
  const stem=(length)=>{const part={piece:'stem',length,start:z,end:z+length};plan.push(part);z+=length;if(Math.abs(z-(p.collarLeafZ??-1))<1e-6){plan.push({piece:'leaf',start:z,end:z+LAYER});z+=LAYER;}};
  const bend=()=>{for(const angle of bendAngles(p.kink)){plan.push({piece:'bend',angle,start:z,end:z+30});z+=30;}if(Math.abs(z-(p.collarLeafZ??-1))<1e-6){plan.push({piece:'leaf',start:z,end:z+LAYER});z+=LAYER;}};
  if(p.domeRoute){lower.forEach(stem);if(p.kink)bend();upper.forEach(stem);}else lower.forEach((length,i)=>{stem(length);if(i===0&&p.kink)bend();});
  return plan;
}
// u runs from the root to the tip, v across the fold. Same surfaces as leaf_pt in parts.scad.
// A ring prints on its midrib with swept, rising margins. Spray leaves grow in horizontal slices.
export function leafPoint(l, u, v, under) {
  const arch = Math.sin(Math.PI * u);
  if (!l) {
    // Keep the first span flat under the angled connector's 5.66 mm keel.
    const root = u <= 1 / 24, w = root ? 1.55 : 2 - 1.3 * u + 7.5 * arch, side = Math.abs(v);
    const lift = 1.25 * w * Math.max(0, side - 0.625);
    const top = root ? 2 : 2.35 + arch * (1.6 + 3.8 * v * v + 0.65 * v + 0.5 * Math.max(0, 1 - 5 * side));
    return [4.2 + 42 * u, 3.2 * arch * u + w * v, under ? lift : top];
  }
  const [len, width, lean] = l, a = rad(lean), w = 1.8 - 1.1 * u + (width / 2 - 1.25) * arch;
  const reach = len * Math.sin(a) * (u - 0.09 * arch);
  return [1.4 + reach - w * (0.32 * v * v + 0.12 * v * (2 * u - 1)) + (under ? 1 : -1),
    1.6 * arch + w * v, 7.5 + len * Math.cos(a) * u];
}

const ringCaps = [];
for (let k = 0; k < 16; k++) {
  const a = k * Math.PI / 8;
  ringCaps.push(capsule([0, 0, 1], [4.8 * Math.cos(a), 4.8 * Math.sin(a), 1], 1.6));
}
for (const v of [-0.93, -0.48, 0, 0.48, 0.93]) {
  const mid = (u) => mul(add(leafPoint(null, u, v, false), leafPoint(null, u, v, true)), 0.5);
  for (let i = 0; i < 4; i++) ringCaps.push(capsule(mid(i / 4), mid((i + 1) / 4), 3.6));
}
function ringShapes(origin, x, z) {
  const y = cross(z, x);
  const at = ([a, b, c]) => add(origin, add(mul(x, a), add(mul(y, b), mul(z, c))));
  return ringCaps.map((s) => capsule(at(s.a), at(s.b), s.r));
}
function collarShapes(T, z, angle) {
  const a = rad(angle), o = T(0, 0, z);
  return ringShapes(o, sub(T(Math.cos(a), Math.sin(a), z), o), sub(T(0, 0, z + 1), o));
}

function routedShapes(p,withLeaves) {
  const T=stemFrame(p),shapes=[],leaves=[],R=SLIM.collarD/2;
  const cap=(a,b,r)=>capsule(T(0,0,a),T(0,0,b),r);
  for(const q of stemPlan(p)){
    if(q.piece==='stem'){const foot=q.start+SLIM.socketH,top=q.end-SLIM.topH,[[,grow],...taper]=taperCaps(q.end-q.start);shapes.push(cap(q.start+4,q.end,SLIM.shaftD/2),cap(q.start+4,foot+grow,R),cap(top-grow,q.end,R),...taper.flatMap(([a,b,r])=>[cap(foot+a,foot+b,r),cap(top-a,top-b,r)]));}
    if(q.piece==='bend'){
      shapes.push(cap(q.start,q.start+KINK.straight,R));const delta=(KINK.arc/rad(q.angle))*(1-Math.cos(rad(q.angle)/8));
      for(let j=0;j<4;j++)shapes.push(cap(q.start+KINK.straight+KINK.arc*j/4,q.start+KINK.straight+KINK.arc*(j+1)/4,R+delta));
    }
    if(q.piece==='leaf'&&withLeaves){
      leaves.push(...collarShapes(T, q.start, p.collarLeaf));
      shapes.push(...leaves);
    }
  }
  const end=p.length+kinkLength(p.kink)+(p.collarLeaf===undefined?0:LAYER);
  if(p.bend){const d=connectorOffset(p.bend).x;for(let k=0;k<=4;k++){const x=-d*(1-k/4),h=SLIM.inputTop+(SLIM.printTop-SLIM.inputTop)*k/4,A=connectorPoint([x,0,0],p.bend),B=connectorPoint([x,0,h],p.bend);shapes.push(capsule(T(A[0],A[1],end+A[2]),T(B[0],B[1],end+B[2]),R+.5));}}
  const o=p.bend?connectorOffset(p.bend):{x:0,z:0};return{shapes,leaves,end:T(o.x,0,end+o.z)};
}

export function stemShapes(p, leaves, kind, withLeaves = true) {
  if(p.domeRoute && p.slim && !p.thin) return routedShapes(p,withLeaves);
  const out = vec(p.out), dir = vec(p.dir), across = cross(dir, out), base = vec(p.socket), shapes = [];
  const W = (x, y, z) => add(add(add(base, mul(out, x)), mul(across, y)), mul(dir, z));
  const b = rad(p.bend);
  if (p.loose && !p.thin) {
    if (!p.slim) return { shapes: [capsule(W(0, 0, 4), W(0, 0, p.length - 4), 4)], leaves: [], end: W(0, 0, p.length) };
    const lift = p.collarLeaf === undefined ? 0 : LAYER, leaves = [], K = kinkLength(p.kink), Wk = stemFrame(p);
    if (K) shapes.push(capsule(W(0, 0, 4), W(0, 0, SLIM.first), SLIM.shaftD / 2), capsule(Wk(0, 0, SLIM.first + K), Wk(0, 0, p.length + K + lift), SLIM.shaftD / 2));
    else shapes.push(capsule(W(0, 0, 4), W(0, 0, p.length + lift), SLIM.shaftD / 2));
    if (lift && withLeaves) {
      leaves.push(...collarShapes(Wk, p.collarLeafZ ?? SLIM.first, p.collarLeaf));
      shapes.push(...leaves);
    }
    // Collars as scad slim_stem() prints them: an 8 mm socket collar (socketH) at each piece's foot and a topH one
    // at its head, each narrowing to the shaft (taperCaps). One capsule spans the two collars at a joint.
    const R4 = SLIM.collarD / 2, pieces = slimPieces(p.length), grow = pieces.map((len) => taperCaps(len)[0][1]);
    const taper = (at, len, edge, dir) => taperCaps(len).slice(1).map(([a, b, r]) => capsule(at(0, 0, edge + dir * a), at(0, 0, edge + dir * b), r));
    shapes.push(capsule(W(0, 0, R4), W(0, 0, SLIM.socketH + grow[0]), R4), ...taper(W, pieces[0], SLIM.socketH, 1));
    // Above a bend, the same shapes follow the turned frame (Wk); the bent piece itself is collar-thick throughout.
    let z = 0;
    pieces.forEach((len, i) => {
      const top = z + len, kinked = K && i === 0, next = top + (top === p.collarLeafZ ? lift : 0) + (kinked ? K : 0);
      shapes.push(...taper(z ? Wk : W, len, top - SLIM.topH, -1));
      if (kinked) {
        shapes.push(capsule(W(0, 0, top - SLIM.topH - grow[i]), W(0, 0, top + KINK.straight), R4));
        for (let j = 0; j < 4; j++) shapes.push(capsule(Wk(0, 0, top + KINK.straight + (KINK.arc * j) / 4), Wk(0, 0, top + KINK.straight + (KINK.arc * (j + 1)) / 4), R4 + (KINK.arc / rad(p.kink)) * (1 - Math.cos(rad(p.kink) / 8))));
        shapes.push(capsule(Wk(0, 0, next), Wk(0, 0, next + SLIM.socketH + grow[i + 1]), R4), ...taper(Wk, pieces[i + 1], next + SLIM.socketH, 1));
      } else if (i < pieces.length - 1) shapes.push(capsule(Wk(0, 0, top - SLIM.topH - grow[i]), Wk(0, 0, next + SLIM.socketH + grow[i + 1]), R4), ...taper(Wk, pieces[i + 1], next + SLIM.socketH, 1));
      else shapes.push(capsule(Wk(0, 0, top - SLIM.topH - grow[i]), Wk(0, 0, top), R4));
      z = next;
    });
    if (p.bend) {
      const d = connectorOffset(p.bend).x;
      for (let k = 0; k <= 4; k++) {
        const x = -d * (1 - k / 4), h = SLIM.inputTop + (SLIM.printTop - SLIM.inputTop) * k / 4;
        const A = connectorPoint([x, 0, 0], p.bend), B = connectorPoint([x, 0, h], p.bend);
        shapes.push(capsule(Wk(A[0], A[1], p.length + K + lift + A[2]), Wk(B[0], B[1], p.length + K + lift + B[2]), SLIM.collarD / 2 + 0.5));
      }
    }
    const e = p.bend ? connectorOffset(p.bend) : { x: 0, z: 0 };
    return { shapes, leaves, end: Wk(e.x, 0, p.length + K + lift + e.z) };
  }
  if (p.thin) {
    const r = b ? p.len / b : 0, th = (s) => (b * s) / p.len;
    const foot = p.loose ? 0 : THIN.foot;
    const at = (s) => (b ? W(r - r * Math.cos(th(s)), 0, foot + r * Math.sin(th(s))) : W(0, 0, foot + s));
    const along = (s) => add(mul(out, Math.sin(th(s))), mul(dir, Math.cos(th(s))));
    const inPlane = (s) => add(mul(out, Math.cos(th(s))), mul(dir, -Math.sin(th(s))));
    if (!p.loose) shapes.push(capsule(W(0, 0, 0), W(0, 0, THIN.foot), 5));
    for (let k = 0; k < 6; k++) shapes.push(capsule(at((p.len * k) / 6), at((p.len * (k + 1)) / 6), 2.3));
    if (kind === 'lavender') {
      const normal=cross(dir,out);
      for(const bud of lavenderFlorets(p.len)){
        const angle=rad(bud.angle),axis=add(mul(along(bud.s),Math.cos(angle)),mul(inPlane(bud.s),-Math.sin(angle)));
        const center=sub(add(at(bud.s),mul(inPlane(bud.s),bud.x)),mul(normal,LAVENDER.thick/2)),half=Math.max(0,bud.ry-bud.rx);
        shapes.push(capsule(sub(center,mul(axis,half)),add(center,mul(axis,half)),Math.hypot(bud.rx,LAVENDER.thick/2)));
      }
    } else {
      const up = along(p.len), { root, forks, tips, puffs } = sprigAt(at(p.len), up, inPlane(p.len));
      shapes.push(capsule(add(at(p.len), mul(up, 3 - SPRIG.socket)), root, SPRIG.collar / 2));
      for (const fork of forks) shapes.push(capsule(root, fork, SPRIG.twig / 2));
      tips.forEach((t, i) => shapes.push(capsule(forks[SPRIG_TIPS[i][3]] || root, t, SPRIG.twig / 2), orb(puffs[i], SPRIG.puff)));
    }
    return { shapes, end: at(p.len) };
  }
  const R = HOLDER.stemD / 2, S = HOLDER.segment;
  // Leaf rings turn freely on their peg; p.leafTurn holds each leaf's angle (degrees) from the way the stem
  // leans (first) or from across it (second), chosen in arrange() to clear neighbours.
  const turn = (j, x, y) => { const a = rad((p.leafTurn || [0, 0])[j]); return add(mul(x, Math.cos(a)), mul(y, Math.sin(a))); };
  const leafShapes = [], leaf = (o, d, axis) => {
    const caps = ringShapes(o, d, axis);
    leafShapes.push(...caps);
    if (withLeaves) shapes.push(...caps);
  };
  let z = HOLDER.boss + S;
  shapes.push(capsule(W(0, 0, 0), W(0, 0, z), R));
  if (leaves) { leaf(W(0, 0, z), turn(0, out, across), dir); z += LAYER; }  // the first leaf ring: outward unless turned
  shapes.push(capsule(W(0, 0, z), W(0, 0, z + 10), R));
  const r = b ? 20 / b : 0, arc = (k) => (b ? W(r - r * Math.cos((b * k) / 3), 0, z + 10 + r * Math.sin((b * k) / 3)) : W(0, 0, z + 10 + (20 * k) / 3));
  for (let k = 0; k < 3; k++) shapes.push(capsule(arc(k), arc(k + 1), R));
  const t = add(mul(out, Math.sin(b)), mul(dir, Math.cos(b)));
  let e = arc(3);
  const hx = add(mul(out, Math.cos(b)), mul(dir, -Math.sin(b)));  // square to the stem above the bend
  if (leafRings(p.segments, leaves) > 1) { leaf(e, turn(1, across, mul(hx, -1)), t); e = add(e, mul(t, LAYER)); }  // the second: sideways unless turned
  const up = (p.segments - 2) * S;
  if (up) shapes.push(capsule(e, add(e, mul(t, up)), R));
  return { shapes, leaves: leafShapes, end: add(e, mul(t, up)) };
}

// Head-frame shapes placed on a stem's top (garden.js: the stem frame turned by the bend).
function onTop(p, local) {
  const out = vec(p.out), dir = vec(p.dir), b = rad(p.bend + (p.kink || 0)), P = vec(p);
  const hx = add(mul(out, Math.cos(b)), mul(dir, -Math.sin(b))), hy = cross(dir, out), hz = vec(p.head);
  const T = (q) => [P[0] + hx[0] * q[0] + hy[0] * q[1] + hz[0] * q[2], P[1] + hx[1] * q[0] + hy[1] * q[1] + hz[1] * q[2],
    P[2] + hx[2] * q[0] + hy[2] * q[1] + hz[2] * q[2]];  // ((P + hx q0) + hy q1) + hz q2, as add/mul did it
  return local.map((s) => capsule(T(s.a), T(s.b), s.r));
}

// The spray's white puffs: the part of it that covers a gap in the crown.
export function sprigFlorets(p) {
  const up=vec(p.head),b=rad(p.bend||0),side=sub(mul(vec(p.out),Math.cos(b)),mul(vec(p.dir),Math.sin(b)));
  return sprigAt(vec(p),up,side).puffs.map(c=>orb(c,SPRIG.puff));
}

// A foliage spray's hub and leaves in its head frame (garden.js buildFiller draws the same).
function foliageShapes(leaves, hub) {
  const caps = [capsule([0, 0, 0], [0, 0, hub], 4)];
  for (const l of leaves) {
    const a = rad(l[3]), c = Math.cos(a), s = Math.sin(a);
    for (const v of [-0.55, 0.55]) {
      const at = (u) => {
        const [x, y, z] = leafPoint(l, u, v, false);
        return [(x + 1) * c - y * s, (x + 1) * s + y * c, z];
      };
      let prev = at(0);
      for (let i = 1; i <= 4; i++) {
        const next = at(i / 4);
        caps.push(capsule(prev, next, l[1] / 4 + 1));
        prev = next;
      }
    }
  }
  return caps;
}

// Everything one stem carries, as a body: a flower (with its head) or a filler ({ kind }).
export function bodyOf(item, p, withLeaves = true) {
  if (item.kind) {
    const { shapes } = stemShapes(p, false, item.kind);
    return body(item.kind === 'sprig' ? shapes : [...shapes, ...onTop(p, foliageShapes(p.foliageLeaves || (p.slim ? SLIM.foliageLeaves : FILLER.foliage.leaves), p.slim ? SLIM.foliageHubH : 10))], item.kind === 'sprig' ? "baby's breath" : 'foliage spray');
  }
  const { shapes } = stemShapes(p, Boolean(SPECIES[item.species].leaves), item.species, withLeaves);
  return body(p.thin ? shapes : [...shapes, ...onTop(p, headShapes(item))], `${item.species}${item.mm ? ` ${item.mm} mm` : ''}`);
}

// How far a body pokes into the bucket's wall (its rim: inner radius 54.4 mm, outer 56 mm, top at z = 3).
// Hanging below the rim outside the bucket is fine; only touching the wall counts.
const RIM_OUTER = 56;
export function bucketDepth(B) {
  let worst = -Infinity;
  for (const s of B.shapes) for (const e of [s.a, s.b]) {
    if (e[2] - s.r >= HOLDER.rim + CLEAR) continue;
    const rho = Math.hypot(e[0], e[1]);
    worst = Math.max(worst, Math.min(rho + s.r + CLEAR - HOLDER.rimInner, RIM_OUTER + s.r + CLEAR - rho));
  }
  return worst;
}

function pick(text, flowers, selectedId) {
  const pointed = /\b(this|that|selected)\b/.test(text);
  if (pointed) {
    const f = flowers.find((x) => x.id === selectedId);
    return f ? [f] : fail('Select a flower first: click a bloom or a dot on its card.');
  }
  const all = SPECIES_WORDS.filter(([w]) => words(w).test(text)), named = all[0];
  const pool = named ? flowers.filter((f) => all.some(([, species]) => species === f.species)) : flowers;
  if (named && !pool.length) return fail(`There aren't any ${SPECIES[named[1]].plural} in the bouquet yet. Try adding one.`);
  const side = (/\bleft\b/.test(text) && 'left') || (/\bright\b/.test(text) && 'right');
  if (side) {
    const at = layout(flowers), sorted = [...pool].sort((a, b) => at.get(a.id).x - at.get(b.id).x);
    return [side === 'left' ? sorted[0] : sorted[sorted.length - 1]];
  }
  if (named) {
    const singular = named[0] === named[1] && named[1] !== 'lavender' && SPECIES[named[1]].plural !== named[0];
    if (singular && pool.length > 1 && !/\b(all|every)\b/.test(text)) return fail(`Which ${named[1]}? Say "left" or "right", or select one in the bouquet.`);
    return pool;
  }
  const chosen = flowers.find((x) => x.id === selectedId);
  return chosen ? [chosen] : flowers;
}

// The colors, sizes, moods and occasions below are tables; readRequest turns a request into items { species (none: a
// mix), colors, count (none: a share of the bouquet), size } and builds those.
const ALIASES = { lilac: 'lavender', violet: 'purple', ivory: 'cream', orange: 'coral', gold: 'yellow', golden: 'yellow', scarlet: 'red', crimson: 'red', magenta: 'berry', fuchsia: 'berry' };
const UNMADE = /^(blue|navy|teal|turquoise|green|black|gr[ae]y|brown|silver)$/;
// A mood stands for colors, and a season for flowers too. The first that names colors wins, so "pastel spring" is pastel.
const MOODS = [
  { words: 'pastels?|soft|gentle|delicate|easter', colors: ['blush', 'lavender', 'cream', 'peach'] },
  { words: 'bright|colou?rful|vibrant|cheer(?:ful|y)|happy|congrat\\w*|graduation', colors: ['yellow', 'coral', 'pink'] },
  { words: 'elegant|classic|simple|wedding|bridal', colors: ['white', 'cream', 'blush'] },
  { words: 'warm|sunset', colors: ['coral', 'peach', 'yellow'] },
  { words: 'spring(?:time)?', colors: ['pink', 'yellow', 'white'], mix: 'five tulips, four daisies and three ranunculus' },
  { words: 'summer(?:y|time)?', colors: ['yellow', 'coral', 'white'], mix: 'five daisies, four cosmos and three dahlias' },
  { words: 'autumn|fall', colors: ['coral', 'peach', 'red'], mix: 'five ranunculus, four roses and three dahlias' },
  { words: 'winter(?:y)?|christmas', colors: ['white', 'red', 'cream'], mix: 'seven roses and five anemones' },
];
// How many flowers a bouquet has when the request gives no number, and the ready-made one for just "a small bouquet".
const BOUQUETS = { small: { words: 'small|little|tiny|mini', count: 5, pick: 'bud-vase' }, usual: { count: 12 }, big: { words: 'big|large|huge|lush|full', count: 18, pick: 'pink-crown' } };
const words = (w) => new RegExp(`\\b(?:${w})\\b`);
const COLLECTIVE = words('bouquet|bunch|arrangement|posy|mix|vase|something|anything');
const SKIP = words('bouquet|bunch|arrangement|posy|mix|vase|something|anything|flowers?|blooms?|stems?|some|few|several|lots?|more|extra|the|my|our|of|in|all|i|me|mixed|assorted|nice|pretty|beautiful|lovely|fresh|colou?rs?|colou?red|shades?');
const SHADE = [...Object.keys(COLORS), ...MOODS.map((m) => m.words)].join('|');
const shades = (text) => text.split('/').flatMap((w) => (COLORS[w] ? w : MOODS.find((m) => words(m.words).test(w)).colors));
const HELP = 'Try "a dozen red roses", "yellow and white flowers", "something for a birthday" or "make the roses peach".';
const list = (names) => names.join(', ').replace(/, ([^,]*)$/, ' and $1');

// One way of saying things, so the rules below need only know one: "lilac" is lavender, "half a dozen" is 6, and
// "red, pink and white" is red/pink/white.
const tidy = (raw) => raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/([a-z])-(?=[a-z])/g, '$1 ').trim().replace(/[.!?]+$/, '')
  .replace(/^(?:(?:hi|hello|please|can you|could you|(?:can|could) (?:i|we) have|(?:i|we)(?:'d| would) (?:like|love)|(?:i|we) (?:want|need)|(?:make|give|show|build) me|create|build)[\s,]+)+/, '')
  .replace(/^make (?=something\b|(?:a|an|some)\b.*\b(?:bouquet|bunch|arrangement)\b)/, '').replace(/[\s,]+please$/, '')
  .replace(new RegExp(words(Object.keys(ALIASES).join('|')), 'g'), (w) => ALIASES[w])
  .replace(/\b(?:half a|a half|half) dozen\b/g, '6').replace(new RegExp(`\\b(${NUMBER}) dozen\\b`, 'g'), (_, n) => 12 * numberOf(n))
  .replace(/\ba (?:couple|pair)(?: of)?\b/g, '2').replace(/\ba single\b/g, '1')
  .replace(new RegExp(`\\b(${Object.keys(COLORS).join('|')})(?:\\s*,\\s*and|\\s*[,&]|\\s+and|\\s+or)\\s+(?=(?:${Object.keys(COLORS).join('|')})\\b)`, 'g'), '$1/');
const numberOf = (w) => (/\d/.test(w) ? parseInt(w, 10) : WORDS[w]);

// The occasion a request names, else the one that suits who it is for: whichever it says first.
const occasionIn = (text) => ['words', 'who'].map((key) => OCCASIONS.filter((o) => o[key] && words(o[key]).test(text))
  .sort((a, b) => text.search(words(a[key])) - text.search(words(b[key])))[0]).find(Boolean);

function readItems(text) {
  const items = [];
  for (const raw of text.split(/[,;:&+]|\b(?:and|with|plus)\b/)) {
    const chunk = raw.trim();
    if (!chunk) continue;
    if (/^-\s*\d/.test(chunk)) return fail('A flower count has to be 1 or more.');
    const said = chunk.split(/\s+/), numbers = [], unknown = [], item = { colors: [] };
    for (const [i, w] of said.entries()) {
      const size = Object.keys(BOUQUETS).find((k) => BOUQUETS[k].words && words(BOUQUETS[k].words).test(w));
      if (new RegExp(`^(?:${NUMBER})$`).test(w)) numbers.push(w);
      else if (w.includes('/') || (COLORS[w] && !(speciesOf(w) && i === said.length - 1))) item.colors.push(...w.split('/'));
      else if (speciesOf(w)) { item.species = speciesOf(w); item.plural = w !== item.species; }
      else if (size) item.size = size;
      else if (!SKIP.test(w)) unknown.push(w);
    }
    const bunch = COLLECTIVE.test(chunk), number = numbers.find((w) => !/^(a|an)$/.test(w) && !(bunch && w === 'one')) || (bunch || item.plural ? undefined : numbers[0]);
    if (number) item.count = numberOf(number);
    const last = said.at(-1), known = numbers.length || item.colors.length, shade = unknown.find((w) => UNMADE.test(w)) || (item.species && unknown.at(-1) === said.at(-2) && unknown.at(-1));
    if (shade) return fail(`"${shade}" isn't an available color. Try ${Object.keys(COLORS).slice(0, 5).join(', ')} or another from the list.`);
    if (unknown.length && !item.species && known && last === unknown.at(-1)) return fail(`Petal doesn't have a design for ${last} yet. It can make roses, dahlias, tulips, daisies, ranunculus, anemones, cosmos and lavender.`);
    if (unknown.length) return fail(`Petal didn't understand "${unknown.join(' ')}". ${HELP}`);
    if (item.count < 1) return fail(`A bouquet can't have zero ${item.species ? SPECIES[item.species].plural : 'flowers'}. Use a count of 1 or more.`);
    // "A small bunch of roses" is a small bouquet; "small roses" are small blooms.
    if (item.size && (bunch || !item.species)) { items.bouquet = item.size; delete item.size; }
    if (item.species || item.colors.length || item.count) items.push(item);
  }
  return items;
}

// The flowers for the items. Ones without a number share what is left of a usual bouquet; colors take turns.
function flowersFor(items, { total, least, colors = [], mix = MIX, held = [] }) {
  const open = items.filter((i) => !i.count), left = total - items.reduce((n, i) => n + (i.count || 0), 0);
  open.forEach((item, k) => { item.count = Math.max(least, Math.floor((left + open.length - 1 - k) / open.length)); });
  return items.flatMap(({ species, colors: own, count, size }) => {
    const tint = own.length ? own : colors, kinds = species ? [species] : readItems(mix).flatMap((i) => Array(i.count).fill(i.species)), seen = {};
    return Array.from({ length: count }, (_, k) => {
      const kind = kinds[Math.floor((k + 0.5) * kinds.length / count)];
      seen[kind] ??= held.filter((f) => f.species === kind).length;
      const f = flower(kind, tint[k % tint.length], seen[kind]++);
      return size && f.mm ? { ...f, mm: clampMm(f.mm + (size === 'small' ? -10 : 10)) } : f;
    });
  });
}
const clampMm = (mm) => Math.min(LIMITS.maxMm, Math.max(LIMITS.minMm, mm));

// "Make it smaller": a third fewer flowers, taken from the kind there is most of, so the mix stays. Bigger adds a
// third, spread over the kinds and colors already there.
function resizeBouquet(flowers, grow) {
  const n = flowers.length, step = Math.min(Math.max(1, Math.round(n / 3)), grow ? LIMITS.flowers - n : n - 1);
  if (step < 1) return fail(grow ? `This bouquet already has ${n ? `${n} flowers, the most Petal arranges` : 'no flowers to add to. Try "a dozen red roses"'}.` : 'This is as small as a bouquet gets. To change the blooms, say "smaller blooms".');
  let next = [...flowers];
  const tally = (key) => next.filter((f) => f.species === key).length;
  for (let k = 0; k < step; k++) {
    if (grow) { const like = flowers[Math.floor((k + 0.5) * n / step)]; next.push(flower(like.species, like.color, tally(like.species))); }
    else { const most = next.reduce((a, b) => (tally(b.species) > tally(a.species) ? b : a)).species, at = next.findLastIndex((f) => f.species === most); next = next.filter((_, i) => i !== at); }
  }
  return { ok: true, flowers: next, message: `${grow ? 'Added' : 'Took out'} ${step} ${step === 1 ? 'flower' : 'flowers'}, so there ${next.length === 1 ? 'is' : 'are'} ${next.length} now. For the blooms themselves, say "${grow ? 'bigger' : 'smaller'} blooms".` };
}

function withLimit(flowers, message, fresh) {
  if (flowers.length > LIMITS.flowers) return fail(`That's ${flowers.length} flowers, and this demo can arrange up to ${LIMITS.flowers}. Try fewer.`);
  return { ok: true, fresh, flowers, message };
}

const describe = (items) => items.map((i) => `${i.count} ${label(i.species, i.count)}`).join(', ');

// Returns { ok: true, flowers, message }, { ok: true, pick, message } for a ready-made bouquet to open (ready-made.js reads
// this file, so its id comes back instead), or { ok: false, message }. `occasion` is set when the request names one.
// Never mutates its input.
export function readRequest(raw, flowers, selectedId = null) {
  // Restored export drafts can contain IDs allocated in an earlier page load.
  nextId = Math.max(nextId, 1 + Math.max(0, ...flowers.map(f => f.id)));
  const text = tidy(raw);
  if (!text) return fail('Type what you\'d like, such as "two daisies and one tulip".');
  if (/^(start over|clear|reset|empty( the)? (bucket|bouquet))$/.test(text)) return { ok: true, fresh: true, flowers: [], message: 'Emptied the bucket.' };
  const copy = flowers.map((f) => ({ ...f }));
  const find = (f) => copy.find((c) => c.id === f.id);

  const widen = text.match(/\b(wider|broader|fuller|narrower|slimmer|thinner)\b/);
  if (widen && /petal/.test(text)) {
    const got = pick(text, flowers, selectedId);
    if (got.ok === false) return got;
    const targets = got.filter((f) => f.species !== 'lavender');
    if (!targets.length) return fail('Lavender has no petals to change. Pick a different flower.');
    const step = /wider|broader|fuller/.test(widen[1]) ? 0.25 : -0.25;
    for (const f of targets) {
      const next = f.width + step;
      // Daisies and tulips are sculpted (Meshy) parts: their petals keep the sculpt's width.
      if (f.species === 'daisy' || f.species === 'tulip') return fail(`${cap(f.species)} petals are sculpted and keep their width. Try a bigger or smaller ${f.species}, or another flower.`);
      if (next > LIMITS.maxWidth || next < LIMITS.minWidth) return fail(`Those petals are already as ${step > 0 ? 'wide' : 'narrow'} as this demo allows. Try the opposite, or another flower.`);
      find(f).width = next;
    }
    return { ok: true, flowers: copy, message: `Made petals ${step > 0 ? 'wider' : 'narrower'} on ${targets.length === 1 ? `one ${targets[0].species}` : `${targets.length} flowers`}.` };
  }

  const mm = text.match(/(-?\d+)\s*(mm|millimet)/);
  // With no flower, side or blooms named, size means the whole bouquet.
  const resize = text.match(/\b(bigger|larger|fuller|more flowers|smaller|fewer flowers|less flowers)\b|^make (?:it|the bouquet) (big|large|small)$/);
  if (resize && !mm && !SPECIES_WORDS.some(([w]) => words(w).test(text)) && !/\b(left|right|selected|blooms?|heads?|(?<!more |fewer |less )flowers?)\b/.test(text) && (selectedId === null || /\b(bouquet|arrangement|bunch|more|fewer|less)\b/.test(text)))
    return resizeBouquet(copy, !/small|fewer|less/.test(resize[0]));
  const sized = /\b(bigger|larger|smaller)\b/.test(text);
  if (mm || sized) {
    const got = pick(text, flowers, selectedId);
    if (got.ok === false) return got;
    const targets = got.filter((f) => f.species !== 'lavender');
    if (!targets.length) return fail('Lavender has no bloom size to change. Pick a different flower.');
    const step = (f) => f.mm + (/smaller/.test(text) ? -10 : 10), room = targets.filter((f) => clampMm(step(f)) === step(f));
    for (const f of !mm && room.length ? room : targets) {
      const next = mm ? parseInt(mm[1], 10) : step(f);
      if (next < LIMITS.minMm || next > LIMITS.maxMm) return fail(`${next} mm is outside the ${LIMITS.minMm} to ${LIMITS.maxMm} mm range for a bloom. Try a size in that range.`);
      find(f).mm = next;
    }
    return { ok: true, flowers: copy, message: `Resized ${targets.length === 1 ? `one ${targets[0].species}` : `${mm ? targets.length : room.length} flowers`}.` };
  }

  const removing = text.match(/^(remove|take out|take away|without|no)\s+(.+)$/);
  if (removing && !/^\d/.test(removing[2])) {
    const one = /^(a|an|one)\s/.test(removing[2]);
    const got = pick(one ? removing[2].replace(/^(a|an|one)\s/, 'all ') : removing[2], flowers, selectedId);
    if (got.ok === false) return got;
    const gone = new Set((one ? got.slice(-1) : got).map((f) => f.id));
    return { ok: true, flowers: copy.filter((f) => !gone.has(f.id)), message: `Removed ${gone.size} ${gone.size === 1 ? 'flower' : 'flowers'}.` };
  }

  const recolor = text.match(new RegExp(`^(?:make|turn|change|color)\\s+(.+?)\\s+(?:to\\s+|into\\s+|more\\s+)?((?:${SHADE})(?:/(?:${SHADE}))*)$`));
  const unmade = !recolor && text.match(/^(?:make|turn|change|color)\s+(?:.+?)\s+(?:to\s+|into\s+)?([a-z]+)$/);
  if (unmade) return fail(`"${unmade[1]}" isn't an available color. Choose from ${Object.keys(COLORS).join(', ')}.`);
  if (recolor) {
    const colors = shades(recolor[2]);
    const got = pick(recolor[1], flowers, selectedId);
    if (got.ok === false) return got;
    got.forEach((f, i) => { find(f).color = colors[i % colors.length]; });
    return { ok: true, flowers: copy, message: `Changed ${got.length === 1 ? `one ${got[0].species}` : `${got.length} flowers`} to ${list(colors)}.` };
  }

  // A new bouquet, or flowers added to this one. Occasion and mood words are read first and taken out, then who it is
  // for, and what is left has to be flowers, colors and numbers.
  if (/\b(no|not|without|except|don't)\b/.test(text)) return fail(`Petal didn't understand that. ${HELP}`);
  const adding = text.match(/^(?:add|plus|also|more)\s+(.+)$/), occasion = occasionIn(text);
  const without = (t, list) => list.reduce((u, w) => (w ? u.replace(new RegExp(words(w), 'g'), ' ') : u), t);
  const rest = without(adding ? adding[1] : text, OCCASIONS.flatMap((o) => [o.words, o.who])), moods = MOODS.filter((m) => words(m.words).test(rest));
  const plain = without(rest, moods.map((m) => m.words)).replace(/'s\b/g, ' ').replace(/'/g, '')
    .replace(/\b(?:for|to|because|from|on)\b([^,;:]*)/g, (_, tail) => (SPECIES_WORDS.some(([w]) => words(w).test(tail)) ? tail : ' ')).trim();
  // "Roses and tulips in white": a color at the end is for all of them.
  const all = plain.match(new RegExp(`^(.+) in ((?:${Object.keys(COLORS).join('|')})(?:/[a-z/]+)?)$`));
  const items = readItems(all ? all[1] : plain);
  if (items.ok === false) return items;
  const size = BOUQUETS[items.bouquet || 'usual'], note = occasion && { occasion: occasion.id };
  if (!items.length && !adding && !moods.length && !all) {
    const ready = size.pick || occasion?.pick;
    return ready ? { ok: true, fresh: true, pick: ready, ...note } : fail(`Petal needs a little more to go on. ${HELP}`);
  }
  if (!items.length) items.push({ colors: [] });
  if (items.some((i) => i.count > LIMITS.flowers)) return fail(`That's too many, and this demo can arrange up to ${LIMITS.flowers} flowers. Try fewer.`);
  const fresh = flowersFor(items, { total: adding ? 3 : size.count, least: adding || size === BOUQUETS.small ? 1 : 3, colors: all ? all[2].split('/') : moods[0]?.colors, mix: moods.find((m) => m.mix)?.mix, held: adding ? copy : [] });
  const tally = [...new Set(fresh.map((f) => f.species))].map((species) => ({ species, count: fresh.filter((f) => f.species === species).length }));
  const tint = items.length === 1 && !items[0].species || moods.length ? ` in ${list([...new Set(fresh.map((f) => f.color))])}` : '';
  return { ...(items.some((i) => i.size) && { sized: true }), ...withLimit(adding ? [...copy, ...fresh] : fresh, `${adding ? 'Added' : 'Arranged'} ${describe(tally)}${tint}.`, !adding), ...note };
}

// ---- printable designs ----
// Each flower is a short stack of printed pieces. A head is rings of petals (tiers): the same numbers drive
// the preview (garden.js) and the print (scad/parts.scad via serve.py). Print rule: a petal shell rises at
// least 48° from the bed, or lies flat on it. Heights start at 0, the bed. Lengths are mm before scaling.
export const LAYER = 2;  // thickness of a thin layer (sepal star, daisy petals) under the next piece
const P = (len, width, cup, more = {}) => ({ len, width, cup, curl: 0, tip: 0, pointed: false, wave: 0, thick: 2.4, ...more });
const SEPALS = [{ n: 5, r: 2, h: 0, tilt: 0, phase: 0, flat: true, petal: P(17, 8, 0, { pointed: true, thick: LAYER }) }];
// Half-open roses and buds use upright ribbons. Each row describes a family from the guard petals
// down to the rolled heart: count, phase, rise, rim radius, half arc, bow and spiral offset.
function roseTiers(width, stage, form) {
  const rows = {
    half: [[4, 24, 23.7, 19.5, 66, 2.15, 3.2], [3, 70, 25.7, 14.4, 81, 3.1, 2.7], [3, 4, 26.4, 10, 77, 2.4, 2.3], [2, 65, 26.8, 6.6, 107, 1.9, 2]],
    bud: [[3, 24, 25.6, 15.2, 88, 3.9, 2.8], [3, 80, 26.7, 10.2, 80, 3.8, 2.4], [2, 20, 27.3, 6.2, 111, 2.6, 2]],
  }[stage];
  const tiers = [], relax = [0, 1, -1][form], span = 1 + (width - 1) * 0.36;
  const add = (phase, len, root, radius, arc, bow, tuck, twist, scallop) => {
    const rose = { root, radius, arc, bow, tuck, twist, scallop };
    tiers.push({ n: 1, r: 0, h: 0, tilt: 90, phase, flat: false, petal: P(len, 2 * radius, 0.5, { thick: 1.65, rose }) });
  };
  rows.forEach(([count, phase, rise, rim, arc, bow, tuck], k) => {
    for (let j = 0; j < count; j++) {
      const a = (tiers.length + 1) * 2.4 + form * 1.65, wobble = Math.sin(a);
      add(phase + j * 360 / count + 5 * wobble + relax * (k % 2 ? -9 : 6),
        rise + 1.15 * Math.cos(a) - 0.35 * relax, Math.min(8, rim * 0.63),
        rim + 0.6 * wobble + (k ? 0.65 * relax : 0), arc * span * (1 + 0.04 * wobble),
        bow, tuck, 11 + 5 * wobble, 0.39 + 0.06 * Math.cos(a));
    }
  });
  add(146 + relax * 16, rows.at(-1)[2] + 0.3, 2, 3, 214, 0.7, 2.35, 16, 0.13);
  return tiers;
}

// In a 90° tier local x points up, -z points out. Keeping the two surfaces
// radially separated gives a printable rim even on the tight inner turn.
function rosePoint(p, u, v, under) {
  const { root, radius, arc, bow, tuck, twist, scallop } = p.rose;
  const a = rad(82 * v), side = Math.sin(a);
  const h = arc > 180 ? u * (0.96 + 0.064 * Math.cos(a) + 0.025 * side)
    : u * (1 - scallop * (1 - Math.cos(a)) + 0.052 * side - 0.035 * Math.cos(5 * side) + 0.017 * Math.sin(8 * side + twist / 3));
  const theta = rad(arc * side * (0.72 + 0.28 * h) + twist * h);
  const fold = arc > 180 ? 0 : radius * (0.243 * side * side - 0.042 * Math.sin(5 * side + twist / 5 - 2));
  const r = root + (radius - root + tuck * side - fold) * h + 4 * bow * h * (1 - h)
    + (under ? p.thick * (1 - 0.21 * u) : 0);
  return [p.len * h, r * Math.sin(theta), -r * Math.cos(theta)];
}


const ROSE_SEPALS = [{ ...SEPALS[0], petal: { ...SEPALS[0].petal, width: 10 } }];
const HEADS = {
  // A decorative dahlia: rings of narrow, softly pointed petals, each ring shorter, steeper and turned into the gaps
  // of the last, around a tight eye. Open adds two bed-backed skirt rings under them, which hide the support cup.
  // Closed ones keep to the usual petal width: wider shells folded over at the edge (100-220 mm² of overhang at 110 mm;
  // now 9 at most, in every stage and form).
  dahlia: (w, stage) => {
    const [t0, rings, skirt, cup] = { open: [50, 6, 2, 0.6], half: [54, 6, 0, 0.52], bud: [61, 4, 0, 0.52] }[stage], s = skirt ? w : Math.min(w, 1);
    return [...Array.from({ length: skirt }, (_, k) => ({ n: 13, r: 8, h: 0, tilt: 0, phase: k * 13.85, flat: true,
      petal: P(27 - 4 * k, 11.5 * w, 0.45, { pointed: true, point: 0.6, curl: 0.07 + 0.05 * k, thick: 1.7 + 0.8 * k }) })),
    ...Array.from({ length: rings }, (_, k) => { const t = k / (rings - 1); return { n: Math.round(13 - 7 * t), r: 9 - 6 * t, h: 1 + 5 * t, tilt: t0 + (85 - t0) * t ** 0.85, phase: 6.3 + k * 17.3, flat: false,
      petal: P(24 - 12 * t, (11 - 4.5 * t) * s, cup, { pointed: true, point: 0.6, curl: 0.03, maxCurl: 0.05, thick: 2 }) }; })];
  },
  // Two rings of three broad, deeply cupped petals with soft points, overlapping into a tulip's egg-shaped cup;
  // each curls up and in from the hub, which rounds the cup's base instead of making a cone. The rings lean out
  // less as the tulip closes (open, half-open, bud). Checked through serve.build_piece at 45 mm: 3.0 / 6.3 / 8.3 mm²
  // of residual overhang, below the 10 mm² warning threshold. Rounded tips overhung (their flat top edge folds over once curled), and more
  // curl than this tips the petals past vertical, so maxCurl stops the tight form from curling them further.
  // Width stays at most 1. Larger closed cups ease their curl and support their inner roots; scaling the small
  // bud unchanged made unsupported lips at 110 mm. Open flowers keep their original curves.
  tulip: (width, stage, extra = 0, mm = 45) => {
    const w = Math.min(width, 1), [a, b, curl, inCurl, tip, inLen] = { open: [50, 56, 0.24, 0.26, 0.05, 48], half: [55, 60, 0.32, 0.3, 0.02, 45], bud: [60, 66, 0.4, 0.3, 0, 41] }[stage];
    return [
      { n: 3, r: 4.5, h: 0, tilt: a, phase: 0, flat: false, petal: P(52, 34 * w, 0.55, { curl, tip, point: 0.35, root: 0.5, maxCurl: curl + 0.04 }) },
      { n: 3, r: 3.6, h: 0, tilt: b, phase: 60, flat: false, petal: P(inLen, 27 * w, 0.58, { curl: inCurl, tip, point: 0.35, root: 0.5, maxCurl: inCurl + 0.04 }) }];
  },
  // Concentric rings of small, cupped, rounded petals around a tight heart: shorter rings climbing from the outer
  // ring's tilt to 86° at the middle, so every shell stands steeper than the 48° print limit. No curl, even in the
  // tight form (maxCurl 0), and fully rounded tips: any curl, or a partly pointed tip, folds the broad outer tips
  // into overhang (bud 110 mm: 107 mm² with curl, 3.3 without). Outer petals stay at most 14 mm wide.
  ranunculus: (w, stage, extra = 0) => {
    const [t0, rings] = { open: [50, 7], half: [57, 6], bud: [68, 4] }[stage], n = rings + Math.round(extra / 2);
    return Array.from({ length: n }, (_, k) => {
      const t = k / (n - 1);
      return { n: Math.round(11 - 3 * t), r: 9 - 6.5 * t, h: 5 * t, tilt: t0 + (86 - t0) * Math.pow(t, 0.8), phase: k * 17, flat: false,
        petal: P(22 - 10 * t, (14 - 5 * t) * w, 0.3 + 0.2 * t, { maxCurl: 0 }) };
    });
  },
  // Two overlapping rings of three broad, rounded petals, bed-backed like the daisy's rays; they cup up more as the
  // flower closes. The dark domed center with its ring of stamens is a separate piece (SPECIES.anemone.center).
  anemone: (w, stage) => {
    const [len, curl, cup] = { open: [27, 0.07, 0.32], half: [25, 0.11, 0.4], bud: [21, 0.16, 0.48] }[stage];
    return [
      { n: 3, r: 5, h: 0, tilt: 0, phase: 0, flat: true, petal: P(len, 25 * w, cup, { thick: 1.8, curl }) },
      { n: 3, r: 5, h: 0, tilt: 0, phase: 60, flat: true, petal: P(len - 2, 23 * w, cup + 0.04, { thick: 2.3, curl: curl - 0.01 }) }];
  },
  // Eight wedge petals, broad and blunt at the end with three small teeth, around a small gold center.
  cosmos: (w, stage) => {
    const [len, curl, cup] = { open: [29, 0.05, 0.16], half: [27, 0.09, 0.22], bud: [21, 0.15, 0.3] }[stage];
    return [{ n: 8, r: 5, h: 0, tilt: 0, phase: 0, flat: true, petal: P(len, 16.5 * w, cup, { thick: 1.8, curl, trunc: 0.22, notch: 0.07 }) }];
  },
  // Alternating rays leave a readable scalloped edge; short inner rays make a gentle cushion.
  // Every ray is bed-backed, so the deeper channel needs no unsupported shell.
  daisy: (w, stage) => ({
    open: [
      { n: 9, r: 6, h: 0, tilt: 0, phase: 0, flat: true, petal: P(29, 10.5*w, .55, {thick:1.9,curl:.075}) },
      { n: 9, r: 6, h: 0, tilt: 0, phase: 20, flat: true, petal: P(25.5, 10*w, .55, {thick:2.2,curl:.065}) },
      { n: 9, r: 5.8, h: 0, tilt: 0, phase: 10, flat: true, petal: P(18.5, 9*w, .58, {thick:2.8,curl:.055}) }],
    half: [
      { n: 9, r: 6, h: 0, tilt: 0, phase: 0, flat: true, petal: P(28, 9*w, .5, {thick:1.9,curl:.075}) },
      { n: 9, r: 6, h: 0, tilt: 0, phase: 20, flat: true, petal: P(24.5, 8.6*w, .5, {thick:2.2,curl:.065}) }],
    bud: [{ n: 12, r: 6.3, h: 0, tilt: 0, phase: 0, flat: true, petal: P(18, 10*w, .48, {thick:1.9,curl:.075}) }],
  })[stage],
};

// Roses vary their spiral and overlap in roseTiers. Other species vary the
// opening angle and width of their existing rings, preserving print slopes.
const FORM = [{ extra: 0, heart: 0, outer: 0, width: 1, curl: 0 }, { extra: 0, heart: -8, outer: 0, width: 1.08, curl: 0 },
  { extra: -2, heart: 6, outer: 3, width: 0.86, curl: 0.06 }];
function vary(tiers, form = 0) {
  const v = FORM[form], shells = tiers.filter((t) => !t.flat), low = Math.min(...shells.map((t) => t.tilt));
  return tiers.map((t, k) => {
    const heart = k >= tiers.length * 0.4, tilt = t.tilt + (heart ? v.heart : v.outer);
    return { ...t, ...(!t.flat && { tilt: Math.min(88, Math.max(48, heart ? low + 2 : 48, tilt)) }),
      petal: { ...t.petal, ...(t.flat ? { width: t.petal.width * v.width } : { width: t.petal.width * Math.min(1, v.width), curl: Math.min(t.petal.maxCurl ?? Infinity, t.petal.curl + v.curl) }) } };
  });
}

// The petal surface: the preview mesh, the size calculation and scad/parts.scad (ported) all use it.
// u runs base to tip, v across; under = the underside.
// point blends the rounded outline (0) into the pointed one (1); pointed alone means 1. root keeps that fraction of
// the width at the base, so broad petals (tulip) meet the hub in a rounded bowl instead of a pinched star.
// trunc cuts that fraction off the outline's end, leaving a broad blunt tip (cosmos); notch then sets back the
// tip between three teeth by that fraction of the length (petalPoint).
export function petalShape(u, pointed = false, point = pointed ? 1 : 0, root = 0, trunc = 0) {
  if (trunc) u *= 1 - trunc;
  const sharp = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.86)), 0.78), round = Math.pow(Math.sin(Math.PI * Math.pow(u, 1.55)), 0.58);
  const s = point === 1 ? sharp : point === 0 ? round : round + (sharp - round) * point;
  return root ? s + root * (1 - u) * (1 - u) * (1 - s) : s;
}
// A broad root lies flat: its cup grows in over the first 30% of the length, so the root's end face stays on
// the bed instead of lifting its edges into an overhang (parts.scad petal_pt matches).
export const petalCup = (p, u) => (p.root ? (p.cup ?? 0.4) * Math.sin((Math.PI / 2) * Math.min(1, u / 0.3)) : p.cup ?? 0.4);
export function petalPoint(p, u, v, under = false) {
  if (p.rose) return rosePoint(p, u, v, under);
  const { len, width, curl = 0, tip = 0, pointed = false, wave = 0, thick = 2.4 } = p, cup = petalCup(p, u);
  const s = petalShape(u, pointed, p.point ?? (pointed ? 1 : 0), p.root || 0, p.trunc || 0);
  const w = Math.max((width / 2) * s, 0.05), notch = p.notch ? 1 - p.notch * (1 - Math.cos(3 * Math.PI * v)) / 2 * Math.pow(u, 8) : 1;
  let z = cup * v * v * w + curl * len * u * u - tip * len * Math.pow(u, 5) + wave * Math.sin(v * 7.5) * u * u;
  if (under) z -= thick * (0.6 + 0.4 * (1 - u)) * Math.sqrt(1 - 0.6 * v * v) * Math.sqrt(1 + (2 * cup * v) ** 2);
  return [len * u * (1 - 0.25 * Math.abs(curl) * u) * notch, v * w, z];
}

// Widest point across the petals at scale 1, so a head prints at the requested bloom size.
function spread(tiers) {
  if (tiers[0].petal.rose) {
    let radius = 0;
    for (const { petal } of tiers) {
      const [nu, nv] = petalGrid(petal);
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        const [, y, z] = rosePoint(petal, i / nu, 2 * j / nv - 1, true);
        radius = Math.max(radius, Math.hypot(y, z));
      }
    }
    return 2 * radius;
  }
  let r = 0;
  for (const t of tiers) {
    const c = Math.cos((t.tilt * Math.PI) / 180), s = Math.sin((t.tilt * Math.PI) / 180);
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 8; j++) {
      const [x, y, z] = petalPoint(t.petal, i / 20, j / 4 - 1);
      r = Math.max(r, Math.hypot(t.r + x * c - z * s, y));
    }
  }
  return 2 * r;
}

const CORES = { rose: [[9.6, 0], [10.5, 3], [7.1, 10], [4.4, 16.8]], tulip: [[6, 0], [6.6, 3], [6.2, 8], [4, 11], [1.5, 13]], ranunculus: [[10, 0], [12.5, 3], [11, 8], [6, 13], [2, 16]], dahlia: [[10, 0], [13.5, 7], [6, 13], [2, 19]] };
// A printed center: the daisy's (DAISY_CENTER) unless sized. ring widens its foot into a ring of stamen nubs.
export const centerSize = (piece) => ({ d: DAISY_CENTER.diameter, h: DAISY_CENTER.height, ring: 0, ...piece.dims });
// What serve.py needs to print one design() piece.
export const pieceGeometry = (p) => ({ piece: p.piece, ...(p.tiers && { tiers: p.tiers, scale: p.scale }), ...(p.core && { core: p.core }), ...p.dims });
// The pieces of one flower's head, bottom up, with each piece's height in the stack.
export function design(f) {
  // The Meshy lavender spike (flowers/README.md): one size, as lavender has no bloom size; 15 mm across, 60 mm tall.
  if (f.species === 'lavender') return [{ piece: 'head', role: 'bloom', color: f.color, dims: meshDims('lavender-spike', 15, 15), z: 0 }];
  const s = SPECIES[f.species], form = f.form || 0, stage = f.stage || 'open';
  if (f.species === 'rose') return [
    { piece: 'head', role: 'sepals', color: 'green', tiers: ROSE_SEPALS, scale: f.mm / { open: 55, half: 49, bud: 40 }[stage], z: 0 },
    { piece: 'head', role: 'bloom', color: f.color, dims: gardenRose(f.mm, f.width ?? 1, form, stage), z: LAYER },
  ];
  // Meshy daisies and tulips (flowers/README.md): each colour is its own printed part, stacked on the head peg.
  // The petal part's 2 mm floor grows with the bloom's height scale, and the cap above sits on it.
  if (f.species === 'daisy') {
    const ring = meshDims('daisy-ring', f.mm, 55);
    return [{ piece: 'head', role: 'bloom', color: f.color, dims: ring, z: 0 },
      { piece: 'head', role: 'center', color: 'yellow', dims: meshDims('daisy-centre', f.mm, 55), z: LAYER * ring.garden[2] }];
  }
  if (f.species === 'tulip') {
    if (stage !== 'open') return [{ piece: 'head', role: 'bloom', color: f.color, dims: meshDims('tulip-half', f.mm, 45), z: 0 }];
    const cup = meshDims('tulip-open', f.mm, 45);
    return [{ piece: 'head', role: 'bloom', color: f.color, dims: cup, z: 0 },
      { piece: 'head', role: 'stamens', color: 'yellow', dims: meshDims('tulip-stamens', f.mm, 45), z: LAYER * cup.garden[2] }];
  }
  const base = HEADS[f.species](f.width, stage, 0, f.mm);
  // A rose is sized to its widest outer wall. Other forms retain their classic scale.
  const tiers = form ? vary(HEADS[f.species](f.width, stage, FORM[form].extra, f.mm), form) : base;
  const scale = f.mm / spread(base), out = [];
  let z = 0;
  if (s.sepals) {
    out.push({ piece: 'head', role: 'sepals', color: 'green', tiers: SEPALS, scale, z });
    z += LAYER;
  }
  out.push({ piece: 'head', role: 'bloom', color: f.color, tiers, scale, z,
    // A flared support cup under upright petals holds up their roots (roses, tulips, dahlias print without overhang).
    // The tulip's is slim and stays inside its petals: the wide one showed below them as a skirt.
    // The tulip's only rounds the hub's shoulder (HUB_D 12, 10 high) inside its broad petal roots; the
    // ranunculus's and the dahlia's sit just inside their outer rings.
    ...(tiers.some((t) => !t.flat) && { core: CORES[f.species] }) });
  if (s.center) out.push(s.center === true ? { piece: 'center', color: 'yellow', z: z + LAYER }
    : { piece: 'center', color: s.center.color, z: z + LAYER, dims: { d: s.center.d, h: s.center.h, ring: s.center.ring } });
  return out;
}

const cap = (t) => `${t[0].toUpperCase()}${t.slice(1)}`;
export const STAGE_NAME = Object.fromEntries(Object.keys(SPECIES).map((k) => [k, k === 'daisy' ? { open: 'double', half: 'single', bud: 'young' } : { open: 'open', half: 'half-open', bud: 'bud' }]));

// Printed pieces grouped by geometry and color; identical pieces share one row. Each row carries the
// geometry serve.py needs to print it. Fillers are added for fullness; one insert and one bucket hold it all.
export function kit(flowers) {
  const rows = new Map(), { at, fillers } = arrange(flowers);
  const add = (key, row, qty) => {
    const r = rows.get(key) || { key, ...row, qty: 0 };
    r.qty += qty;
    rows.set(key, r);
  };
  const stem = ({ bend, segments }, leaves) => stemPieces(segments, bend, leaves).forEach(({ units, bent }) => {
    if (bent) add(`bend|${bend}`, { part: 'bend', name: 'Bent stem pieces', detail: `${bend}°`, color: 'green', geometry: { piece: 'bend', angle: bend } }, 1);
    else add(`stem|${units}`, { part: 'stem', name: 'Stem pieces', detail: `${units * HOLDER.segment} mm`, color: 'green', geometry: { piece: 'stem', length: units * HOLDER.segment } }, 1);
  });
  // A thin flower: one flat piece (stem and blooms) and the foot it stands in.
  const thin = (kind, color, p) => {
    add(`thin|${kind}|${color}|${p.len}|${p.bend}`, { part: kind, name: kind === 'lavender' ? 'Lavender, flat' : "Baby's breath stems, flat", detail: `${p.len} mm, ${p.bend}° curve`, color,
      geometry: { piece: `thin_${kind}`, length: p.len, bend: p.bend } }, 1);
    if (kind === 'sprig') sprigTop(add);
    add('foot', { part: 'foot', name: 'Stem feet', detail: '', color: 'green', geometry: { piece: 'foot' } }, 1);
  };
  for (const f of flowers) {
    const s = SPECIES[f.species];
    if (f.species === 'lavender') { thin('lavender', f.color, at.get(f.id)); continue; }
    const sized = f.mm !== s.bloomMm ? `${f.mm} mm bloom` : '';
    const varied = [f.stage && STAGE_NAME[f.species][f.stage], f.form && FORMS[f.form], f.width !== 1 && `${Math.round(f.width * 100)}% width`, sized].filter(Boolean).join(', ');
    for (const p of design(f)) {
      const geometry = pieceGeometry(p);
      if (p.role === 'bloom') add(`head|${f.species}|${f.color}|${f.width}|${f.mm}|${f.stage || 'open'}|${f.form || 0}`, { part: 'head', name: p.tiers?.every((t) => t.flat) ? `${cap(f.species)} petal layers` : p.dims?.mesh === 'daisy-ring' ? 'Daisy petal rings' : `${cap(f.species)} heads`, detail: varied, color: f.color, shape: s.shape, width: f.width, geometry }, 1);
      else if (p.dims?.mesh) add(`${p.role}|${p.dims.mesh}|${f.mm}|${p.color}`, { part: 'center', name: p.role === 'stamens' ? 'Tulip stamens' : `${cap(f.species)} centers`, detail: sized, color: p.color, geometry }, 1);
      else if (p.role === 'sepals') add(`sepals|${f.species}|${f.mm}|${p.scale}`, { part: 'sepals', name: `${cap(f.species)} sepal stars`, detail: sized, color: 'green', geometry }, 1);
      else if (p.piece === 'center') add(p.dims ? `center|${f.species}` : 'center', { part: 'center', name: `${cap(f.species)} centers`, detail: '', color: p.color, geometry }, 1);
    }
    if (s.leaves) add('leaf', { part: 'leaf', name: 'Leaf rings', detail: '', color: 'green', geometry: { piece: 'leaf' } }, leafRings(at.get(f.id).segments, true));
    stem(at.get(f.id), Boolean(s.leaves));
  }
  for (const p of fillers) {
    if (p.kind === 'sprig') { thin('sprig', 'green', p); continue; }
    add('foliage', { part: 'foliage', name: FILLER.foliage.name, detail: '', color: FILLER.foliage.color, geometry: { piece: 'foliage', leaves: FILLER.foliage.leaves } }, 1);
    stem(p, false);
  }
  if (flowers.length) {
    const r1 = (v) => Math.round(v * 100) / 100;
    const pegs = [...at.values(), ...fillers].sort((a, b) => a.peg - b.peg).map((p) => [r1(p.socket.x), r1(p.socket.y), r1(p.lean), r1(p.azimuth)]);
    add('insert', { part: 'insert', name: 'Bouquet insert', detail: `${pegs.length} pegs`, color: 'dark green', geometry: { piece: 'insert', pegs } }, 1);
    add('bucket', { part: 'bucket', name: 'Bucket', detail: '', color: 'silver', geometry: { piece: 'bucket' } }, 1);
  }
  // Identical-part variants stay next to each other.
  const rank = { head: 0, sepals: 1, center: 2, lavender: 3, sprig: 4, foliage: 5, leaf: 6, stem: 7, bend: 8, foot: 9, insert: 10, bucket: 11 };
  const list = [...rows.values()].sort((a, b) => rank[a.part] - rank[b.part] || a.name.localeCompare(b.name) || a.key.localeCompare(b.key));
  return { rows: list, total: list.reduce((n, r) => n + r.qty, 0) };
}

// Assembly, stem by stem from the peg up, in peg order from the middle out: what the kit's parts list prints.
export function builds(flowers) {
  const { at, fillers } = arrange(flowers);
  const stemSteps = (p, leaves) => stemPieces(p.segments, p.bend, leaves).flatMap((q) => [
    ...((q.start === 1 && leaves) || (q.start === 2 && leafRings(p.segments, leaves) > 1) ? ['leaf ring'] : []),
    q.bent ? `${p.bend}° bent stem piece, curving outward` : `${q.units * HOLDER.segment} mm stem piece`]);
  const head = (f) => design(f).map((q) => (q.piece === 'center' || q.role === 'center' ? `${f.species} center` : q.role === 'stamens' ? 'tulip stamens, pressed into the cup'
    : f.species === 'lavender' ? 'lavender spike' : q.role === 'sepals' ? 'sepal star' : f.species === 'daisy' ? 'daisy petal ring' : `${f.species} head`));
  const thinSteps = (name, p) => ['stem foot', `flat ${name}, ${p.len} mm, its tab into the foot so it curves outward`, ...(name === "baby's breath" ? SPRIG_STEPS : [])];
  const label = (f) => `${cap(f.species)}${f.mm ? ` ${f.mm} mm` : ''}${f.width !== 1 ? `, ${Math.round(f.width * 100)}% width` : ''}`;
  return [
    ...flowers.map((f) => { const p = at.get(f.id); return { label: label(f), peg: p.peg, lean: Math.round(p.lean), steps: p.thin ? thinSteps('lavender', p) : [...stemSteps(p, Boolean(SPECIES[f.species].leaves)), ...head(f)] }; }),
    ...fillers.map((p) => ({ label: p.kind === 'sprig' ? "Baby's breath" : 'Foliage spray', peg: p.peg, lean: Math.round(p.lean), steps: p.thin ? thinSteps("baby's breath", p) : [...stemSteps(p, false), 'foliage spray'] })),
  ].sort((a, b) => a.peg - b.peg).map((b, i) => ({ ...b, peg: i }));  // numbered as the insert's pegs (dropped fillers leave none)
}

export function start(text = EXAMPLE) {
  return readRequest(text, []).flowers;
}
