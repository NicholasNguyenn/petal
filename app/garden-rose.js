// The approved, watertight Meshy rose in each stage is also the print master in serve.py.
// Keep the keyed cavity at its designed size. Only its opening joins the outer
// surface, along the flat bottom. Leave material above the socket on small heads.
import data from './garden-rose-data.js';

import half from './garden-rose-half.js';
import bud from './garden-rose-bud.js';
// The Meshy daisy and tulip parts, packed by flowers/fit/pack_app.py in the same format.
import daisyRing from './garden-daisy-ring.js';
import daisyCentre from './garden-daisy-centre.js';
import tulipOpen from './garden-tulip-open.js';
import tulipStamens from './garden-tulip-stamens.js';
import tulipHalf from './garden-tulip-half.js';
import lavenderSpike from './garden-lavender-spike.js';
import sunflowerRing from './garden-sunflower-ring.js';
import sunflowerDisc from './garden-sunflower-disc.js';
import anemonePetals from './garden-anemone-petals.js';
import anemoneCentre from './garden-anemone-centre.js';
import cosmosPetals from './garden-cosmos-petals.js';
import cosmosCentre from './garden-cosmos-centre.js';
import dahliaOuter from './garden-dahlia-outer.js';
import dahliaHeart from './garden-dahlia-heart.js';
import peonyOuter from './garden-peony-outer.js';
import peonyHeart from './garden-peony-heart.js';
import ranunculusOuter from './garden-ranunculus-outer.js';
import ranunculusHeart from './garden-ranunculus-heart.js';

export const sources = { open: data, half, bud, 'daisy-ring': daisyRing, 'daisy-centre': daisyCentre,
  'tulip-open': tulipOpen, 'tulip-stamens': tulipStamens, 'tulip-half': tulipHalf, 'lavender-spike': lavenderSpike,
  'sunflower-ring': sunflowerRing, 'sunflower-disc': sunflowerDisc, 'anemone-petals': anemonePetals, 'anemone-centre': anemoneCentre,
  'dahlia-outer': dahliaOuter, 'dahlia-heart': dahliaHeart, 'peony-outer': peonyOuter, 'peony-heart': peonyHeart, 'ranunculus-outer': ranunculusOuter, 'ranunculus-heart': ranunculusHeart,
  'cosmos-petals': cosmosPetals, 'cosmos-centre': cosmosCentre }, masters = {};
function decode(data) {
  const raw = atob(data), bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [count, socket] = new Uint32Array(bytes.buffer, 0, 2);
  return { points: new Float32Array(bytes.buffer, 8, 3 * count), socket,
    index: new Uint32Array(bytes.buffer, 8 + count * 12) };
}

export function gardenMesh({ garden, roseStage = 'open', mesh = roseStage }) {
  const { points, index, socket } = masters[mesh] ||= decode(sources[mesh]);
  const position = points.slice();
  for (let i = 3 * socket; i < position.length; i++) position[i] *= garden[i % 3];
  return { position, index };
}

// The collision envelope of a mesh: one convex capsule per angle and height band, fitted in master coordinates.
// garden-envelopes.js stores the result for every mesh (node fit-gardens.mjs), so the layout code and its workers
// never load the meshes; floral.test.mjs checks the stored copy against this.
// Long triangles on a flat base cross many bands and fatten every capsule they touch (a 55 mm daisy counts as 90 mm
// wide), so they are split first. The older meshes keep their fit, because saved layouts were settled with it.
const UNSPLIT = ['open', 'half', 'bud', 'daisy-ring', 'daisy-centre', 'tulip-open', 'tulip-stamens', 'tulip-half', 'lavender-spike'];
function splitLong({ points, index }, longest = 2) {
  const p = [...points], out = [], middles = new Map(), todo = [];
  const middle = (a, b) => {
    const key = a < b ? `${a},${b}` : `${b},${a}`;
    if (!middles.has(key)) { middles.set(key, p.length / 3); for (let k = 0; k < 3; k++) p.push((p[3*a+k] + p[3*b+k]) / 2); }
    return middles.get(key);
  };
  for (let i = 0; i < index.length; i += 3) todo.push([index[i], index[i+1], index[i+2]]);
  while (todo.length) {
    const t = todo.pop(), d = t.map((a, k) => { const b = t[(k+1)%3]; return Math.hypot(p[3*a]-p[3*b], p[3*a+1]-p[3*b+1], p[3*a+2]-p[3*b+2]); });
    const k = d.indexOf(Math.max(...d));
    if (d[k] <= longest) { out.push(...t); continue; }
    const [a, b, c] = [t[k], t[(k+1)%3], t[(k+2)%3]], m = middle(a, b);
    todo.push([a, m, c], [m, b, c]);
  }
  return { points: p, index: out };
}
export function fitGarden(mesh) {
  const master = masters[mesh] ||= decode(sources[mesh]), { points: p, index } = UNSPLIT.includes(mesh) ? master : splitLong(master);
  const bands = new Map(), step = 2 * Math.PI / 24;
  for (let i = 0; i < index.length; i += 3) {
    const a = 3 * index[i], b = 3 * index[i + 1], c = 3 * index[i + 2];
    const angle = Math.round(Math.atan2(p[a+1]+p[b+1]+p[c+1], p[a]+p[b]+p[c]) / step);
    const band = Math.floor((p[a+2]+p[b+2]+p[c+2]) / 13.5);
    const key = band * 24 + (angle + 24) % 24;
    if (!bands.has(key)) bands.set(key, { c: Math.cos(angle * step), s: Math.sin(angle * step), points: new Set() });
    const points = bands.get(key).points;
    points.add(a).add(b).add(c);
  }
  return [...bands.values()].map(({ c, s, points }) => {
    let low = Infinity, high = 0, end = 0, r2 = 0;
    for (const i of points) {
      low = Math.min(low, p[i+2]); high = Math.max(high, p[i+2]);
      end = Math.max(end, p[i]*c + p[i+1]*s);
    }
    const h = (low + high) / 2;
    end = Math.max(0, end - 2.6);
    for (const i of points) {
      const x = p[i], y = p[i+1], t = Math.max(0, Math.min(end, x*c + y*s));
      r2 = Math.max(r2, (x-t*c)**2 + (y-t*s)**2 + (p[i+2]-h)**2);
    }
    return { x: end*c, y: end*s, h, r: Math.sqrt(r2) };
  });
}
