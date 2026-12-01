// The printable assembly guide, LEGO style: numbered panels, each with the parts to add and a 3D render of the
// build so far (new part in full colour, lifted above a ghost of where it seats; earlier parts faded). The renders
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
  await Promise.all(['800 64px', '700 24px', '500 26px'].map(f => document.fonts.load(`${f} Figtree`)));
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

  // Put a step's scene in root. Returns what to undo afterwards and each [lifted part, its ghost] for the arrows.
  function stage(step, thumb) {
    root.clear(); const undo = [], moves = [];
    // Lift a part off its seat by its own height plus a gap (or a set distance), leaving a ghost where it goes.
    const lift = (object, axis, gap, d) => {
      if (d === undefined) {
        root.updateMatrixWorld(true);
        const size = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3()), a = axis.clone().transformDirection(object.parent.matrixWorld);
        d = Math.abs(size.x * a.x) + Math.abs(size.y * a.y) + Math.abs(size.z * a.z) + gap;
      }
      const ghost = object.clone(); object.parent.add(ghost); paint([ghost], 'ghost', undo); undo.push(() => ghost.removeFromParent());
      const from = object.position.clone(); object.position.addScaledVector(axis, d); undo.push(() => object.position.copy(from));
      moves.push([object, ghost]);
    };
    if (step.view === 'bouquet') {
      const placed = step.kind === 'finish' ? order.builds.map((_, i) => i) : plan.steps.filter(s => s.kind === 'place' && s.number < step.number).flatMap(s => plan.groups[s.group].members);
      const now = step.kind === 'place' ? plan.groups[step.group].members : [];
      if (vase) root.add(vase);
      if (!thumb) for (const i of [...placed, ...now]) { const m = model(i); m.holder.position.set(0, 0, 0); m.holder.quaternion.identity(); root.add(m.holder); }
      if (step.kind === 'place') paint([...placed.map(i => model(i).holder), ...(vase ? [vase] : [])], 'faded', undo);
      for (const i of now) lift(model(i).g, model(i).dir, 0, 70);
      return { undo, moves, el: 16 };
    }
    const m = model(plan.groups[step.group].members[0]), steps = plan.groups[step.group].steps;
    root.add(m.holder);
    const adding = unitsOf(m, steps, step.add), show = new Set(thumb ? (step.kind === 'mount' ? adding : adding.slice(0, 1)) : [...unitsOf(m, steps, step.base), ...adding]);  // a callout shows one of each part
    for (const u of m.units) { u.visible = show.has(u); undo.push(() => { u.visible = true; }); }
    const top = m.head || adding[0];  // a mounted head, or a foliage spray
    if (step.view === 'head' || (thumb && step.kind === 'mount')) stand(m, top); else stand(m, m.frame);
    if (thumb) return { undo, moves, el: step.view === 'head' ? 34 : 24 };
    const base = unitsOf(m, steps, step.base);
    paint(base, 'faded', undo);
    if (!step.base.length) return { undo, moves, el: step.view === 'head' ? 34 : 20 };
    if (step.kind === 'mount') lift(top, UP.clone().applyQuaternion(top.quaternion), 18);
    else for (const u of adding) lift(u, UP, step.view === 'head' ? 10 : 14);
    // A stem step frames the new piece and the top of the one it joins; the rest of the stem runs off the panel.
    const frame = step.view === 'stem' ? moves.flat() : undefined;
    return { undo, moves, frame, below: frame ? 50 : 0, el: step.view === 'head' ? 34 : 20 };
  }
  function render(step, areas, thumb = false) {
    const s = stage(step, thumb), out = shot(areas, { el: s.el, pad: thumb ? 0.04 : 0.08, frame: s.frame, below: s.below });
    // One arrow for a set of identical pieces going on together; one per stem (up to three) going into the vase.
    out.arrows = s.moves.slice(0, step.kind === 'place' ? 3 : 1).map(([a, b]) => [out.beside(a), out.beside(b)]);
    s.undo.reverse().forEach(f => f()); root.clear();
    return out;
  }
  const thumbs = new Map();
  const thumb = step => {
    const key = step.kind === 'mount' && !step.parts.length ? `head|${step.group}` : `row|${step.parts[0].row}`;
    if (!thumbs.has(key)) thumbs.set(key, render(step, [[150, 190]], true));
    return thumbs.get(key);
  };

  // Lay out: a cover, the steps four to a page, and the finished bouquet on its own page.
  const steps = plan.steps.filter(s => s.kind !== 'finish'), finish = plan.steps.at(-1), pages = [];
  for (let i = 0; i < steps.length; i += 4) pages.push(steps.slice(i, i + 4));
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
  const text = (ctx, words, x, y, width, size = 26, weight = 500, max = 3) => { ctx.font = font(weight, size); wrap(ctx, words, width).slice(0, max).forEach((l, k) => ctx.fillText(l, x, y + k * size * 1.3)); };

  function panel(ctx, step, x, y, w, h) {
    const g = plan.groups[step.group];
    ctx.strokeStyle = INK; ctx.lineWidth = 2; rounded(ctx, x, y, w, h, 14); ctx.stroke();
    // The render goes beside or below the parts callout (whichever shows it larger), or fills a panel without one.
    const parts = step.parts.length ? step.parts : step.kind === 'mount' ? [{ qty: 1, caption: 'head' }] : [];
    const full = { x: x + 14, y: y + 88, w: w - 28, h: h - 88 - 112 }, areas = parts.length
      ? [{ ...full, x: x + 200, w: w - 214 }, { ...full, y: y + 350, h: full.h - 262 }] : [full];
    const view = render(step, areas.map(a => [a.w, a.h])), area = areas[view.area];
    ctx.drawImage(view.image, area.x, area.y, area.w, area.h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (const [from, to] of view.arrows) arrow(ctx, { x: area.x + from.x, y: area.y + from.y }, { x: area.x + to.x, y: area.y + to.y });
    ctx.restore();
    ctx.fillStyle = INK; ctx.font = font(800, 64); ctx.fillText(String(step.number), x + 24, y + 74);
    // Which stem this is, and how many of it to build.
    const many = g.members.length > 1 && !['vase', 'place', 'finish'].includes(step.kind);
    ctx.textAlign = 'right'; ctx.font = font(700, 22); ctx.fillStyle = SOFT;
    if (step.kind !== 'finish') ctx.fillText(step.kind === 'vase' ? 'Vase' : g.label, x + w - 22 - (many ? 114 : 0), y + 48);
    if (many) { ctx.fillStyle = TAG; rounded(ctx, x + w - 124, y + 20, 102, 40, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = INK; ctx.font = font(800, 24); ctx.fillText(`Build ${g.members.length}`, x + w - 34, y + 48); }
    ctx.textAlign = 'left';
    // The parts callout: a picture of the part to add, and how many.
    if (parts.length) {
      const t = thumb(step), tw = 150, th = 190, bx = x + 22, by = y + 94;
      ctx.fillStyle = WELL; rounded(ctx, bx, by, tw + 20, th + 56, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.drawImage(t.image, bx + 10, by + 8, tw, th);
      ctx.fillStyle = INK; ctx.font = font(800, 28); ctx.fillText(`${parts[0].qty}x`, bx + 12, by + th + 42);
      ctx.fillStyle = SOFT; ctx.font = font(500, 20); ctx.textAlign = 'right'; ctx.fillText(parts[0].caption, bx + tw + 10, by + th + 40); ctx.textAlign = 'left';
    }
    ctx.fillStyle = EDGE; ctx.fillRect(x + 22, y + h - 112, w - 44, 1.5);
    ctx.fillStyle = INK; text(ctx, step.text, x + 24, y + h - 74, w - 48);
  }

  try {
    progress(`Drawing page 1 of ${total}…`);
    { const [c, ctx] = page(); chrome(ctx, 1, 'Assembly guide');
      const view = render(finish, [[W - 2 * M, 1080]]); ctx.drawImage(view.image, M, 160, W - 2 * M, 1080);
      const pieces = order.rows.reduce((n, r) => n + r.qty, 0);
      ctx.fillStyle = INK; text(ctx, `${order.builds.length} stems · ${plan.steps.length} steps · ${pieces} printed pieces`, M, 1310, W - 2 * M, 40, 800, 1);
      ctx.fillStyle = SOFT; text(ctx, `Build each head first, then its stem from the bottom up. Put the head on, then stand the stem ${vase ? 'in the vase' : 'in the bunch'}. A yellow “Build” tag means you make that many of the same stem. Print the joint test first and check the fit before you start.`, M, 1380, W - 2 * M, 28, 500, 5);
      await save(c); }
    for (const [n, list] of pages.entries()) {
      progress(`Drawing page ${n + 2} of ${total}…`); await tick();
      const [c, ctx] = page(); chrome(ctx, n + 2, 'Assembly guide');
      const pw = (W - 2 * M - 28) / 2, ph = (H - 82 - 24 - 152 - 28) / 2;
      list.forEach((step, k) => panel(ctx, step, M + (k % 2) * (pw + 28), 152 + Math.floor(k / 2) * (ph + 28), pw, ph));
      await save(c);
    }
    progress(`Drawing page ${total} of ${total}…`); await tick();
    { const [c, ctx] = page(); chrome(ctx, total, 'Done');
      panel(ctx, finish, M, 152, W - 2 * M, H - 82 - 24 - 152); await save(c); }
  } finally { studio3d.dispose(); for (const m of variants.values()) m.dispose(); variants.clear(); }
  return jpegPdf(out);
}
