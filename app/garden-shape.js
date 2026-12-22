// Garden-mesh sizes and collision envelopes, without the meshes (garden-rose.js has those, for drawing and printing).
import envelopes from './garden-envelopes.js';

export function gardenRose(mm, width, form, stage = 'open') {
  const s = mm / 55;
  // Vary the aspect of the opening while holding its widest dimension and
  // keeping every outward slope at least as steep as on the reference print.
  return { ...(stage !== 'open' && { roseStage: stage }), garden: [s * (form === 2 ? .94 : 1), s * (form === 1 ? .96 : 1) * (1 - .28 * Math.max(0, 1 - width)),
    Math.max(.8, s * (1 + (form === 2 ? .045 : 0) + .15 * Math.max(0, width - 1)))] };
}

// A Meshy daisy or tulip part (mesh: a garden-rose.js sources key), sized by bloom size against its fitted size ref.
// Its height never shrinks, so the fixed socket keeps its roof and small blooms only get steeper slopes.
export const meshDims = (mesh, mm, ref) => ({ mesh, garden: [mm / ref, mm / ref, Math.max(1, mm / ref)] });

// Fit each triangle to one convex capsule so its entire surface is enclosed.
// Fit once in master coordinates. Stretch the radii by the largest axis scale.
// The unscaled socket sits inside the much larger base and is never exposed
// to neighbouring blooms.
export function gardenCapsules({ roseStage = 'open', mesh = roseStage, garden: [sx, sy, sz] }, z, pad) {
  const envelope = envelopes[mesh];
  const scale = Math.max(sx, sy, sz);
  return envelope.map(({ x, y, h, r }) => ({
    a: [0, 0, z + h * sz], b: [x * sx, y * sy, z + h * sz], r: r * scale + pad,
  }));
}

