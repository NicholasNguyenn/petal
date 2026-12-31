// How a florist ties the gift: heads packed shoulder to shoulder over a dome, each facing outward, every stem
// running down to one tie. Plain geometry, z up, with the tie at the origin; the gift scene draws it.
const TAU = Math.PI * 2, WIDEST = 74 * Math.PI / 180, FLAT = .92, clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

// Flowers of a kind are spread evenly through the bunch: each group takes evenly spaced turns.
export function mixed(items, key) {
  const groups = new Map();
  for (const item of items) { const k = key(item); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(item); }
  return [...groups.values()].flatMap((g, n) => g.map((item, i) => ({ item, at: (i + .5) / g.length + n * 1e-4 }))).sort((a, b) => a.at - b.at).map(e => e.item);
}

// heads: [{r, h}] footprint radius and height. Returns {radius, places: [{x, y, z, dir, tilt, turn, reach}]} in the
// same order; a place is the head's base, `dir` the way it faces and `reach` 0 at the middle, 1 at the rim.
export function posy(heads) {
  const area = heads.reduce((sum, { r }) => sum + Math.PI * r * r, 0) / .8;
  const radius = Math.max(62, Math.sqrt(area / (TAU * (1 - Math.cos(WIDEST)))));
  const spots = heads.map((_, i) => { const t = WIDEST * Math.sqrt(i / Math.max(1, heads.length)), a = i * 2.39996; return [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)]; });
  const unit = v => { const n = Math.hypot(...v); return v.map(x => x / n); };
  for (let step = 0; step < 500; step++) {
    // Draw everything to the middle, then let overlapping neighbours push each other apart.
    const pull = step < 400 ? .012 * (1 - step / 400) : 0;
    for (let i = 0; i < spots.length; i++) {
      spots[i] = unit([spots[i][0] * (1 - pull), spots[i][1] * (1 - pull), spots[i][2]]);
      for (let j = 0; j < i; j++) {
        const a = spots[i], b = spots[j], gap = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), need = (heads[i].r + heads[j].r) / radius;
        if (gap >= need) continue;
        const push = (need - gap) / 2 / Math.max(gap, 1e-6), d = a.map((x, k) => (x - b[k]) * push);
        spots[i] = unit(a.map((x, k) => x + d[k])); spots[j] = unit(b.map((x, k) => x - d[k]));
      }
    }
  }
  // Turn the bunch so its fullest side faces front (-y): the low heads there hide the stems.
  const front = a => spots.reduce((sum, [x, y, z], i) => { const out = Math.hypot(x, y), toward = (x * Math.sin(a) - y * Math.cos(a)) / (out || 1); return z < .75 && toward > .3 ? sum + heads[i].r * toward * (1.2 - z) : sum; }, 0);
  let face = 0; for (let a = 0; a < TAU; a += TAU / 72) if (front(a) > front(face) + 1e-9) face = a;
  spots.forEach((s, i) => { const c = Math.cos(-face), d = Math.sin(-face); spots[i] = [s[0] * c - s[1] * d, s[0] * d + s[1] * c, s[2]]; });
  const angles = spots.map(s => Math.acos(clamp(s[2], -1, 1))), far = Math.max(.3, ...angles), rise = Math.max(radius * 1.12, 100);
  const places = spots.map((s, i) => {
    const turn = Math.atan2(s[1], s[0]), tilt = angles[i] * .95 + .05 * Math.sin(i * 5.1), dir = [Math.sin(tilt) * Math.cos(turn), Math.sin(tilt) * Math.sin(turn), Math.cos(tilt)];
    // The widest part of the head lies on the dome, a little in or out so the surface isn't a perfect ball.
    const R = radius * (1 + .035 * Math.sin(i * 2.7)), sink = heads[i].h * .55;
    return { x: s[0] * R - dir[0] * sink, y: s[1] * R - dir[1] * sink, z: rise + s[2] * R * FLAT - dir[2] * sink, dir, tilt, turn, reach: angles[i] / far };
  });
  return { radius, rise, spots, widest: far, places };
}
// The widest gaps between the heads, for greenery: `count` places on the same dome, largest gap first.
export function gaps({ radius, rise, spots, widest }, sizes, count) {
  const taken = spots.map((s, i) => ({ s, r: sizes[i] / radius })), out = [];
  const edge = Math.max(.25, widest - 16 / radius), open = Array.from({ length: 500 }, (_, i) => { const t = Math.acos(1 - (1 - Math.cos(edge)) * (i + .5) / 500), a = i * 2.39996; return { t, a, s: [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)] }; });
  while (out.length < count) {
    let best = null, room = -Infinity;
    for (const c of open) { let near = Infinity; for (const { s, r } of taken) near = Math.min(near, Math.hypot(s[0] - c.s[0], s[1] - c.s[1], s[2] - c.s[2]) - r); if (near > room) { room = near; best = c; } }
    taken.push({ s: best.s, r: 6 / radius });
    out.push({ x: best.s[0] * radius, y: best.s[1] * radius, z: rise + best.s[2] * radius * FLAT, dir: best.s, turn: best.a, reach: best.t / edge });
  }
  return out;
}
// Where wrapping paper stops: a straight cone from the tie, tucked under the outermost heads so they spill over it.
// `points` are [radius, height] samples of the heads. Returns the paper's {height, rim} (its top edge and radius there).
export function tuck(points, waist, waistR, spill = .84) {
  const widest = Math.max(...points.map(p => p[0]));
  const low = Math.min(...points.map(p => p[1]));
  let best = { height: low - 4, rim: waistR + .12 * (low - 4 - waist) };   // a flower or two: a narrow cone up to the blooms
  for (let slope = .12; slope < 2.5; slope += .02) {
    const height = Math.min(...points.map(([r, y]) => r > waistR + slope * (y - waist) ? y : Infinity));
    if (!Number.isFinite(height)) break;
    best = { height, rim: waistR + slope * (height - waist) };
    if (best.rim >= widest * spill) break;
  }
  return best;
}
