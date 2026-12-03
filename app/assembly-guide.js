// The printable assembly guide, LEGO style: numbered panels, each with the parts to add and a 3D render of the
// build (each kind of head and of stem as a numbered exploded stack beside a list of every one to make; a handful
// of stems lifted over the vase). The renders
// use garden.js's own builders, so they show the printed geometry. Each A4 page is drawn on a canvas and saved
// as one JPEG page of a PDF (pdf.js). Browser only; the step list itself is assembly-steps.js.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildFlower, buildFiller, vase as vaseModel } from './garden.js';
import { assemblySteps } from './assembly-steps.js';
import { jpegPdf } from './pdf.js';
import { LOGO } from './print-guide.js';

const W = 1240, H = 1754, M = 64, S = 2;  // A4 at 150 dpi; renders at 2x, drawn down for clean edges
const PAPER = '#fff9ec', INK = '#17211d', SOFT = '#46544c', WELL = '#f3ead6', EDGE = '#eadfc6', TAG = '#ffd83d';
const font = (weight, size) => `${weight} ${size}px Figtree, system-ui, sans-serif`;
const tick = () => new Promise(r => setTimeout(r, 0));
const UP = new THREE.Vector3(0, 0, 1);

function studio() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight('#fffaf0', '#d8cbb2', 0.55));
  const key = new THREE.DirectionalLight('#fff2e2', 1.25); key.position.set(-0.8, 1.6, 1.1); scene.add(key);
  const rim = new THREE.DirectionalLight('#f4f0ff', 0.45); rim.position.set(1.2, 0.6, -1); scene.add(rim);
  const root = new THREE.Group(); root.rotation.x = -Math.PI / 2; scene.add(root);  // the builders work z-up
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 6000);
  const box = new THREE.Box3(), part = new THREE.Box3();
  // Render what's in root from a 3/4 view, framed to fill whichever of the areas ([w, h] each) shows it largest.
  // Returns the image, which area it chose, and a 3D → pixel projector.
  function shot(areas, { el = 20, az = 38, pad = 0.07, frame = [root], below = 0 } = {}) {
    root.updateMatrixWorld(true); box.makeEmpty();
    for (const f of frame) f.traverseVisible(o => { if (o.isMesh) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); box.union(part.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)); } });
    box.min.y -= below;  // show the top of the piece below, where the new one joins
    const center = box.getCenter(new THREE.Vector3()), e = THREE.MathUtils.degToRad(el), a = THREE.MathUtils.degToRad(az);
    camera.position.copy(center).add(new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(3000));
    camera.up.set(0, 1, 0); camera.lookAt(center); camera.updateMatrixWorld(true);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(camera.matrixWorldInverse);
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
    }
    let bw = (x1 - x0) * (1 + 2 * pad), bh = (y1 - y0) * (1 + 2 * pad);
    const scale = ([w, h]) => Math.min(w / bw, h / bh), area = areas.reduce((best, a, i) => scale(a) > scale(areas[best]) ? i : best, 0), [w, h] = areas[area];
    if (bw / bh < w / h) bw = bh * w / h; else bh = bw * h / w;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    Object.assign(camera, { left: cx - bw / 2, right: cx + bw / 2, top: cy + bh / 2, bottom: cy - bh / 2 }); camera.updateProjectionMatrix();
    renderer.setSize(w * S, h * S, false); renderer.render(scene, camera);
    const image = document.createElement('canvas'); image.width = w * S; image.height = h * S; image.getContext('2d').drawImage(renderer.domElement, 0, 0);
    const project = v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * w, y: (1 - p.y) / 2 * h }; };
    // Where an arrow should run beside an object: just right of its outline, level with its middle.
    const beside = object => {
      const b = new THREE.Box3().setFromObject(object); let x = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let i = 0; i < 8; i++) { const p = project(new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)); x = Math.max(x, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      return { x: x + 18, y: (y0 + y1) / 2 };
    };
    return { image, project, beside, area };
  }
  return { root, shot, dispose: () => { pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss(); } };
}

// Faded and ghost versions of the builders' shared materials, swapped in for one render and then put back.
const variants = new Map();
function variant(material, kind) {
  const key = `${material.uuid}|${kind}`;
  if (!variants.has(key)) {
    const m = material.clone();
    if (kind === 'faded') { m.color.lerp(new THREE.Color(PAPER), 0.58); m.emissive?.copy(m.color); m.emissiveIntensity = 0.1; }
    else Object.assign(m, { transparent: true, opacity: 0.26, depthWrite: false });
    variants.set(key, m);
  }
  return variants.get(key);
}
function paint(objects, kind, undo) {
  for (const object of objects) object.traverse(o => {
    if (!o.isMesh) return;
    const original = o.material; o.material = variant(original, kind); undo.push(() => { o.material = original; });
  });
}

function wrap(ctx, text, width) {
  const lines = [];
  for (const word of text.split(' ')) { const line = lines.length ? `${lines.at(-1)} ${word}` : word; if (lines.length && ctx.measureText(line).width <= width) lines[lines.length - 1] = line; else lines.push(word); }
  return lines;
}
function rounded(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function arrow(ctx, from, to) {
  const a = Math.atan2(to.y - from.y, to.x - from.x), len = Math.hypot(to.x - from.x, to.y - from.y);
  if (len < 24) return;
  ctx.save(); ctx.strokeStyle = INK; ctx.fillStyle = TAG; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x - Math.cos(a) * 14, to.y - Math.sin(a) * 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(to.x, to.y);
  for (const s of [-1, 1]) ctx.lineTo(to.x - Math.cos(a + s * 0.45) * 26, to.y - Math.sin(a + s * 0.45) * 26);
  ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}

// assemblyGuidePdf({ flowers, order, poses }) → PDF bytes. order and poses are the export bundle's (main.js download).
export async function assemblyGuidePdf({ flowers, order, poses }, progress = () => {}) {
  const plan = assemblySteps({ flowers, builds: order.builds, rows: order.rows });
  await Promise.all(['800 52px', '700 20px', '500 20px'].map(f => document.fonts.load(`${f} Figtree`)));
  const logo = new Image(); logo.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`; await logo.decode();
  const studio3d = studio(), { root, shot } = studio3d, at = new Map(poses.at), models = [];
  const vase = order.rows.some(r => r.geometry?.piece === 'vase') && poses.vase ? vaseModel(poses.vase) : null;

  // One builder model per stem, in a holder that can stand it upright at the origin or leave it in the bouquet.
  const model = i => {
    if (models[i]) return models[i];
    const f = flowers[i], pose = f ? at.get(f.id) : poses.fillers[i - flowers.length];
    const g = f ? buildFlower(f, pose, i) : buildFiller(pose, i), holder = new THREE.Group(), units = [];
    holder.add(g); g.traverse(o => { if (o.userData.printed) units.push(o); });
    if (units.length < order.builds[i].steps.length) throw new Error(`Stem ${i + 1} has fewer printed pieces than steps.`);
    const frame = g.quaternion.w < 0.999999 || g.position.lengthSq() ? g : g.children[0];  // a thin filler is its own frame
    return (models[i] = { g, holder, units, frame, head: g.userData.head, dir: new THREE.Vector3(pose.dir.x, pose.dir.y, pose.dir.z) });
  };
  const stand = (m, object) => { object.updateMatrix(); new THREE.Matrix4().copy(object.matrix).invert().decompose(m.holder.position, m.holder.quaternion, m.holder.scale); };
  const unitsOf = (m, steps, list) => list.flatMap(i => i < steps.length - 1 ? [m.units[i]] : m.units.slice(steps.length - 1));
  const groupOf = step => plan.groups[step.group], modelOf = g => model(g.members[0]);
  const move = (object, axis, d, undo) => { const from = object.position.clone(); object.position.addScaledVector(axis, d); undo.push(() => object.position.copy(from)); };
  // A piece slides along the stem it sits on: its parent's axis, or its own when it hangs off the flower (a head, a spray).
  const axisOf = (m, u) => u.parent === m.g ? UP.clone().applyQuaternion(u.quaternion) : UP;

  // Put a scene in root. Returns what to undo, each [lifted, ghost] pair for arrows, and the pieces to number.
  // pic asks for a callout picture instead: { at } one printed part, { headOf } a finished head, { stem } a finished stem.
  function stage(step, pic) {
    root.clear(); const undo = [], moves = [], numbered = [];
    const solo = (m, show) => { root.add(m.holder); for (const u of m.units) { u.visible = show.has(u); undo.push(() => { u.visible = true; }); } };
    if (pic?.stem !== undefined) { const m = model(pic.stem); solo(m, new Set(m.units)); stand(m, m.frame); return { undo, moves, numbered, el: 18 }; }
    if (step.kind === 'heads' || step.kind === 'stem' || pic) {
      const g = pic?.headOf !== undefined ? plan.groups[plan.heads[pic.headOf].group] : groupOf(step), m = modelOf(g), s = g.steps;
      const top = g.top.length ? (m.head || unitsOf(m, s, g.top)[0]) : null;
      if (pic) {
        const units = pic.headOf !== undefined ? unitsOf(m, s, g.top) : unitsOf(m, s, [pic.at]).slice(0, 1);
        solo(m, new Set(units)); stand(m, pic.headOf !== undefined || g.top.includes(pic.at) ? top : m.frame);
        return { undo, moves, numbered, el: 26 };
      }
      if (step.kind === 'heads') {
        // The head's layers, upright, pulled apart along its axis just far enough that none overlaps the next.
        const layers = g.top.map(k => unitsOf(m, s, [k])[0]);
        solo(m, new Set(layers)); stand(m, top); root.updateMatrixWorld(true);
        let shift = 0, ceiling = -Infinity;
        for (const u of layers) { const b = new THREE.Box3().setFromObject(u); shift = Math.max(shift, ceiling + 14 - b.min.y); move(u, UP, shift, undo); ceiling = b.max.y + shift; numbered.push(u); }
        return { undo, moves, numbered, el: 30 };
      }
      // A whole stem, upright, as an exploded stack: each piece slid up its stem, the head last.
      const pieces = s.map((_, k) => k).filter(k => !g.top.includes(k)).map(k => unitsOf(m, s, [k]));
      if (top) pieces.push([top]);
      solo(m, new Set([...pieces.flat(), ...unitsOf(m, s, g.top)])); stand(m, m.frame); root.updateMatrixWorld(true);
      // Each joint opens by one gap along its own piece's axis, so the chain follows the bends instead of flying off.
      let carry = new THREE.Vector3();
      pieces.forEach((units, k) => {
        const q = units[0].parent.getWorldQuaternion(new THREE.Quaternion());
        if (k) carry.addScaledVector(axisOf(m, units[0]).clone().applyQuaternion(q), 26);
        const local = carry.clone().applyQuaternion(q.invert());
        for (const u of units) move(u, local, 1, undo);
        numbered.push(units[0]);
      });
      return { undo, moves, numbered, el: 18 };
    }
    // The bouquet: the vase, stems already in (faded), and this handful lifted over a ghost of where each goes.
    if (vase) root.add(vase);
    const before = plan.steps.filter(t => t.kind === 'place' && t.number < step.number).flatMap(t => t.stems);
    const placed = step.kind === 'finish' ? order.builds.map((_, i) => i) : before, now = step.kind === 'place' ? step.stems : [];
    for (const i of [...placed, ...now]) { const m = model(i); m.holder.position.set(0, 0, 0); m.holder.quaternion.identity(); m.holder.scale.set(1, 1, 1); root.add(m.holder); }
    if (step.kind === 'place') paint([...placed.map(i => model(i).holder), ...(vase ? [vase] : [])], 'faded', undo);
    for (const i of now) {
      const o = model(i).g, ghost = o.clone(); o.parent.add(ghost); paint([ghost], 'ghost', undo); undo.push(() => ghost.removeFromParent());
      move(o, model(i).dir, 70, undo); moves.push([o, ghost]);
    }
    return { undo, moves, numbered, el: 16 };
  }
  function render(step, areas, pic) {
    const s = stage(step, pic), out = shot(areas, { el: s.el, pad: pic ? 0.04 : 0.07 });
    out.arrows = s.moves.length > 3 ? [] : s.moves.map(([a, b]) => [out.beside(a), out.beside(b)]);
    out.bubbles = s.numbered.map(o => out.beside(o));
    s.undo.reverse().forEach(f => f()); root.clear();
    return out;
  }
  const pics = new Map();
  const picture = (key, step, pic) => { if (!pics.has(key)) pics.set(key, render(step, [[84, 112]], pic).image); return pics.get(key); };
  // The callout for a step: each part to add (or a finished head or stem), with how many.
  const callout = step => {
    const stem = (i, g = plan.groups.find(x => x.members.includes(i))) => ({ image: picture(`stem|${i}`, step, { stem: i }), qty: 1, title: g.tag ? `#${g.tag}` : '1x', caption: g.name.toLowerCase() });
    if (step.kind === 'place') return [...(step.vase ? [{ image: picture('vase', { kind: 'vase' }), qty: 1, caption: 'vase' }] : []), ...step.stems.map(i => stem(i))];
    if (step.kind === 'heads' && step.heads.length > 1) return step.heads.map(k => ({ image: picture(`head|${k}`, step, { headOf: k }), qty: plan.heads[k].count, caption: `head ${plan.heads[k].name}` }));
    if (step.kind === 'stem' && step.variants.length > 1) return step.variants.map(v => ({ ...stem(plan.groups[v.group].members[0]), qty: v.count, chips: v.chips, shown: v.group === step.group }));
    const gi = step.group;
    const items = (step.kind === 'stem' ? step.variants[0].parts : step.parts).map(p => ({ image: picture(`row|${p.row}`, { group: gi }, { at: p.at }), qty: p.qty, caption: p.caption }));
    if (step.kind === 'stem' && step.head !== undefined) items.push({ image: picture(`head|${step.head}`, step, { headOf: step.head }), qty: 1, caption: `head ${plan.heads[step.head].name}` });
    return items;
  };

  // Lay out: a cover, then the steps six to a page (3 × 2; a list or a placing step takes two or three cells), then
  // the finished bouquet.
  const steps = plan.steps.filter(s => s.kind !== 'finish'), finish = plan.steps.at(-1), pages = [[]];
  let row = 0, col = 0;
  for (const s of steps) {
    const many = s.kind === 'heads' ? s.heads.length : s.kind === 'stem' ? s.variants.length : 0;
    const span = s.kind === 'place' ? 2 : many > 1 ? (many > (s.kind === 'heads' ? 6 : 5) ? 3 : 2) : 1;
    if (col + span > 3) { if (col) pages.at(-1).at(-1).span += 3 - col; col = 0; row++; }  // stretch the last panel, no empty cell
    if (row > 1) { pages.push([]); row = 0; col = 0; }
    pages.at(-1).push({ step: s, row, col, span }); col += span;
  }
  const total = pages.length + 2, out = [];
  const page = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d'); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); return [c, ctx]; };
  const chrome = (ctx, n, title) => {
    ctx.drawImage(logo, M - 6, 34, 182, 70);
    ctx.fillStyle = INK; ctx.font = font(800, 36); ctx.fillText(title, M + 200, 84);
    ctx.fillRect(M, 128, W - 2 * M, 2); ctx.fillRect(M, H - 82, W - 2 * M, 1.5);
    ctx.fillStyle = SOFT; ctx.font = font(500, 20); ctx.fillText('Petal assembly guide · press each joint until it clicks', M, H - 48);
    ctx.textAlign = 'right'; ctx.fillText(`${n} / ${total}`, W - M, H - 48); ctx.textAlign = 'left';
  };
  const save = async c => { const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.86)); out.push({ jpeg: new Uint8Array(await blob.arrayBuffer()), width: W, height: H }); };
  const text = (ctx, words, x, y, width, size = 20, weight = 500, max = 4) => { ctx.font = font(weight, size); wrap(ctx, words, width).slice(0, max).forEach((l, k) => ctx.fillText(l, x, y + k * size * 1.3)); };
  const bubble = (ctx, p, n) => {
    ctx.fillStyle = TAG; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x + 6, p.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = font(800, 16); ctx.textAlign = 'center'; ctx.fillText(String(n), p.x + 6, p.y + 6); ctx.textAlign = 'left';
  };

  function panel(ctx, step, x, y, w, h) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2; rounded(ctx, x, y, w, h, 14); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = font(800, 52); ctx.fillText(String(step.number), x + 18, y + 60);
    // What this step builds, and how many of it.
    const names = step.kind === 'heads' ? step.heads.map(k => plan.heads[k].name) : [];
    const label = step.kind === 'heads' ? (names.length > 1 ? `Heads ${names[0]}–${names.at(-1)}` : `Head ${names[0]}`) : step.kind === 'stem' ? step.label : step.kind === 'place' ? 'Into the vase' : '';
    ctx.textAlign = 'right'; ctx.font = font(700, 19); ctx.fillStyle = SOFT; ctx.fillText(label, x + w - 18, y + 38);
    const times = step.kind === 'stem' ? (step.variants.length > 1 ? 1 : step.count) : step.times;
    if (times > 1) { ctx.fillStyle = TAG; rounded(ctx, x + w - 108, y + 50, 90, 32, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = INK; ctx.font = font(800, 19); ctx.fillText(`Build ${times}`, x + w - 26, y + 72); }
    ctx.textAlign = 'left';
    // Callouts: a wide heads step shows every variant in a grid beside one worked example; a stem list gives each stem
    // a row of its pieces beside one of them exploded; a one-cell step stacks its parts in a column beside the (tall)
    // stem; a placing step lines its stems up along the top.
    const items = step.kind === 'finish' ? [] : callout(step), cy = y + 84, tall = h - 84 - 128;
    const layout = step.kind === 'heads' && step.heads.length > 1 ? 'grid' : step.kind === 'stem' && step.variants.length > 1 ? 'list' : w < 500 && items.length ? 'column' : 'row';
    const tile = (it, ix, iy, tw, th, side) => {
      const iw = Math.min(tw, th * 84 / 112), ih = iw * 112 / 84;
      ctx.drawImage(it.image, ix + (side ? 0 : (tw - iw) / 2), iy, iw, ih);
      const tx = side ? ix + iw + 8 : ix, ty = side ? iy + ih / 2 - 4 : iy + ih + 18;
      ctx.fillStyle = INK; ctx.font = font(800, 18); ctx.fillText(it.title || `${it.qty}x`, tx, ty);
      ctx.fillStyle = SOFT; ctx.font = font(500, 14); ctx.fillText(it.caption, tx, ty + 17, side ? 150 - iw - 20 : tw);
    };
    const box = (bx, by, bw, bh) => { ctx.fillStyle = WELL; rounded(ctx, bx, by, bw, bh, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); };
    let area = { x: x + 14, y: y + 84, w: w - 28, h: tall };
    if (layout === 'grid') {
      const room = w - 400; let cw = 160, per = 1;  // as big as the grid can be and still fit
      for (; cw > 60; cw -= 4) { per = Math.floor((room - 16) / cw); if (Math.ceil(items.length / per) * cw * 1.45 <= tall) break; }
      const cell = cw * 1.45; box(x + 14, cy + 8, cw * Math.min(per, items.length) + 16, Math.ceil(items.length / per) * cell);
      items.forEach((it, k) => tile(it, x + 22 + (k % per) * cw, cy + 14 + Math.floor(k / per) * cell, cw - 8, cell - 44));
      area = { x: x + w - 380, y: y + 84, w: 366, h: tall };
    } else if (layout === 'list') {
      // One row per stem: its picture, its number and how many, then its pieces left to right as numbered chips
      // (the numbers match the bubbles on the pictured stem, whose number is yellow).
      // A short list gets bigger pictures of its stems, so their shapes are easy to tell apart.
      const right = Math.round(Math.min(280, w * 0.34)), room = w - 28 - right - 10, chipH = 30, gap = 6;
      const th = Math.max(44, Math.min(120, (tall - 16) / items.length - 14)), tw = th * 84 / 112, left = tw + 72;
      ctx.font = font(700, 15);
      const flows = items.map(it => {
        let cx = 0, line = 0; const chips = [];
        it.chips.forEach((c, k) => { const cw = ctx.measureText(c).width + 42; if (cx && cx + cw > room - left - 16) { cx = 0; line++; } chips.push({ c, k, x: cx, line, w: cw }); cx += cw + gap; });
        return { chips, h: Math.max(th + 14, (line + 1) * (chipH + gap) + 16) };
      });
      const fit = Math.min(1, (tall - 16) / flows.reduce((n, f) => n + f.h, 0));
      box(x + 14, cy + 8, room, flows.reduce((n, f) => n + f.h, 0) * fit + 8);
      let ry = cy + 12;
      items.forEach((it, k) => {
        const rh = flows[k].h * fit, mid = ry + rh / 2, ih = Math.min(rh - 8, th), iw = ih * 84 / 112, tx = x + 34 + tw;
        if (k) { ctx.fillStyle = EDGE; ctx.fillRect(x + 24, ry, room - 20, 1.5); }
        ctx.drawImage(it.image, x + 24 + (tw - iw) / 2, mid - ih / 2, iw, ih);
        if (it.shown) { ctx.fillStyle = TAG; rounded(ctx, tx - 6, mid - 27, 50, 26, 6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); }
        ctx.fillStyle = INK; ctx.font = font(800, 19); ctx.fillText(it.title, tx, mid - 7);
        ctx.fillStyle = SOFT; ctx.font = font(700, 15); ctx.fillText(`${it.qty}x`, tx, mid + 16);
        const lines = flows[k].chips.at(-1).line + 1, top = mid - (lines * (chipH + gap) - gap) / 2;
        for (const c of flows[k].chips) {
          const px = x + 14 + left + c.x, py = top + c.line * (chipH + gap);
          ctx.fillStyle = PAPER; rounded(ctx, px, py, c.w, chipH, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
          ctx.fillStyle = TAG; ctx.beginPath(); ctx.arc(px + 15, py + chipH / 2, 10, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
          ctx.fillStyle = INK; ctx.font = font(800, 13); ctx.textAlign = 'center'; ctx.fillText(String(c.k + 1), px + 15, py + chipH / 2 + 5); ctx.textAlign = 'left';
          ctx.font = font(700, 15); ctx.fillText(c.c, px + 31, py + chipH / 2 + 5);
        }
        ry += rh;
      });
      area = { x: x + w - 14 - right, y: y + 84, w: right, h: tall };
    } else if (layout === 'column') {
      const cell = Math.min(96, (tall - 16) / items.length); box(x + 14, cy + 8, 150, cell * items.length + 12);
      items.forEach((it, k) => tile(it, x + 22, cy + 14 + k * cell, 60, cell - 8, true));
      area = { x: x + 172, y: y + 84, w: w - 186, h: tall };
    } else if (items.length) {
      const cw = Math.min(104, (w - 44) / items.length); box(x + 14, cy + 8, cw * items.length + 16, 150);
      items.forEach((it, k) => tile(it, x + 22 + k * cw, cy + 14, cw - 8, 106));
      area = { x: x + 14, y: cy + 166, w: w - 28, h: y + h - 128 - cy - 166 };
    }
    // The build picture fills the rest; pieces to press together carry numbered bubbles, moves carry arrows.
    const view = render(step, [[area.w, area.h]]);
    ctx.drawImage(view.image, area.x, area.y, area.w, area.h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (const [from, to] of view.arrows) arrow(ctx, { x: area.x + from.x, y: area.y + from.y }, { x: area.x + to.x, y: area.y + to.y });
    // Bubbles stay inside the picture, even beside a part that reaches its edge.
    const inside = p => ({ x: Math.min(Math.max(area.x + p.x, area.x + 4), area.x + area.w - 24), y: Math.min(Math.max(area.y + p.y, area.y + 16), area.y + area.h - 16) });
    if (view.bubbles.length > 1) view.bubbles.forEach((p, k) => bubble(ctx, inside(p), k + 1));
    ctx.restore();
    ctx.fillStyle = EDGE; ctx.fillRect(x + 18, y + h - 122, w - 36, 1.5);
    ctx.fillStyle = INK; text(ctx, step.text, x + 18, y + h - 94, w - 36);
  }

  try {
    progress(`Drawing page 1 of ${total}…`);
    { const [c, ctx] = page(); chrome(ctx, 1, 'Assembly guide');
      const view = render(finish, [[W - 2 * M, 1080]]); ctx.drawImage(view.image, M, 160, W - 2 * M, 1080);
      const pieces = order.rows.reduce((n, r) => n + r.qty, 0);
      ctx.fillStyle = INK; text(ctx, `${order.builds.length} stems · ${plan.steps.length} steps · ${pieces} printed pieces`, M, 1310, W - 2 * M, 40, 800, 1);
      ctx.fillStyle = SOFT; text(ctx, `Build the heads first, then the stems: each row of a list is one stem, numbered #1, #2… with its pieces in order, head last. Then stand them ${vase ? 'in the vase' : 'in the bunch'} a handful at a time, by their numbers. A yellow “Build” tag means you make that many of the same thing. Print the joint test first and check the fit before you start.`, M, 1380, W - 2 * M, 28, 500, 5);
      await save(c); }
    const cw = (W - 2 * M - 40) / 3, ch = (H - 82 - 24 - 152 - 24) / 2;
    for (const [n, list] of pages.entries()) {
      progress(`Drawing page ${n + 2} of ${total}…`); await tick();
      const [c, ctx] = page(); chrome(ctx, n + 2, 'Assembly guide');
      for (const p of list) panel(ctx, p.step, M + p.col * (cw + 20), 152 + p.row * (ch + 24), cw * p.span + 20 * (p.span - 1), ch);
      await save(c);
    }
    progress(`Drawing page ${total} of ${total}…`); await tick();
    { const [c, ctx] = page(); chrome(ctx, total, 'Done');
      panel(ctx, finish, M, 152, W - 2 * M, H - 82 - 24 - 152); await save(c); }
  } finally { studio3d.dispose(); for (const m of variants.values()) m.dispose(); variants.clear(); }
  return jpegPdf(out);
}
