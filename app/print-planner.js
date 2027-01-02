// A conservative plate guide from measured STL bounds, not a slicer or G-code generator.
export const PRINTERS = [
  { id: 'none', name: 'I don’t have a printer', size: [220, 220, 250] },  // a common bed size
  { id: 'a1', name: 'Bambu Lab A1', size: [256, 256, 256], source: 'https://cdn1.bambulab.com/documentation/quick-start-a75adcb1d5d5e/Quick%20Start%20Guide%20for%20A1.pdf' },
  { id: 'mini', name: 'Bambu Lab A1 mini', size: [180, 180, 180], source: 'https://cdn1.bambulab.com/documentation/quick-start-f507128172bdf/Quick%20start%20guide%20-%20A1%20mini-EN.pdf' },
  { id: 'mk4s', name: 'Original Prusa MK4S', size: [250, 210, 220], source: 'https://www.prusa3d.com/product/original-prusa-mk4s-3d-printer/' },
  { id: 'custom', name: 'Another printer (enter its size)', size: [220, 220, 250] },
];
export const EDGE = 5, GAP = 6;
const intersects = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const contains = (a, b) => a.x <= b.x && a.y <= b.y && a.x + a.w >= b.x + b.w && a.y + a.h >= b.y + b.h;

function occupy(plate, used) {
  const next = [];
  for (const r of plate.free) {
    if (!intersects(r, used)) { next.push(r); continue; }
    if (used.x > r.x) next.push({ ...r, w: used.x - r.x });
    if (used.x + used.w < r.x + r.w) next.push({ ...r, x: used.x + used.w, w: r.x + r.w - used.x - used.w });
    if (used.y > r.y) next.push({ ...r, h: used.y - r.y });
    if (used.y + used.h < r.y + r.h) next.push({ ...r, y: used.y + used.h, h: r.y + r.h - used.y - used.h });
  }
  plate.free = next.filter((r, i) => r.w > 0 && r.h > 0 && !next.some((q, j) => i !== j && contains(q, r) && (!contains(r, q) || j < i)));
}

function insert(plate, part, slots) {
  if (!plate.colors.includes(part.color) && plate.colors.length >= slots) return false;
  let best = null;
  for (const r of plate.free) for (const rotate of [false, true]) {
    const w = part.size_mm[rotate ? 1 : 0], h = part.size_mm[rotate ? 0 : 1];
    const fw = w + GAP, fh = h + GAP;
    if (fw > r.w + 1e-7 || fh > r.h + 1e-7) continue;
    const score = Math.min(r.w - fw, r.h - fh) * 100000 + r.w * r.h - fw * fh;
    if (!best || score < best.score) best = { x: r.x, y: r.y, w, h, fw, fh, rotate, score };
  }
  if (!best) return false;
  occupy(plate, { x: best.x, y: best.y, w: best.fw, h: best.fh });
  if (!plate.colors.includes(part.color)) plate.colors.push(part.color);
  plate.parts.push({ file: part.file, name: part.name, color: part.color, copy: part.copy, x: best.x + GAP / 2, y: best.y + GAP / 2, width: best.w, depth: best.h, rotated: best.rotate });
  return true;
}

function newPlate(kind, width, depth, automatic) {
  // Each part carries half a gap on every side, and the plate's edge doesn't need one.
  const plate = { kind, colors: [], parts: [], free: [{ x: EDGE - GAP / 2, y: EDGE - GAP / 2, w: width - 2 * EDGE + GAP, h: depth - 2 * EDGE + GAP }] };
  // Leave a provisional tower zone on automatic plates; the slicer determines its actual size.
  if (automatic && kind === 'parts') {
    plate.tower = { x: width - EDGE - 40, y: EDGE, w: 40, h: 70 };
    occupy(plate, plate.tower);
  }
  return plate;
}

export function palette(rows) {
  const colors = new Map();
  for (const row of rows.filter(r => r.color !== 'any')) {
    if (!colors.has(row.color)) colors.set(row.color, { color: row.color, qty: 0, uses: new Set() });
    const c = colors.get(row.color); c.qty += row.qty;
    c.uses.add(row.piece === 'vase' || row.piece === 'bucket' ? 'vessel' : ['head', 'center', 'sprig_puff'].includes(row.piece) && row.color !== 'green' ? 'flowers' : 'stems & leaves');
  }
  return [...colors.values()].map(c => ({ ...c, uses: [...c.uses] }));
}

// The fit test prints in a color the kit already uses.
const testColor = rows => rows.some(r => r.color === 'green') ? 'green' : rows.find(r => r.color !== 'any')?.color || 'green';

// What the kit takes, from serve.py's weight for each part. Hours are a range because printers differ: sliced in Bambu
// Studio, plates of Petal parts came to GRAMS_PER_HOUR[0] on a fast printer and [1] at an older one's speeds.
export const GRAMS_PER_HOUR = [20, 8];
export function estimate(rows, perKg = 20) {
  if (!rows.length || !rows.every(r => r.grams > 0)) return null;
  const spare = testColor(rows), colors = {};
  for (const r of rows) { const c = r.color === 'any' ? spare : r.color; colors[c] = (colors[c] || 0) + r.grams * r.qty; }
  const grams = Object.values(colors).reduce((a, b) => a + b, 0);
  return { grams, colors, low: grams / GRAMS_PER_HOUR[0], high: grams / GRAMS_PER_HOUR[1], perKg, cost: grams * perKg / 1000 };
}
// An estimate reads as one: whole numbers to 20, then steps of 5, then 10.
export const rough = n => { const step = n < 20 ? 1 : n < 200 ? 5 : 10; return Math.max(1, Math.round(n / step) * step); };

export function planPlates(rows, { width, depth, height, automatic = false, slots = 4 }) {
  if (![width, depth, height].every(n => Number.isFinite(n) && n >= 80 && n <= 1000)) throw new Error('Enter printer dimensions between 80 and 1,000 mm.');
  if (automatic && (!Number.isInteger(slots) || slots < 2 || slots > 16)) throw new Error('Choose between 2 and 16 automatic color slots.');
  const plates = [], blocked = [], calibrationColor = testColor(rows);
  const parts = rows.flatMap(row => {
    if (!Number.isInteger(row.qty) || row.qty < 1 || row.qty > 1000 || !Array.isArray(row.size_mm) || row.size_mm.length !== 3 || !row.size_mm.every(n => Number.isFinite(n) && n > 0)) throw new Error('A measured part has invalid dimensions or quantity.');
    return Array.from({ length: row.qty }, (_, i) => ({ ...row, color: row.color === 'any' ? calibrationColor : row.color, copy: i + 1 }));
  }).sort((a, b) => b.size_mm[0] * b.size_mm[1] - a.size_mm[0] * a.size_mm[1] || a.file.localeCompare(b.file) || a.copy - b.copy);
  for (const part of parts) {
    const kind = part.fit_test ? 'fit' : part.piece === 'vase' ? 'vase' : 'parts';
    const limit = kind === 'parts' && automatic ? slots : 1;
    if (part.size_mm[2] > height - 1) { blocked.push({ ...part, reason: `${Math.ceil(part.size_mm[2])} mm tall, and the printer can go up to ${height - 1} mm.` }); continue; }
    const existing = plates.find(p => p.kind === kind && kind !== 'vase' && insert(p, part, p.singleColor ? 1 : limit));
    if (existing) continue;
    let fresh = newPlate(kind, width, depth, automatic);
    if (!insert(fresh, part, limit)) {
      // A multicolor machine can still print a large part in one color without a tower.
      if (automatic && kind === 'parts') {
        fresh = newPlate(kind, width, depth, false); fresh.singleColor = true;
        if (insert(fresh, part, 1)) { plates.push(fresh); continue; }
      }
      blocked.push({ ...part, reason: `needs a bed of ${part.size_mm.slice(0, 2).map(n => Math.ceil(n + 2 * EDGE)).join(' × ')} mm.` }); continue;
    }
    plates.push(fresh);
  }
  plates.sort((a, b) => ({ fit: 0, parts: 1, vase: 2 })[a.kind] - ({ fit: 0, parts: 1, vase: 2 })[b.kind]);
  return { printer: { width, depth, height, automatic, slots: automatic ? slots : 1 }, plates: plates.map(({ free, ...p }, i) => ({ ...p, number: i + 1 })), blocked, colors: palette(rows), totalParts: parts.length, estimated: true, edge_mm: EDGE, spacing_mm: GAP };
}
