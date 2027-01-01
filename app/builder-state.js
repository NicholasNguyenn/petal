import { normalizeGift, normalizeFiller } from './gift-data.js';
import { GLAZES, VASE } from './model.js';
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
    said: text(data.said, 500), changes: Array.isArray(data.changes) ? data.changes.slice(-40).map(t => text(t, 500)) : [] };
}
export function encodeBuilder(data) { return JSON.stringify({ kind: 'petal-bouquet', version: 1, ...normalizeBuilder(data) }, null, 2); }
export function decodeBuilder(source) {
  if (typeof source !== 'string' || source.length > 100000) throw new Error('Choose a Petal bouquet file smaller than 100 KB.');
  let data; try { data = JSON.parse(source); } catch { throw new Error('This file is not valid bouquet JSON.'); }
  if (data?.kind !== 'petal-bouquet' || data.version !== 1) throw new Error('This is not a supported Petal bouquet file.');
  return normalizeBuilder(data);
}
