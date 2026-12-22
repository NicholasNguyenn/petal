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

export const sources = { open: data, half, bud, 'daisy-ring': daisyRing, 'daisy-centre': daisyCentre,
  'tulip-open': tulipOpen, 'tulip-stamens': tulipStamens, 'tulip-half': tulipHalf, 'lavender-spike': lavenderSpike }, masters = {};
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
export function fitGarden(mesh) {
  const { points: p, index } = masters[mesh] ||= decode(sources[mesh]);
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
