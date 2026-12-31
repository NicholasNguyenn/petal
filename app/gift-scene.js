import * as THREE from 'three';
import { createElasticOrbit } from './elastic.js';
import { createGiftWrap } from './gift-wrap.js';
import { paperEnvelope } from './paper-clearance.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildFlower, buildFiller, oakTexture } from './garden.js';
import { COLORS } from './model.js';
import { shorten } from './gift-data.js';
import { arrival, unwrap, bloom, petalFall, tease, smooth, ARRIVAL, OPENING } from './gift-timeline.js';

// The paper tag on the parcel's ribbon, lettered with the same marker as Petal's own tag.
function giftTag(name) {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d'); canvas.width = 640; canvas.height = 380;
  c.fillStyle = '#fff9ec'; c.beginPath(); c.moveTo(70, 0); c.lineTo(570, 0); c.lineTo(640, 80); c.lineTo(640, 380); c.lineTo(0, 380); c.lineTo(0, 80); c.closePath(); c.fill();
  c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(320, 48, 17, 0, Math.PI * 2); c.fill(); c.globalCompositeOperation = 'source-over';
  c.strokeStyle = '#d9c9a4'; c.lineWidth = 7; c.beginPath(); c.arc(320, 48, 25, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#17211d'; c.textAlign = 'center';
  const marker = size => { c.font = `400 ${size}px "Permanent Marker", "Segoe Print", cursive`; };
  if (name) {
    marker(62); c.fillText('for', 320, 152);
    const wide = text => c.measureText(text).width; let size = 128, lines = [name]; marker(80);
    if (wide(name) > 560 && name.includes(' ')) {   // a long name takes two lines, broken where they come out most even
      const words = name.split(/\s+/), split = i => [words.slice(0, i).join(' '), words.slice(i).join(' ')], longest = pair => Math.max(...pair.map(wide));
      lines = words.slice(1).map((_, i) => split(i + 1)).sort((a, b) => longest(a) - longest(b))[0]; size = 92;
    }
    marker(size); while (Math.max(...lines.map(wide)) > 560 && size > 54) marker(size -= 4);
    lines.forEach((line, i) => c.fillText(shorten(line, text => wide(text) <= 560), 320, lines.length > 1 ? 246 + i * 92 : 292));
  } else { marker(116); c.fillText('for you', 320, 252); }
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(58, 34.5), new THREE.MeshStandardMaterial({ map, alphaTest: .5, roughness: .9, envMapIntensity: .5, side: THREE.DoubleSide }));
  paper.position.y = -21; const tag = new THREE.Group(); tag.add(paper); return tag;
}
// A loose petal: a small cupped oval.
function petalShape() {
  const g = new THREE.CircleGeometry(5, 18), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i) * 1.25; a.setXYZ(i, x * (1 - .012 * y), y, .06 * x * x + .035 * y * y - 1); }
  g.computeVertexNormals(); return g;
}

// Merge static meshes by material within each stem: the same real flowers, with far fewer draw calls.
function flatten(source, materialCache, floorUniform, sway, index) {
  source.updateMatrixWorld(true);
  const buckets = new Map();
  source.traverse(o => {
    if (!o.isMesh) return;
    const material = o.material;
    if (!materialCache.has(material.uuid)) {
      const m = material.clone();
      m.onBeforeCompile = shader => {
        shader.uniforms.giftFloor = floorUniform;
        shader.uniforms.giftSwayTime = sway.time; shader.uniforms.giftSwayAmount = sway.amount;
        shader.vertexShader = 'attribute float giftPhase; uniform float giftFloor, giftSwayTime, giftSwayAmount;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
if(giftSwayAmount>0.0){
  float flex=pow(clamp(((modelMatrix*vec4(transformed,1.0)).y-giftFloor)/230.0,0.0,1.0),2.0);
  float breeze=.65*sin(giftSwayTime*.73)+.35*sin(giftSwayTime*.41+1.7);
  float own=sin(giftSwayTime*(.76+.12*sin(giftPhase))+giftPhase);
  transformed.x+=giftSwayAmount*flex*(.55*breeze+.65*own);
  transformed.y+=giftSwayAmount*flex*(.3*sin(giftSwayTime*.52+giftPhase*.83)+.2*breeze);
}`);
      };
      m.customProgramCacheKey = () => 'petal-gift-sway-v3'; materialCache.set(material.uuid, m);
    }
    if (!buckets.has(material.uuid)) buckets.set(material.uuid, []);
    // Petals carry their shading as vertex colours; without them the material multiplies to near black.
    const kept = material.vertexColors ? ['position', 'normal', 'color'] : ['position', 'normal'];
    for (let i = 0; i < (o.isInstancedMesh ? o.count : 1); i++) {
      const geometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const key of Object.keys(geometry.attributes)) if (!kept.includes(key)) geometry.deleteAttribute(key);
      const count = geometry.attributes.position.count;
      if (material.vertexColors && !geometry.attributes.color) geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
      geometry.setAttribute('giftPhase', new THREE.BufferAttribute(new Float32Array(count).fill(index * 2.3999632297), 1));
      let matrix = o.matrixWorld;
      if (o.isInstancedMesh) { const instance = new THREE.Matrix4(); o.getMatrixAt(i, instance); matrix = matrix.clone().multiply(instance); }
      geometry.applyMatrix4(matrix); buckets.get(material.uuid).push(geometry);
    }
  });
  const group = new THREE.Group();
  for (const [key, geometries] of buckets) {
    const merged = mergeGeometries(geometries); if (!merged) throw new Error('The flowers could not be prepared.');
    const mesh = new THREE.Mesh(merged, materialCache.get(key)); mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh); geometries.forEach(g => g.dispose());
  }
  source.traverse(o => { if (o.userData.disposable) o.geometry.dispose(); });
  return group;
}

const TABLE = -48;   // the tabletop's height; the gift stands on it
export function createGiftScene(stage, gift, { control, onPhase, onReady, onNote }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7)); renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; stage.append(renderer.domElement);
  renderer.domElement.setAttribute('role', 'img'); renderer.domElement.setAttribute('aria-label', 'A wrapped bouquet on a table. It unwraps into your flowers.');
  const scene = new THREE.Scene(), hasNote = Boolean(gift.message.trim() || gift.from);
  const pmrem = new THREE.PMREMGenerator(renderer), environment = pmrem.fromScene(new RoomEnvironment(renderer), .04); scene.environment = environment.texture; pmrem.dispose();
  // The stall's daylight, from the same side as the window light on the wall behind (receive.css).
  scene.add(new THREE.HemisphereLight('#f8faf2', '#c2b08c', .62));
  const key = new THREE.DirectionalLight('#fff4e0', 1.7); key.position.set(-210, 330, 230); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 1100 }); key.shadow.bias = -.0004; key.shadow.normalBias = .7; key.shadow.radius = 5;
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(36, 1, 5, 10000);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = createElasticOrbit(camera, renderer.domElement, { reduced: () => motion.matches });
  const oak = oakTexture(); oak.repeat.set(.5, .5); oak.offset.set(.25, .25);
  const tabletop = new THREE.Mesh(new THREE.CircleGeometry(640, 128), new THREE.MeshStandardMaterial({ map: oak, roughness: .95, envMapIntensity: .35 }));
  tabletop.rotation.x = -Math.PI / 2; tabletop.position.y = TABLE; tabletop.receiveShadow = true; scene.add(tabletop);

  const parcel = new THREE.Group(), model = new THREE.Group(); parcel.position.y = TABLE; model.rotation.x = -Math.PI / 2; parcel.add(model); parcel.visible = false; scene.add(parcel);
  const materialCache = new Map(), stems = [], petals = [], floorUniform = { value: TABLE }, sway = { time: { value: 0 }, amount: { value: 0 } };
  let wrapper = null, base = 0;

  let phase = 'loading', started = 0, opened = null, arrivedAt = 0, ready = false, noteShown = false, queuedSkip = false, hover = 0, cardHover = false, invitationHover = false, tiltX = 0, tiltY = 0, aimX = 0, aimY = 0, lastPointer = null, screenBounds = null, approach = 0, loosened = 0;
  let width = 1, height = 1, mobile = false, currentFrame = 0;
  const screenPoint = new THREE.Vector3();
  const setPhase = next => { if (phase !== next) { phase = next; onPhase(next); } };
  // `open` runs from the parcel, close and centred, to the bouquet with room beside (or on a phone, below) for the note.
  function cameraFrame(open = currentFrame, reset = false) {
    const distance = mobile ? 850 : 610;
    if (reset) { camera.position.set(0, mobile ? 220 : 175, distance); controls.target.set(0, mobile ? 75 : 65, 0); camera.lookAt(controls.target); controls.sync(); controls.update(); }
    camera.zoom = (mobile ? 1.08 : 1.12) - (mobile ? .08 : .12) * open;
    camera.setViewOffset(width, height, mobile || !hasNote ? 0 : width * .13 * open, mobile ? (hasNote ? 130 : 45) * open : 0, width, height); camera.updateProjectionMatrix();
  }
  const resize = () => { width = stage.clientWidth; height = stage.clientHeight; mobile = width <= 900; renderer.setSize(width, height); camera.aspect = width / Math.max(1, height); cameraFrame(currentFrame, true); };
  new ResizeObserver(resize).observe(stage); resize();

  // Everything the unwrapping moves, posed for t seconds after the tap (0 is the closed parcel, OPENING the finished bouquet).
  let odd = false;
  function pose(t) {
    const u = unwrap(t), { tie, tieHome, tag, cord, drop, loop, loops, shape } = wrapper.userData;
    shape(u.closed - loosened * u.closed, u.flared + loosened * u.closed);
    loops.scale.set(Math.max(.02, u.bow), Math.max(.02, u.bow), 1); loops.visible = u.bow > .02; loop.visible = u.bow > .02;
    // The undone ribbon drops in front, tag up, so it still says whose flowers these are.
    const side = mobile ? -52 : -104, front = mobile ? 92 : 104;
    tie.position.set(side * u.slide, 1.2 + (tieHome.y - 1.2) * (1 - u.fall), tieHome.z + (front - tieHome.z) * u.slide);
    tie.rotation.set(-Math.PI / 2 * u.slide, 0, .34 * u.slide); const hang = 1 - u.slide; tag.position.set(0, drop.y * hang - 2 * u.slide, drop.z * hang + .4); cord.scale.setScalar(Math.max(.02, hang));
    model.visible = t > .45;   // nothing to draw while the paper is shut
    for (const { group, reach } of stems) {
      const b = bloom(t, reach); group.scale.set(b.scale * b.spread, b.scale * b.spread, b.scale); group.position.z = base * (1 - b.scale); group.rotation.z = -b.turn;
    }
    for (const p of petals) {
      const f = petalFall(t, p.delay); p.mesh.visible = f.visible; if (!f.visible) continue;
      p.mesh.position.set(p.x + (p.toX - p.x) * f.drift + f.rock * 15, p.y + (1.2 - p.y) * f.down, p.z + (p.toZ - p.z) * f.drift);
      p.mesh.rotation.set(-Math.PI / 2 + f.rock * .8 + p.lie * f.down, f.rock * .7 + p.lie * .6 * f.down, p.spin + f.down * 2.4);
    }
    if (t >= OPENING || (odd = !odd)) renderer.shadowMap.needsUpdate = true;   // shadows are redrawn only while something is posed, every other frame
    return u;
  }
  function open(skip = false) {
    if (!ready) { if (skip) queuedSkip = true; return; }
    if (phase === 'opening' || phase === 'open') { if (skip) finishOpen(); return; }
    if (!skip && phase !== 'waiting') return;
    cardHover = invitationHover = false; renderer.domElement.style.cursor = 'default';
    opened = performance.now(); noteShown = false; setPhase('opening'); controls.enabled = false;
    if (skip || motion.matches) finishOpen();
  }
  function finishOpen() {
    if (!ready) { queuedSkip = true; return; }
    opened = performance.now() - OPENING * 1000; currentFrame = 1; loosened = 0;
    parcel.position.y = TABLE; parcel.scale.setScalar(1); parcel.rotation.set(0, 0, 0); pose(OPENING);
    cameraFrame(1); controls.enabled = true; if (!noteShown) { noteShown = true; onNote(); } setPhase('open');
  }
  function replay() {
    started = performance.now(); opened = null; arrivedAt = 0; noteShown = false; queuedSkip = false; currentFrame = 0;
    hover = approach = loosened = tiltX = tiltY = aimX = aimY = 0; cardHover = invitationHover = false; renderer.domElement.style.cursor = 'default';
    controls.enabled = false; pose(0); cameraFrame(0, true); setPhase(motion.matches ? 'waiting' : 'arrival');
  }
  function attachBouquet(flowers, placed) {
    const fillers = placed.fillers || [], heads = flowers.map(f => placed.at.get(f.id)), far = Math.max(1, ...heads.map(p => Math.hypot(p.x, p.y)));
    const add = (source, p, i) => { const group = flatten(source, materialCache, floorUniform, sway, i); stems.push({ group, reach: Math.hypot(p.x, p.y) / far }); model.add(group); };
    flowers.forEach((f, i) => add(buildFlower(f, placed.at.get(f.id), i), heads[i], i));
    fillers.forEach((p, i) => add(buildFiller(p, i), p, flowers.length + i));
    parcel.rotation.set(0, 0, 0); parcel.position.set(0, 0, 0); model.updateMatrixWorld(true); parcel.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model), size = bounds.getSize(new THREE.Vector3());
    // Crop the vase-bound portion in this presentation only, so the paper holds the flowers and not a length of stem.
    const modelFloor = bounds.min.y, lowestBloom = Math.min(...heads.map(p => p.z)), foot = 30, waist = 25;
    const trim = Math.max(0, Math.min((placed.vase?.profile.at(-1)[1] ?? lowestBloom * .7) - 50, lowestBloom - modelFloor - 48, size.y * .55));
    base = modelFloor + trim;
    const scale = Math.min(1.1, 208 / (size.y - trim), 205 / size.x); model.scale.setScalar(scale); model.position.y = foot - base * scale;
    const gatherHeight = Math.max(30, Math.min(94, (size.y - trim) * scale * .42)), wrapHeight = Math.min(gatherHeight * 1.65 + 30, Math.max(65, (lowestBloom - base) * scale + 22)) + 20;
    // Gather only the presentation's cropped stem ends into the paper's tied waist.
    // The upper flowers and all printable geometry keep their original arrangement.
    const triangles = [], top = foot + (size.y - trim) * scale;
    model.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const h = (a.getZ(i) - base) * scale;
        if (h < 0) a.setZ(i, base);   // the cropped length folds away, so nothing hangs below the paper
        if (!placed.handTied && h < gatherHeight * 1.15) { const gather = .12 + .88 * smooth(Math.max(0, h) / (gatherHeight * 1.15)); a.setXY(i, a.getX(i) * gather, a.getY(i) * gather); }
        triangles.push(a.getX(i) * scale, a.getZ(i) * scale + model.position.y, -a.getY(i) * scale);
      }
      a.needsUpdate = true; o.geometry.computeBoundingSphere();
    });
    const clearance = paperEnvelope(triangles, wrapHeight * 1.5, 3, 2);
    wrapper = createGiftWrap(gift.wrap, { radius: Math.max(16, Math.min(66, size.x * scale * .31)), height: wrapHeight, waist, closedHeight: Math.max(130, top * .97), clearance, reach: size.x * scale * .56, tag: giftTag(gift.to.trim()) });
    parcel.add(wrapper);
    // A few petals in the bouquet's own colours, shaken loose as the paper opens.
    const shape = petalShape(), petalled = flowers.filter(f => f.species !== 'lavender');
    let seed = 23; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; petalled.length && i < 7; i++) {
      const flower = petalled[Math.floor(random() * petalled.length)], a = -.35 + (i + random() * .8) / 7 * (Math.PI + .7), from = size.x * scale * .42, to = 78 + random() * 74;
      const mesh = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ color: COLORS[flower.color] || '#e9a3c4', roughness: .7, envMapIntensity: .6, side: THREE.DoubleSide }));
      mesh.castShadow = mesh.receiveShadow = true; mesh.visible = false; parcel.add(mesh);
      petals.push({ mesh, delay: random() * 1.3, spin: random() * 6, lie: random() * .5 - .25, x: Math.cos(a) * from, z: Math.sin(a) * from, y: top * (.55 + random() * .25), toX: Math.cos(a) * to * (mobile ? .8 : 1.25), toZ: Math.sin(a) * to + 14 });
    }
    parcel.position.y = TABLE; parcel.visible = true; cameraFrame(0, true); pose(OPENING); renderer.compile(scene, camera); pose(0);
    // Draw once before the clock starts, so preparing the flowers never eats into the arrival.
    renderer.render(scene, camera);
    ready = true; started = performance.now(); setPhase(motion.matches ? 'waiting' : 'arrival'); onReady(); if (queuedSkip) open(true);
  }
  function positionControl() {
    control.hidden = phase !== 'waiting' || !ready;
    if (control.hidden) return;
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const [x, y, z] of [[-56, 60, 0], [56, 60, 0], [0, wrapper.userData.neck + 34, 0], [0, 0, 34]]) {
      screenPoint.set(x, TABLE + y, z).project(camera);
      const px = (screenPoint.x + 1) * width / 2, py = (1 - screenPoint.y) * height / 2;
      left = Math.min(left, px); right = Math.max(right, px); top = Math.min(top, py); bottom = Math.max(bottom, py);
    }
    screenBounds = { left, top, right, bottom };
    Object.assign(control.style, { left: `${left - 6}px`, top: `${top - 6}px`, width: `${Math.max(44, right - left + 12)}px`, height: `${Math.max(44, bottom - top + 12)}px` });
  }
  function updatePointer() {
    approach = 0; cardHover = false; aimX = aimY = 0;
    if (lastPointer && screenBounds && phase === 'waiting') {
      const box = stage.getBoundingClientRect(), x = lastPointer.x - box.left, y = lastPointer.y - box.top;
      const b = screenBounds, dx = Math.max(b.left - x, 0, x - b.right), dy = Math.max(b.top - y, 0, y - b.bottom);
      approach = 1 - smooth(Math.hypot(dx, dy) / 200); cardHover = dx === 0 && dy === 0;
      const influence = .25 + .75 * approach;
      aimX = Math.max(-1, Math.min(1, (x - (b.left + b.right) / 2) / Math.max(160, (b.right - b.left) * .6))) * influence;
      aimY = Math.max(-1, Math.min(1, (y - (b.top + b.bottom) / 2) / Math.max(160, (b.bottom - b.top) * .7))) * influence;
    }
    renderer.domElement.style.cursor = phase === 'open' ? controls.dragging ? 'grabbing' : 'grab' : 'default';
  }
  const onPointerMove = e => { lastPointer = e.pointerType === 'touch' ? null : { x: e.clientX, y: e.clientY }; };
  const onPointerLeave = e => { if (!e.relatedTarget) lastPointer = null; };
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerout', onPointerLeave);
  motion.addEventListener('change', () => { if (motion.matches) { if (phase === 'opening') finishOpen(); else if (phase === 'arrival') { started = performance.now() - ARRIVAL * 1000; setPhase('waiting'); } } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && phase === 'opening') finishOpen(); });
  let last = performance.now();
  renderer.setAnimationLoop(() => {
    const now = performance.now(), elapsed = (now - started) / 1000, dt = Math.min(.05, (now - last) / 1000), ease = rate => motion.matches ? 1 : 1 - Math.exp(-dt * rate); last = now;
    updatePointer();
    hover += ((phase === 'waiting' && !motion.matches ? invitationHover ? 1 : approach * .6 + (cardHover ? .4 : 0) : 0) - hover) * ease(5);
    tiltX += ((motion.matches ? 0 : aimX) - tiltX) * ease(4); tiltY += ((motion.matches ? 0 : aimY) - tiltY) * ease(4);
    if (phase === 'arrival') {
      const a = arrival(elapsed); parcel.position.y = TABLE + a.y; parcel.rotation.set(0, -a.turn, 0); parcel.scale.set(1 + a.press * .5, 1 - a.press, 1 + a.press * .5); renderer.shadowMap.needsUpdate = true;
      if (elapsed >= ARRIVAL) { arrivedAt = elapsed; setPhase('waiting'); }
    }
    if (phase === 'waiting') {
      // Leaning toward the pointer and slackening under it, as if it might come open by itself.
      const shake = motion.matches ? 0 : tease(elapsed - arrivedAt);
      parcel.position.y = TABLE; parcel.scale.setScalar(1); parcel.rotation.set(tiltY * .025, shake * .05, -tiltX * .035 + shake * .035);
      loosened = .16 * hover; pose(0);
    }
    const t = opened === null ? -1 : (now - opened) / 1000;
    sway.time.value = Math.max(0, t - OPENING);
    sway.amount.value = phase === 'open' && !motion.matches ? .85 * smooth(sway.time.value / 1.8) : 0;
    if (phase === 'opening') {
      const settle = ease(6); parcel.rotation.x *= 1 - settle; parcel.rotation.y *= 1 - settle; parcel.rotation.z *= 1 - settle; loosened *= 1 - settle;
      const u = pose(t); currentFrame = u.camera; cameraFrame(u.camera);
      if (u.note > .1 && !noteShown) { noteShown = true; onNote(); }
      if (t >= OPENING) finishOpen();
    }
    positionControl();
    if (phase === 'open') controls.update(dt);
    renderer.render(scene, camera);
  });
  return { open, replay, attachBouquet, finishOpen, peek: active => { invitationHover = active; }, stop: () => { renderer.setAnimationLoop(null); controls.enabled = false; controls.dispose(); control.hidden = true; window.removeEventListener('pointermove', onPointerMove); window.removeEventListener('pointerout', onPointerLeave); },
    // The bouquet on its table over a clear wall, square on, for the keepsake image.
    capture: () => {
      const view = { ...camera.view }; camera.clearViewOffset(); renderer.render(scene, camera);
      const image = renderer.domElement.toDataURL('image/png');
      if (view.enabled) camera.setViewOffset(view.fullWidth, view.fullHeight, view.offsetX, view.offsetY, view.width, view.height);
      return image;
    },
  };
}
