// The approved, watertight Meshy rose in each stage is also the print master in serve.py.
// Keep the keyed cavity at its designed size. Only its opening joins the outer
// surface, along the flat bottom. Leave material above the socket on small heads.
import data from './garden-rose-data.js';

import half from './garden-rose-half.js';
import bud from './garden-rose-bud.js';

const sources = { open: data, half, bud }, masters = {}, envelopes = {};
function decode(data) {
  const raw = atob(data), bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [count, socket] = new Uint32Array(bytes.buffer, 0, 2);
  return { points: new Float32Array(bytes.buffer, 8, 3 * count), socket,
    index: new Uint32Array(bytes.buffer, 8 + count * 12) };
}

export function gardenRose(mm, width, form, stage = 'open') {
  const s = mm / 55;
  // Vary the aspect of the opening while holding its widest dimension and
  // keeping every outward slope at least as steep as on the reference print.
  return { ...(stage !== 'open' && { roseStage: stage }), garden: [s * (form === 2 ? .94 : 1), s * (form === 1 ? .96 : 1) * (1 - .28 * Math.max(0, 1 - width)),
    Math.max(.8, s * (1 + (form === 2 ? .045 : 0) + .15 * Math.max(0, width - 1)))] };
}

export function gardenMesh({ garden, roseStage = 'open' }) {
  const { points, index, socket } = masters[roseStage] ||= decode(sources[roseStage]);
  const position = points.slice();
  for (let i = 3 * socket; i < position.length; i++) position[i] *= garden[i % 3];
  return { position, index };
}

// Fit each triangle to one convex capsule so its entire surface is enclosed.
// Fit once in master coordinates. Stretch the radii by the largest axis scale.
// The unscaled socket sits inside the much larger base and is never exposed
// to neighbouring blooms.
export function gardenCapsules({ roseStage = 'open', garden: [sx, sy, sz] }, z, pad) {
  const envelope = envelopes[roseStage] ||= fitGarden(roseStage);
  const scale = Math.max(sx, sy, sz);
  return envelope.map(({ x, y, h, r }) => ({
    a: [0, 0, z + h * sz], b: [x * sx, y * sy, z + h * sz], r: r * scale + pad,
  }));
}

function fitGarden(roseStage) {
  const { points: p, index } = masters[roseStage] ||= decode(sources[roseStage]);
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
