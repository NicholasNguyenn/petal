import * as THREE from 'three';
import { createElasticOrbit } from './elastic.js';
import { createGiftWrap, FOLDED_IN } from './gift-wrap.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildHead, sprigGeo, oakTexture } from './garden.js';
import { COLORS } from './model.js';
import { posy, gaps, mixed, tuck, brim } from './posy.js';
import { shorten } from './gift-data.js';
import { arrival, unwrap, bloom, petalFall, stir, smooth, ARRIVAL, OPENING, LANDING, UNWRAP_AT } from './gift-timeline.js';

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
// A loose petal: broad and notched at the tip, narrow at the base, curled up at its edges.
function petalShape() {
  const g = new THREE.PlaneGeometry(2, 1, 10, 12), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i), v = a.getY(i) + .5, wide = 6.4 * Math.pow(Math.sin(Math.PI * Math.min(.94, .06 + .8 * v)), .8), y = 13 * v * (1 - .07 * Math.exp(-u * u * 9) * v) - 6.5;
    a.setXYZ(i, u * wide, y - 1.3 * u * u * v, 2.6 * u * u + 3.2 * (v - .45) ** 2 + .35 * Math.sin(u * 7) * v - 1);
  }
  g.computeVertexNormals(); return g;
}
// Florist's greenery: a folded, arching leaf from its base at the origin along +z, one unit long.
function leafShape() {
  const g = new THREE.PlaneGeometry(2, 1, 6, 10), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i), v = a.getY(i) + .5, wide = .21 * Math.pow(Math.sin(Math.PI * Math.pow(v, .8)), .75) + .008;
    a.setXYZ(i, .22 * v * v + .06 * Math.abs(u) * Math.sin(Math.PI * v), u * wide, v - .06 * v * v);
  }
  g.computeVertexNormals(); return g;
}
// The same baby's breath the print kit makes: a green branch with its white puffs on.
function sprayShape() {
  const { branch, puff, seats } = sprigGeo(), leaf = new THREE.Color('#6b8f58');
  return mergeGeometries([[branch.clone(), leaf.r, leaf.g, leaf.b], ...seats.map(seat => [puff.clone().applyMatrix4(seat), .97, .97, .97])].map(([g, ...tint]) => {
    g.deleteAttribute('uv');
    return g.setAttribute('color', new THREE.BufferAttribute(Float32Array.from({ length: g.attributes.position.count * 3 }, (_, i) => tint[i % 3]), 3));
  }));
}
// One flower head as a single mesh with its colours baked in, so every flower of a kind shares it.
const headKind = f => [f.species, f.stage, f.form, f.mm, f.width, f.color, f.heart].join();
function headShape(f) {
  const source = buildHead(f), parts = []; source.updateMatrixWorld(true);
  source.traverse(o => {
    if (!o.isMesh) return;
    const g = o.geometry.clone(), tint = o.material.color, n = g.attributes.position.count, shade = g.attributes.color, color = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const k = shade ? shade.getX(i) : 1; color[i * 3] = tint.r * k; color[i * 3 + 1] = tint.g * k; color[i * 3 + 2] = tint.b * k; }
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    g.setAttribute('color', new THREE.BufferAttribute(color, 3)); parts.push(g.applyMatrix4(o.matrixWorld));
    if (o.userData.disposable) o.geometry.dispose();
  });
  const shape = mergeGeometries(parts); if (!shape) throw new Error('The flowers could not be prepared.');
  parts.forEach(g => g.dispose()); shape.computeBoundingBox();
  // How wide the head is at each height, for fitting neighbours and paper round it.
  const { min, max } = shape.boundingBox, slices = 7, wide = new Float32Array(slices), a = shape.attributes.position;
  for (let i = 0; i < a.count; i++) { const k = Math.min(slices - 1, Math.floor((a.getZ(i) - min.z) / (max.z - min.z) * slices)); wide[k] = Math.max(wide[k], Math.hypot(a.getX(i), a.getY(i))); }
  return { shape, low: min.z, h: max.z, wide, r: Math.max(...wide) };
}

const TURN = Math.PI * 2;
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
  const items = [], petals = [];   // items: what the tie holds, each {holder, home, axis, lean, reach}, moved as rigid pieces
  // The dark where the gift meets the table, which a shadow map is too coarse to draw. It fades as the parcel lifts.
  const smudge = document.createElement('canvas'); smudge.width = smudge.height = 128;
  { const c = smudge.getContext('2d'), g = c.createRadialGradient(64, 64, 14, 64, 64, 64); g.addColorStop(0, 'rgb(58 36 14 / .75)'); g.addColorStop(.45, 'rgb(58 36 14 / .42)'); g.addColorStop(1, 'rgb(58 36 14 / 0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(smudge), transparent: true, depthWrite: false, toneMapped: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = TABLE + .15; contact.visible = false; scene.add(contact);
  let wrapper = null, batches = [], foot = 0;

  let phase = 'loading', started = 0, opened = null, ready = false, noteShown = false, queuedSkip = false, hover = 0, cardHover = false, invitationHover = false, tiltX = 0, tiltY = 0, aimX = 0, aimY = 0, lastPointer = null, screenBounds = null, approach = 0;
  let width = 1, height = 1, mobile = false, currentFrame = 0;
  const screenPoint = new THREE.Vector3();
  const setPhase = next => { if (phase !== next) { phase = next; onPhase(next); } };
  // `open` runs from the parcel, close and centred, to the bouquet with room beside (or on a phone, below) for the note.
  function cameraFrame(open = currentFrame, reset = false) {
    const distance = mobile ? 850 : 610;
    if (reset) { camera.position.set(0, mobile ? 290 : 230, distance); controls.target.set(0, mobile ? 75 : 65, 0); camera.lookAt(controls.target); controls.sync(); controls.update(); }
    camera.zoom = (mobile ? 1.08 : 1.12) - (mobile ? .08 : .12) * open;
    camera.setViewOffset(width, height, mobile || !hasNote ? 0 : width * .13 * open, mobile ? (hasNote ? 130 : 45) * open : 0, width, height); camera.updateProjectionMatrix();
  }
  const resize = () => { width = stage.clientWidth; height = stage.clientHeight; mobile = width <= 900; renderer.setSize(width, height); camera.aspect = width / Math.max(1, height); cameraFrame(currentFrame, true); };
  new ResizeObserver(resize).observe(stage); resize();

  // Every piece turns and grows about the tie as one rigid thing, so a flower keeps its shape however it moves.
  const placed = new THREE.Matrix4(), turned = new THREE.Quaternion(), grown = new THREE.Vector3(), tie0 = new THREE.Vector3(), breeze = new THREE.Quaternion(), side = new THREE.Vector3();
  function arrange(at, wind = 0, time = 0) {
    items.forEach((item, i) => {
      const { scale, spread } = at(item);
      turned.setFromAxisAngle(item.axis, -item.lean * (1 - spread));
      if (wind) { side.set(Math.cos(i * 1.7), Math.sin(i * 1.7), 0); breeze.setFromAxisAngle(side, wind * (.4 + .6 * item.reach) * (Math.sin(time * .8 + i * .35) + .4 * Math.sin(time * 1.7 + i))); turned.premultiply(breeze); }
      placed.compose(tie0, turned, grown.setScalar(scale));
      if (item.holder.isInstancedMesh) item.holder.setMatrixAt(item.slot, placed.multiply(item.home)); else item.holder.matrix.copy(placed);
    });
    for (const mesh of batches) mesh.instanceMatrix.needsUpdate = true;
  }

  // Everything the unwrapping moves, posed for t seconds after the tap (0 is the closed parcel, OPENING the finished bouquet).
  let odd = false;
  let sway = 0, bob = 0;   // how the string is stirring; it carries on for a moment as the tag is pulled
  function pose(t, jump = false) {
    const u = unwrap(t); wrapper.userData.shape(u.closed, u.flared); wrapper.userData.drawString(t, { sway: sway * u.bow, bob: bob * u.bow }, jump);
    model.visible = t > .95;   // nothing to draw while the paper is shut
    arrange(item => bloom(t, item.reach));
    for (const p of petals) {
      const f = petalFall(t, p.delay); p.mesh.visible = f.visible; if (!f.visible) continue;
      p.mesh.position.set(p.x + (p.toX - p.x) * f.drift + f.rock * 15, p.y + (p.rest - p.y) * f.down, p.z + (p.toZ - p.z) * f.drift);
      p.mesh.rotation.set(-Math.PI / 2 + f.rock * .8 + p.lie * f.down, f.rock * .7 + p.lie * .6 * f.down, p.spin + f.down * 2.4);
    }
    if (t >= OPENING || (odd = !odd)) renderer.shadowMap.needsUpdate = true;   // shadows are redrawn only while something is posed, every other frame
    return u;
  }
  // The parcel `t` seconds after it began to come down.
  function setDown(t) {
    const a = arrival(t); parcel.position.y = TABLE + a.y; parcel.rotation.set(0, -a.turn, 0); parcel.scale.set(1 + a.press * .5, 1 - a.press, 1 + a.press * .5); ({ sway, bob } = stir(t));
  }
  // The open bouquet, stirred by a light breeze `t` seconds after it opened.
  const breathe = t => arrange(() => ({ scale: 1, spread: 1 }), .011 * smooth(t / 1.8), t);
  const ground = () => { contact.material.opacity = 1 - smooth((parcel.position.y - TABLE) / 60); };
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
    opened = performance.now() - OPENING * 1000; currentFrame = 1;
    parcel.position.y = TABLE; parcel.scale.setScalar(1); parcel.rotation.set(0, 0, 0); pose(OPENING, phase !== 'opening');
    cameraFrame(1); controls.enabled = true; if (!noteShown) { noteShown = true; onNote(); } setPhase('open');
  }
  function replay() {
    started = performance.now(); opened = null; noteShown = false; queuedSkip = false; currentFrame = 0;
    hover = approach = tiltX = tiltY = aimX = aimY = 0; cardHover = invitationHover = false; renderer.domElement.style.cursor = 'default';
    controls.enabled = false; sway = bob = 0; pose(0, true); cameraFrame(0, true); setPhase(motion.matches ? 'waiting' : 'arrival');
  }
  async function attachBouquet(given) {
    const flowers = mixed(given, f => f.species + f.color), kinds = new Map();
    for (const f of flowers) if (!kinds.has(headKind(f))) kinds.set(headKind(f), headShape(f));
    const heads = flowers.map(f => kinds.get(headKind(f))), bunch = posy(heads.map(({ r, h }) => ({ r: r * .9, h }))), { places } = bunch;
    const petal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, envMapIntensity: .75 });
    const green = new THREE.MeshStandardMaterial({ color: '#6b8f58', roughness: .6, envMapIntensity: .6, side: THREE.DoubleSide });
    const up = new THREE.Vector3(0, 0, 1), vec = d => new THREE.Vector3(...d), one = new THREE.Vector3(1, 1, 1);
    const hold = (holder, home, p, slot = 0) => items.push({ holder, home, slot, reach: p.reach, lean: Math.atan2(Math.hypot(p.x, p.y), p.z), axis: new THREE.Vector3(-p.y, p.x, 0).normalize() });
    const batch = (shape, material, list) => {
      const mesh = new THREE.InstancedMesh(shape, material, list.length); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; batches.push(mesh); model.add(mesh);
      list.forEach(({ p, home, tint }, i) => { hold(mesh, home, p, i); if (tint) mesh.setColorAt(i, tint); });
    };
    const spun = (dir, spin) => new THREE.Quaternion().setFromUnitVectors(up, vec(dir)).multiply(new THREE.Quaternion().setFromAxisAngle(up, spin));
    for (const [kind, { shape }] of kinds) batch(shape, petal, flowers.flatMap((f, i) => headKind(f) !== kind ? [] : [{ p: places[i],
      home: new THREE.Matrix4().compose(vec([places[i].x, places[i].y, places[i].z]), spun(places[i].dir, i * 2.1), one), tint: new THREE.Color().setScalar(.95 + .05 * Math.sin(i * 3.3)) }]));
    // Stems leave each head straight and bend in to the tie.
    for (const p of places) {
      const end = vec([p.x, p.y, p.z]), foot = new THREE.Vector3(p.x * .05, p.y * .05, 0);
      const curve = new THREE.CubicBezierCurve3(foot, new THREE.Vector3(p.x * .3, p.y * .3, p.z * .45), end.clone().addScaledVector(vec(p.dir), -p.z * .3), end);
      const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 2.3, 7), green); stem.matrixAutoUpdate = false; stem.receiveShadow = true; stem.frustumCulled = false; model.add(stem); hold(stem, null, p);
    }
    // Greenery fills what the heads leave open, and a frill of it shows under the rim; small sprays lighten the top.
    const open = gaps(bunch, heads.map(h => h.r), Math.round(6 + flowers.length * .8)), sprays = gift.filler === 'none' ? 0 : typeof gift.filler === 'number' ? 2 * gift.filler : gift.filler === 'more' ? Math.max(2, Math.min(14, Math.round(flowers.length / 2))) : Math.min(7, Math.round(flowers.length / 4));
    batch(leafShape(), green, open.map((p, i) => ({ p, home: new THREE.Matrix4().compose(vec([p.x, p.y, p.z]).addScaledVector(vec(p.dir), -46), spun(p.dir, p.turn + Math.sin(i * 7) * .8), one.clone().multiplyScalar(56 + 8 * Math.sin(i * 3))) })));
    if (sprays) batch(sprayShape(), petal, open.filter(p => p.reach < .9).slice(0, sprays).map((p, i) => ({ p, home: new THREE.Matrix4().compose(vec([p.x, p.y, p.z]).addScaledVector(vec(p.dir), -26), spun(p.dir, i), one) })));
    const crown = Math.max(...places.map((p, i) => p.z + p.dir[2] * heads[i].h)), across = 2 * Math.max(...places.map((p, i) => Math.hypot(p.x, p.y) + heads[i].r));
    const waist = 25, scale = Math.min(1.1, 212 / crown, 225 / across), top = waist + crown * scale, waistR = Math.max(9, Math.min(15, across * scale * .062));
    model.scale.setScalar(scale); model.position.y = waist;
    // Where the petals really are, as [angle from the front, radius, height]: the paper is cut to pass below them.
    const petalAt = [], point = new THREE.Vector3();
    for (const mesh of batches) { const from = mesh.geometry.attributes.position, each = Math.ceil(from.count / 900); items.filter(item => item.holder === mesh && mesh.material === petal).forEach(({ home }) => {
      for (let i = 0; i < from.count; i += each) { point.fromBufferAttribute(from, i).applyMatrix4(home).multiplyScalar(scale); petalAt.push([Math.atan2(point.x, -point.y), Math.hypot(point.x, point.y), waist + point.z]); } }); }
    const { height, rim } = tuck(petalAt.map(([, r, y]) => [r, y]), waist, waistR), edge = brim(petalAt, y => (waistR + (rim - waistR) * (y - waist) / (height - waist)) * FOLDED_IN - 2.6, .7 * rim);
    const facing = d => { const z = vec(d), y = new THREE.Vector3(-d[1], d[0], 0).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().negate().cross(z), y.negate(), z)); };   // the leaf arches in toward the middle
    // Leaves stand just inside the paper, so where the heads leave a gap you see green and not bare stems.
    const inner = Math.min(18, 4 + flowers.length);
    if (flowers.length > 3) batch(leafShape(), green, Array.from({ length: inner }, (_, i) => {
      const a = i * TURN / inner + .3 * Math.sin(i * 5), low = .42, out = (rim * low * .5) / scale, z = (height - waist) * low / scale, tip = [rim * (.68 + .05 * Math.sin(i * 3)) / scale, (height - waist) * (1.12 + .08 * Math.sin(i * 7)) / scale], run = tip[0] - out, climb = tip[1] - z, long = Math.hypot(run, climb), dir = [run / long * Math.cos(a), run / long * Math.sin(a), climb / long];
      const p = { x: out * Math.cos(a), y: out * Math.sin(a), z, reach: .8 };
      return { p, home: new THREE.Matrix4().compose(vec([p.x, p.y, p.z]), facing(dir), new THREE.Vector3(long * .7, Math.min(long * .75, .6 * rim / scale), long * (1 + .12 * Math.sin(i * 11)))) };
    }));
    wrapper = createGiftWrap(gift.wrap, { radius: Math.max(16, Math.min(66, across * scale * .31)), height, rim, brim: edge, waist, waistR, closedHeight: Math.max(130, top * .97), reach: across * scale * .56, land: [mobile ? -52 : -104, mobile ? 92 : 104], tag: giftTag(gift.to.trim()) });
    parcel.add(wrapper); foot = waistR * 1.9; contact.scale.setScalar(foot * 3); contact.visible = true;
    // A few petals in the bouquet's own colours, shaken loose as the paper opens.
    const shape = petalShape(), petalled = flowers.filter(f => f.species !== 'lavender');
    let seed = 23; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; petalled.length && i < 7; i++) {
      const flower = petalled[Math.floor(random() * petalled.length)], a = -.35 + (i + random() * .8) / 7 * (Math.PI + .7), from = across * scale * .45, to = 78 + random() * 74;
      const mesh = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ color: COLORS[flower.color] || '#e9a3c4', roughness: .7, envMapIntensity: .6, side: THREE.DoubleSide }));
      mesh.castShadow = mesh.receiveShadow = true; mesh.visible = false; parcel.add(mesh);
      const delay = random() * 1.3, spin = random() * 6, lie = random() * .5 - .25;
      // How high it must lie for its lowest point to touch the table, not sink in.
      const settled = new THREE.Euler(-Math.PI / 2 + lie, lie * .6, spin + 2.4), at = shape.attributes.position, v = new THREE.Vector3(); let lowest = Infinity;
      for (let k = 0; k < at.count; k++) lowest = Math.min(lowest, v.fromBufferAttribute(at, k).applyEuler(settled).y);
      petals.push({ mesh, delay, spin, lie, rest: .25 - lowest, x: Math.cos(a) * from, z: Math.sin(a) * from, y: top * (.55 + random() * .25), toX: Math.cos(a) * to * (mobile ? .8 : 1.25), toZ: Math.sin(a) * to + 14 });
    }
    parcel.position.y = TABLE; parcel.visible = true; cameraFrame(0, true); pose(OPENING); await renderer.compileAsync(scene, camera);
    // Draw both ends of the show before the clock starts: the open bouquet sends every flower to the graphics card now, not mid-unwrapping.
    for (const t of [OPENING, 0]) { pose(t, true); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); }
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
      setDown(elapsed); pose(0);
      if (elapsed >= ARRIVAL) setPhase('waiting');
    }
    if (phase === 'waiting') {
      // Leaning toward the pointer, its bow slackening, as if it might come open by itself.
      parcel.position.y = TABLE; parcel.scale.setScalar(1); parcel.rotation.set(tiltY * .025, 0, -tiltX * .035);
      // The tag hangs straight down however the parcel leans, and the bow droops as it slackens.
      const s = motion.matches ? { sway: 0, bob: 0 } : stir(elapsed); sway = s.sway - parcel.rotation.z; bob = s.bob - .45 * hover; pose(0);
    }
    const t = opened === null ? -1 : (now - opened) / 1000;
    if (phase === 'open' && !motion.matches) breathe(t - OPENING);
    if (phase === 'opening') {
      const settle = ease(6); parcel.rotation.x *= 1 - settle; parcel.rotation.y *= 1 - settle; parcel.rotation.z *= 1 - settle;
      const u = pose(t); currentFrame = u.camera; cameraFrame(u.camera);
      if (u.note > .1 && !noteShown) { noteShown = true; onNote(); }
      if (t >= OPENING) finishOpen();
    }
    // Tipping it would push one side of the foot into the table, so it rises by as much.
    if (phase === 'waiting' || phase === 'opening') parcel.position.y = TABLE + foot * (Math.abs(parcel.rotation.x) + Math.abs(parcel.rotation.z));
    ground();
    positionControl();
    if (phase === 'open') controls.update(dt);
    renderer.render(scene, camera);
  });
  return { open, replay, attachBouquet, finishOpen, peek: active => { invitationHover = active; }, stop: () => { renderer.setAnimationLoop(null); controls.enabled = false; controls.dispose(); control.hidden = true; window.removeEventListener('pointermove', onPointerMove); window.removeEventListener('pointerout', onPointerLeave); },
    // One moment of the saved video (gift-timeline.js), `s` seconds in, with the open bouquet raised by `rise`. Call stop() first: nothing here reads a clock.
    film: (s, ratio, rise) => {
      if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
      const t = Math.max(0, s - UNWRAP_AT); setDown(LANDING + s); const u = pose(Math.min(t, OPENING), !s); if (t > OPENING) breathe(t - OPENING);
      cameraFrame(u.camera); camera.setViewOffset(width, height, 0, rise * u.camera, width, height);
      ground(); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); return renderer.domElement;
    },
    dispose: () => { renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
    // The bouquet on its table over a clear wall, square on, for the keepsake image.
    capture: () => {
      const view = { ...camera.view }; camera.clearViewOffset(); renderer.render(scene, camera);
      const image = renderer.domElement.toDataURL('image/png');
      if (view.enabled) camera.setViewOffset(view.fullWidth, view.fullHeight, view.offsetX, view.offsetY, view.width, view.height);
      return image;
    },
  };
}
