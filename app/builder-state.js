import { normalizeGift, normalizeFiller } from './gift-data.js';
import { GLAZES, LAYERED, LIMITS, SPECIES, VASE } from './model.js';
import { OCCASIONS } from './occasions.js';
import { VASE_SHAPES, designedShape, shapeVase } from './vase-shapes.js';
// The vase someone picked: a body shape (vase-shapes.js), a glaze and/or ribbed or smooth sides. Unset keeps the vase as designed (crowns
// stand in a smooth slate vase, mixed bouquets in a ribbed cream one). Only the outside changes, since ribs only
// bulge outward, so solved layouts still hold.
export function normalizeVaseStyle(v) {
  const out = {};
  if (typeof v?.glaze === 'string' && Object.hasOwn(GLAZES, v.glaze)) out.glaze = v.glaze;
  if (typeof v?.ribbed === 'boolean') out.ribbed = v.ribbed;
  if (VASE_SHAPES.includes(v?.shape)) out.shape = v.shape;
  return out;
}
export function styledVase(vase, style) {
  const s = normalizeVaseStyle(style), out = { ...vase };
  if (s.shape && s.shape !== designedShape(vase)) out.profile = shapeVase(vase, s.shape)?.profile || vase.profile;
  if (s.glaze) out.color = s.glaze;
  if (s.ribbed === false) { out.flutes = 0; out.fluteDepth = 0; }
  if (s.ribbed === true && !(vase.flutes > 0)) { out.flutes = VASE.flutes; out.fluteDepth = VASE.fluteDepth; }
  return out;
}
export const normalizePresentation=value=>value==='bouquet'?'bouquet':'vase';
export function presentationKit(kit,presentation){
  if(normalizePresentation(presentation)==='vase')return kit;
  const rows=kit.rows.filter(r=>r.geometry?.piece!=='vase');return {...kit,rows,total:rows.reduce((n,r)=>n+r.qty,0)};
}
export const needsLooseKit=order=>order?.mode!=='loose'||(order.rows||[]).some(r=>['insert','bucket','foot'].includes(r.geometry?.piece));
// A bouquet's real size (settle.js bouquetSize) in words; empty when there is none.
export function sizeWords(size) {
  if (!(size?.tall_mm > 0 && size?.wide_mm > 0)) return '';
  const both = mm => `${Math.round(mm / 10)} cm (${Math.round(mm / 25.4)} in)`;
  return `about ${both(size.tall_mm)} tall and ${both(size.wide_mm)} across`;
}
export const DRAFT_KEY = 'petal:bouquet:v1';
export function normalizeBuilder(data) {
  if (!data || !Array.isArray(data.flowers)) throw new Error('Choose a Petal bouquet file.');
  const gift = data.flowers.length ? normalizeGift({ ...data, v: 1, loose: true }) : { flowers: [], loose: true, rounded: false };
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  return { flowers: gift.flowers, loose: true, presentation: normalizePresentation(data.presentation), vase: normalizeVaseStyle(data.vase), rounded: gift.rounded, earlier: data.earlier === true, filler: normalizeFiller(data.filler),
    occasion: OCCASIONS.some(o => o.id === data.occasion) ? data.occasion : '', name: text(data.name, 60).trim(),
    said: text(data.said, 500), changes: Array.isArray(data.changes) ? data.changes.slice(-40).map(t => text(t, 500)) : [] };
}
export function encodeBuilder(data) { return JSON.stringify({ kind: 'petal-bouquet', version: 1, ...normalizeBuilder(data) }, null, 2); }
export function decodeBuilder(source) {
  if (typeof source !== 'string' || source.length > 100000) throw new Error('Choose a Petal bouquet file smaller than 100 KB.');
  let data; try { data = JSON.parse(source); } catch { throw new Error('That file isn’t a Petal bouquet. Choose one saved from the Menu.'); }
  if (data?.kind !== 'petal-bouquet' || data.version !== 1) throw new Error('This is not a supported Petal bouquet file.');
  return normalizeBuilder(data);
}
// The same bouquet, whatever it is called and however it was asked for.
export const alike = (a, b) => { const bare = d => JSON.stringify({ ...normalizeBuilder(d), said: '', changes: [], name: '', occasion: '', earlier: false }); return !!a && !!b && bare(a) === bare(b); };

// Undo and redo, kept for as long as the tab is open (sessionStorage). Every step is a whole bouquet, so any of them can be
// returned to. `now` is the bouquet they lead up to.
export const HISTORY_KEY = 'petal:history:v1', HISTORY_MAX = 50;
export const packHistory = (now, undo, redo) => JSON.stringify({ now: normalizeBuilder(now), undo: undo.slice(-HISTORY_MAX).map(d => normalizeBuilder(d)), redo: redo.slice(-HISTORY_MAX).map(d => normalizeBuilder(d)) });
export function resumeHistory(raw, current) {
  let kept;
  try { const d = JSON.parse(raw); kept = { now: normalizeBuilder(d.now), undo: d.undo.map(u => normalizeBuilder(u)), redo: d.redo.map(r => normalizeBuilder(r)) }; }
  catch { return { undo: [], redo: [] }; }
  if (alike(kept.now, current)) return { undo: kept.undo, redo: kept.redo };
  // A bouquet someone sent isn't saved until it is changed, so a reload goes back to the one before it.
  if (alike(kept.undo.at(-1), current)) return { undo: kept.undo.slice(0, -1), redo: [] };
  // Another bouquet opened in this tab: the one before it is one Undo away.
  return { undo: [...kept.undo, ...(kept.now.flowers.length ? [kept.now] : [])].slice(-HISTORY_MAX), redo: [] };
}

// My bouquets: named bouquets kept on this device, newest first, each with a small picture.
export const SHELF_KEY = 'petal:shelf:v1', SHELF_MAX = 24;
export function readShelf(raw) {
  let list; try { list = JSON.parse(raw); } catch { /* Nothing readable is kept. */ }
  return (Array.isArray(list) ? list : []).flatMap(e => {
    try {
      return typeof e.id !== 'string' || !e.id ? [] : [{ id: e.id, name: typeof e.name === 'string' && e.name.trim().slice(0, 60) || 'My bouquet', saved: Number.isFinite(e.saved) ? e.saved : 0,
        picture: /^data:image\/(webp|png|jpeg);base64,/.test(e.picture) ? e.picture : '', bouquet: normalizeBuilder(e.bouquet) }];
    } catch { return []; }
  });
}
export const shelve = (list, entry) => [entry, ...list.filter(e => e.id !== entry.id)].sort((a, b) => b.saved - a.saved);
// What to call a bouquet nobody has named: its occasion, else its flowers. Names already `taken` get a number.
export function shelfName({ flowers, occasion }, taken = []) {
  const kinds = [...new Set(flowers.map(f => f.species))].map(k => SPECIES[k].plural), colors = new Set(flowers.map(f => f.color));
  const event = OCCASIONS.find(o => o.id === occasion)?.name;
  const words = event ? `${event} ${kinds.length === 1 ? kinds[0] : 'bouquet'}` : kinds.length === 1 ? (colors.size === 1 && flowers[0].color !== kinds[0] ? `${flowers[0].color} ${kinds[0]}` : kinds[0]) : kinds.length === 2 ? kinds.join(' and ') : 'mixed bouquet';
  const name = words[0].toUpperCase() + words.slice(1);
  let n = 1; while (taken.includes(n > 1 ? `${name} ${n}` : name)) n++;
  return n > 1 ? `${name} ${n}` : name;
}

// Edits from the flower tag, to the flowers with these ids: { color }, { heart } (the inner petals' color), { stage }, { mm } and { width } steps, { species } or { remove }.
// A step stops at its limit, so a group keeps moving until all of it is there.
const within = (n, low, high) => Math.min(high, Math.max(low, n));
export const hasPetalWidth = species => species === 'rose';   // the other sculpts keep their petals' shape
function asSpecies(f, species) {
  const from = SPECIES[f.species].bloomMm, to = SPECIES[species].bloomMm;
  const { heart, ...plain } = f;   // only blooms in layers have inner petals to color
  return { ...plain, species, mm: to && within(Math.round(to * (from ? f.mm / from : 1) / 5) * 5, LIMITS.minMm, LIMITS.maxMm), width: hasPetalWidth(species) ? f.width : 1,
    stage: species === 'tulip' && f.stage === 'open' ? 'half' : f.stage };   // a fresh tulip is a closed cup
}
export function editFlowers(flowers, ids, { remove, species, color, heart, stage, mm = 0, width = 0 }) {
  const chosen = new Set(ids);
  if (remove) return flowers.filter(f => !chosen.has(f.id));
  return flowers.map(f => {
    if (!chosen.has(f.id)) return f;
    const g = species && species !== f.species ? asSpecies(f, species) : { ...f };
    if (color) g.color = color;
    if (heart && LAYERED[g.species]) g.heart = heart;
    if (g.heart === g.color) delete g.heart;   // the same color again: one that follows the petals
    if (stage) g.stage = stage;
    if (mm && g.mm) g.mm = within(g.mm + mm, LIMITS.minMm, LIMITS.maxMm);
    if (width && hasPetalWidth(g.species)) g.width = within(g.width + width, LIMITS.minWidth, LIMITS.maxWidth);
    return g;
  });
}
export function duplicateFlower(flowers, id) {
  const i = flowers.findIndex(f => f.id === id);
  if (i < 0 || flowers.length >= LIMITS.flowers) return flowers;
  return [...flowers.slice(0, i + 1), { ...flowers[i], id: 1 + Math.max(...flowers.map(f => f.id)) }, ...flowers.slice(i + 1)];
}
