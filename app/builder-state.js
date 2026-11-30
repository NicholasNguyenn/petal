import { normalizeGift } from './gift-data.js';
export const normalizePresentation=value=>value==='bouquet'?'bouquet':'vase';
export function presentationKit(kit,presentation){
  if(normalizePresentation(presentation)==='vase')return kit;
  const rows=kit.rows.filter(r=>r.geometry?.piece!=='vase');return {...kit,rows,total:rows.reduce((n,r)=>n+r.qty,0)};
}
export const needsLooseKit=order=>order?.mode!=='loose'||(order.rows||[]).some(r=>['insert','bucket','foot'].includes(r.geometry?.piece));
export const DRAFT_KEY = 'petal:bouquet:v1';
export function normalizeBuilder(data) {
  if (!data || !Array.isArray(data.flowers)) throw new Error('Choose a Petal bouquet file.');
  const gift = data.flowers.length ? normalizeGift({ ...data, v: 1, loose: true }) : { flowers: [], loose: true, rounded: false };
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  return { flowers: gift.flowers, loose: true, presentation: normalizePresentation(data.presentation), rounded: gift.rounded, earlier: data.earlier === true,
    said: text(data.said, 500), changes: Array.isArray(data.changes) ? data.changes.slice(-40).map(t => text(t, 500)) : [] };
}
export function encodeBuilder(data) { return JSON.stringify({ kind: 'petal-bouquet', version: 1, ...normalizeBuilder(data) }, null, 2); }
export function decodeBuilder(source) {
  if (typeof source !== 'string' || source.length > 100000) throw new Error('Choose a Petal bouquet file smaller than 100 KB.');
  let data; try { data = JSON.parse(source); } catch { throw new Error('This file is not valid bouquet JSON.'); }
  if (data?.kind !== 'petal-bouquet' || data.version !== 1) throw new Error('This is not a supported Petal bouquet file.');
  return normalizeBuilder(data);
}
