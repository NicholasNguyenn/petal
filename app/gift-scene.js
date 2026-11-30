import * as THREE from 'three';
import { createElasticOrbit } from './elastic.js';
import { createGiftWrap } from './gift-wrap.js';
import { paperEnvelope } from './paper-clearance.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildFlower, buildFiller } from './garden.js';
import { arrival, anticipation, waitingFloat, unfold, flowerRise, tease, clamp, smooth, ARRIVAL, OPENING, CLOSED_COVER } from './gift-timeline.js';

const TAU = Math.PI * 2;
function texture(draw, width = 1024, height = 720) {
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; return map;
}
function wrapped(ctx, text, x, y, width, lineHeight, max = 12) {
  const lines = []; let line = '';
  for (const paragraph of text.split('\n')) {
    for (const word of paragraph.split(/\s+/)) { const next = line ? `${line} ${word}` : word; if (ctx.measureText(next).width > width && line) { lines.push(line); line = word; } else line = next; }
    lines.push(line); line = '';
  }
  lines.slice(0, max).forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight));
}
function paper(gift, inside = false, base = false) {
  return texture((c, w, h) => {
    c.fillStyle = inside ? '#f4e6d4' : '#ecddc8'; c.fillRect(0, 0, w, h);
    let seed = 41; for (let i = 0; i < 12000; i++) { seed = seed * 16807 % 2147483647; const x = seed % w; seed = seed * 16807 % 2147483647; c.fillStyle = i % 2 ? '#6c48290a' : '#ffffff22'; c.fillRect(x, seed % h, 1, 1); }
    c.strokeStyle = '#b694623e'; c.lineWidth = 1.6; c.strokeRect(37, 36, w - 74, h - 72);
    c.textAlign = 'center'; c.fillStyle = '#806540';
    if (base) {
      for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(w / 2, h / 2, 178 + i * 8, 178 + i * 8, 0, 0, TAU); c.strokeStyle = i === 1 ? '#ba925755' : '#ba925725'; c.stroke(); }
      return;
    }
    if (inside) {
      c.fillStyle = '#876658'; c.font = '17px Figtree, sans-serif'; c.fillText(gift.to ? `FOR ${gift.to.toUpperCase()}` : '', w / 2, 125);
      c.font = '36px "Cormorant Garamond", Georgia, serif'; wrapped(c, gift.message, w / 2, 230, w - 190, 46, 7);
      c.font = 'italic 29px "Cormorant Garamond", Georgia, serif'; c.fillText(gift.from ? `— ${gift.from}` : '', w / 2, h - 103); return;
    }
    c.strokeStyle = '#a58451'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(509, 302); c.bezierCurveTo(492, 270, 515, 243, 506, 203); c.moveTo(509, 274); c.bezierCurveTo(475, 279, 466, 250, 470, 241); c.bezierCurveTo(491, 237, 506, 251, 509, 274); c.stroke();
    for (let k = 0; k < 5; k++) { c.save(); c.translate(510, 209); c.rotate(k * 1.24); c.beginPath(); c.ellipse(0, -13, 13, 24, 0, 0, TAU); c.stroke(); c.restore(); }
    c.font = 'italic 98px "Cormorant Garamond", Georgia, serif'; c.fillText('for you', w / 2, 436);
    c.font = '23px Figtree, sans-serif'; c.fillStyle = '#947b5d'; c.fillText(gift.to, w / 2, 511);
  });
}
function glowTexture(star = false) {
  return texture((c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, '#fff8e8'); g.addColorStop(.07, '#fff3d6ce'); g.addColorStop(.23, '#ffcb8e50'); g.addColorStop(.55, '#efb5b414'); g.addColorStop(1, '#efb5b400');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (star) { c.strokeStyle = '#fff6dcaa'; c.lineWidth = 1; c.beginPath(); c.moveTo(w / 2, 19); c.lineTo(w / 2, h - 19); c.moveTo(19, h / 2); c.lineTo(w - 19, h / 2); c.stroke(); }
  }, 128, 128);
}

// Merge static meshes by material within each stem: the same real flowers, with far fewer draw calls.
function flatten(source, materialCache, clip, floorUniform, sway, index) {
  source.updateMatrixWorld(true);
  const buckets = new Map();
  source.traverse(o => {
    if (!o.isMesh) return;
    const material = o.material;
    if (!materialCache.has(material.uuid)) {
      const m = material.clone(); m.clippingPlanes = [clip]; m.clipShadows = false;
      m.envMapIntensity = .8; m.emissiveIntensity = .13;
      m.onBeforeCompile = shader => {
        shader.uniforms.giftFloor = floorUniform;
        shader.uniforms.giftSwayTime = sway.time; shader.uniforms.giftSwayAmount = sway.amount;
        shader.vertexShader = 'varying float vGiftY; attribute float giftPhase; uniform float giftFloor, giftSwayTime, giftSwayAmount;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vGiftY=(modelMatrix*vec4(transformed,1.0)).y;
if(giftSwayAmount>0.0){
  float flex=pow(clamp((vGiftY-giftFloor)/230.0,0.0,1.0),2.0);
  float breeze=.65*sin(giftSwayTime*.73)+.35*sin(giftSwayTime*.41+1.7);
  float own=sin(giftSwayTime*(.76+.12*sin(giftPhase))+giftPhase);
  transformed.x+=giftSwayAmount*flex*(.55*breeze+.65*own);
  transformed.y+=giftSwayAmount*flex*(.3*sin(giftSwayTime*.52+giftPhase*.83)+.2*breeze);
}`);
        shader.fragmentShader = 'varying float vGiftY; uniform float giftFloor;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', 'float giftFade=smoothstep(giftFloor+.1,giftFloor+20.0,vGiftY); float giftNoise=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); if(giftNoise>giftFade) discard; outgoingLight+=(1.0-giftFade)*vec3(.42,.22,.12);\n#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => 'petal-gift-light-sway-v2'; materialCache.set(material.uuid, m);
    }
    if (!buckets.has(material.uuid)) buckets.set(material.uuid, []);
    for (let i = 0; i < (o.isInstancedMesh ? o.count : 1); i++) {
      const geometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const key of Object.keys(geometry.attributes)) if (!['position', 'normal'].includes(key)) geometry.deleteAttribute(key);
      geometry.setAttribute('giftPhase',new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count).fill(index*2.3999632297),1));
      let matrix = o.matrixWorld;
      if (o.isInstancedMesh) { const instance = new THREE.Matrix4(); o.getMatrixAt(i, instance); matrix = matrix.clone().multiply(instance); }
      geometry.applyMatrix4(matrix); buckets.get(material.uuid).push(geometry);
    }
  });
  const group = new THREE.Group();
  for (const [key, geometries] of buckets) {
    const merged = mergeGeometries(geometries); if (!merged) throw new Error('The flowers could not be prepared.');
    group.add(new THREE.Mesh(merged, materialCache.get(key))); geometries.forEach(g => g.dispose());
  }
  source.traverse(o => { if (o.userData.disposable) o.geometry.dispose(); });
  return group;
}

export function createGiftScene(stage, gift, { control, onPhase, onReady, onNote }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7)); renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .88;
  renderer.localClippingEnabled = true; stage.append(renderer.domElement);
  renderer.domElement.setAttribute('role', 'img'); renderer.domElement.setAttribute('aria-label', 'A glowing card unfolds, and your bouquet rises in three dimensions.');
  const scene = new THREE.Scene(), hasMessage = gift.message.trim().length > 0;
  const pmrem = new THREE.PMREMGenerator(renderer), environment = pmrem.fromScene(new RoomEnvironment(renderer), .04); scene.environment = environment.texture; pmrem.dispose();
  scene.add(new THREE.HemisphereLight('#f4e5f9', '#2d132b', .75));
  const key = new THREE.DirectionalLight('#ffead1', 1.65); key.position.set(-180, 280, 300); scene.add(key);
  const rimLight = new THREE.DirectionalLight('#dfafd9', .85); rimLight.position.set(180, 140, -140); scene.add(rimLight);
  const camera = new THREE.PerspectiveCamera(36, 1, 5, 10000);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = createElasticOrbit(camera,renderer.domElement,{reduced:()=>motion.matches});
  const card = new THREE.Group(); scene.add(card);
  const paperMaterial = new THREE.MeshStandardMaterial({ color: '#dfccb5', roughness: .88, envMapIntensity: .35 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(170, 2.2, 120), paperMaterial); base.position.z = 60; card.add(base);
  const face = (map, underside = false) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(170, 120), new THREE.MeshStandardMaterial({ map, roughness: .9, envMapIntensity: .35 }));
    m.rotation.x = underside ? Math.PI / 2 : -Math.PI / 2; m.position.set(0, underside ? -1.13 : 1.13, 60); return m;
  };
  card.add(face(paper(gift, true, true)));
  const cover = new THREE.Group(); cover.position.y = 2.8; card.add(cover);
  const coverBody = base.clone(); cover.add(coverBody); cover.add(face(paper(gift))); cover.add(face(paper(gift, true), true));
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 170, 12), paperMaterial); spine.rotation.z = Math.PI / 2; spine.position.y = 1.2; card.add(spine);
  // A solid card flies edge-on inside the light, then pitches toward the recipient.
  const warmGlow = glowTexture(), starMap = glowTexture(true);
  const fairy = new THREE.Group(); scene.add(fairy);
  for (const [size, opacity] of [[130, .38], [44, .8], [12, 1.2]]) {
    const light = new THREE.Sprite(new THREE.SpriteMaterial({ map: warmGlow, color: '#ffe6bb', transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    light.scale.set(size, size, 1); light.userData.glow = opacity; light.userData.size = size; fairy.add(light);
  }
  const haloMaterial = new THREE.SpriteMaterial({ map: warmGlow, color: '#ffd2aa', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: .58 });
  const seam = new THREE.Sprite(haloMaterial); seam.position.set(0, 5, 118); seam.scale.set(250, 106, 1); card.add(seam);
  const aura = new THREE.Sprite(haloMaterial.clone()); aura.scale.set(360, 205, 1); aura.position.copy(seam.position); card.add(aura);
  const lipMap = texture((c,w,h) => {
    const glow = c.createLinearGradient(0,0,0,h); glow.addColorStop(0,'#ffe9bd00'); glow.addColorStop(.5,'#ffe9bddd'); glow.addColorStop(1,'#ffe9bd00'); c.fillStyle=glow;c.fillRect(0,0,w,h);
    c.globalCompositeOperation='destination-in';const mask=c.createLinearGradient(0,0,w,0);mask.addColorStop(0,'#fff0');mask.addColorStop(.13,'#fff');mask.addColorStop(.87,'#fff');mask.addColorStop(1,'#fff0');c.fillStyle=mask;c.fillRect(0,0,w,h);
  },512,32);
  const lip = new THREE.Mesh(new THREE.PlaneGeometry(158,16),new THREE.MeshBasicMaterial({map:lipMap,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,opacity:.7}));lip.position.set(0,6,120.2);card.add(lip);
  const insideLight = new THREE.PointLight('#ffd6a1', 2200, 300, 2); insideLight.position.set(0, 9, 75); card.add(insideLight);
  const portal = new THREE.Group(); portal.position.set(0, 3, 60); card.add(portal);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(185, 185), new THREE.MeshBasicMaterial({ map: warmGlow, color: '#f5c2bc', transparent: true, opacity: .62, blending: THREE.AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = .5; portal.add(pool);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(34, .36, 8, 100), new THREE.MeshBasicMaterial({ color: '#f8d6a9', transparent: true, opacity: .3 })); ring.rotation.x = Math.PI / 2; ring.position.y = .7; portal.add(ring);
  const beamGeometry = new THREE.ConeGeometry(88, 240, 48, 1, true); beamGeometry.rotateX(Math.PI); beamGeometry.translate(0, 120, 0);
  const beamMaterial = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { opacity: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform float opacity; varying vec2 vUv; void main(){float a=sin(vUv.y*3.14159)*pow(vUv.y,.7);float side=pow(sin(vUv.x*3.14159),2.0);gl_FragColor=vec4(.95,.68,.62,a*side*opacity);}' });
  const beam = new THREE.Mesh(beamGeometry, beamMaterial); portal.add(beam);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(650, 650), new THREE.MeshBasicMaterial({ map: warmGlow, color: '#b96a9d', transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending })); floor.rotation.x = -Math.PI / 2; floor.position.y = -45; scene.add(floor);
  const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), model = new THREE.Group(); model.rotation.x = -Math.PI / 2; portal.add(model); model.visible = false;
  const materialCache = new Map(), stems = [], floorUniform = { value: 0 }, sway = {time:{value:0},amount:{value:0}};
  const paperGroup=new THREE.Group(); for(const child of [...card.children])if(child!==portal)paperGroup.add(child);card.add(paperGroup);
  let wrapper=null;

  let seed = 89; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const count = 540, trailEnd = 390, positions = new Float32Array(count * 3), colors = new Float32Array(count * 4);
  const particles = Array.from({ length: count }, (_, i) => ({ a: random() * TAU, r: random(), b: random(), c: random(), color: new THREE.Color(i % 6 === 0 ? '#f5c9e3' : i % 11 === 0 ? '#d9daff' : '#fff4d6') }));
  const particleGeometry = new THREE.BufferGeometry(); particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3)); particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  const stars = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ map: starMap, size: 6, sizeAttenuation: false, toneMapped: false, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); stars.frustumCulled = false; particleGeometry.setDrawRange(90, count - 90); scene.add(stars);
  const dustGeometry = new THREE.BufferGeometry(); dustGeometry.setAttribute('position', particleGeometry.attributes.position); dustGeometry.setAttribute('color', particleGeometry.attributes.color); dustGeometry.setDrawRange(0, 90);
  const dust = new THREE.Points(dustGeometry, stars.material.clone()); dust.material.size = 1; dust.frustumCulled = false; scene.add(dust);
  const glintGeometry = new THREE.BufferGeometry(); glintGeometry.setAttribute('position', particleGeometry.attributes.position); glintGeometry.setAttribute('color', particleGeometry.attributes.color);
  glintGeometry.setIndex(Array.from({length:34},(_,i)=>90+i*9));
  const glints = new THREE.Points(glintGeometry, stars.material.clone()); glints.material.size = 13; glints.frustumCulled = false; scene.add(glints);
  const trailPoint = new THREE.Vector3(), trailRotation = new THREE.Euler();
  const worldPortal = new THREE.Vector3(), worldSeam = new THREE.Vector3(), screenPoint = new THREE.Vector3();
  const tiltRotation = new THREE.Quaternion(), openingRotation = new THREE.Quaternion(), flatRotation = new THREE.Quaternion(), tiltEuler = new THREE.Euler();
  let phase = 'arrival', started = performance.now(), opened = null, arrivedAt = 0, ready = false, noteShown = false, queuedSkip = false, hover = 0, cardHover = false, invitationHover = false, tiltX = 0, tiltY = 0, aimX = 0, aimY = 0, openingCover = CLOSED_COVER, openingY = 68, lastPointer = null, screenBounds = null, approach = 0, hoverBegan = 0, hoverWiggle = 0;
  let width = 1, height = 1, mobile = false, currentFlat = 0;
  const setPhase = next => { if (phase !== next) { phase = next; onPhase(next); } };
  function cameraFrame(flat = currentFlat, reset = false) {
    const distance = mobile ? 850 : 610;
    if (reset) { camera.position.set(0, mobile ? 230 : 180, distance); controls.target.set(0, mobile ? 75 : 65, 20); camera.lookAt(controls.target); controls.sync(); controls.update(); }
    camera.setViewOffset(width, height, mobile || !hasMessage ? 0 : width * .12 * flat, mobile ? 60 + (hasMessage ? 40 : -20) * flat : 40 * (1 - flat), width, height); camera.updateProjectionMatrix();
  }
  const resize = () => { width = stage.clientWidth; height = stage.clientHeight; mobile = width <= 900; renderer.setSize(width, height); camera.aspect = width / Math.max(1, height); cameraFrame(currentFlat, true); };
  new ResizeObserver(resize).observe(stage); resize();
  function open(skip = false) {
    if (!ready) { if (skip) queuedSkip = true; return; }
    if (!skip && phase !== 'waiting') return;
    if (phase === 'opening' || phase === 'open') { if (skip) finishOpen(); return; }
    openingCover = cover.rotation.x; openingY = card.position.y; openingRotation.copy(card.quaternion); cardHover = invitationHover = false; renderer.domElement.style.cursor = 'default';
    opened = performance.now(); noteShown = false; setPhase('opening'); controls.enabled = false;
    if (skip || motion.matches) finishOpen();
  }
  function finishOpen() {
    if (!ready) { queuedSkip = true; return; }
    opened = performance.now() - OPENING * 1000; currentFlat = 1;
    fairy.visible = false; card.scale.setScalar(1);
    card.position.set(0, -40, 0); card.rotation.set(0, 0, 0); cover.rotation.x = -Math.PI;
    model.visible = true; if(wrapper){wrapper.visible=true;wrapper.scale.setScalar(1);wrapper.position.y=.4;} for (const stem of stems) { stem.visible = true; stem.scale.setScalar(1); stem.position.z = 0; }
    cameraFrame(1); controls.enabled = true; if (!noteShown) { noteShown = true; onNote(); } setPhase('open');
  }
  function replay() {
    started = performance.now(); opened = null; arrivedAt = 0; noteShown = false; queuedSkip = false; currentFlat = 0;
    hover = hoverWiggle = approach = tiltX = tiltY = aimX = aimY = 0; cardHover = invitationHover = false; renderer.domElement.style.cursor = 'default';
    model.visible = false; if(wrapper)wrapper.visible=false; card.scale.setScalar(1); controls.enabled = false; cameraFrame(0, true);
    setPhase(motion.matches ? 'waiting' : 'arrival');
    if (motion.matches) { const a = arrival(ARRIVAL); card.position.set(a.x, a.y, a.z); card.rotation.set(a.rx, a.ry, a.rz); cover.rotation.x = CLOSED_COVER; }
  }
  function attachBouquet(flowers, placed) {
    for (const [i, f] of flowers.entries()) { const stem = flatten(buildFlower(f, placed.at.get(f.id), i), materialCache, clip, floorUniform, sway, i); stems.push(stem); model.add(stem); }
    for (const [i, p] of (placed.fillers || []).entries()) { const stem = flatten(buildFiller(p, i), materialCache, clip, floorUniform, sway, flowers.length+i); stems.push(stem); model.add(stem); }
    model.updateMatrixWorld(true);
    // Measure in the card's local frame; the group is still behind the closed cover.
    const old = card.rotation.clone(); const oldPosition = card.position.clone(); card.rotation.set(0, 0, 0); card.position.set(0, 0, 0); card.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model), size = bounds.getSize(new THREE.Vector3());
    // Crop the vase-bound portion in this presentation only, so the flowers bloom out of the card.
    const modelFloor = bounds.min.y - portal.position.y, lowestBloom = Math.min(...flowers.map(f => placed.at.get(f.id).z));
    const trim = Math.max(0, Math.min((placed.vase?.profile.at(-1)[1] ?? lowestBloom * .7) - 50, lowestBloom - modelFloor - 48, size.y * .55));
    const scale = Math.min(1.1, 208 / (size.y - trim), 205 / size.x); model.scale.setScalar(scale); model.position.y = -(modelFloor + trim) * scale;
    const gatherHeight=Math.max(30,Math.min(94,(size.y-trim)*scale*.42)),wrapHeight=Math.min(gatherHeight*1.65+30,Math.max(65,(lowestBloom-modelFloor-trim)*scale+22));
    // Gather only the presentation's cropped stem ends into the paper's tied waist.
    // The upper flowers and all printable geometry keep their original arrangement.
    if(!placed.handTied)model.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;
      for(let i=0;i<a.count;i++){const h=(a.getZ(i)-modelFloor-trim)*scale;if(h>=gatherHeight*1.15)continue;
        const gather=.12+.88*smooth(Math.max(0,h)/(gatherHeight*1.15));a.setXY(i,a.getX(i)*gather,a.getY(i)*gather);}
      a.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();
    });
    model.position.y+=30; // Leave a longer paper sleeve below the gathered blooms.
    const triangles=[];
    model.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;
      for(let i=0;i<a.count;i++)triangles.push(a.getX(i)*scale,a.getZ(i)*scale+model.position.y,-a.getY(i)*scale);
    });
    const clearance=paperEnvelope(triangles,wrapHeight,3);
    wrapper=createGiftWrap(gift.wrap,{radius:Math.max(9,Math.min(63,size.x*scale*.30)),height:wrapHeight,clearance});
    wrapper.traverse(o=>{if(o.isMesh)o.material.clippingPlanes=[clip];});wrapper.visible=false;portal.add(wrapper);
    card.rotation.copy(old); card.position.copy(oldPosition); card.updateMatrixWorld(true);
    ready = true; onReady(); if (queuedSkip) open(true);
  }
  function positionControl() {
    control.hidden = phase !== 'waiting' || !ready;
    if (control.hidden) return;
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const part of [card,cover]) {
      part.updateWorldMatrix(true,false);
      for (const x of [-85,85]) for (const z of [0,120]) {
        screenPoint.set(x,3,z).applyMatrix4(part.matrixWorld).project(camera);
        const px = (screenPoint.x + 1) * width / 2, py = (1 - screenPoint.y) * height / 2;
        left = Math.min(left,px); right = Math.max(right,px); top = Math.min(top,py); bottom = Math.max(bottom,py);
      }
    }
    screenBounds = {left,top,right,bottom};
    Object.assign(control.style,{left:`${left-6}px`,top:`${top-6}px`,width:`${Math.max(44,right-left+12)}px`,height:`${Math.max(44,bottom-top+12)}px`});
  }
  function updatePointer(elapsed) {
    approach = 0; const wasOver = cardHover; cardHover = false; aimX = aimY = 0;
    if (lastPointer && screenBounds && phase === 'waiting') {
      const box = stage.getBoundingClientRect(), x = lastPointer.x-box.left, y = lastPointer.y-box.top;
      const b = screenBounds, dx = Math.max(b.left-x,0,x-b.right), dy = Math.max(b.top-y,0,y-b.bottom);
      approach = 1-smooth(Math.hypot(dx,dy)/200); cardHover = dx === 0 && dy === 0;
      const influence = .25 + .75 * approach;
      aimX = Math.max(-1,Math.min(1,(x-(b.left+b.right)/2)/Math.max(160,(b.right-b.left)*.6))) * influence;
      aimY = Math.max(-1,Math.min(1,(y-(b.top+b.bottom)/2)/Math.max(160,(b.bottom-b.top)*.7))) * influence;
    }
    if (cardHover && !wasOver) hoverBegan = elapsed;
    renderer.domElement.style.cursor = phase === 'open' ? controls.dragging ? 'grabbing' : 'grab' : 'default';
  }
  const onPointerMove = e => { lastPointer = e.pointerType === 'touch' ? null : {x:e.clientX,y:e.clientY}; };
  const onPointerLeave = e => { if (!e.relatedTarget) lastPointer = null; };
  window.addEventListener('pointermove',onPointerMove);
  window.addEventListener('pointerout',onPointerLeave);
  motion.addEventListener('change', () => { if (motion.matches) { if (phase === 'opening') finishOpen(); else if (phase === 'arrival') { started = performance.now() - ARRIVAL * 1000; setPhase('waiting'); } } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && phase === 'opening') finishOpen(); });
  onPhase(motion.matches ? 'waiting' : 'arrival'); if (motion.matches) { phase = 'waiting'; started -= ARRIVAL * 1000; }
  let last = performance.now();
  renderer.setAnimationLoop(() => {
    const now = performance.now(), elapsed = (now - started) / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    updatePointer(elapsed);
    const target = phase === 'waiting' && !motion.matches ? invitationHover ? 1 : approach * .75 + (cardHover ? .25 : 0) : 0;
    hover += (target-hover) * (motion.matches ? 1 : 1-Math.exp(-dt*5));
    hoverWiggle += ((cardHover ? 1 : 0)-hoverWiggle) * (1-Math.exp(-dt*9));
    const tiltEase = motion.matches ? 1 : 1-Math.exp(-dt*4);
    tiltX += ((motion.matches ? 0 : aimX)-tiltX)*tiltEase;
    tiltY += ((motion.matches ? 0 : aimY)-tiltY)*tiltEase;
    if (phase === 'arrival') {
      const a = arrival(elapsed); card.position.set(a.x, a.y, a.z); card.rotation.set(a.rx, a.ry, a.rz); cover.rotation.x = CLOSED_COVER; card.scale.set(1+a.press*.5,1-a.press,1-a.press*.6);
      if (elapsed >= ARRIVAL) { arrivedAt = elapsed; setPhase('waiting'); }
    }
    if (phase === 'waiting') {
      const a = arrival(ARRIVAL), waiting = elapsed - arrivedAt; card.scale.setScalar(1);
      card.position.set(0, a.y + waitingFloat(waiting,motion.matches), 0);
      card.rotation.set(a.rx, a.ry, a.rz + (motion.matches ? 0 : tease(elapsed-hoverBegan) * hoverWiggle * 1.35));
      tiltEuler.set(tiltY*.022,tiltX*.028,0,'YXZ'); card.quaternion.premultiply(tiltRotation.setFromEuler(tiltEuler));
      cover.rotation.x = anticipation(waiting, hover, motion.matches).cover;
    }
    const t = opened === null ? -1 : (now - opened) / 1000;
    sway.time.value = Math.max(0,t-OPENING);
    sway.amount.value = phase === 'open' && !motion.matches ? .85*smooth(sway.time.value/1.8) : 0;
    if (phase === 'opening') {
      const u = unfold(t, openingCover, openingY); currentFlat = u.flat; card.position.set(0, u.y, 0); card.quaternion.slerpQuaternions(openingRotation,flatRotation,u.flat); cover.rotation.x = u.cover; cameraFrame(u.flat);
      model.visible = u.reveal > 0;
      if(wrapper){const p=flowerRise(t,0,1);wrapper.visible=p.visible;wrapper.scale.setScalar(p.scale);wrapper.position.y=.4+model.position.y*(1-p.scale)+p.lift*model.scale.x;}
      stems.forEach((stem, i) => { const p = flowerRise(t, 0, 1); stem.visible = p.visible; stem.position.z = p.lift; stem.scale.setScalar(p.scale); });
      if (u.note > .1 && !noteShown) { noteShown = true; onNote(); }
      if (t >= OPENING) finishOpen();
    }
    const retreat=phase==='open'?1:phase==='opening'?smooth((t-2.1)/1.7):0;
    paperGroup.scale.set(1-.16*retreat,1,1-.16*retreat);paperGroup.position.y=-4*retreat;
    positionControl();
    portal.getWorldPosition(worldPortal);
    const flight = arrival(elapsed); fairy.visible = phase === 'arrival' && !motion.matches;
    clip.constant = -worldPortal.y + .15; floorUniform.value = worldPortal.y;
    const closed = phase === 'waiting' || phase === 'arrival', pulse = motion.matches ? 0 : .07 * Math.sin(elapsed * 1.4);
    const intensity = anticipation(elapsed, hover, motion.matches).light, gap = Math.sin(Math.max(0, -cover.rotation.x)) * 120;
    lip.position.y = 2.8 + gap * .5; lip.scale.y = Math.max(.6, gap / 16);
    lip.material.opacity = closed ? .95 : phase === 'opening' ? .95 * (1 - smooth(t / .6)) : 0;
    const seamLight = phase === 'arrival' ? .12 + .88 * flight.gather : 1;
    haloMaterial.opacity = closed ? (.92 + pulse) * intensity * seamLight : .15;
    seam.position.y = 3 + gap * .35;
    aura.position.copy(seam.position); aura.material.opacity = closed ? (.36 + pulse) * intensity * seamLight : .06;
    insideLight.intensity = closed ? 2200 * intensity : 850;
    // The travelling light gathers into the opening; the paper never changes opacity.
    seam.getWorldPosition(worldSeam); fairy.position.copy(worldPortal).lerp(worldSeam, flight.gather);
    fairy.children.forEach(light => {
      light.scale.setScalar(light.userData.size * (1 - .7 * flight.gather));
      light.material.opacity = light.userData.glow * flight.light * (1 + .06 * Math.sin(elapsed * 7));
    });
    pool.material.opacity = t > .9 ? .4 + .3 * Math.exp(-Math.max(0, t - 1.3) * 1.3) : .28;
    ring.material.opacity = phase === 'open' ? .18 : phase === 'opening' ? .5 : .17;
    ring.scale.setScalar(1 + (motion.matches ? 0 : .018 * Math.sin(elapsed * .8)));
    beamMaterial.uniforms.opacity.value = phase === 'opening' ? .19 * unfold(t).reveal : phase === 'open' ? .008 : 0;
    stars.visible = dust.visible = glints.visible = !motion.matches;
    const landedFor = Math.max(0, elapsed - ARRIVAL), trailTime = Math.min(elapsed, ARRIVAL);
    for (let i = 0; i < count; i++) {
      const p = particles[i]; let x, y, z, alpha;
      if (i < 90) { x = Math.cos(p.a) * (110 + p.r * 450); y = -140 + p.b * 550 + Math.sin(elapsed * .13 + p.a) * 6; z = -120 - p.c * 420; alpha = .16 + .12 * (1 + Math.sin(elapsed * .6 + p.a)) / 2; }
      else if (i < trailEnd) {
        // Leave the dust along the completed flight path, then let it drift and disperse.
        const age = (i - 90) * .006, a = arrival(Math.max(0, trailTime - age));
        const perspective = 1 - a.z / (mobile ? 850 : 610);
        const spread = (5 + age * 16 + landedFor * 4) * Math.sqrt(p.r) * perspective;
        const angle = p.a + landedFor * .12;
        const centre = trailPoint.set(0, 5, 60).applyEuler(trailRotation.set(a.rx, a.ry, a.rz));
        x = a.x + centre.x + Math.cos(angle) * spread + Math.sin(elapsed * .8 + p.a) * landedFor * 3 * perspective;
        y = a.y + centre.y + Math.sin(angle) * spread - (age * age * 3 + landedFor * (5 + p.b * 6)) * perspective;
        z = a.z + centre.z + p.c * age * 22;
        const twinkle = .45 + .55 * (.5 + .5 * Math.sin(elapsed * (5 + p.b * 3) + p.a * 5)) ** 2;
        alpha = elapsed < age || phase === 'open' ? 0 : 1.45 * twinkle * (1 - age / 3) * (1 - smooth((landedFor - .5) / 3.5));
      } else {
        const age = t - 1.02 - p.c * .25;
        x = worldPortal.x + Math.cos(p.a) * p.r * 80 * Math.max(0, age);
        z = worldPortal.z + Math.sin(p.a) * p.r * 75 * Math.max(0, age);
        y = worldPortal.y + Math.max(0, age) * (145 + p.b * 80) - 50 * Math.max(0, age) ** 2;
        alpha = age < 0 ? 0 : .75 * (1 - smooth(age / (1.8 + p.b * .9)));
      }
      const brightness = Math.max(1, alpha); positions.set([x, y, z], i * 3); colors.set([p.color.r * brightness, p.color.g * brightness, p.color.b * brightness, clamp(alpha)], i * 4);
    }
    particleGeometry.attributes.position.needsUpdate = true; particleGeometry.attributes.color.needsUpdate = true;
    if (phase === 'open') controls.update(dt);
    renderer.render(scene, camera);
  });
  return { open, replay, attachBouquet, finishOpen, peek: active => { invitationHover = active; }, stop: () => { renderer.setAnimationLoop(null); controls.enabled = false; controls.dispose(); control.hidden = true; window.removeEventListener('pointermove',onPointerMove); window.removeEventListener('pointerout',onPointerLeave); },
    capture: () => {
      const view = { ...camera.view }; camera.clearViewOffset(); renderer.render(scene, camera);
      const image = renderer.domElement.toDataURL('image/png');
      if (view.enabled) camera.setViewOffset(view.fullWidth, view.fullHeight, view.offsetX, view.offsetY, view.width, view.height);
      return image;
    },
  };
}
