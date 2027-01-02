// Deterministic position-based prototype. Rigid stems slide on the floor and pivot until the vase
// and other stems support them. This predicts contact, not friction or the strength of real prints.
import { LAYERED, seedPegs, bodyOf, sprigFlorets, design, pieceGeometry, SPECIES, HOLDER, VASE, vaseFor, domeRadius, headWide, SLIM, slimPieces, connectorOffset, sprigTop, SPRIG_STEPS, SPRIG, SPRIG_JOIN, sprigPieces, LAYER, stemShapes, headShapes, FORMS, stemFrame, kinkLength, stemPlan } from './model.js';
import { add, sub, mul, closestPoints, segDist, segParams } from './geometry.js';

const rad = (a) => a * Math.PI / 180;
const xyz = (a) => ({ x: a[0], y: a[1], z: a[2] });
const norm = (a) => mul(a, 1 / Math.hypot(...a));
const vec3 = (o) => [o.x, o.y, o.z];
const height = VASE.profile.at(-1)[1];
export const neckRadius = VASE.profile.at(-1)[0] - VASE.wall;
// The short vase is a bowl sized to its flowers (vaseFor): stems fan out through its wide mouth, so every bouquet
// in it packs into a low dome that rests on the rim. Chosen by scanning eight bouquets against bouquet-style.md
// and looking at renders: how tightly blooms cover the dome, how high the rim flowers'
// bases sit, how far the dome rises (per mm of its radius), how far stems may lean, and foliage sprays at the rim.
const LOW = { pack: 0.75, rim: 122, rise: 0.7, lean: 40, foliage: 3, steps: 120, gather: 0.8, tallLean: 28, tallRise: 20, tallest: 0.65 };
// In the tall vase they pack into the same dome, lifted to its rim (tallRise higher). Its neck lets a stem lean less.
export function innerRadius(z, vase = VASE) {
  for (let i = 1; i < vase.profile.length; i++) {
    const [r, h] = vase.profile[i], [r0, h0] = vase.profile[i - 1];
    if (z <= h) return r0 + (r - r0) * (z - h0) / (h - h0) - vase.wall;
  }
  return vase.profile.at(-1)[0] - vase.wall;
}

function placement(s) {
  const d = norm([s.sx, s.sy, 1]), a = s.domeRoute && Math.hypot(d[0],d[1]) < 1e-8 ? s.az : Math.atan2(d[1], d[0]);
  let out = [Math.cos(a) * d[2], Math.sin(a) * d[2], -Math.hypot(d[0], d[1])];
  if (s.clock) {
    out=norm(sub(s.clock,mul(d,s.clock[0]*d[0]+s.clock[1]*d[1]+s.clock[2]*d[2])));
  } else if(s.domeRoute && s.aim) {
    const side=sub(s.aim,mul(d,s.aim[0]*d[0]+s.aim[1]*d[1]+s.aim[2]*d[2]));
    if(Math.hypot(...side)>1e-6) out=norm(side);
  }
  // Loose round stems clock freely: turn the connector toward this head's dome normal.
  if (s.angle && s.aim && !s.clock && !s.kink && !s.domeRoute) {
    const side = sub(s.aim, mul(d, s.aim[0] * d[0] + s.aim[1] * d[1] + s.aim[2] * d[2])), len = Math.hypot(...side);
    if (len > 1e-6) out = mul(side, 1 / len);
  }
  const base = [s.x, s.y, VASE.floor + (s.thin ? s.r : SLIM.collarD / 2 * Math.hypot(d[0], d[1]))];
  const b = rad(s.angle || 0), offset = s.angle ? connectorOffset(s.angle) : { x: 0, z: 0 };
  // A bent stem (s.kink) turns its top toward out; its head and connector follow the turned top.
  const k = rad(s.kink || 0), top = add(mul(d, Math.cos(k)), mul(out, Math.sin(k))), outTop = sub(mul(out, Math.cos(k)), mul(d, Math.sin(k)));
  const head = add(mul(top, Math.cos(b)), mul(outTop, Math.sin(b)));
  // (Straight stems keep the original sum: the packed layouts are chaotic enough that reordering it shifts them.)
  const end = s.kink ? stemFrame({ socket: xyz(base), dir: xyz(d), out: xyz(out), kink: s.kink, bendAt:s.bendAt, domeRoute:s.domeRoute, collarLeafZ:s.collarLeafZ })(offset.x, 0, s.length + kinkLength(s.kink) + (s.collarLeaf === undefined ? 0 : LAYER) + offset.z)
    : add(add(base, mul(d, s.length + (s.collarLeaf === undefined ? 0 : LAYER) + offset.z)), mul(out, offset.x));
  return { ...xyz(end), ...(s.foliageLeaves && {foliageLeaves:s.foliageLeaves}), socket: xyz(base), dir: xyz(d), head: xyz(head), out: xyz(out), top: xyz(top), ...(s.kink && { kink: s.kink }),
    ...(s.domeRoute && {domeRoute:true,bendAt:s.bendAt}), loose: true, slim: !s.thin, thin: s.thin, length: s.length, len: s.length, segments: s.length / HOLDER.segment,
    ...(s.collarLeaf !== undefined && { collarLeaf: s.collarLeaf, collarLeafZ: s.collarLeafZ }), bend: s.angle || 0, lean: Math.acos(d[2]) * 180 / Math.PI, azimuth: a * 180 / Math.PI, peg: s.index, kind: s.item.kind };
}

// Project the entire straight stem through every corner of the inner vase profile, including both ends
// of the neck. The radius grows by 1/cos(lean), so a tilted rod's elliptical section stays inside.
const corners = new WeakMap();  // each vase's heights to check, with the inner radius there
const cornersOf = (vase) => corners.get(vase) || corners.set(vase, [vase.floor, ...vase.profile.slice(1).map((p) => p[1])].map((z) => [z, innerRadius(z, vase)])).get(vase);
function contain(s) {
  const vase = s.vase || VASE, height = vase.profile.at(-1)[1];
  const lean = Math.hypot(s.sx, s.sy), maxLean = Math.tan(rad(height > VASE.profile.at(-1)[1] ? LOW.tallLean : LOW.lean));
  if (lean > maxLean) { s.sx *= maxLean / lean; s.sy *= maxLean / lean; }
  for (let pass = 0; pass < 4; pass++) {
    const p = placement(s);
    let moved = false;
    for (const [z, inner] of cornersOf(vase)) {
      const margin = (z < 22 && !s.thin ? SLIM.collarD / 2 : s.r) / p.dir.z + 0.1;
      const h = Math.max(0, z - p.socket.z), x = s.x + s.sx * h, y = s.y + s.sy * h;
      const rho = Math.hypot(x, y), max = inner - margin;
      if (rho > max) {
        moved = true;
        const dx = x * (max / rho - 1), dy = y * (max / rho - 1), t = h / height;
        const w = 1 + t * t;
        s.x += dx / w; s.y += dy / w;
        s.sx += dx * t / (height * w); s.sy += dy * t / (height * w);
      }
    }
    if (!moved) break;
  }
}

// A stem's body is rebuilt only when something placement() or bodyOf() reads has changed: most stems sit
// still through most passes, and the checks ask for the same stem's body many times per pass.
const POSE = ['x', 'y', 'sx', 'sy', 'length', 'angle', 'kink', 'clock', 'aim', 'az', 'domeRoute', 'bendAt', 'collarLeaf', 'collarLeafZ', 'foliageLeaves', 'thin', 'r', 'index', 'vase', 'item'];
const poseCache = new WeakMap();
function world(s) {
  const last = poseCache.get(s);
  if (last && POSE.every((k, i) => last.pose[i] === s[k])) return last.w;
  const w = build(s);
  poseCache.set(s, { pose: POSE.map((k) => s[k]), w });
  return w;
}
function runs(F, size) {
  const n = F.length / 10, out = new Float64Array(Math.ceil(n / size) * 10);
  for (let i = 0, o = 0; i < n; i += size, o += 10) {
    const end = Math.min(n, i + size);
    let x = 0, y = 0, z = 0, bound = -Infinity, x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let j = i * 10; j < end * 10; j += 10) {
      x += F[j]; y += F[j + 1]; z += F[j + 2];
      if (F[j + 4] < x0) x0 = F[j + 4]; if (F[j + 5] < y0) y0 = F[j + 5]; if (F[j + 6] < z0) z0 = F[j + 6];
      if (F[j + 7] > x1) x1 = F[j + 7]; if (F[j + 8] > y1) y1 = F[j + 8]; if (F[j + 9] > z1) z1 = F[j + 9];
    }
    const k = 1 / (end - i), mx = x * k, my = y * k, mz = z * k;
    for (let j = i * 10; j < end * 10; j += 10) {
      const dx = F[j] - mx, dy = F[j + 1] - my, dz = F[j + 2] - mz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) + F[j + 3];
      if (d > bound) bound = d;
    }
    out[o] = mx; out[o + 1] = my; out[o + 2] = mz; out[o + 3] = bound;
    out[o + 4] = x0; out[o + 5] = y0; out[o + 6] = z0; out[o + 7] = x1; out[o + 8] = y1; out[o + 9] = z1;
  }
  return out;
}
function build(s) {
  const p = placement(s);
  return { p, B: bounds(bodyOf(s.item, p), s.vase) };
}
function bounds(B, vase) {
  B.vase = vase || VASE;
  // Each shape gets a bounding ball and box in B.F, 10 numbers apiece: ball centre (0-2) and radius (3), box
  // corners (4-6, 7-9). Around a near-upright stem the box is a thin column where the ball is as wide as the
  // capsule is long, so neighbouring stems' boxes are clear far more often. Runs of 8 neighbouring shapes (along
  // a stem, across a petal) share a ball and box in B.G, and runs of 4 of those groups (32 shapes) in B.U.
  // (Flat arrays and sqrt, not objects and hypot: this runs on every move of every stem, and bounds only skip.)
  const n = B.shapes.length, F = new Float64Array(n * 10);
  for (let i = 0; i < n; i++) {
    const { a, b, r } = B.shapes[i], o = i * 10, dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2];
    F[o] = (a[0] + b[0]) * 0.5; F[o + 1] = (a[1] + b[1]) * 0.5; F[o + 2] = (a[2] + b[2]) * 0.5;
    F[o + 3] = r + Math.sqrt(dx * dx + dy * dy + dz * dz) / 2;
    F[o + 4] = Math.min(a[0], b[0]) - r; F[o + 5] = Math.min(a[1], b[1]) - r; F[o + 6] = Math.min(a[2], b[2]) - r;
    F[o + 7] = Math.max(a[0], b[0]) + r; F[o + 8] = Math.max(a[1], b[1]) + r; F[o + 9] = Math.max(a[2], b[2]) + r;
  }
  B.F = F; B.G = runs(F, 8); B.U = runs(B.G, 4);
  return B;
}

// Deepest capsule contact. Balls and boxes nest (body, 32 shapes, 8 shapes, one shape), and a pair is skipped as soon
// as one side's ball or box is clear of the other's: nothing inside can touch then. Pairs are still visited in the
// order of the full double loop over groups and shapes, so equally deep contacts resolve the same way.
// Two shapes that touch overlap by at least their contact depth in each box axis and in their balls, so once a
// contact of depth h is found (passed less a hair for rounding), a pair overlapping by less can't beat it.
const apart = (P, i, Q, j, h) => {
  if (P[i + 4] + h > Q[j + 7] || Q[j + 4] + h > P[i + 7] || P[i + 5] + h > Q[j + 8] || Q[j + 5] + h > P[i + 8] || P[i + 6] + h > Q[j + 9] || Q[j + 6] + h > P[i + 9]) return true;
  const dx = P[i] - Q[j], dy = P[i + 1] - Q[j + 1], dz = P[i + 2] - Q[j + 2], R = P[i + 3] + Q[j + 3] - h;
  return R < 0 || dx * dx + dy * dy + dz * dz > R * R;
};
const ST = new Float64Array(2), NEAR = [], AS = [], BS = [];  // scratch lists: contact() is the settle's hot loop
// A body is rebuilt whenever its stem moves, so a pair of bodies already compared gives the same answer again:
// late in a settle most stems have stopped moving.
function contact(A, B) {
  const known = (A.hits ||= new WeakMap()).get(B);
  if (known !== undefined) return known;
  const hit = deepestPair(A, B);
  A.hits.set(B, hit);
  return hit;
}
function deepestPair(A, B) {
  const cx = A.c[0] - B.c[0], cy = A.c[1] - B.c[1], cz = A.c[2] - B.c[2];
  if (cx * cx + cy * cy + cz * cz > (A.r + B.r) ** 2) return null;
  let hit = null, h = 0;
  const FA = A.F, GA = A.G, UA = A.U, FB = B.F, GB = B.G, UB = B.U, SA = A.shapes, SB = B.shapes;
  for (let sa = 0; sa < UA.length; sa += 10) {
    let nn = 0;
    for (let sb = 0; sb < UB.length; sb += 10) if (!apart(UA, sa, UB, sb, h)) NEAR[nn++] = sb;
    if (nn) for (let ga = sa * 4, gaEnd = Math.min(GA.length, ga + 40); ga < gaEnd; ga += 10) for (let k = 0; k < nn; k++) {
      const sb = NEAR[k]; if (!apart(GA, ga, UB, sb, h)) for (let gb = sb * 4, gbEnd = Math.min(GB.length, gb + 40); gb < gbEnd; gb += 10) {
      if (apart(GA, ga, GB, gb, h)) continue;
      let na = 0, nb = 0;
      for (let i = ga * 8, e = Math.min(FA.length, i + 80); i < e; i += 10) if (!apart(FA, i, GB, gb, h)) AS[na++] = i;
      if (!na) continue;
      for (let j = gb * 8, e = Math.min(FB.length, j + 80); j < e; j += 10) if (!apart(FB, j, GA, ga, h)) BS[nb++] = j;
      for (let ia = 0; ia < na; ia++) for (let ib = 0; ib < nb; ib++) { const ia10 = AS[ia], ib10 = BS[ib], a = SA[ia10 / 10], b = SB[ib10 / 10];
        if (apart(FA, ia10, FB, ib10, h)) continue;
        const r = a.r + b.r;
        // Only a contact deeper than the deepest so far counts; a squared distance rules most out before the root.
        const most = hit ? r - hit.depth : r;
        if (most <= 0) continue;
        segParams(a.a, a.b, b.a, b.b, ST);
        const s = ST[0], t = ST[1];
        const pax = a.a[0] + (a.b[0] - a.a[0]) * s, pay = a.a[1] + (a.b[1] - a.a[1]) * s, paz = a.a[2] + (a.b[2] - a.a[2]) * s;
        const pbx = b.a[0] + (b.b[0] - b.a[0]) * t, pby = b.a[1] + (b.b[1] - b.a[1]) * t, pbz = b.a[2] + (b.b[2] - b.a[2]) * t;
        const vx = pax - pbx, vy = pay - pby, vz = paz - pbz;
        if (vx * vx + vy * vy + vz * vz > most * most * (1 + 1e-9)) continue;
        const len = Math.hypot(vx, vy, vz), depth = r - len;
        if (depth > 0 && (!hit || depth > hit.depth)) { const k = 1 / len; h = depth - 1e-9; hit = { depth, pa: [pax, pay, paz], pb: [pbx, pby, pbz], n: len > 1e-8 ? [vx * k, vy * k, vz * k] : [1, 0, 0] }; }
      }
    } }
  }
  return hit;
}

// Distance to the vase wall in a radial section. Sample capsules at <=4 mm intervals and at the
// profile corners; this also catches a bloom or thin-flower branch touching the shoulder or rim.
export function vaseContact(B, vase) {
  if (vase) return wallContact(B, vase);
  if (B.wall === undefined) B.wall = wallContact(B, B.vase || VASE);  // as contact(): a body that hasn't moved
  return B.wall;
}
const walls = new WeakMap();  // each vase's inner wall, piece by piece: [r0, z0, r1, z1, narrower radius]
const wallOf = (vase) => walls.get(vase) || walls.set(vase, vase.profile.slice(1).map(([r1, z1], j) => { const [r0, z0] = vase.profile[j]; return [r0 - vase.wall, z0, r1 - vase.wall, z1, Math.min(r0, r1) - vase.wall]; })).get(vase);
function wallContact(B, vase) {
  const lip = vase.profile.at(-1)[1], wall = wallOf(vase);
  let hit = null;
  for (const s of B.shapes) {
    if (Math.min(s.a[2], s.b[2]) - s.r > lip || Math.max(s.a[2], s.b[2]) + s.r < vase.floor) continue;  // every sample would be skipped
    // Well inside the wall at every height it spans: no sample of it can touch.
    const reach = Math.max(Math.hypot(s.a[0], s.a[1]), Math.hypot(s.b[0], s.b[1])) + s.r + 1e-9, low = Math.min(s.a[2], s.b[2]) - s.r, high = Math.max(s.a[2], s.b[2]) + s.r;
    if (wall.every(([, z0, , z1, tight]) => reach <= tight || high < z0 || low > z1)) continue;
    const steps = Math.max(1, Math.ceil(Math.hypot(...sub(s.a, s.b)) / 4));
    for (let k = 0; k <= steps; k++) {
      const p = add(s.a, mul(sub(s.b, s.a), k / steps)), rho = Math.hypot(p[0], p[1]);
      if (p[2] - s.r > lip || p[2] + s.r < vase.floor) continue;
      for (const [r0, z0, r1, z1, tight] of wall) {
        if (rho + s.r <= tight || p[2] + s.r < z0 || p[2] - s.r > z1) continue;
        const [, q] = closestPoints([rho, 0, p[2]], [rho, 0, p[2]], [r0, 0, z0], [r1, 0, z1]);
        const v = [rho - q[0], p[2] - q[2]], len = Math.hypot(...v), depth = s.r - len;
        if (depth > 0 && (!hit || depth > hit.depth)) {
          const nr = len > 1e-8 ? v[0] / len : -1;
          hit = { depth, pa: p, n: [rho ? nr * p[0] / rho : nr, rho ? nr * p[1] / rho : 0, len ? v[1] / len : 0] };
        }
      }
    }
  }
  return hit;
}

function push(s, point, normal, distance) {
  const height = (s.vase || VASE).profile.at(-1)[1];
  // Horizontal translation and angular correction share the correction according to the lever arm.
  const dx = point[0] - s.x, dy = point[1] - s.y, dz = point[2] - VASE.floor;
  const gx = (normal[0] * dz - normal[2] * dx) / height;
  const gy = (normal[1] * dz - normal[2] * dy) / height;
  const w = normal[0] ** 2 + normal[1] ** 2 + gx * gx + gy * gy + 1e-9;
  s.x += normal[0] * distance / w; s.y += normal[1] * distance / w;
  s.sx += gx * distance / (height * w); s.sy += gy * distance / (height * w);
}

// Dome composition (after the LEGO 10374 pink roses): heads sit on a cap and face its normal, upright
// and tallest at the centre, lower and DOME_EDGE from vertical at the rim. A stem's place on the cap is
// where it crosses z = 200, relative to the crown's centre, so its length cannot move it. Connectors
// print at 45-70° (smaller turns lose the bed or overhang): gentler aims stay straight, and a small
// wobble varies the rest.
const DOME_EDGE = 70, TURNS = [0, 45, 50, 55, 60, 65, 70];
// A fresh tulip's head carries straight on from its stem (it only bends toward the light days later), so a
// tulip faces the way its stem leans: no turned connector.
const turnsOf = (s) => (s.item.species === 'tulip' || s.item.species === 'lavender' ? [0] : TURNS);
const across = (p, z = 200) => { const h = (z - p.socket.z) / p.dir.z; return [p.socket.x + p.dir.x * h, p.socket.y + p.dir.y * h]; };
export function crown(ps, z = 200) {
  const q = ps.map((p) => across(p, z)), c = [0, 1].map((k) => q.reduce((n, v) => n + v[k], 0) / (q.length || 1));
  return { c, r: Math.max(40, ...q.map((v) => Math.hypot(v[0] - c[0], v[1] - c[1]))), z };
}
const capTilt = (p, { c, r, z }) => { const [x, y] = across(p, z); return Math.asin(Math.sin(rad(DOME_EDGE)) * Math.min(1, Math.hypot(x - c[0], y - c[1]) / r)); };
export function domeNormal(p, dome, i) {
  const [x, y] = across(p, dome.z), wobble = (deg, k) => (i === undefined ? 0 : rad(deg * Math.sin(i * k + 0.5)));
  const a = Math.atan2(y - dome.c[1], x - dome.c[0]) + wobble(12, 1.7), t = capTilt(p, dome) + wobble(8, 2.4);
  return [Math.cos(a) * Math.sin(t), Math.sin(a) * Math.sin(t), Math.cos(t)];
}
// Pack spots first: a ball just big enough for the blooms to cover its cap edge to edge,
// spots spread over it in a Fibonacci spiral, with smaller buds above the larger open roses. Each stem
// starts on the line from the neck to its spot, with its head base half a bloom short of the spot.
const headTall = (s) => Math.max(...headShapes(s.item).map((c) => Math.max(c.a[2], c.b[2]) + c.r));
function packSpots(heads, seed = 0) {
  const wideOf = (s) => (s.item.species === 'daisy' ? s.item.mm : headWide(s.item));
  const cap = 1 - Math.cos(rad(DOME_EDGE)), R = Math.sqrt(heads.reduce((n, s) => n + (wideOf(s) / 2) ** 2, 0) / ((LOW.pack - 0.004 * Math.max(0, heads.length-18)) * 2 * cap));
  const order = [...heads].sort((a, b) => wideOf(a) - wideOf(b) || a.index - b.index), area = order.map((s) => wideOf(s) ** 2), sum = area.reduce((a, b) => a + b, 0);
  const last = order.length-1, mid = last >> 1;
  // A bud on top reads as a lollipop: a half-open rose from the middle of the order takes the crown.
  if (last >= 4 && order[0].item.species === 'rose') { [order[0], order[mid]] = [order[mid], order[0]]; [area[0], area[mid]] = [area[mid], area[0]]; }
  // Tulips are slim, so they all sort to the top: one drops down among the wider blooms.
  const cups = order.flatMap((s, k) => (s.item.species === 'tulip' ? [k] : []));
  if (cups.length >= 2 && cups.length < order.length / 2) { const k = cups.at(-1), j = mid + 1; [order[k], order[j]] = [order[j], order[k]]; [area[k], area[j]] = [area[j], area[k]]; }
  if (last >= 4) {
    const pair = last - (heads.length < 10 ? 2 : heads.length < 20 ? 3 : 5);
    [order[last-1],order[pair]]=[order[pair],order[last-1]];
    [area[last-1],area[pair]]=[area[pair],area[last-1]];
  }
  let used = 0;
  order.forEach((s, k) => {
    // Each bloom takes its own share of the dome, so small ones in the middle leave no hole.
    const share = (used + area[k] / 2) / sum; used += area[k];
    const t = Math.acos(1 - share * cap), a = rad(k * 137.508 * (seed % 2 ? -1 : 1));
    s.normal = [Math.cos(a) * Math.sin(t), Math.sin(a) * Math.sin(t), Math.cos(t)];
    s.spot = [...mul(s.normal, R - 0.35 * wideOf(s)).slice(0, 2), s.top - (s.top - LOW.rim - s.lift) * (1 - Math.cos(t)) / cap + (s.item.species === 'tulip' ? 18 : 8) * Math.sin(k * 2.1 + seed)];
    const tN = rad(16), q0 = mul(s.spot, 1.22 * (s.vase.profile.at(-1)[0] - s.vase.wall) / R), q = [q0[0] * Math.cos(tN) - q0[1] * Math.sin(tN), q0[0] * Math.sin(tN) + q0[1] * Math.cos(tN)], rim = s.vase.profile.at(-1)[1], slope = (z) => (s.spot[z] - q[z]) / (s.spot[2] - rim);
    s.sx = slope(0); s.sy = slope(1); s.x = q[0] - s.sx * (rim - VASE.floor); s.y = q[1] - s.sy * (rim - VASE.floor);
    const focus = rad((seed % 2 ? -1 : 1) * last * 137.508 + (last < 9 ? 40 : last < 19 ? -26 : 15)), face = a + 0.6 * Math.sin(focus-a);
    s.normal = [Math.cos(face)*Math.sin(t),Math.sin(face)*Math.sin(t), Math.cos(t)];
    s.az = a; s.want = s.spot[2];
    s.length = Math.min(270 + s.lift, Math.max(150 + s.lift, Math.round((s.want - VASE.floor) * Math.hypot(s.sx, s.sy, 1) / 15) * 15));
    contain(s);
  });
}
function aim(stems) {
  const heads = stems.filter((s) => !s.thin && !s.item.kind), posed = heads.map(placement), dome = crown(posed, 200 + (heads[0]?.lift || 0));
  heads.forEach((s, i) => {
    // A head kept from the layout on screen (warm start) keeps its height and the way it faces: re-aimed at the
    // edited crown, every head would swing into its neighbours.
    if (s.hold !== undefined) { s.want = s.hold; s.turn = s.angle; s.turns = [...turnsOf(s)].sort((a, b) => Math.abs(a - s.angle) - Math.abs(b - s.angle)); return; }
    const n = s.normal || domeNormal(posed[i], dome, s.index), d = norm([s.sx, s.sy, 1]);
    // Heights follow the same cap, so outer stems pass below inner heads instead of through them.
    s.want = s.spot ? s.spot[2] : s.top - (s.top - s.rim) * (1 - Math.cos(capTilt(posed[i], dome))) / (1 - Math.cos(rad(DOME_EDGE)));
    const turn = Math.acos(Math.min(1, n[0] * d[0] + n[1] * d[1] + n[2] * d[2])) * 180 / Math.PI;
    // Printable turns, nearest first; the last length search tries farther ones only to escape a contact.
    s.aim = n; s.turn = turn; s.turns = [...turnsOf(s)].sort((a, b) => Math.abs(a - turn) - Math.abs(b - turn));
  });
}

// One contact pass: the vase wall, then each touching pair shares the correction.
// Returns the deepest contact it met (before its own corrections).
function relax(stems) {
  stems.forEach(contain);
  const posed = stems.map(world);
  let most = 0;
  for (let i = 0; i < stems.length; i++) {
    const c = vaseContact(posed[i].B);
    if (c) { most = Math.max(most, c.depth); push(stems[i], c.pa, c.n, c.depth * 0.8); contain(stems[i]); posed[i] = world(stems[i]); }
  }
  for (let i = 0; i < stems.length; i++) for (let j = i + 1; j < stems.length; j++) {
    const hit = contact(posed[i].B, posed[j].B);
    if (!hit) continue;
    most = Math.max(most, hit.depth);
    push(stems[i], hit.pa, hit.n, (hit.depth + 0.05) * 0.45);
    push(stems[j], hit.pb, mul(hit.n, -1), (hit.depth + 0.05) * 0.45);
    contain(stems[i]); contain(stems[j]);
    posed[i] = world(stems[i]); posed[j] = world(stems[j]);
  }
  return most;
}

function chooseLengths(stems, escape) {
  const posed = stems.map(world);
  for (let i = 0; i < stems.length; i++) {
    const s = stems[i], original = s.length;
    if (s.kept || s.settled) continue;  // an old filler keeps its length
    const options = [120, ...Array.from({ length: Math.max(5, Math.ceil((s.top - s.lift - 135) / 15)) }, (_, k) => 150 + k * 15)].map((l) => l + s.lift);
    let best = null;
    for (const [k, angle] of (s.turns || [s.angle]).entries()) for (const length of options) {
      if (k >= 2 && !(escape && best.clash)) break;
      s.length = length; s.angle = angle;
      const w = world(s);
      const costOf = (clash) => clash + ((w.p.z - s.want) / 15) ** 2 + ((length - original) / 90) ** 2 + ((angle - (s.turn ?? angle)) / 15) ** 2;
      // The clash only grows, so once this option can't beat the best one, its other contacts needn't be found.
      let clash = (vaseContact(w.B)?.depth || 0) ** 2 * 100;
      for (let j = 0; j < posed.length && !(best && costOf(clash) >= best.cost); j++) clash = clash + (j === i ? 0 : (contact(w.B, posed[j].B)?.depth || 0) ** 2 * 100);
      const cost = costOf(clash);
      if (!best || cost < best.cost) best = { length, angle, cost, clash, w };
    }
    s.length = best.length; s.angle = best.angle; posed[i] = best.w;
  }
}

// A stem as a settled placement left it (poseStem's inverse, near enough), to settle again from there.
const resume = (p) => ({ x: p.socket.x, y: p.socket.y, sx: p.dir.x / p.dir.z, sy: p.dir.y / p.dir.z, length: p.length, angle: p.bend,
  ...(p.bend && { aim: [p.head.x, p.head.y, p.head.z] }), ...(p.foliageLeaves && { foliageLeaves: p.foliageLeaves }) });
// An edit of a settled mixed bouquet (`previous`, the last result) needn't settle from scratch: flowers that were
// there start where they settled and stay put unless something pushes them, new ones lean out into the bouquet
// as usual, and the old fillers stay where they still fit. WARM_STEPS passes are enough to clear the contacts an
// added or removed flower makes.
export const WARM_STEPS = 60;

const wasLoose = (previous, f) => { const p = previous?.at?.get(f.id); return p && p.loose && !p.kink && !p.domeRoute ? p : null; };
export const startsWarm = (flowers, previous, vase = vaseFor(flowers)) => Boolean(previous && flowers.some((f) => wasLoose(previous, f)) && JSON.stringify(previous.vase) === JSON.stringify(vase));
// How many ways a bouquet is settled, and which of two results to keep: one without overlaps, then the better look.
export const triesFor = (flowers) => (flowers.length < 3 ? 1 : flowers.length > 14 ? 4 : flowers.length > 8 ? 6 : 8);
export const better = (a, b) => (((b.residual <= 0.05) - (a.residual <= 0.05) || b.look - a.look) > 0 ? b : a);

// The sprays a bouquet of n flowers gets, where they fit.
const fillerKinds = (n) => (n >= 4 ? [...Array(Math.min(4, Math.round(n / 4))).fill('sprig'), ...Array(LOW.foliage).fill('foliage')] : []);

// onDraft({at, vase}) hands over where the stems are so far, a few times on the way, for a preview of the bouquet settling.
// onProgress(fraction, phase) reports along the way (the app's blooming loader): seed, settle, fill, finish.
export function settle(flowers, { iterations, initial = seedPegs(flowers), polish = false, onProgress = () => {}, onDraft = () => {}, previous = null, vase: chosen = null, seed, tries = triesFor(flowers) } = {}) {
  onProgress(0, 'seed');
  // Requested flowers settle first; optional fillers are fitted into real remaining gaps afterwards.
  const entries = flowers.map((f) => [f, initial.at.get(f.id)]);
  const vase = chosen || vaseFor(flowers);
  iterations ??= LOW.steps;
  // A taller vase (the tall vase: rim 245 mm, not 105) lifts every head, cap and cut by its extra height. Flat
  // stems (baby's breath) print in one piece of at most 300 mm, so they rise by 30 mm at most.
  const rimZ = vase.profile.at(-1)[1], L = rimZ - height, LT = Math.min(L, 30);
  const was = (f) => wasLoose(previous, f), warm = startsWarm(flowers, previous, vase);
  // A bouquet is settled a few ways and the best-looking one kept. settle-worker.js runs the same tries side by side.
  if (!warm && seed === undefined) return Array.from({ length: tries }, (_, k) => settle(flowers, { iterations, initial, polish, vase: chosen, seed: k,
    onProgress: (f, phase) => onProgress((k + f) / tries, phase) })).reduce(better);
  const coldIterations = iterations;
  if (warm) iterations = WARM_STEPS;
  const top = Math.min(270, Math.max(174, LOW.rim + LOW.rise * domeRadius(flowers) + 2 * Math.max(0, flowers.length - 20))) + (L ? LOW.tallRise : 0), rim = LOW.rim, spread = 0.67 * vase.profile.at(-1)[0];
  const stems = entries.map(([item, p], index) => {
    // Stems must reach from the vase floor to above the rim. Loose mode keeps the florist height order.
    const want = L + (p.ring === 'top' ? top : p.ring === 'focal' ? (top + 2 * rim) / 3 : rim);
    const length = L + Math.max(150, Math.min(270, Math.round((want - L) / 30) * 30));
    const a = rad(p.azimuth), rho = Math.sqrt((index + 0.5) / entries.length);
    const x = 36 * rho * Math.cos(a + 1.4), y = 36 * rho * Math.sin(a + 1.4);
    const s = { item, index, vase, thin: false, lift: L, length, want, az: a, top: L + top, rim: L + rim, angle: 0, r: SLIM.shaftD / 2,
      x, y, sx: (spread * rho * Math.cos(a) - x) / (rimZ - VASE.floor), sy: (spread * rho * Math.sin(a) - y) / (rimZ - VASE.floor) };
    // A flower that was there keeps its height and aim (hold); a cold settle aims it at the crown's cap, which
    // an edit reshapes.
    if (warm && was(item)?.thin === false) Object.assign(s, resume(was(item)), was(item).collarLeaf !== undefined ? {collarLeaf:was(item).collarLeaf, collarLeafZ:was(item).collarLeafZ} : {}, { settled: true, hold: was(item).z, want: was(item).z });
    contain(s); return s;
  });
  if (stems.length && !warm) packSpots(stems, seed);
  // Sprays settled along with the flowers would push heads off their dome aim, so every filler is fitted
  // afterwards, into what room is left.
  const kinds = fillerKinds(flowers.length);
  // Warm, the old fillers settle with the flowers (as many of each kind as this bouquet takes): nudged aside
  // they usually still fit, which saves fitting new ones. Any that still touch are dropped and refitted below.
  if (warm) for (const f of previous.fillers || []) {
    if (kinds.filter((k) => k === f.kind).length <= stems.filter((o) => o.item.kind === f.kind).length) continue;
    const s = { item: { kind: f.kind }, index: stems.length, vase, thin: f.kind === 'sprig', lift: f.kind === 'sprig' ? LT : L, r: f.kind === 'sprig' ? 2.3 : SLIM.shaftD / 2, ...resume(f), settled: true, kept: true };
    contain(s); stems.push(s);
  }
  // Warm, a new flower goes where there is room for it among the others (slotIn). Failing that it starts where it
  // touches least: its own peg's direction first, then every 15° around, at three distances out from the middle.
  if (warm) {
    const placed = stems.filter((s) => s.settled && !s.kept).map(world), sprays = stems.filter((s) => s.kept).map(world);
    for (const s of stems.filter((o) => !o.settled)) {
      let spot = slotIn(s, [...placed, ...sprays]);
      if (sprays.length && (!spot || spot.depth)) spot = slotIn(s, placed) || spot;   // a spray gives way, and is fitted again below
      if (spot) {
        Object.assign(s, spot.s, { settled: true, hold: placement(spot.s).z, want: placement(spot.s).z });
        const w = world(s); placed.push(w);
        for (const o of stems.filter((o) => o.kept && contact(w.B, world(o).B))) { stems.splice(stems.indexOf(o), 1); sprays.splice(sprays.indexOf(world(o)), 1); }
        continue;
      }
      let best = null;
      for (let turn = 0; turn < 24 && best?.depth !== 0; turn++) for (const rho of [0.35, 0.65, 0.95]) {
        const a = s.az + rad(turn * 15), x = 36 * rho * Math.cos(a + 1.4), y = 36 * rho * Math.sin(a + 1.4);
        const c = { ...s, x, y, sx: (12 * rho * Math.cos(a) - x) / (rimZ - VASE.floor), sy: (12 * rho * Math.sin(a) - y) / (rimZ - VASE.floor) };
        contain(c);
        const depth = deepest(world(c), placed, best?.depth);
        if (!best || depth < best.depth) best = { depth, c };
        if (depth === 0) break;
      }
      Object.assign(s, { x: best.c.x, y: best.c.y, sx: best.c.sx, sy: best.c.sy });
      placed.push(world(s));
    }
  }
  for (let step = 0; step < iterations; step++) {
    if (step % 10 === 0) onProgress(0.05 + (0.75 * step) / iterations, 'settle');
    if (step % 40 === 0 && step < iterations - 30) {
      aim(stems);
      if (!warm && step === 0) for (const s of stems) {
        s.angle = s.turns[0];
        const target = s.length + (s.want - placement(s).z) * Math.hypot(s.sx, s.sy, 1);
        s.length = target < 135 + s.lift ? 120 + s.lift : Math.min(300 + s.lift, Math.max(150 + s.lift, Math.round(target / 3) * 3));
      } else chooseLengths(stems, step >= iterations - 70);
    }
    if (!warm && step % 30 === 1) onDraft({ at: new Map(stems.map((s) => [s.item.id, world(s).p])), vase });
    // Head weight lowers its centre of mass by increasing lean; taper to zero for final contact cleanup.
    // A packed rose is pulled toward its spot instead.
    if (step < iterations * 0.55) for (const s of stems) {
      if (s.settled) continue;
      if (s.spot) { const p = placement(s), h = p.z - VASE.floor; s.sx += 0.1 * (s.spot[0] - p.x) / h; s.sy += 0.1 * (s.spot[1] - p.y) / h; continue; }
      const g = 0.0008;
      s.sx += g * (s.sx || Math.cos(s.az) * 0.1); s.sy += g * (s.sy || Math.sin(s.az) * 0.1);
    }
    const left = relax(stems);
    // An edit that clears does so quickly (under 0.6 mm of contact by pass 20 in every add and removal tried);
    // one still over 1 mm has jammed, usually a big head with no room near it: settle from scratch at once.
    if (warm && !left) break;
    if (warm && step === 20 && left > 1) return settle(flowers, { iterations: coldIterations, initial, onProgress, vase: chosen, tries: 1 });
  }
  // A warm start's passes are few: relax on until nothing is left that would be reported (0.05 mm).
  // If it can't, settle from scratch: an edit that jammed the bouquet (often a big head added where no room
  // opens up) still has more than 1 mm of contact after the warm passes and is given up at once; any other
  // that keeps more than 0.1 mm after the cleanup too. A warm result is never left worse than that.
  if (warm) {
    let left = relax(stems);
    for (let pass = 1; pass < 60 && left > 0.04 && left <= 1; pass++) left = relax(stems);
    if (left > 0.1) return settle(flowers, { iterations: coldIterations, initial, onProgress, vase: chosen, tries: 1 });
  }
  if (!warm && worst(stems.map(world)) > 0.04) {
    for (let pass = 0; pass < 4 && worst(stems.map(world)) > 0.04; pass++) {
      freeCrowdedHeads(stems);
      for (let step = 0; step < 24 && relax(stems); step++);
    }
  }
  if (!warm) gather(stems);
  stems.forEach(contain);
  // Drop colliding sprays worst first and refit them with the foliage into any
  // remaining real space. Requested flowers are never dropped.
  for (;;) {
    const worlds = stems.map(world), depth = (i) => Math.max(vaseContact(worlds[i].B)?.depth || 0, ...worlds.map((o, j) => (j === i ? 0 : contact(worlds[i].B, o.B)?.depth || 0)));
    const worst = stems.map((s, i) => [i, s.item.kind ? depth(i) : 0]).sort((a, b) => b[1] - a[1])[0];
    if (!worst || worst[1] < 0.1) break;
    stems.splice(worst[0], 1);
  }
  const kept = { sprig: 0, foliage: 0 };
  for (const s of stems) if (s.item.kind) kept[s.item.kind]++;
  onProgress(0.82, 'fill');
  // An edit tries again only for what it dropped or what a bigger bouquet adds: what didn't fit before still doesn't.
  const missing = kinds.filter((k) => !(kept[k]-- > 0)), tried = warm ? missing.length - Math.max(0, fillerKinds(previous.at.size).length - previous.fillers.length) : missing.length;
  addFillers(stems, missing.slice(0, Math.max(0, tried)));
  onProgress(0.9, 'finish');
  if (!warm) { trimLengths(stems); lowerHeads(stems); trimLengths(stems); }
  addCollarLeaves(stems);
  // The sprays and leaves went in after the flowers settled: clear any shallow contact they left.
  for (let pass = 0; pass < 120 && worst(stems.map(world)) > 0.04; pass++) relax(stems);
  // Precomputed bouquets have time to clear even sub-tolerance contacts after the last fitting.
  if (polish) for (let pass = 0; pass < 400 && worst(stems.map(world)) > 1e-6; pass++) relax(stems);
  const seen = !warm && flowers.length ? faceFront(stems) : 0;
  const at = new Map(), fillers = [], bodies = stems.map(world), collisions = [];
  stems.forEach((s, i) => { const p = bodies[i].p; if (s.item.kind) fillers.push(p); else at.set(s.item.id, p); });
  bodies.forEach(({ B }, i) => {
    const wall = vaseContact(B);
    if (wall && wall.depth > 0.05) collisions.push({ a: `${B.label} (stem ${i + 1})`, b: 'vase', depth: wall.depth });
    for (let j = i + 1; j < bodies.length; j++) {
      const c = contact(B, bodies[j].B);
      if (c && c.depth > 0.05) collisions.push({ a: `${B.label} (stem ${i + 1})`, b: `${bodies[j].B.label} (stem ${j + 1})`, depth: c.depth });
    }
  });
  collisions.sort((a, b) => b.depth - a.depth);
  onProgress(1, 'finish');
  return { at, fillers, collisions, residual: collisions[0]?.depth || 0, iterations, vase, look: seen };
}

// How many grams of sand, gravel or coins in the vase keep the bouquet up when it is tipped 15 degrees, rounded up to 50.
// Head weights are grams for a 100 mm bloom, from the printed meshes at three quarters of solid PLA; they grow with the
// cube of the size. An estimate: nothing here has been printed and weighed, so the guide says to test it by hand.
const HEAD_GRAMS = { rose: 150, tulip: 135, daisy: 75, sunflower: 60, dahlia: 65, peony: 102, ranunculus: 170, anemone: 67, cosmos: 48 }, PLA = 1.24e-3, FILL = 1.2e-3;
export function ballast(flowers, placed, tilt = 15) {
  const vase = placed.vase, foot = vase.profile[0][0], sum = [0, 0, 0, 0];
  const put = (g, x, y, z) => { sum[0] += g; sum[1] += g * x; sum[2] += g * y; sum[3] += g * z; };
  vase.profile.slice(1).forEach(([r, z], k) => { const [r0, z0] = vase.profile[k]; put(Math.PI * (r + r0) * Math.hypot(r - r0, z - z0) * vase.wall * PLA, 0, 0, (z + z0) / 2); });
  put(Math.PI * foot * foot * vase.floor * PLA, 0, 0, vase.floor / 2);
  const stem = (p, head, up) => { put(head, p.x + p.head.x * up, p.y + p.head.y * up, p.z + p.head.z * up); put(0.03 * p.length, (p.x + p.socket.x) / 2, (p.y + p.socket.y) / 2, (p.z + p.socket.z) / 2); };
  for (const f of flowers) stem(placed.at.get(f.id), (HEAD_GRAMS[f.species] || 0) * (f.mm / 100) ** 3 + 4, (f.mm || 60) * 0.3);
  for (const p of placed.fillers || []) stem(p, 5, 0);
  // Poured in round the stems, the fill stands about FILL dense across the foot.
  const steady = (g) => { const m = sum[0] + g, high = vase.floor + g / (FILL * Math.PI * foot * foot) / 2; return (foot - Math.hypot(sum[1], sum[2]) / m) / ((sum[3] + g * high) / m) >= Math.tan(rad(tilt)); };
  let grams = 0;
  while (!steady(grams) && grams < 2000) grams += 50;
  return grams;
}

// A settled layout with the chosen amount of baby's breath (gift-data.js normalizeFiller): 'some' is the layout itself, fewer
// leaves sprigs out (foliage stays) and more adds the ones moreSprigs() found for it. Kept per layout, so the same choice is the same object.
const amounts = new WeakMap(), own = (layout) => layout.fillers.filter((p) => p.kind === 'sprig').length;
const wanted = (layout, filler) => ({ none: 0, some: own(layout), more: Infinity })[filler] ?? filler;
export function withSprigs(layout, filler) {
  const have = own(layout), n = Math.min(wanted(layout, filler), have + (layout.more?.length || 0));
  if (n === have) return layout;
  const kept = amounts.get(layout) || amounts.set(layout, {}).get(layout);
  let left = n;
  return kept[n] ||= n > have ? { ...layout, fillers: [...layout.fillers, ...layout.more.slice(0, n - have)], extra: n - have }
    : { ...layout, fillers: layout.fillers.filter((p) => p.kind !== 'sprig' || left-- > 0), collisions: n ? layout.collisions : layout.collisions.filter((c) => !/^baby's breath/.test(c.a) && !/^baby's breath/.test(c.b)) };
}
// Where each long baby's breath stem is joined (model.js SPRIG_JOIN): the place nearest its middle where the sleeve touches
// nothing, inside the vase if there is one. The same layout gives the same object.
const joints = new WeakMap();
export function jointed(flowers, placed) {
  if (!placed.fillers.some((p) => p.kind === 'sprig' && p.len > SPRIG_JOIN.piece)) return placed;
  if (joints.has(placed)) return joints.get(placed);
  const vase = placed.vase && !placed.handTied ? placed.vase : null, rim = vase?.profile.at(-1)[1] ?? 0, r = SPRIG.collar / 2, half = SPRIG_JOIN.long / 2;
  const bodies = [...flowers.map((f) => bodyOf(f, placed.at.get(f.id))), ...placed.fillers.map((p) => bodyOf(p, p))], collisions = [...placed.collisions];
  const fillers = placed.fillers.map((p, k) => {
    if (p.kind !== 'sprig' || p.len <= SPRIG_JOIN.piece) return p;
    const up = (s) => [p.socket.x + p.dir.x * s, p.socket.y + p.dir.y * s, p.socket.z + p.dir.z * s], end = up(p.len), { piece, shortest, off } = SPRIG_JOIN;
    const near = bodies.flatMap((b, i) => (i === flowers.length + k ? [] : b.shapes.filter((c) => segDist(up(0), end, c.a, c.b) < c.r + r + 2)));
    let best = null;
    for (let joint = Math.max(shortest, p.len - off * 2 - piece) + off; joint <= Math.min(piece, p.len - off * 2 - shortest) + off; joint++) {
      const a = up(joint - half), b = up(joint + half);
      const room = Math.min(2, ...near.map((c) => segDist(a, b, c.a, c.b) - c.r - r), ...(vase ? [a, b].filter((q) => q[2] < rim).map((q) => innerRadius(q[2], vase) - Math.hypot(q[0], q[1]) - r) : []));
      const score = Math.min(room, 1) * 1000 + (b[2] < rim ? 500 : 0) - Math.abs(joint - p.len / 2);
      if (!best || score > best.score) best = { joint, room, score };
    }
    const next = { ...p, joint: best.joint };
    if (best.room < -0.05) collisions.push({ a: "baby's breath sleeve", b: 'another stem', depth: -best.room });
    bodies[flowers.length + k] = bodyOf(next, next);
    return next;
  });
  const result = { ...placed, fillers, collisions };
  joints.set(placed, result); return result;
}
// Is the choice more than this layout has found room for, with places still to look for (`searched`: there are none)?
export const needsSprigs = (layout, filler) => !layout.searched && layout.at.size > 0 && wanted(layout, filler) > own(layout) + (layout.more?.length || 0);
// The extra sprigs a bouquet had before an edit, where they still fit: quick, and it keeps them still.
export const keepSprigs = (flowers, layout, before = []) => { layout.more = moreSprigs(flowers, layout, { keep: before, most: 0 }); };
// Looks for all the room there is, after those it has. This takes seconds in a full bouquet.
export function findSprigs(flowers, layout) { layout.more = moreSprigs(flowers, layout, { keep: layout.more }); layout.searched = true; return layout; }
// How big the finished bouquet is: from the table (or, tied without a vase, the lowest stem end) to the highest petal,
// and the widest spread across the blooms, baby's breath included, seen from above.
export function bouquetSize(flowers, placed) {
  const heads = flowers.flatMap((f) => bodyOf(f, placed.at.get(f.id)).shapes.slice(-headShapes(f).length));
  const petals = [...heads, ...placed.fillers.filter((p) => p.kind === 'sprig').flatMap(sprigFlorets)].flatMap(({ a, b, r }) => [[...a, r], [...b, r]]);
  if (!petals.length) return null;
  const foot = placed.handTied ? Math.min(...[...placed.at.values(), ...placed.fillers].map((p) => p.socket.z)) : 0;
  const far = (c, s) => petals.reduce((n, p) => Math.max(n, p[0] * c + p[1] * s + p[3]), -Infinity);
  const spans = Array.from({ length: 36 }, (_, k) => { const a = rad(k * 5); return far(Math.cos(a), Math.sin(a)) + far(-Math.cos(a), -Math.sin(a)); });
  return { tall_mm: Math.round(petals.reduce((n, p) => Math.max(n, p[2] + p[3]), -Infinity) - foot), wide_mm: Math.round(Math.max(...spans)) };
}

const cache = new Map();
export function looseArrangement(flowers) {
  const key = JSON.stringify(flowers);
  if (!cache.has(key)) { if (cache.size > 16) cache.clear(); cache.set(key, settle(flowers)); }
  return cache.get(key);
}
export function rememberLoose(flowers, result) { if (cache.size > 16) cache.clear(); cache.set(JSON.stringify(flowers), result); }

export function looseKit(flowers, placed = looseArrangement(flowers)) {
  const rows = new Map(), foliageNames = new Map();
  const addRow = (row, qty = 1) => {
    const key = JSON.stringify([row.geometry, row.color]);
    if (!rows.has(key)) rows.set(key, { ...row, key, qty: 0 });
    rows.get(key).qty += qty;
  };
  // Reuse the exact head geometries; everything below them is replaced for loose mode.
  for (const f of flowers) for (const p of design(f)) {
    addRow({ part: p.role === 'sepals' ? 'sepals' : p.piece, name: p.role === 'sepals' ? `${f.species} sepal stars` : p.piece === 'center' ? `${f.species} centers` : LAYERED[f.species] ? `${f.species} ${p.role === 'heart' ? 'inner' : 'outer'} petals` : `${f.species} heads`,
      detail: f.species === 'lavender' ? '60 mm spike' : p.role === 'bloom' ? `${f.mm} mm bloom, ${Math.round(f.width * 100)}% width${f.form ? `, ${FORMS[f.form]}` : ''}` : '', color: p.color, shape: SPECIES[f.species].shape, width: f.width,
      geometry: pieceGeometry(p) });
  }
  const builds = [];
  const stem = (item, p, i) => {
    const name = item.species || (item.kind === 'sprig' ? "Baby's breath" : 'Foliage');
    const steps = [];
    if (p.thin) {
      sprigPieces(p).forEach((len, k) => {
        if (k) { addRow({ part: 'sprig_sleeve', name: "Baby's breath sleeves", detail: 'joins two stem pieces', color: 'green', geometry: { piece: 'sprig_sleeve' } }); steps.push('sleeve onto the stem'); }
        addRow({ part: item.species || item.kind, name: `${name}, straight and flat`, detail: `${len} mm`, color: item.color || 'green',
          geometry: { piece: 'thin_sprig', length: len, bend: 0, loose: true } });
        steps.push(`${len} mm flat ${name}, without a foot`);
      });
      if (item.kind === 'sprig') { sprigTop((key, row, qty) => addRow(row, qty)); steps.push(...SPRIG_STEPS); }
    } else {
      stemPlan(p).forEach((piece, k) => {
        if(piece.piece === 'stem') {
          const length=piece.length;
          addRow({part:'stem',name:k?'Slim stem extensions':'Slim bottom stems',detail:`${length} mm, ${SLIM.shaftD} mm shaft`,color:'green',geometry:{piece:'slim_stem',length,dimensions:SLIM,...(k===0&&{solid:true})}});
          steps.push(`${length} mm slim stem${k===0?', solid bottom':''}`);
        } else if(piece.piece === 'bend') {
          addRow({part:'bend',name:'Outward stem bends',detail:`${piece.angle} degrees`,color:'green',geometry:{piece:'bend',angle:piece.angle}});
          steps.push(`${piece.angle} degree stem bend, key facing outward; extensions continue along its tilted peg`);
        } else if(piece.piece === 'leaf') {
          addRow({part:'leaf',name:'Stem-joint leaves',detail:'2 mm ring at a stem joint',color:'green',geometry:{piece:'leaf'}});
          steps.push(`leaf ring at ${Math.round(p.collarLeaf)} degrees around the stem; clamp with the next part`);
        }
      });
      if (p.bend) {
        addRow({ part: 'head_connector', name: 'Angled flower connectors', detail: `${p.bend}° turn`, color: 'green', geometry: { piece: 'head_connector', angle: p.bend, dimensions: SLIM } });
        steps.push(`${p.bend}° connector, stem groove inward, flower facing outward`);
      }
      let variant='';
      if(item.kind&&p.foliageLeaves){
        const key=JSON.stringify(p.foliageLeaves);
        if(!foliageNames.has(key))foliageNames.set(key,String.fromCharCode(65+foliageNames.size));
        variant=foliageNames.get(key);
      }
      if (item.kind) addRow({ part: 'foliage', name: `Foliage sprays${variant?' '+variant:''}`, detail: p.foliageLeaves?`${p.foliageLeaves[0][0]} mm leaves`:'', color: 'green', geometry: { piece: 'slim_foliage', leaves: p.foliageLeaves || SLIM.foliageLeaves, hub: SLIM.foliageHubH } });
      steps.push(...(item.kind ? [`foliage spray${variant?' '+variant:''}`] : design(item).map((q) => q.role || q.piece)));
    }
    builds.push({ label: name, peg: i, lean: Math.round(p.lean), steps });
  };
  flowers.forEach((f, i) => stem(f, placed.at.get(f.id), i));
  placed.fillers.forEach((p, i) => stem(p, p, flowers.length + i));
  if (flowers.length) {
    const vase = placed.vase || vaseFor(flowers), neck = 2 * (vase.profile.at(-1)[0] - vase.wall);
    addRow({ part: 'vase', name: 'Loose-stem vase', detail: `${neck.toFixed(1)} mm neck; spiral-vase slicing`, color: vase.color || 'cream', geometry: { piece: 'vase', ...vase }, ballast: ballast(flowers, { ...placed, vase }) });
  }
  const list = [...rows.values()];
  return { rows: list, total: list.reduce((n, r) => n + r.qty, 0), builds };
}

// The widest free spots in the neck, at most 4 and 6 mm apart. A packed crown (the rose dome) leaves
// room only there, so a filler that misses them cannot get through.
function neckGaps(placed, z = 100, limit = 4) {
  const near = placed.flatMap((w) => w.B.shapes).filter((c) => Math.min(c.a[2], c.b[2]) - c.r < z && Math.max(c.a[2], c.b[2]) + c.r > z);
  const R = innerRadius(z, placed[0]?.B.vase || VASE), cells = [], gaps = [];
  for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) {
    const room = Math.min(R - Math.hypot(x, y), ...near.map((c) => segDist([x, y, z], [x, y, z], c.a, c.b) - c.r));
    if (room > 2.6) cells.push({ x, y, z, room });
  }
  for (const c of cells.sort((a, b) => b.room - a.room)) if (gaps.length < limit && gaps.every((g) => Math.hypot(g.x - c.x, g.y - c.y) > 6)) gaps.push(c);
  return gaps;
}

// How far each point of a grid round the bouquet is from the nearest part, up to FAR mm: a quick, rough check for
// the many paths moreSprigs tries. Past the grid everything is clear.
const CELL = 3, FAR = 7;
function roomAround(placed) {
  const shapes = placed.flatMap((w) => w.B.shapes), lo = [0, 1, 2].map((k) => Math.min(...placed.map((w) => w.B.c[k] - w.B.r)) - FAR), n = [0, 1, 2].map((k) => Math.ceil((Math.max(...placed.map((w) => w.B.c[k] + w.B.r)) + FAR - lo[k]) / CELL) + 1);
  const grid = new Float32Array(n[0] * n[1] * n[2]).fill(FAR);
  for (const { a, b, r } of shapes) {
    const d = sub(b, a), dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2] || 1, from = [0, 1, 2].map((k) => Math.max(0, Math.ceil((Math.min(a[k], b[k]) - r - FAR - lo[k]) / CELL))), to = [0, 1, 2].map((k) => Math.min(n[k] - 1, Math.floor((Math.max(a[k], b[k]) + r + FAR - lo[k]) / CELL)));
    for (let k = from[2]; k <= to[2]; k++) for (let j = from[1]; j <= to[1]; j++) for (let i = from[0], o = (k * n[1] + j) * n[0] + i; i <= to[0]; i++, o++) {
      const x = lo[0] + i * CELL - a[0], y = lo[1] + j * CELL - a[1], z = lo[2] + k * CELL - a[2], t = Math.max(0, Math.min(1, (x * d[0] + y * d[1] + z * d[2]) / dd));
      const room = Math.sqrt((x - t * d[0]) ** 2 + (y - t * d[1]) ** 2 + (z - t * d[2]) ** 2) - r;
      if (room < grid[o]) grid[o] = room;
    }
  }
  return (x, y, z) => {
    const i = Math.round((x - lo[0]) / CELL), j = Math.round((y - lo[1]) / CELL), k = Math.round((z - lo[2]) / CELL);
    return i < 0 || j < 0 || k < 0 || i >= n[0] || j >= n[1] || k >= n[2] ? FAR : grid[(k * n[1] + j) * n[0] + i];
  };
}
// Extra baby's breath for a settled layout, whose flowers, sprays and sprigs all stay
// exactly where they are. Straight paths from the vase floor through the mouth are tried at many lengths and turns;
// the sprays whose puffs show best from around the bouquet, spread apart, are nudged clear, and only ones that touch
// nothing at all are kept. Returns fewer, or none, when there is no room.
export function moreSprigs(flowers, layout, { most = Math.max(4, Math.min(8, Math.round(flowers.length / 3))), keep = [] } = {}) {
  if (!flowers.length || !most && !keep.length) return [];
  const vase = layout.vase, rimZ = vase.profile.at(-1)[1], LT = Math.min(rimZ - height, 30), base = { item: { kind: 'sprig' }, vase, index: 0, thin: true, angle: 0, r: 2.3 };
  const heads = flowers.map((f) => layout.at.get(f.id)), sprigs = layout.fillers.filter((p) => p.kind === 'sprig');
  const placed = [...flowers.map((f, i) => [f, heads[i]]), ...layout.fillers.map((p) => [p, p])].map(([f, p]) => ({ p, B: bounds(bodyOf(f, p), vase) }));
  const out = [], ready = () => out.map(({ p }, i) => ({ ...p, peg: flowers.length + layout.fillers.length + i }));
  for (const p of keep) { const fit = nudge({ ...base, ...resume(p), clock: [p.out.x, p.out.y, p.out.z] }, [...placed, ...out]); if (fit && fit.p.z > rimZ) out.push(fit); }
  if (out.length >= most) return ready();
  const room = roomAround(placed), top = 270 + LT, found = [], full = new Set();
  for (const { x, y, sx, sy, along, z } of freePaths(room, vase, top)) {
    for (let length = Math.min(top, Math.floor((z - VASE.floor) * along / 10) * 10); length >= 120 + LT && VASE.floor + length / along > rimZ + 4; length -= 10) {
      const dx = sx / along, dy = sy / along, dz = 1 / along, c = [x + dx * (length + 18), y + dy * (length + 18), VASE.floor + dz * (length + 18)];
      const spot = c.map((v) => Math.round(v / 12)).join();
      if (full.has(spot) || room(c[0], c[1], c[2]) < 4) continue;
      for (let turn = 0; turn < 360; turn += 60) {
        const s = { ...base, length, x, y, sx, sy, clock: [Math.cos(rad(turn)), Math.sin(rad(turn)), 0] }, p = placement(s), puffs = sprigFlorets(p);
        if (puffs.some(({ a, r }) => room(a[0], a[1], a[2]) < r - SLACK)) continue;
        full.add(spot);
        found.push({ s, c, score: shows(puffs, room, heads) * beside(c, heads) });
      }
    }
  }
  const failed = [];
  while (out.length < most && failed.length < 200) {
    const taken = [...sprigs, ...out.map((o) => o.p)].map((p) => [p.x + p.dir.x * 18, p.y + p.dir.y * 18, p.z + p.dir.z * 18]);
    let best = null, most = 0.08;
    for (const q of found) {
      if (q.score <= most) continue;
      const apart = Math.min(80, ...taken.map((c) => Math.hypot(...sub(c, q.c)))), score = apart < 30 ? 0 : q.score * apart / 80;
      if (score > most && !failed.some((c) => Math.hypot(...sub(c, q.c)) < 3)) { most = score; best = q; }
    }
    if (!best) break;
    const fit = nudge(best.s, [...placed, ...out]);
    if (fit && fit.p.z > rimZ) out.push(fit); else failed.push(best.c);
  }
  return ready();
}
// Straight paths for a stem from the vase floor out through its mouth, each with the height it is clear up to.
const SLACK = 1.2;
function* freePaths(room, vase, top) {
  const rimZ = vase.profile.at(-1)[1], h = rimZ - VASE.floor, steepest = Math.tan(rad(rimZ > VASE.profile.at(-1)[1] ? LOW.tallLean : LOW.lean)), free = (z, r, step) => {
    const out = [];
    for (let x = -r; x <= r; x += step) for (let y = -r; y <= r; y += step) if (Math.hypot(x, y) <= r && room(x, y, z) > 2.3 - SLACK) out.push([x, y]);
    return out;
  };
  const foot = free(VASE.floor + 9, innerRadius(VASE.floor + 9, vase) - 3, 7), mouth = free(rimZ, innerRadius(rimZ, vase) - 3, 4);
  for (const [x, y] of foot) for (const [u, v] of mouth) {
    const sx = (u - x) / h, sy = (v - y) / h, along = Math.hypot(sx, sy, 1);
    if (Math.hypot(sx, sy) > steepest) continue;
    let z = VASE.floor + 9;
    while (z < VASE.floor + top / along && room(x + sx * (z - VASE.floor), y + sy * (z - VASE.floor), z) > 2.3 - SLACK) z += 4;
    yield { x, y, sx, sy, along, z };
  }
}
// Where one more flower fits in a settled bouquet while everything else stays put: a clear path whose bloom sits level
// with the blooms around it and faces out of the dome, or one within `depth` mm of clear. Null when there is no room.
function slotIn(s, placed) {
  const vase = s.vase, rimZ = vase.profile.at(-1)[1], room = roomAround(placed), heads = placed.map((w) => w.p).filter((p) => !p.kind);
  const dome = crown(heads, 200 + s.lift), up = headTall(s) / 2, wide = headWide(s.item) / 2, found = [], full = new Map();
  const bloom = headShapes(s.item).flatMap(({ a, b, r }) => [a, b, mul(add(a, b), 0.5)].map((p) => [...p, r]));
  for (const { x, y, sx, sy, along, z } of freePaths(room, vase, 300 + s.lift)) {
    const c = { ...s, x, y, sx, sy, angle: 0 }, d = [sx / along, sy / along, 1 / along];
    for (let length = 150 + s.lift; length <= 300 + s.lift && VASE.floor + (length - 12) / along < z; length += 6) {
      if (slimPieces(length).some((n) => n < 30 || n > 120)) continue;
      const cell = [x + sx * length / along, y + sy * length / along, length / along].map((v) => Math.round(v / 6)).join(), seen = full.get(cell) || 0;
      if (seen > 2) continue;
      full.set(cell, seen + 1);
      c.length = length; c.angle = 0;
      const n = domeNormal(placement(c), dome), turn = Math.acos(Math.min(1, n[0] * d[0] + n[1] * d[1] + n[2] * d[2])) * 180 / Math.PI;
      for (const angle of [...turnsOf(s)].sort((a, b) => Math.abs(a - turn) - Math.abs(b - turn)).slice(0, 2)) {
        const at = { ...c, angle, aim: n }, p = placement(at);
        if (p.z < rimZ + 12) continue;
        // How far the bloom would sit inside the others, roughly: each of its shapes against the room there.
        const q = [p.x + p.head.x * up, p.y + p.head.y * up, p.z + p.head.z * up];
        if (room(q[0], q[1], q[2]) < Math.min(FAR, up, wide)) continue;
        const e = norm(Math.abs(p.head.z) < 0.9 ? [p.head.y, -p.head.x, 0] : [0, p.head.z, -p.head.y]), g = [p.head.y * e[2] - p.head.z * e[1], p.head.z * e[0] - p.head.x * e[2], p.head.x * e[1] - p.head.y * e[0]];
        let into = 0;
        for (const [u, v, w, r] of bloom) { into = Math.max(into, r - room(p.x + e[0] * u + g[0] * v + p.head.x * w, p.y + e[1] * u + g[1] * v + p.head.y * w, p.z + e[2] * u + g[2] * v + p.head.z * w)); if (into > 6) break; }
        if (into > 6) continue;
        const near = heads.map((h) => [Math.hypot(h.x - p.x, h.y - p.y), h.z]).sort((a, b) => a[0] - b[0]).slice(0, 3);
        const level = near.reduce((m, h) => m + h[1], 0) / near.length;
        if (p.z - level > 30) continue;   // it would stand out over the others
        found.push({ at, p, cost: (into / 2) ** 2 + ((p.z - level) / 15) ** 2 + ((angle - turn) / 25) ** 2 + (Math.hypot(p.x, p.y) / 60) ** 2 });
      }
    }
  }
  found.sort((a, b) => a.cost - b.cost);
  // The level spots first, and not the same one twice. With none clear, the one that is nearly so: its neighbours move over.
  const failed = []; let near = null;
  for (const { at, p } of found) {
    if (failed.some((f) => Math.hypot(f.x - p.x, f.y - p.y, f.z - p.z) < 5)) continue;
    const s = { ...at }, depth = clear(s, placed, 12);
    if (!depth) return { s };
    if (depth < (near?.depth ?? 3)) near = { s, depth };
    if (failed.push(p) === 200) break;
  }
  return near;
}
// A stem moved off whatever it touches while everything else stays put, or null if it can't be cleared completely.
function nudge(start, placed) { const s = { ...start }; return clear(s, placed) ? null : world(s); }
// Moves a stem off the others, and says how deep it still is in them (0: clear).
function clear(s, placed, steps = 40) {
  for (let step = 0; step < steps; step++) {
    const w = world(s);
    if (!deepest(w, placed)) return 0;
    const wall = vaseContact(w.B);
    if (wall) push(s, wall.pa, wall.n, wall.depth + 0.05);
    for (const o of placed) { const c = contact(w.B, o.B); if (c) push(s, c.pa, c.n, c.depth + 0.05); }
    contain(s);
  }
  return deepest(world(s), placed) || 1e-9;
}
// The share of a spray's puffs in plain sight from the front view (settle faces a bouquet's best side there) and around.
// A puff over the face of a bloom turned to the viewer counts against it.
function shows(puffs, room, heads) {
  let seen = 0;
  for (let k = 0; k < 8; k++) {
    const az = rad(-84.7 + k * 45), vx = Math.cos(az) * 0.866, vy = Math.sin(az) * 0.866;
    const faces = heads.filter((h) => h.head.x * vx + h.head.y * vy + h.head.z * 0.5 > 0.3).flatMap((h) => [12, 36].map((up) => [h.x + h.head.x * up, h.y + h.head.y * up, h.z + h.head.z * up]));
    const hides = (a) => faces.some((f) => { const d = sub(a, f), deep = d[0] * vx + d[1] * vy + d[2] * 0.5; return deep > 0 && d[0] * d[0] + d[1] * d[1] + d[2] * d[2] - deep * deep < 400; });
    for (const { a } of puffs) {
      let t = 9, r = FAR;
      while (t < 250 && (r = room(a[0] + vx * t, a[1] + vy * t, a[2] + 0.5 * t)) > 1) t += Math.max(3, r);
      if (r > 1) seen += [4, 2, 1, 1, 1, 1, 1, 2][k] * (hides(a) ? -1 : 1);
    }
  }
  return seen / 13 / puffs.length;
}
// Baby's breath belongs among the blooms: a spray far from every head, or well above or outside those around it, counts for less.
function beside(c, heads) {
  const near = heads.map((h) => [Math.hypot(h.x + h.head.x * 20 - c[0], h.y + h.head.y * 20 - c[1], h.z + h.head.z * 20 - c[2]), h.z, Math.hypot(h.x, h.y)]).sort((a, b) => a[0] - b[0]).slice(0, 3);
  const mean = (k) => near.reduce((n, v) => n + v[k], 0) / near.length;
  return Math.min(1, 45 / near[0][0]) ** 2 * Math.min(1, Math.exp((mean(1) + 20 - c[2]) / 20)) * Math.min(1, Math.exp((mean(2) + 15 - Math.hypot(c[0], c[1])) / 12));
}

// The clearance of segment A-B from every placed shape (the smallest gap, negative when it passes through one).
// A run of 8 shapes whose bounding ball is clear by more than the smallest gap so far can't lower it.
function clearance(A, B, placed) {
  let room = Infinity;
  for (const w of placed) {
    const { G, shapes } = w.B;
    for (let o = 0; o < G.length; o += 10) {
      const mid = [G[o], G[o + 1], G[o + 2]];
      if (segDist(A, B, mid, mid) - G[o + 3] > room + 1e-6) continue;
      for (let i = o / 10 * 8, e = Math.min(shapes.length, i + 8); i < e; i++) room = Math.min(room, segDist(A, B, shapes[i].a, shapes[i].b) - shapes[i].r);
    }
  }
  return room;
}

// A stem's deepest contact with the vase and the placed stems. Past `enough` the exact depth doesn't matter
// (the caller only keeps a shallower one), so the search stops there.
function deepest(w, placed, enough = Infinity) {
  let depth = vaseContact(w.B)?.depth || 0;
  for (const o of placed) { if (depth >= enough) break; depth = Math.max(depth, contact(w.B, o.B)?.depth || 0); }
  return depth;
}
function addFillers(stems, kinds) {
  const vase = stems[0]?.vase || VASE, rimZ = vase.profile.at(-1)[1], L = rimZ - height, LT = Math.min(L, 30);
  const placed = stems.map(world), heads = placed.filter((_, i) => !stems[i].item.kind).map((w) => w.p);
  for (const [i, kind] of kinds.entries()) {
    const thin = kind === 'sprig';
    let best = null;
    const tryPath = (x, y, gx, gy, gz) => {
      // A spray's puff tucks in just under the three heads around it: the three lengths that end nearest there.
      const near = () => [120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270].map((l) => l + LT).map((length) => {
        const s = { item: { kind }, index: stems.length, vase, thin, lift: LT, length, angle: 0, r: 2.3, x, y, sx: (gx - x) / (gz - VASE.floor), sy: (gy - y) / (gz - VASE.floor) };
        contain(s); const p = placement(s);
        const by = heads.map((h) => [Math.hypot(h.x - p.x, h.y - p.y), h.z]).sort((a, b) => a[0] - b[0]).slice(0, 3);
        return [Math.abs(p.z + 35 - by.reduce((n, h) => n + h[1], 0) / by.length), length];
      }).sort((a, b) => a[0] - b[0]).slice(0, 3).map((v) => v[1]);
      for (const length of thin ? near() : [120, 150].map((l) => l + L)) {
        const s = { item: { kind }, index: stems.length, vase, thin, lift: thin ? LT : L, length, angle: 0, r: thin ? 2.3 : SLIM.shaftD / 2,
          x, y, sx: (gx - x) / (gz - VASE.floor), sy: (gy - y) / (gz - VASE.floor) };
        contain(s);
        const w = world(s), depth = deepest(w, placed, best?.depth);
        if (!best || depth < best.depth) best = { s, w, depth };
        if (depth < 0.1) return true;
      }
    };
    if (!thin) {
      const mouth = vase.profile.at(-1)[0] - vase.wall - 4, order = kinds.slice(0, i).filter((k) => k === kind).length, each = 360 / kinds.filter((k) => k === kind).length;
      out: for (let turn = 0; turn < 12; turn++) for (const lean of [30, 24, 18]) {
        const a = rad(order * each + (turn % 2 ? 1 : -1) * Math.ceil(turn / 2) * 7), g = mouth, t = Math.tan(rad(lean)) * (rimZ - VASE.floor), tw = rad(25);
        if (tryPath(g * Math.cos(a) - t * Math.cos(a + tw), g * Math.sin(a) - t * Math.sin(a + tw), g * Math.cos(a), g * Math.sin(a), rimZ)) break out;
      }
      if (best?.depth < 0.1) { stems.push(best.s); placed.push(best.w); }
      continue;
    }
    for (let turn = 0; turn < 24; turn++) {
      const a = rad(i * 137.508 + turn * 15);
      if (tryPath(30 * Math.cos(a + 1.4), 30 * Math.sin(a + 1.4), 11 * Math.cos(a), 11 * Math.sin(a), rimZ)) break;
    }
    // Spiral paths all touch: thread a gap in the neck instead. Rank straight paths through each gap by
    // their clearance from the floor to 80 mm above the neck, then fully check the best eight.
    if (best?.depth >= 0.1) {
      const lines = [];
      for (const g of neckGaps(placed, rimZ - 5)) for (let lean = 0; lean <= 20; lean += 4) for (let k = 0; k < (lean ? 24 : 1); k++) {
        const t = Math.tan(rad(lean)), u = [t * Math.cos(rad(k * 15)), t * Math.sin(rad(k * 15))], h = g.z - VASE.floor;
        const A = [g.x - u[0] * h, g.y - u[1] * h, VASE.floor], B = [g.x + u[0] * 80, g.y + u[1] * 80, g.z + 80];
        lines.push({ A, g, room: clearance(A, B, placed) });
      }
      for (const l of lines.sort((p, q) => q.room - p.room).slice(0, 8)) if (tryPath(l.A[0], l.A[1], l.g.x, l.g.y, l.g.z)) break;
    }
    if (best) {
      const s = best.s;
      for (let step = 0; step < 100 && best.depth >= 0.1; step++) {
        let w = world(s);
        const wall = vaseContact(w.B);
        if (wall) { push(s, wall.pa, wall.n, wall.depth * 0.8); contain(s); w = world(s); }
        for (const o of placed) {
          const c = contact(w.B, o.B);
          if (c) { push(s, c.pa, c.n, c.depth * 0.8 + 0.03); contain(s); w = world(s); }
        }
        const depth = deepest(w, placed, best.depth);
        if (depth < best.depth) best = { s: { ...s }, w, depth };
      }
    }
    if (best?.depth < 0.1) { stems.push(best.s); placed.push(best.w); continue; }
    // A near miss may fit once its neighbours make room: relax everything briefly and keep it only if no
    // contact ends deeper than before (or 0.1 mm); otherwise put every stem back.
    if (!(best?.depth < 2)) continue;
    const saved = stems.map((s) => ({ ...s })), before = worst(placed);
    stems.push(best.s);
    for (let step = 0; step < 30; step++) relax(stems);
    const worlds = stems.map(world);
    if (worst(worlds) <= Math.max(0.1, before)) placed.splice(0, placed.length, ...worlds);
    else { stems.pop(); saved.forEach((copy, i) => Object.assign(stems[i], copy)); }
  }
}
const worst = (worlds) => Math.max(0, ...worlds.map(({ B }, i) => Math.max(vaseContact(B)?.depth || 0,
  ...worlds.slice(i + 1).map((o) => contact(B, o.B)?.depth || 0))));


// A packed short vase can wedge two blooms together even after the positions
// converge. Adjust the final stem cuts in millimetres before fitting leaf rings.
function freeCrowdedHeads(stems) {
  const placed = stems.map(world);
  for (const [i, s] of stems.entries()) {
    if (s.item.kind) continue;
    const others = placed.filter((_, j) => i !== j);
    let best = deepest(placed[i], others);
    if (!best) continue;
    const original = s.length;
    for (const delta of [-1, 1, -2, 2, -3, 3, -5, 5, -8, 8]) {
      const length = original + delta;
      if (length < 150 + (s.lift || 0) || length > 300 + (s.lift || 0) || slimPieces(length).some(n => n < 30 || n > 120)) continue;
      const w = world({ ...s, length }), depth = deepest(w, others, best);
      if (depth < best) { s.length = length; placed[i] = w; best = depth; }
      if (!best) break;
    }
  }
}

// Frame the rose canopy using proven flat leaf rings on existing joints, without adding rods in the neck.
// A ring raises the rest of its stem by LAYER and leaves 6 mm of the 8 mm peg engaged. Fit whole bodies.
function addCollarLeaves(stems) {
  const placed = stems.map(world);
  const order = stems.map((s, i) => ({ s, i, reach: Math.hypot(placed[i].p.x, placed[i].p.y) }))
    .filter(({ s }) => !s.thin && !s.item.kind).sort((a, b) => b.reach - a.reach);  // a bent stem's first joint holds its bend
  let count = 0;
  for (const { s, i } of order) {
    if(s.collarLeaf !== undefined) { count++; continue; }
    leafFit: for (const z of slimPieces(s.length).map((_, k, ps) => ps.slice(0, k + 1).reduce((a, b) => a + b, 0) + (s.kink ? kinkLength(s.kink) : 0)).filter((z) => !s.kink || z > SLIM.first + kinkLength(s.kink))) for (let turn = 0; turn < 24; turn++) {
      s.collarLeafZ = z; s.collarLeaf = turn * 15;
      const w = world(s);
      if (vaseContact(w.B) || placed.some((o, j) => j !== i && contact(w.B, o.B))) continue;
      const leaf = stemShapes(w.p, true, s.item.species).leaves;
      const head = bodyOf(s.item, w.p, false).shapes.slice(-headShapes(s.item).length);
      if (leaf.some((a) => head.some((b) => segDist(a.a, a.b, b.a, b.b) < a.r + b.r))) continue;
      placed[i] = w; count++; break leafFit;
    }
    if (placed[i].p.collarLeaf === undefined) { delete s.collarLeaf; delete s.collarLeafZ; } else { s.collarLeaf = placed[i].p.collarLeaf; s.collarLeafZ = placed[i].p.collarLeafZ; }
    if (count === 14) break;
  }
}

// Fine final cuts move a clear head toward its packed height; every replacement is rechecked as a whole.
// The bowl looks the same every 15 degrees (24 flutes): turn the settled bouquet so its fullest side faces the front view.
function faceFront(stems) {
  let best = null;
  for (let k = 0; k < 24; k++) { const score = look(stems, rad(-84.7 - k * 15)); if (!best || score > best.score + 1e-6) best = { score, a: rad(k * 15) }; }
  const c = Math.cos(best.a), d = Math.sin(best.a), turn = (x, y) => [x * c - y * d, x * d + y * c];
  for (const s of stems) { [s.x, s.y] = turn(s.x, s.y); [s.sx, s.sy] = turn(s.sx, s.sy); s.az += best.a; if (s.aim) s.aim = [...turn(s.aim[0], s.aim[1]), s.aim[2]]; }
  return best.score;
}
// How good the bouquet looks from azimuth az, 15 degrees above level (0 is perfect, more negative is worse). Each head
// is a disc on a 6 mm grid, nearest in front. A florist's faults, as shares of the picture: bare stem between lip and
// crown, heads hidden behind others, heads standing alone, backs or daisy edges showing, lopsided weight, the biggest
// bloom dead centre, and an outline that strays from a soft dome.
function look(stems, az) {
  const heads = stems.filter((s) => !s.item.kind), el = rad(15), v = [Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el)];
  const lip = heads[0].vase.profile.at(-1)[1] * Math.cos(el), mouth = heads[0].vase.profile.at(-1)[0];
  const discs = heads.map((s) => {
    const p = placement(s), w = headWide(s.item), up = headTall(s) / 2, q = [p.x + p.head.x * up, p.y + p.head.y * up, p.z + p.head.z * up];
    const deep = q[0] * Math.cos(az) + q[1] * Math.sin(az);
    return { s, r: w * 0.45, area: w * w, x: q[1] * Math.cos(az) - q[0] * Math.sin(az), y: q[2] * Math.cos(el) - deep * Math.sin(el), deep, f: p.head.x * v[0] + p.head.y * v[1] + p.head.z * v[2], seen: 0, all: 0 };
  });
  const total = discs.reduce((n, d) => n + d.area, 0), top = Math.max(...discs.map((d) => d.y + d.r)), wide = Math.max(mouth, ...discs.map((d) => Math.abs(d.x) + d.r));
  let bare = 0, cells = 0, ragged = 0, columns = 0;
  for (let x = -wide; x <= wide; x += 6) {
    let open = 0, edge = lip;
    for (let y = lip; y <= top; y += 6) {
      let near = null;
      for (const d of discs) if ((x - d.x) ** 2 + (y - d.y) ** 2 < d.r * d.r) { d.all++; if (!near || d.deep > near.deep) near = d; }
      if (near) { near.seen++; cells += open + 1; bare += open; open = 0; edge = y; } else open++;
    }
    ragged += Math.abs(edge - lip - (top - lip) * Math.sqrt(Math.max(0, 1 - (x / wide) ** 2))); columns++;
  }
  let cost = 3 * bare / (cells || 1) + 1.5 * ragged / columns / (top - lip) + Math.abs(discs.reduce((n, d) => n + d.area * d.x, 0)) / total / mouth;
  // A dome taller than it is wide reads as leggy.
  cost += 4 * Math.max(0, (top - lip) / (2 * wide) - LOW.tallest);
  const big = discs.reduce((a, b) => (b.area > a.area ? b : a));
  if (discs.length > 5) cost += 0.25 * Math.exp(-((big.x / 14) ** 2)) + 0.6 * Math.max(0, 0.75 - big.f);
  for (const d of discs) {
    const share = Math.sqrt(d.area / total / discs.length), gap = Math.min(...discs.filter((o) => o !== d).map((o) => Math.hypot(o.x - d.x, o.y - d.y) - o.r - d.r));
    if (discs.length > 1) cost += share * 1.5 * Math.min(1, Math.max(0, gap + 4) / 20);
    cost += share * Math.max(0, 0.4 - d.seen / (d.all || 1));
    if (d.seen > 0.15 * d.all) cost += share * (['rose', 'ranunculus', 'tulip', 'lavender'].includes(d.s.item.species) ? 2 * Math.max(0, 0.15 - d.f) : 4 * Math.max(0, 0.5 - d.f));
  }
  return -cost;
}
// Draw the settled heads in toward the bowl's mouth until they nearly touch, as a florist tightens a posy: inner
// heads first, each by small moves that touch nothing. A head far outside the others comes in furthest.
function gather(stems) {
  const heads = stems.filter((s) => s.spot), rim = heads[0]?.vase.profile.at(-1)[1], far = (p) => Math.hypot(p.x, p.y, p.z - rim);
  if (!heads.length) return;
  const placed = new Map(stems.map((s) => [s, world(s)])), reach = heads.map((s) => far(placed.get(s).p)), middle = [...reach].sort((a, b) => a - b)[reach.length >> 1];
  const goal = new Map(heads.map((s, i) => [s, Math.min(LOW.gather * reach[i], 1.15 * middle)]));
  for (let round = 0; round < 6; round++) {
    let moved = false;
    for (const s of [...heads].sort((a, b) => far(placed.get(a).p) - far(placed.get(b).p))) {
      const others = stems.filter((o) => o !== s).map((o) => placed.get(o)), from = { x: s.x, y: s.y, sx: s.sx, sy: s.sy, length: s.length };
      let best = far(placed.get(s).p), pick = null;
      if (best <= goal.get(s)) continue;
      const now = deepest(placed.get(s), others);
      for (const cut of [30, 15, 9, 3, 0]) for (const lean of [0.8, 0.9, 1]) for (const swing of [0, -4, 4]) {
        const length = from.length - cut;
        if ((length < 150 + s.lift && length !== 120 + s.lift) || slimPieces(length).some((n) => n < 30 || n > 120)) continue;
        // Lean about the mouth, so the stem keeps its place there; swing slides it round.
        const h = rim - VASE.floor, a = Math.hypot(from.x, from.y) || 1;
        Object.assign(s, { length, sx: from.sx * lean, sy: from.sy * lean, x: from.x + from.sx * h * (1 - lean) - swing * from.y / a, y: from.y + from.sy * h * (1 - lean) + swing * from.x / a });
        contain(s);
        const w = world(s), d = far(w.p);
        if (d < best - 0.5 && w.p.z > rim + 12 && deepest(w, others, Math.max(now, 0.02) + 1e-6) <= Math.max(now, 0.02)) { best = d; pick = { x: s.x, y: s.y, sx: s.sx, sy: s.sy, length, w }; }
      }
      Object.assign(s, from);
      if (pick) { const { w, ...pose } = pick; Object.assign(s, pose); placed.set(s, w); moved = true; }
    }
    if (!moved) break;
  }
  for (const s of heads) s.want = placed.get(s).p.z;
}
// A head left standing over its place in the dome comes down a little at a time while its neighbours make room.
function lowerHeads(stems) {
  const over = (s) => placement(s).z - s.want;
  for (const s of stems.filter((s) => s.spot).sort((a, b) => over(b) - over(a)).slice(0, 5)) for (let step = 0; step < 6 && over(s) > 6; step++) {
    const saved = stems.map((o) => ({ ...o })), before = worst(stems.map(world));
    let cut = Math.min(9, Math.ceil(over(s) / 3) * 3);
    while (cut && (s.length - cut < 150 + s.lift || slimPieces(s.length - cut).some((n) => n < 30 || n > 120))) cut -= 3;
    if (!cut) break;
    s.length -= cut;
    for (let pass = 0; pass < 14 && relax(stems); pass++);
    if (worst(stems.map(world)) > Math.max(0.05, before)) { saved.forEach((o, i) => Object.assign(stems[i], o)); break; }
  }
}
function trimLengths(stems) {
  const placed = stems.map(world);
  for (const { s, i } of stems.map((s, i) => ({s,i})).filter(({s}) => s.spot).sort((a,b) => placed[a.i].p.z-placed[b.i].p.z)) {
    const original = s.length; let best = { length: original, w: placed[i], cost: (placed[i].p.z-s.want)**2 };
    for (let cut = 3; cut <= 120 && original-cut >= 150 + (s.lift || 0); cut += 3) {
      s.length = original-cut;
      if (slimPieces(s.length).some((n) => n < 30 || n > 120)) continue;
      const w = world(s), cost = (w.p.z-s.want)**2;
      if (cost >= best.cost || vaseContact(w.B) || placed.some((o,j) => i!==j && contact(w.B,o.B))) continue;
      best = {length:s.length,w,cost};
    }
    s.length = best.length; placed[i] = best.w;
  }
}

// Shared constraints let the routed-dome packer use the same printed-body checks as the loose baseline.
export { placement as poseStem, contain as containStem, world as stemWorld, contact as deepestContact, addFillers as fitFillers };

export { neckGaps as freeNeckGaps };

export {relax as relaxStems};
