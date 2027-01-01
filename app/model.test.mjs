// node app/model.test.mjs  Expected quantities are hand-calculated from the flower recipes.
import { gardenMesh } from './garden-rose.js';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readRequest, kit, builds, start, layout, arrange, design, collisions, bodyOf, headShapes, stemShapes, leafPoint, petalPoint, petalGrid, stemPieces, FILLER, HOLDER, SPECIES, EXAMPLE, SPRIG, SPRIG_FORKS, SPRIG_TIPS, PUFF_BALLS } from './model.js';

// The printed baby's breath (scad/parts.scad) uses the same numbers as the preview and collisions; its twigs print without
// support, and its puffs keep apart once they are pressed on.
const scadText = readFileSync(new URL('../scad/parts.scad', import.meta.url), 'utf8');
for (const [name, value] of Object.entries({ SPRIG_TWIG: SPRIG.twig, SPRIG_COLLAR: SPRIG.collar, SPRIG_COLLAR_H: SPRIG.collarH, SPRIG_SOCKET: SPRIG.socket, SPRIG_HOLE: SPRIG.hole, SPRIG_SEAT: SPRIG.seat, SPRIG_FORKS, SPRIG_TIPS, PUFF_BALLS }))
  assert.deepEqual(JSON.parse(scadText.match(new RegExp(String.raw`^${name} = (.*);`, 'm'))[1]), value, `${name} matches scad/parts.scad`);
const puffsAt = SPRIG_TIPS.map(([x, y, z, n]) => {
  const d = [x, y, z].map((v, i) => v - (SPRIG_FORKS[n]?.[i] ?? 0)), long = Math.hypot(...d);
  assert.ok(d[2] / long > Math.cos(45 * Math.PI / 180), 'no twig leans past 45 degrees');
  assert.ok(long > SPRIG.seat + 2, 'a puff seats on a straight length of twig');
  return [x, y, z].map((v, i) => v + d[i] / long * (SPRIG.mid - SPRIG.seat));
});
for (const [i, a] of puffsAt.entries()) for (const b of puffsAt.slice(0, i)) assert.ok(Math.hypot(...a.map((v, k) => v - b[k])) > 2 * SPRIG.puff - 0.1, 'puffs keep apart');
for (const [x, y, z, r] of PUFF_BALLS) {
  assert.ok(Math.hypot(x, y, z - SPRIG.mid) + r <= SPRIG.puff + 0.05, 'collision ball holds the puff');
  assert.ok(z > SPRIG.seat - 1 || (r - z) / r < 0.45, 'the lowest balls are cut where they still print without support');
}
import { overlap } from './geometry.js';

const qty = (flowers) => Object.fromEntries(kit(flowers).rows.map((r) => [r.name + (r.detail ? ` (${r.detail})` : ''), r.qty]));
const read = (text, flowers = [], selected = null) => readRequest(text, flowers, selected);

// The proposal's example, worked by hand from the printed pieces. Default sizes step through 100%, 85%...
// and each species cycles open, half-open, bud: the daisies are a 60 mm double and a 45 mm single, the tulip a 45 mm half-open cup (tulips start as cups). Three blooms get round(0.6 x 3) = 2
// fillers, on pegs spread between theirs: a baby's breath sprig (inner peg) and a foliage spray (outer peg).
// Blooms fill the rings from the middle out: top (smallest: the 45 mm daisy, listed before the tulip), focal
// (largest: the 55 mm daisy), collar (the tulip).
// Stems: the big daisy 5 segments, the small one 7, the tulip 2; stems of 4+ segments carry a second leaf ring.
// Pieces: daisies 2 x (petal ring, center) + the tulip's cup + baby's breath (flat stem, branch, 7 puffs) + foliage spray = 15; leaf rings 2 + 2 + 1 = 5; the stem
// pieces below; insert and bucket 2.
const demo = read('two daisies and one tulip');
assert.ok(demo.ok, demo.message);
assert.deepEqual(demo.flowers.map((f) => [f.mm, f.stage]), [[60, "open"], [45, "half"], [45, "half"]]);
const demoArr = arrange(demo.flowers);
assert.deepEqual(demo.flowers.map((f) => demoArr.at.get(f.id).ring), ['focal', 'top', 'collar']);
assert.deepEqual(demoArr.fillers.map((p) => p.kind), ['sprig', 'foliage']);
// Stem pieces: a joint only where a leaf ring or the bent piece sits, runs up to 120 mm. The big daisy (5
// segments, straight, two leaf rings) is 30 + 30 + 90 mm; the small one (7) 30 + 30 + 90 + 60; the tulip
// (2, bent 30°) 30 mm + a bent piece. Fillers have no leaf rings, so their runs join up. A flat (thin) flower
// is one piece standing in a foot.
const pieces = (p, leaves) => (p.thin ? 1 : stemPieces(p.segments, p.bend, leaves).length);
assert.deepEqual(demo.flowers.map((f) => stemPieces(demoArr.at.get(f.id).segments, demoArr.at.get(f.id).bend, true).map((q) => q.units)), [[1, 1, 3], [1, 1, 3, 2], [1, 1]]);
const demoStems = demo.flowers.reduce((s, f) => s + pieces(demoArr.at.get(f.id), true), 0) + demoArr.fillers.reduce((s, p) => s + pieces(p, false), 0);
assert.deepEqual(demo.flowers.map((f) => demoArr.at.get(f.id).segments), [5, 7, 2]);
assert.equal(qty(demo.flowers)['Leaf rings'], 5);
assert.equal(kit(demo.flowers).total, 15 + 5 + demoStems + 2);
assert.equal(Object.keys(qty(demo.flowers)).filter((k) => k.startsWith("Baby's breath stems, flat")).length, 1);
assert.equal(qty(demo.flowers)["Baby's breath branches (7 twigs)"], 1);
assert.equal(qty(demo.flowers)["Baby's breath puffs"], 7);
assert.equal(qty(demo.flowers)['Stem feet'], 1);
assert.equal(qty(demo.flowers)['Foliage sprays'], 1);
assert.equal(qty(demo.flowers)['Bouquet insert (5 pegs)'], 1);

// Arranging, after florists' rules: sizes and stem lengths vary by default, the biggest bloom sits in the
// focal ring, line flowers on top, the tallest heads reach about 2.2x the bucket's height above the rim,
// and no two heads overlap.
const ex = start(EXAMPLE), exAt = layout(ex);
assert.ok(new Set(ex.filter((f) => f.species === 'daisy').map((f) => f.mm)).size > 1, 'daisy sizes vary');
assert.ok(new Set([...exAt.values()].map((p) => p.segments)).size >= 3, 'stem lengths vary');
assert.equal(exAt.get(ex.find((f) => f.species === 'dahlia').id).ring, 'focal');
assert.ok(ex.filter((f) => f.species === 'lavender').every((f) => exAt.get(f.id).ring === 'top'));
const reach = Math.max(...ex.map((f) => exAt.get(f.id).z + (f.species === 'lavender' ? 0 : 0.3 * f.mm))) - HOLDER.rim;  // flat lavender ends at its tip
assert.ok(reach > 1.8 * 95 && reach < 2.7 * 95, `tallest head ${reach.toFixed(0)} mm above the rim`);
// Tall and narrow, like LEGO bouquets in a vase: heads spread less wide than the bouquet is tall.
const across = 2 * Math.max(...[...exAt.values(), ...arrange(ex).fillers].map((p) => Math.hypot(p.x, p.y)));
assert.ok(across < reach, `${across.toFixed(0)} mm wide, ${reach.toFixed(0)} mm tall`);
// Collisions (one capsule model; see model.js): none in these bouquets, counting stems, leaves, heads, fillers and
// the bucket, with 1 mm clearance. Dense one-species bouquets (12+ roses) may keep some; collisions() reports them.
for (const text of ['two daisies and one tulip', EXAMPLE, 'three roses and two dahlias', '12 lavender']) assert.deepEqual(collisions(read(text).flowers), [], text);
// The model is consistent with what's drawn and printed: every stem's capsules end exactly where its head sits...
const exAll = arrange(ex);
for (const f of ex) { const p = exAll.at.get(f.id), e = stemShapes(p, Boolean(SPECIES[f.species].leaves), f.species).end; assert.ok(Math.hypot(e[0] - p.x, e[1] - p.y, e[2] - p.z) < 1e-6); }
for (const p of exAll.fillers) { const e = stemShapes(p, false, p.kind).end; assert.ok(Math.hypot(e[0] - p.x, e[1] - p.y, e[2] - p.z) < 1e-6); }
// ...and the head shapes contain the printed petals: every top and underside point of the mesh that
// scad/parts.scad petal() prints, on every petal of each species and form. And they hug the petals: petal
// capsules reach at most HEAD_EXCESS past the printed petals (roses about 3 mm; the old petal-wide balls about 11).
const segGap = (q, b) => { const ab = b.b.map((v, k) => v - b.a[k]), t = Math.max(0, Math.min(1, ab.reduce((n, v, k) => n + v * (q[k] - b.a[k]), 0) / (ab.reduce((n, v) => n + v * v, 0) || 1))); return Math.hypot(...q.map((v, k) => v - b.a[k] - ab[k] * t)) - b.r; };
const HEAD_EXCESS = 5.5;
const headCases = ['rose', 'dahlia', 'tulip', 'daisy'].flatMap((species) => [
  ...['open', 'half', 'bud'].flatMap((stage) => [0, 1, 2].map((form) => ({ species, stage, form, mm: SPECIES[species].bloomMm, width: 1 }))),
  { species, stage: 'open', form: 0, mm: 40, width: 0.75 }, { species, stage: 'open', form: 0, mm: 110, width: 1.5 }]);
for (const { species, stage, form, mm, width } of headCases) {
  const f = { id: 1, species, color: 'red', width, mm, stage, form }, balls = headShapes(f), r = (d) => (d * Math.PI) / 180;
  let printed = 0;
  const garden = design(f).find(piece => piece.dims?.garden);
  if (garden) {
    const { position } = gardenMesh(garden.dims);
    for (let i = 0; i < position.length; i += 3) {
      const q = [position[i], position[i+1], position[i+2] + garden.z];
      assert.ok(balls.some(b => segGap(q, b) <= 1e-6), 'printed Garden surface stays inside its collision envelope');
      printed = Math.max(printed, Math.hypot(q[0], q[1]));
    }
  }
  for (const piece of design(f)) for (const t of piece.tiers || []) for (let i = 0; i < t.n; i++) {
    const [nu, nv] = petalGrid(t.petal), ph = r((i * 360) / t.n + t.phase), s = piece.scale;
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) for (const under of [false, true]) {
      const u = a / nu, v = 2 * b / nv - 1, [x, y, shell] = petalPoint(t.petal, u, v, under);
      const z = !t.flat ? shell : under ? -t.h : -t.h + t.petal.thick + t.petal.cup * v * v * petalPoint(t.petal, u, 1)[1] + t.petal.curl*t.petal.len*u*u;
      const px = x * Math.cos(r(t.tilt)) - z * Math.sin(r(t.tilt)) + t.r, pz = x * Math.sin(r(t.tilt)) + z * Math.cos(r(t.tilt)) + t.h;
      const q = [s * px * Math.cos(ph) - s * y * Math.sin(ph), s * px * Math.sin(ph) + s * y * Math.cos(ph), s * pz + piece.z];
      assert.ok(balls.some((b) => segGap(q, b) <= 1e-9), `${species} ${stage} form ${form} ${mm} mm: a printed petal point is outside its head shapes`);
      printed = Math.max(printed, Math.hypot(q[0], q[1]));
    }
  }
  // The support cup's surface (scad head(): CORE rotate-extruded) lies inside too: bottom, side and top, at 37 turns.
  for (const piece of design(f).filter((q) => q.core)) {
    const s = piece.scale, top = piece.core.at(-1)[1], outline = [[0, 0], ...piece.core, [0, top]];
    for (const [[r1, z1], [r2, z2]] of outline.slice(1).map((q, i) => [outline[i], q])) for (let t = 0; t <= 1; t += 0.05) for (let k = 0; k < 37; k++) {
      const rr = s * (r1 + (r2 - r1) * t), a = (k * 2 * Math.PI) / 37, q = [rr * Math.cos(a), rr * Math.sin(a), piece.z + s * (z1 + (z2 - z1) * t)];
      assert.ok(balls.some((b) => segGap(q, b) <= 1e-9), `${species} ${stage} ${mm} mm: a support cup point is outside its head shapes`);
    }
  }
  // Petal capsules only: the support cup's balls, the hub and a daisy's centre are other printed parts.
  const reach = Math.max(...balls.filter((b) => !b.core && b.a !== b.b && Math.hypot(b.a[0], b.a[1]) > 1).flatMap((b) => [b.a, b.b].map((q) => Math.hypot(q[0], q[1]) + b.r)));
  assert.ok(reach - printed <= HEAD_EXCESS, `${species} ${stage} form ${form} ${mm} mm: head shapes reach ${(reach - printed).toFixed(1)} mm past the printed petals`);
}
// Loose slim stems: every printed point above the foot (shaft, 8 mm collars, 16 mm tapers, as scad slim_stem()
// prints them) lies inside the stem's shapes, which reach at most 0.6 mm past the print.
{
  const { SLIM, slimPieces, slimTaper, slimRadius } = await import('./model.js');
  const up = { x: 0, y: 0, z: 1 };
  for (const leaves of [SLIM.foliageLeaves, FILLER.foliage.leaves]) {
    const p = { x: 0, y: 0, z: 120, socket: { x: 0, y: 0, z: 0 }, dir: up, head: up, out: { x: 1, y: 0, z: 0 },
      loose: true, slim: true, length: 120, bend: 0, foliageLeaves: leaves };
    const caps = bodyOf({ kind: 'foliage' }, p).shapes;
    for (const l of leaves) for (let i = 0; i <= 24; i++) for (let j = -8; j <= 8; j++) for (const under of [true, false]) {
      const [x,y,z] = leafPoint(l, i/24, j/8, under), a = l[3] * Math.PI / 180;
      const q = [x*Math.cos(a) - y*Math.sin(a), x*Math.sin(a) + y*Math.cos(a), z + p.z];
      assert.ok(caps.some(c => segGap(q, c) < 1e-7), 'both sides of the spray stay inside the collision shapes');
    }
  }
  for (const L of [150, 255, 270]) {
    const p = { x: 0, y: 0, z: L, socket: { x: 0, y: 0, z: 4 }, dir: { x: 0, y: 0, z: 1 }, out: { x: 1, y: 0, z: 0 }, head: { x: 0, y: 0, z: 1 }, loose: true, slim: true, length: L, bend: 0, lean: 0, azimuth: 0, peg: 0 };
    const sh = stemShapes(p, false, 'rose').shapes;
    const radius = (h) => { let z0 = 0; for (const len of slimPieces(L)) { const y = h - z0; if (y >= 0 && y <= len) return slimRadius(Math.max(0, Math.min(1, Math.min(y - SLIM.socketH, len - SLIM.topH - y) / slimTaper(len)))); z0 += len; } return 0; };
    for (let h = 4; h <= L; h += 0.25) {
      const r = radius(h), z = 4 + h;
      for (let k = 0; k < 16; k++) assert.ok(sh.some((c) => segGap([r * Math.cos(k * Math.PI / 8), r * Math.sin(k * Math.PI / 8), z], c) <= 1e-9), `${L} mm stem: a printed point at ${h} mm is outside its shapes`);
      const reach = Math.max(...sh.map((c) => { const lo = Math.min(c.a[2], c.b[2]), hi = Math.max(c.a[2], c.b[2]), d = z < lo ? lo - z : z > hi ? z - hi : 0; return d < c.r ? Math.sqrt(c.r * c.r - d * d) : 0; }));
      assert.ok(reach - r <= 0.6, `${L} mm stem: shapes reach ${(reach - r).toFixed(2)} mm past the print at ${h} mm`);
    }
  }
}
// ...and it does detect: the same flower placed twice in one spot collides with itself.
const rose = ex.find((f) => f.species === 'rose');
assert.ok(overlap(bodyOf(rose, exAll.at.get(rose.id)), bodyOf({ ...rose, id: 999 }, exAll.at.get(rose.id))) > 10);
// Opening bouquet: 21 head pieces (3 roses x 2, 4 daisies x 2, two tulip cups, the dahlia's 2, 3 lavender
// spikes), a
// leaf ring per flower but lavender plus a second on stems of 4+ segments, round(0.8 x 13) = 10 fillers, the
// stem pieces, and the insert and bucket.
const exArr = arrange(ex), exHeads = 3 * 2 + 4 * 2 + 2 + 2 + 3;
const exLeaves = ex.filter((f) => f.species !== 'lavender').reduce((s, f) => s + (exAt.get(f.id).segments >= 4 ? 2 : 1), 0);
assert.ok(exArr.fillers.length >= 1 && exArr.fillers.length <= 10, 'up to round(0.8 x 13) = 10 fillers; any that would clip are left out');
assert.equal(qty(ex)['Leaf rings'], exLeaves);
const exStems = ex.reduce((s, f) => s + pieces(exAt.get(f.id), f.species !== 'lavender'), 0) + exArr.fillers.reduce((s, p) => s + pieces(p, false), 0);
// Each baby's breath also has a branch and its puffs.
assert.equal(kit(ex).total, exHeads + exLeaves + exArr.fillers.length + (1 + SPRIG_TIPS.length) * exArr.fillers.filter((p) => p.kind === 'sprig').length + exStems + 2);
assert.ok(stemPieces(8, 0, false).every((q) => q.units <= 4), 'no stem piece is longer than 120 mm');
// Fillers sit among the blooms, not above them, and don't overlap a bloom by more than a few mm.
const tallest = Math.max(...ex.map((f) => exAt.get(f.id).z + (f.species === 'lavender' ? 0 : 0.3 * f.mm)));
assert.ok(exArr.fillers.every((p) => p.z + (p.thin ? 0 : FILLER.foliage.reach) < tallest), 'fillers stay below the tallest heads');
assert.ok(ex.filter((f) => f.species === 'lavender').every((f) => exAt.get(f.id).thin) && exArr.fillers.filter((p) => p.kind === 'sprig').every((p) => p.thin), "lavender and baby's breath are flat");

// The holder: pegs print without supports, leave room for two 8 mm stems, and every stem clears the rim.
for (const text of ['one rose', 'two daisies and one tulip', EXAMPLE, '40 daisies', '25 roses']) {
  const { at: bloomsAt, fillers } = arrange(read(text).flowers), at = [...bloomsAt.values(), ...fillers];
  assert.ok(at.every((p) => p.lean <= 40 + 1e-9), `${text}: pegs lean at most 40° (25° unless crowded)`);
  assert.ok(at.every((p) => (p.thin ? p.bend % 5 === 0 && p.bend <= 35 : [0, 15, 30].includes(p.bend)) && p.lean + p.bend <= 70 + 1e-9), `${text}: bent pieces are 15° or 30°, flat stems curve in 5° steps`);
  for (let i = 0; i < at.length; i++) for (let j = i + 1; j < at.length; j++) assert.ok(Math.hypot(at[i].socket.x - at[j].socket.x, at[i].socket.y - at[j].socket.y) >= 8.5, text);
  for (const p of at) {
    const t = (HOLDER.rim - p.socket.z) / p.dir.z, r = Math.hypot(p.socket.x + p.dir.x * t, p.socket.y + p.dir.y * t);
    assert.ok(r + (p.thin ? 5 : HOLDER.stemD / 2) / p.dir.z < HOLDER.rimInner, `${text}: a stem (or a flat flower's 10 mm foot) hits the rim`);
  }
}

// Every kit row carries what serve.py needs to print it, and a head prints at the requested size.
assert.ok(kit(demo.flowers).rows.every((r) => r.geometry && r.geometry.piece));
const head = (f) => design(f).find((p) => p.role === 'bloom');
const tulip = demo.flowers.find((f) => f.species === 'tulip');
assert.ok(Math.abs(head({ ...tulip, mm: 80 }).dims.garden[0] / head(tulip).dims.garden[0] - 80 / tulip.mm) < 1e-9, 'scale follows bloom size');
// Daisies and tulips are sculpted (Meshy): their petals keep the sculpt's width.
for (const text of ['wider petals on the tulip', 'narrower petals on the tulip', 'wider petals on the left daisy'])
  assert.match(read(text, demo.flowers).message, /sculpted/, text);

// One flower changes alone, and identical pieces split into a separate row (roses still take a width).
const roses = read('two roses').flowers;
const wider = read('wider petals on the left rose', roses);
assert.ok(wider.ok, wider.message);
assert.equal(wider.flowers.filter((f) => f.width === 1.25).length, 1);
assert.ok(Object.keys(qty(wider.flowers)).some((k) => /^Rose heads \(.*125% width/.test(k)), 'the widened rose is in a row of its own');
assert.equal(roses.filter((f) => f.width === 1.25).length, 0, 'input must not change');
const at = layout(roses), leftmost = [...roses].sort((a, b) => at.get(a.id).x - at.get(b.id).x)[0];
assert.equal(wider.flowers.find((f) => f.id === leftmost.id).width, 1.25, 'left means leftmost');

// Selection targets one flower.
const chosen = demo.flowers[1].id;
assert.equal(read('make this flower peach', demo.flowers, chosen).flowers.find((f) => f.id === chosen).color, 'peach');
assert.match(read('make this flower peach', demo.flowers).message, /Select a flower/);

// Add and remove.
assert.equal(read('add 2 red roses', demo.flowers).flowers.length, 5);
assert.equal(read('remove the tulip', demo.flowers).flowers.length, 2);
assert.equal(read('remove a daisy', demo.flowers).flowers.length, 2);
assert.equal(read('start over', demo.flowers).flowers.length, 0);

// Rejections name the problem and leave nothing half-applied.
for (const [text, pattern] of [
  ['0 daisies', /zero/], ['-3 daisies', /1 or more/], ['500 daisies', /too many/], ['41 tulips', /too many/],
  ['three orchids', /design for orchids/], ['2 sparkly roses', /isn't an available color/], ['', /Type what/],
  ['make the roses chartreuse', /isn't an available color/], ['qwerty', /didn't understand/],
]) {
  const r = read(text, demo.flowers);
  assert.equal(r.ok, false, text);
  assert.match(r.message, pattern, text);
}
// Everyday requests: [text, flowers or ready-made pick, colors, occasion].
for (const [text, want, colors, occasion] of [
  ['a dozen red roses', 12, 'red'], ['Half a dozen pink tulips, please', 6, 'pink'], ['a dozen red, pink and white roses for my wife', 12, 'red pink white', 'love'],
  ['yellow and white flowers', 12, 'yellow white'], ['something purple for my girlfriend', 12, 'purple', 'love'], ['pastel spring bouquet', 12, 'blush lavender cream peach'],
  ['ranunculus and anemones in white', 12, 'white'], ['a small bunch of pink roses', 5, 'pink'], ['a single rose', 1, 'red'],
  ['a small bouquet', 'bud-vase'], ["flowers for my mum's birthday", 'garden-mix', , 'birthday'], ['happy birthday', 'garden-mix', , 'birthday'], ['get well soon flowers', 'sunny-day', , 'get-well'],
  ['valentine\u2019s day', 'red-dozen', , 'love'], ['something for a friend', 'lilac-meadow', , 'just-because'],
]) {
  const r = read(text, demo.flowers);
  assert.ok(r.ok && r.fresh, `${text}: ${r.message}`);
  assert.equal(r.pick || r.flowers.length, want, text);
  if (colors) assert.equal([...new Set(r.flowers.map((f) => f.color))].join(' '), colors, text);
  assert.equal(r.occasion, occasion, text);
}
const mixed = start(EXAMPLE), fewer = read('make it smaller', mixed), more = read('make it bigger', mixed);
assert.equal(fewer.flowers.length, 9);
assert.equal(new Set(fewer.flowers.map((f) => f.species)).size, 5, 'a smaller bouquet keeps its mix');
assert.equal(more.flowers.length, 17);
assert.equal(new Set(more.flowers.map((f) => f.id)).size, 17);
assert.deepEqual(read('make it smaller', mixed, mixed[0].id).flowers.map((f) => f.mm), mixed.map((f, i) => (i ? f.mm : f.mm - 10)), 'with a flower selected, only its bloom');
assert.deepEqual(new Set(read('make the roses red and white', mixed).flowers.slice(0, 3).map((f) => f.color)), new Set(['red', 'white']));
for (const [text, pattern] of [['a bouquet of sunflowers', /design for sunflowers/], ['blue flowers', /"blue" isn't an available color/], ['a cozy bouquet', /didn't understand "cozy"/], ['flowers', /a little more/], ['red flowers but no roses', /didn't understand/]])
  assert.match(read(text, demo.flowers).message, pattern, text);
assert.match(read('make the daisy 500 mm', [demo.flowers[0]]).message, /outside the 40 to 110 mm/);
assert.match(read('make the daisy 39 mm', [demo.flowers[0]]).message, /outside/);
assert.ok(read('make the daisy 110 mm', [demo.flowers[0]]).ok);
assert.match(read('wider petals on the daisy', demo.flowers).message, /Which daisy/);
assert.match(read('wider petals on the roses', demo.flowers).message, /aren't any roses/);
// The general width limit.
let w = roses;
const leftRose = read('wider petals on the left rose', w).flowers.find((f, i) => f.width !== w[i].width).id;
for (let i = 0; i < 2; i++) w = read('wider petals on the left rose', w).flowers;
assert.equal(w.find((f) => f.id === leftRose).width, 1.5);
assert.match(read('wider petals on the left rose', w).message, /already as wide/);

// A new bouquet resets provenance; an edit doesn't.
assert.equal(read('two daisies').fresh, true);
assert.equal(read('start over', demo.flowers).fresh, true);
assert.ok(!read('add a tulip', demo.flowers).fresh);
assert.ok(!wider.fresh);
// Variants of one part stay adjacent in the kit.
const names = kit(wider.flowers).rows.map((r) => r.name);
assert.equal(names.indexOf('Rose heads') + 1, names.lastIndexOf('Rose heads'));

// The stem-by-stem build list uses exactly the kit's stem pieces and leaf rings, one entry per peg.
for (const text of ['two daisies and one tulip', EXAMPLE]) {
  const fl = read(text).flowers, list = builds(fl), steps = list.flatMap((b) => b.steps), q = qty(fl);
  const stemRows = Object.entries(q).filter(([k]) => /stem pieces/i.test(k)).reduce((n, [, v]) => n + v, 0);
  assert.equal(steps.filter((x) => /stem piece/.test(x)).length, stemRows, text);
  assert.equal(steps.filter((x) => x === 'leaf ring').length, q['Leaf rings'], text);
  assert.deepEqual(list.map((b) => b.peg), list.map((_, i) => i), `${text}: every peg once`);
}

console.log('ok model');

// The larger rose preset adds six compact buds. The short vase is a bowl whose mouth grows with the bouquet.
const { pinkRoses, vaseFor, VASE } = await import('./model.js');
const dozenRoses = pinkRoses(), eighteenRoses = pinkRoses(18);
assert.equal(eighteenRoses.length, 18);
assert.equal(new Set(eighteenRoses.map((f) => f.id)).size, 18);
assert.deepEqual(eighteenRoses.slice(0, 12).map(({id,...f}) => f), dozenRoses.map(({id,...f}) => f));
assert.ok(eighteenRoses.slice(12).every((f) => f.stage === 'bud' && f.mm <= 45 && f.width === 0.75));
const bowls = [1, 6, 12, 18, 24, 30].map((n) => vaseFor(pinkRoses(30).slice(0, n)));
bowls.forEach((v, i) => {
  assert.ok(!i || v.profile.at(-1)[0] >= bowls[i - 1].profile.at(-1)[0], 'more flowers never get a narrower mouth');
  assert.equal(v.profile.at(-1)[1], VASE.profile.at(-1)[1]);
  v.profile.forEach(([r, z], k) => { if (k) { const [r0, z0] = v.profile[k - 1]; assert.ok(z > z0 && Math.abs(r - r0) <= z - z0, 'walls stay within 45 degrees'); } });
});
assert.ok(bowls.at(-1).profile.at(-1)[0] > 1.5 * bowls[0].profile.at(-1)[0]);
assert.deepEqual(pinkRoses(24).slice(0, 18).map(({ id, ...f }) => f), eighteenRoses.map(({ id, ...f }) => f));

// Three forms per stage: every stage of the pink-rose preset shows all three, each form really differs from the
// classic and its shells keep the 48° print rule. (The printed-petal check above covers every form's petals.)
const { FORMS, STAGES } = await import('./model.js');
for (const stage of STAGES) assert.deepEqual(new Set(dozenRoses.filter((f) => f.stage === stage).map((f) => f.form)), new Set([0, 1, 2]), `${stage} roses show every form`);
// Daisy and tulip are one Meshy sculpt per stage, so only the procedural species have forms.
for (const species of ['rose', 'dahlia']) for (const stage of STAGES) for (const width of [0.75, 1.5]) for (const mm of [50, 110]) {
  const classic = { species, stage, width, mm, form: 0 }, bloom = (f) => design(f).find((p) => p.role === 'bloom');
  for (const form of [1, 2]) {
    const f = { ...classic, form };
    assert.notDeepEqual(bloom(f).dims || bloom(f).tiers, bloom(classic).dims || bloom(classic).tiers, `${species} ${stage} ${FORMS[form]} differs`);
    if (bloom(f).dims?.garden) {
      const [x, y, z] = bloom(f).dims.garden;
      assert.ok(z >= Math.max(x, y), 'Garden rose scales preserve supported slopes');
      continue;
    }
    assert.ok(bloom(f).tiers.every((t) => t.flat || t.tilt >= 48), `${species} ${stage} ${FORMS[form]} prints`);
  }
}
console.log('ok forms');
