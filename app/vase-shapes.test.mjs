import assert from 'node:assert/strict';
import { VASE_SHAPES, designedShape, shapeVase } from './vase-shapes.js';
import { VASE, vaseFor, pinkRoses } from './model.js';
import { roundedPresets } from './dome-presets.js';
import { styledVase } from './builder-state.js';

// Every shape fits around every shipped vase: same height, the neck and lip untouched, never inside the designed
// outline (so solved stems still clear it), walls within 45° and at most 48 points (serve.py's vase limits).
const radiusAt = (p, z) => { for (let i = 1; i < p.length; i++) { const [r1, z1] = p[i - 1], [r2, z2] = p[i]; if (z <= z2) return r1 + ((r2 - r1) * (z - z1)) / (z2 - z1); } return p.at(-1)[0]; };
const vases = { VASE, ...Object.fromEntries([1, 6, 12, 18, 24, 30].map((n) => [`bowl ${n}`, vaseFor(pinkRoses(30).slice(0, n))])), ...Object.fromEntries(Object.entries(roundedPresets).map(([k, s]) => [`crown ${k}`, s.vase])) };
for (const [name, v] of Object.entries(vases)) {
  const H = v.profile.at(-1)[1], neckFrom = v.profile.filter(([, z]) => z > 0.7 * H).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][1];
  for (const shape of VASE_SHAPES) {
    const out = shapeVase(v, shape), p = out?.profile;
    assert.ok(p, `${name} ${shape}: fits`);
    assert.ok(p.length <= 48 && p[0][1] === 0 && p[1][1] > v.floor, `${name} ${shape}: within serve.py limits`);
    p.forEach((q, i) => { if (i) assert.ok(q[1] > p[i - 1][1] && Math.abs(q[0] - p[i - 1][0]) <= q[1] - p[i - 1][1] + 1e-9, `${name} ${shape}: 45° at z ${q[1]}`); });
    for (let z = 0; z <= H; z += 0.5) assert.ok(radiusAt(p, z) >= radiusAt(v.profile, z) - 1e-6, `${name} ${shape}: never inside the designed vase at z ${z}`);
    assert.deepEqual(p.filter(([, z]) => z >= neckFrom), v.profile.filter(([, z]) => z >= neckFrom), `${name} ${shape}: neck and lip unchanged`);
    assert.equal(out.wall, v.wall); assert.equal(out.floor, v.floor);
  }
}
assert.equal(designedShape(roundedPresets['30'].vase), 'baluster');
assert.equal(designedShape(VASE), 'straight');
// Choosing the designed shape keeps the designed profile; another shape reshapes it, alongside the glaze.
assert.deepEqual(styledVase(VASE, { shape: 'straight' }).profile, VASE.profile);
const pear = styledVase(VASE, { shape: 'pear', glaze: 'sage' });
assert.equal(pear.color, 'sage'); assert.notDeepEqual(pear.profile, VASE.profile); assert.equal(pear.profile.at(-1)[1], VASE.profile.at(-1)[1]);
console.log('vase shapes ok');
