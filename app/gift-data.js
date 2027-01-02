import { COLORS, SPECIES, STAGES, LIMITS, LAYERED } from './model.js';
import { canStandTall } from './dome.js';
import { normalizeWrap } from './wraps.js';
const MAX_BYTES = 64000;
const text = (value, limit) => typeof value === 'string' ? value.slice(0, limit) : '';

// How much baby's breath a bouquet carries: a number of sprigs, or 'some', what settling fits by itself. Older bouquets and links
// also say 'none' and 'more' (as many as fit).
export const FILLERS = ['none', 'some', 'more'];
export const MOST_SPRIGS = 12;
export const normalizeFiller = value => FILLERS.includes(value) || Number.isInteger(value) && value >= 0 && value <= MOST_SPRIGS ? value : 'some';
export function normalizeGift(data) {
  if (!data || data.v !== 1 || !Array.isArray(data.flowers) || !data.flowers.length || data.flowers.length > LIMITS.flowers) throw new Error('This card’s bouquet is incomplete.');
  const ids = new Set();
  const flowers = data.flowers.map(f => {
    if (!f || !Number.isSafeInteger(f.id) || f.id < 1 || f.id > 1e9 || ids.has(f.id) || !Object.hasOwn(SPECIES, f.species) || !Object.hasOwn(COLORS, f.color) || !STAGES.includes(f.stage) || !Number.isInteger(f.form) || f.form < 0 || f.form > 2 || !Number.isFinite(f.width) || f.width < LIMITS.minWidth || f.width > LIMITS.maxWidth || (f.species !== 'lavender' && (!Number.isFinite(f.mm) || f.mm < LIMITS.minMm || f.mm > LIMITS.maxMm))) throw new Error('This card contains a bouquet we couldn’t read.');
    ids.add(f.id);
    return { id: f.id, species: f.species, color: f.color, stage: f.stage, form: f.form, width: f.width, mm: f.species === 'lavender' ? null : f.mm,
      ...(LAYERED[f.species] && f.heart !== f.color && Object.hasOwn(COLORS, f.heart) && { heart: f.heart }) };
  });
  const loose = data.loose === true, rounded = loose && data.rounded === true && canStandTall(flowers);
  return { v: 1, wrap: normalizeWrap(data.wrap), to: text(data.to, 60), from: text(data.from, 60), message: text(data.message, 400), flowers, loose, rounded, filler: normalizeFiller(data.filler) };
}

async function limitedBytes(stream) {
  const reader = stream.getReader(), chunks = []; let size = 0;
  try {
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > MAX_BYTES) throw new Error('This card’s link is too large.'); chunks.push(value); }
  } finally { await reader.cancel().catch(() => {}); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return bytes;
}

export async function encodeGift(data) {
  const gift = normalizeGift(data), bytes = new TextEncoder().encode(JSON.stringify(gift));
  let packed = bytes, kind = 'j';
  if (globalThis.CompressionStream) { packed = await limitedBytes(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))); kind = 'z'; }
  const encoded = btoa(Array.from(packed, n => String.fromCharCode(n)).join('')).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  return `g1${kind}.${encoded}`;
}

export async function decodeGift(hash) {
  const match = /^#?g1([jz])\.([A-Za-z0-9_-]+)$/.exec(hash);
  if (!match || match[2].length > MAX_BYTES * 1.4) throw new Error('This card’s link is incomplete.');
  let bytes;
  try { bytes = Uint8Array.from(atob(match[2].replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0)); }
  catch { throw new Error('This card’s link is incomplete.'); }
  if (match[1] === 'z') {
    if (!globalThis.DecompressionStream) throw new Error('Try opening this card in a newer browser.');
    bytes = await limitedBytes(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')));
  }
  if (bytes.byteLength > MAX_BYTES) throw new Error('This card’s link is too large.');
  try { return normalizeGift(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))); }
  catch (error) { throw new Error(error instanceof SyntaxError ? 'This card’s link is incomplete.' : error.message); }
}
// A name cut to what `fits`, ending in an ellipsis; whole when it already fits.
export function shorten(text, fits) {
  let letters = [...text], label = text;
  while (letters.length && !fits(label)) { letters.pop(); label = letters.join('').trimEnd() + '…'; }
  return label;
}
