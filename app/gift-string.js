// The string round the gift's neck: one length of twine from the tag, through the bow, round the paper and out to a
// frayed end. Pulling the tag draws the loops in, runs the turns off the paper and drops it all on the table. That is
// worked out once, while the gift loads, and kept as frames; the page only plays them back.
// Millimetres and seconds in the parcel's own frame, y up. Knows nothing of three.js, so it can be tested alone.
import { unwrap } from './gift-timeline.js';
const LINK = 3, STEP = 1 / 300, GRAVITY = 4200, THICK = 1.2, CURL = 6500, RATE = 60, LENGTH = 2.6;   // frames a second, and seconds until all of it lies still
export const LIE = .34;   // the tag's angle once it lies on the table
const TILT = [Math.cos(LIE), Math.sin(LIE)];
// A smooth line through some points, as closely spaced points.
function through(points, per = 8) {
  const line = [], at = i => points[Math.max(0, Math.min(points.length - 1, i))];
  for (let i = 0; i < points.length - 1; i++) for (let j = i ? 1 : 0; j <= per; j++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], u = j / per;
    line.push(b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)));
  }
  return line;
}
// `hang` is where the tag's knot starts; `skin(closed, flared)` gives the paper's radius every 2 mm of height;
// `to` is where the tag lands, [x, z].
export function recordString({ neck, hang, skin, to = [-104, 104], radius = 10.5, turns = 3, size = 1.2 }) {
  const knot = [0, neck, radius + 1.5], bow = points => through(points.map(p => p.map(v => v * size)));
  // The tied part in order from where the tag's line leaves it: the knot's wraps, a loop, the turns, a loop, the loose tail.
  const coil = []; for (let i = 0; i <= turns * 24; i++) { const a = i / 24 * 2 * Math.PI; coil.push([Math.sin(a) * radius, (i / (turns * 24) - .5) * turns * 2.4 + .5 * Math.sin(a + 1), Math.cos(a) * radius - knot[2]]); }
  const parts = [
    { knot: true, line: bow([[-1.4, -2, 2.6], [.9, -1.9, 4.4], [2.1, .6, 5], [.3, 2.5, 4.6], [-1.6, 1.9, 2.4], [-2.2, -.7, 4.2], [-.6, 1.2, 5.1], [1.9, 1.6, 2.2], [0, 0, 2]]) },
    { loop: true, line: bow([[0, 0, 2], [6, 4, 4.4], [13, 5.4, 5], [17.5, 0, 4], [14, -6, 3.4], [6.5, -4, 3.6], [0, 0, 2.6]]) },
    { line: coil },
    { loop: true, line: bow([[0, 0, 2.6], [-8, -3.6, 3.6], [-16.5, -4, 3.2], [-19, 3, 3.8], [-13, 7.5, 4.6], [-5, 5, 4], [0, 0, 2]]) },
    { soft: true, line: bow([[0, 0, 2], [-4, -2, 8], [-9, -5, 16], [-15, -9.5, 24]]) },
  ];
  const track = open => {
    const line = [], soft = [], far = []; let length = 0;
    for (const part of parts) for (const [n, p] of part.line.entries()) {
      // A loop draws in to nothing; the knot straightens out as they go, so the rest runs off without snagging.
      const k = part.loop ? open : part.knot ? Math.min(1, open / .6) : 1, u = n / (part.line.length - 1), a = part.line[0], b = part.line[part.line.length - 1], q = p.map((v, i) => knot[i] + v * k + (part.knot ? (a[i] + (b[i] - a[i]) * u) * (1 - k) : 0)), last = line[line.length - 1];
      if (last) length += Math.hypot(q[0] - last[0], q[1] - last[1], q[2] - last[2]);
      line.push(q); far.push(length); soft.push(Boolean(part.loop || part.soft));
    }
    return { line, far, soft, length };
  };
  const tied = track(1), lead = Math.hypot(...hang.map((v, i) => v - knot[i])) * 1.04 + 2, total = tied.length + lead, count = Math.ceil(total / LINK) + 1, link = total / (count - 1);
  const p = new Float64Array(count * 3), q = new Float64Array(count * 3), free = new Float64Array(count), off = new Float64Array(count * 3);   // where each point is, where it was, and how freely it moves
  let clock = 0, from = null, held = null, surface = null, surfaceAt = -1;
  const place = (i, v) => { for (let k = 0; k < 3; k++) p[i * 3 + k] = v[k]; };
  // Keep a point outside the paper. It lands dead and drags a little along the surface; any bounce would show as a buzz.
  const clear = (i, r, gap, rub) => {
    const o = i * 3, x = p[o], z = p[o + 2], d = Math.sqrt(x * x + z * z); if (!r || d >= r + gap || d < 1e-6) return;
    const push = Math.min(r + gap - d, 2.5), nx = x / d, nz = z / d; p[o] += nx * push; p[o + 2] += nz * push;
    const vx = p[o] - q[o], vy = p[o + 1] - q[o + 1], vz = p[o + 2] - q[o + 2], n = vx * nx + vz * nz;
    q[o] = p[o] - (vx - nx * n) * rub; q[o + 1] = p[o + 1] - vy * rub; q[o + 2] = p[o + 2] - (vz - nz * n) * rub;
  };
  const skinAt = y => { const b = Math.max(0, y / 2 - .5), i = Math.floor(b); return i + 1 < surface.length ? surface[i] + (surface[i + 1] - surface[i]) * (b - i) : 0; };
  const widest = (y0, y1) => { let r = 0; for (let y = y0; y <= y1; y += 2) r = Math.max(r, skinAt(y)); return r; };
  const reach = at => Math.hypot(...at.map((v, i) => v - knot[i]));
  function step(opening) {
    if (opening) clock += STEP; const u = unwrap(clock), loops = u.bow;
    if (!held || held.loops !== loops) { held = track(loops); held.loops = loops; }
    if (surfaceAt < 0 || clock - surfaceAt > 1 / 60) { surface = skin(u.closed, u.flared); surfaceAt = clock; }
    if (opening && !from) from = [p[0], p[1], p[2]];
    const tag = from && [from[0] + (to[0] - from[0]) * u.slide, from[1] + (1.4 - from[1]) * u.fall, from[2] + (to[1] - from[2]) * u.slide];
    // How much hangs free: what the loops and turns have given up so far, and always enough to reach the tag.
    const out = Math.max(lead + tied.length - held.length + u.slip * held.length * 1.02, tag ? lead + reach(tag) - reach(from) + 4 * Math.min(1, clock * 4) : 0);
    for (let i = 0, j = 1; i < count; i++) {
      const o = i * 3, back = i * link - out; let vx = p[o] - q[o], vy = p[o + 1] - q[o + 1], vz = p[o + 2] - q[o + 2];
      q[o] = p[o]; q[o + 1] = p[o + 1]; q[o + 2] = p[o + 2];
      if (!i && tag) { place(0, tag); free[0] = 0; continue; }
      if (back <= 0) {   // hanging, falling or lying on the table
        const drag = 1 - 2.6 * STEP, g = GRAVITY * STEP * STEP; free[i] = i ? 1 : .12;
        if (p[o + 1] < 4 && i && i < count - 1 && clock < 1.9) {   // twine keeps some memory of being wound, so it lies in easy curves
          const x = p[o + 3] - p[o - 3], z = p[o + 5] - p[o - 1], l = Math.sqrt(x * x + z * z) || 1, curl = CURL * STEP * STEP * Math.sin(i * .1 + 1); p[o] -= z / l * curl; p[o + 2] += x / l * curl;
        }
        p[o] += vx * drag; p[o + 1] += vy * drag - g; p[o + 2] += vz * drag; continue;
      }
      while (j < held.far.length - 1 && held.far[j] < back) j++;
      const a = held.line[j - 1], b = held.line[j], k = Math.min(1, (back - held.far[j - 1]) / Math.max(1e-6, held.far[j] - held.far[j - 1]));
      const goal = a.map((v, n) => v + (b[n] - v) * k);
      if (!held.soft[j]) {   // held tight; one that has just been drawn in eases onto the line
        if (free[i]) for (let n = 0; n < 3; n++) off[o + n] = p[o + n] - goal[n];
        for (let n = 0; n < 3; n++) { off[o + n] *= .96; p[o + n] = goal[n] + off[o + n]; } free[i] = 0; continue;
      }
      const firm = Math.min(1, clock * 4), pull = .018 + .23 * firm, drag = .95 - .25 * firm; free[i] = .4;   // a loop springs back to its shape
      p[o] += vx * drag + (goal[0] - p[o]) * pull; p[o + 1] += vy * drag + (goal[1] - p[o + 1]) * pull; p[o + 2] += vz * drag + (goal[2] - p[o + 2]) * pull;
    }
    const tie = (i, j, want, push) => {   // push: only keep them apart, so the twine bends in curves and never kinks
      const a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], w = free[i] + free[j], dd = x * x + y * y + z * z;
      if (!w || push && dd >= want * want) return; const d = Math.sqrt(dd) || 1e-6, k = (d - want) / d / w * (push ? .3 : 1), m = free[i] * k, n = free[j] * k;
      p[a] += x * m; p[a + 1] += y * m; p[a + 2] += z * m; p[b] -= x * n; p[b + 1] -= y * n; p[b + 2] -= z * n;
    };
    for (let pass = 0; pass < 3; pass++) {
      for (let i = count - 2; i >= 0; i--) tie(i, i + 1, link);
      for (let i = 0; i < count - 1; i++) tie(i, i + 1, link);
    }
    for (let i = 0; i < count - 4; i++) tie(i, i + 4, link * 3.3, true);
    for (let i = 0; i < count; i++) if (free[i]) {
      const o = i * 3; if (i) clear(i, skinAt(p[o + 1]), THICK, opening ? .97 : .9); else clear(0, widest(p[1] - 38, p[1]), 2.4, .99);
      if (i > 1 && u.fall === 1 && p[o + 1] < 30) {   // it slides off the tag, so the name can be read
        const x = p[o] - p[0], z = p[o + 2] - p[2], a = x * TILT[0] - z * TILT[1], b = x * TILT[1] + z * TILT[0];
        if (Math.abs(a) < 33 && b > 2 && b < 42) { const right = 33 - a < b - 2, k = Math.min(3, right ? 33 - a : b - 2); p[o] += right ? TILT[0] * k : -TILT[1] * k; p[o + 2] -= right ? TILT[1] * k : TILT[0] * k; }
      }
      if (p[o + 1] < THICK) { p[o + 1] = THICK; for (const k of [0, 1, 2]) q[o + k] += (p[o + k] - q[o + k]) * (k === 1 ? 1 : .35); }
    }
  }
  // Lay it out tied, then let it hang until it is still.
  for (let i = 0; i < count; i++) { const k = Math.min(1, i * link / lead); place(i, i * link < lead ? hang.map((v, n) => v + (knot[n] - v) * k + (n === 2 ? 6 * Math.sin(Math.PI * k) : 0)) : knot); }
  q.set(p); for (let i = 0; i < 450; i++) step(false);
  const size3 = count * 3, raw = [p.slice()]; for (let f = 1; f <= LENGTH * RATE; f++) { for (let k = 0; k < 1 / STEP / RATE - .5; k++) step(true); raw.push(p.slice()); }
  // Each frame is eased a little into its neighbours, which takes out any last flicker.
  const frames = raw.map((now, f) => { const a = raw[Math.max(0, f - 1)], b = raw[Math.min(raw.length - 1, f + 1)], out = new Float32Array(size3); for (let i = 0; i < size3; i++) out[i] = f ? (a[i] + 2 * now[i] + b[i]) / 4 : now[i]; return out; });
  return {
    count, link, knot,
    // The string t seconds after the tap. `sway` swings the tag's line sideways round the paper (radians at the knot) and
    // `bob` lifts or drops the loops (1 is about a loop's own height); both are for the parcel while it is still tied.
    pose(t, out, sway = 0, bob = 0) {
      const f = Math.max(0, Math.min(frames.length - 1.001, t * RATE)), a = frames[Math.floor(f)], b = frames[Math.floor(f) + 1], u = f % 1;
      for (let i = 0; i < size3; i++) out[i] = a[i] + (b[i] - a[i]) * u;
      if (sway || bob) for (let i = 0; i < size3; i += 3) {
        const x = out[i], z = out[i + 2];
        if (i / 3 * link < lead) { const below = knot[1] - out[i + 1], turn = sway * below / Math.max(12, Math.hypot(x, z)), c = Math.cos(turn), s = Math.sin(turn); out[i] = x * c + z * s; out[i + 2] = z * c - x * s; out[i + 1] += below * sway * sway / 2; }
        else if (z > knot[2]) out[i + 1] += bob * Math.min(8, Math.abs(x) * .4);
      }
      return out;
    },
  };
}
