import {createStemFlight} from './flower-stall.js';
// The 3D stall: each flower's printed head pieces (model.js design()), on look-only stems, in a zinc bucket.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { COLORS, SPECIES, HOLDER, VASE, vaseFor, SLIM, LAYER, FILLER, THIN, SPRIG, LAVENDER, lavenderFlorets, DAISY_CENTER, KINK, arrange, design, petalPoint, stemPieces, slimPieces, connectorPoint, connectorOffset, stemPlan, vaseFlutes, fluted, GLAZES } from './model.js';

import { landing, stemTiming, pieceTiming } from './assembly.js';

// Tag physical printed units, rather than each mesh used to draw them.
const printed = object => { object.userData.printed = true; return object; };

const TAU = Math.PI * 2, deg = (d) => (d * Math.PI) / 180;
const FLOOR = -63;
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GREEN = '#245b3d', LEAF = '#246c46', SOIL = '#17352a';

const mix = (hex, to, t) => `#${new THREE.Color(hex).lerp(new THREE.Color(to), t).getHexString()}`;

const mats = new Map();
function plastic(color, roughness = 0.52) {
  const k = color + roughness;
  if (!mats.has(k)) {
    mats.set(k, new THREE.MeshPhysicalMaterial({
      color, roughness, clearcoat: 0.16, clearcoatRoughness: 0.5, envMapIntensity: 0.72,
      emissive: color, emissiveIntensity: 0.08, side: THREE.DoubleSide,
    }));
  }
  return mats.get(k);
}

const geos = new Map();
function petalGeo(p, floor) {
  const k = JSON.stringify([p,floor]);
  if (geos.has(k)) return geos.get(k);
  const nu = 26, nv = 12, pos = [], idx = [];
  for (const under of [false, true]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u=i/nu,v=j/nv*2-1,point=petalPoint(p,u,v,under);
    if(floor!==undefined)point[2]=under?floor:floor+p.thick+p.cup*v*v*petalPoint(p,u,1)[1]+p.curl*p.len*u*u;
    pos.push(...point);
  }
  const n = (nu + 1) * (nv + 1), id = (i, j, under) => i * (nv + 1) + j + (under ? n : 0);
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    quad(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1));
    quad(id(i, j, 1), id(i, j + 1, 1), id(i + 1, j + 1, 1), id(i + 1, j, 1));
  }
  for (let i = 0; i < nu; i++) {
    quad(id(i, 0), id(i, 0, 1), id(i + 1, 0, 1), id(i + 1, 0));
    quad(id(i, nv), id(i + 1, nv), id(i + 1, nv, 1), id(i, nv, 1));
  }
  for (let j = 0; j < nv; j++) {
    quad(id(0, j), id(0, j + 1), id(0, j + 1, 1), id(0, j, 1));
    quad(id(nu, j), id(nu, j, 1), id(nu, j + 1, 1), id(nu, j + 1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  geos.set(k, g);
  return g;
}

const sphere = new THREE.SphereGeometry(1, 28, 20);
const shadow = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

// The printed center: a raised dome on a flat foot, with bed-supported pollen nubs.
function daisyEye() {
  const g=new THREE.Group(),gold=plastic(COLORS.yellow);
  const domeGeo=geos.get('daisy-dome')||new THREE.SphereGeometry(1,32,16,0,TAU,0,Math.PI/2).rotateX(Math.PI/2);geos.set('daisy-dome',domeGeo);
  const dome=shadow(new THREE.Mesh(domeGeo,gold));
  dome.scale.set(DAISY_CENTER.diameter/2,DAISY_CENTER.diameter/2,DAISY_CENTER.height);dome.position.z=DAISY_CENTER.foot;g.add(dome);
  const footGeo=geos.get('daisy-foot')||new THREE.CylinderGeometry(DAISY_CENTER.diameter/2,DAISY_CENTER.diameter/2,DAISY_CENTER.foot,48).rotateX(Math.PI/2);geos.set('daisy-foot',footGeo);
  const foot=shadow(new THREE.Mesh(footGeo,gold));foot.position.z=DAISY_CENTER.foot/2;g.add(foot);
  // Same raised seed rings and frustum nubs as parts.scad center().
  const nubGeo=geos.get('daisy-nub')||new THREE.CylinderGeometry(.65,.95,1,10).rotateX(Math.PI/2);geos.set('daisy-nub',nubGeo);
  for(const [r,n]of [[0,1],[2.6,6],[5.1,11],[7.2,15]])for(let i=0;i<n;i++){
    const a=deg(i*360/n+r*9),nub=shadow(new THREE.Mesh(nubGeo,gold)),h=DAISY_CENTER.height*Math.sqrt(1-(r/(DAISY_CENTER.diameter/2))**2)+.6;nub.scale.z=h;nub.position.set(r*Math.cos(a),r*Math.sin(a),DAISY_CENTER.foot+h/2);g.add(nub);
  }
  return g;
}

// The flower's printed head pieces, stacked as they assemble (model.js design()).
function bloom(f) {
  const g = new THREE.Group();
  for (const piece of design(f)) {
    if (piece.piece === 'center') {
      const eye = daisyEye();
      eye.position.z = piece.z;
      g.add(printed(eye));
    }
    if (!piece.tiers) continue;
    const layer = new THREE.Group();
    layer.position.z = piece.z;
    layer.scale.setScalar(piece.scale);
    if (piece.core) {
      const profile = [[0, 0], ...piece.core, [0, piece.core.at(-1)[1]]];
      const core = shadow(new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 48).rotateX(Math.PI / 2), plastic(COLORS[piece.color] || LEAF)));
      core.userData.disposable = true; layer.add(core);
    }
    for (const t of piece.tiers) {
      for (let i = 0; i < t.n; i++) {
        const holder = new THREE.Group();
        holder.rotation.z = (i / t.n) * TAU + deg(t.phase);
        const m = shadow(new THREE.Mesh(petalGeo(t.petal,t.flat?-t.h:undefined), plastic(COLORS[piece.color] || LEAF)));
        m.position.set(t.r, 0, t.h);
        m.rotation.y = -deg(t.tilt);
        m.userData.petal = piece.role === 'bloom';
        holder.add(m);
        layer.add(holder);
      }
    }
    g.add(printed(layer));
  }
  return g;
}

const stemGeo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, HOLDER.segment - 0.6, 20).rotateX(Math.PI / 2).translate(0, 0, HOLDER.segment / 2);
const bossGeo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, HOLDER.boss, 20).rotateX(Math.PI / 2).translate(0, 0, HOLDER.boss / 2);
const leafGeo = petalGeo({ len: 44, width: 15, cup: 0.12, pointed: true, thick: LAYER });

// The existing flat leaf's SCAD hull and 2 mm ring, drawn in the same XY print plane.
function jointLeafGeo() {
  const points = [];
  for (const [x, rx, ry] of [[4, 2, 2], [22, 15, 6.3], [46, 0.6, 0.6]])
    for (let k = 0; k < 48; k++) points.push([x + rx * Math.cos(k * TAU / 48), ry * Math.sin(k * TAU / 48)]);
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (ps) => { const h = []; for (const p of ps) { while (h.length > 1 && cross(h.at(-2), h.at(-1), p) <= 0) h.pop(); h.push(p); } return h.slice(0, -1); };
  const shape = new THREE.Shape(half(points).concat(half([...points].reverse())).map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(shape, { depth: LAYER, bevelEnabled: false });
}
const jointBlade = jointLeafGeo();
const jointRingShape = new THREE.Shape().absarc(0, 0, 5.5, 0, TAU, false);
jointRingShape.holes.push(new THREE.Path().absarc(0, 0, 2.7, 0, TAU, true));
const jointRing = new THREE.ExtrudeGeometry(jointRingShape, { depth: LAYER, bevelEnabled: false });

function connectorGeo(angle) {
  const key = `connector|${angle}`;
  if (geos.has(key)) return geos.get(key);
  const d = connectorOffset(angle).x, a = deg(angle), R = SLIM.collarD / 2, points = [];
  for (const [x, h] of [[-d, SLIM.inputTop], [0, SLIM.printTop]]) for (const z of [0, h]) for (let k = 0; k < 24; k++)
    points.push([x + R * Math.cos(k * TAU / 24), R * Math.sin(k * TAU / 24), z]);
  const side = (p) => (p[0] + d) * Math.sin(a) + (p[2] - SLIM.mouthZ) * Math.cos(a) - 0.01;
  const clipped = points.filter((p) => side(p) >= 0);
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
    const A = points[i], B = points[j], u = side(A), v = side(B);
    if (u * v < 0) clipped.push(A.map((n, k) => n + (B[k] - n) * u / (u - v)));
  }
  const geometry = new ConvexGeometry(clipped.map((p) => new THREE.Vector3(...connectorPoint(p, angle))));
  geos.set(key, geometry);
  return geometry;
}

// One stem as it assembles: a boss on the insert, a straight segment, a flat leaf ring (if it has one), the
// bent segment, then straight segments, all in the stem's own frame (model.js arrange()). Returns the stem
// and the turn that points a head along the stem's end.
function buildStem(at, leaves, index) {
  const z = new THREE.Vector3(at.dir.x, at.dir.y, at.dir.z), x = new THREE.Vector3(at.out.x, at.out.y, at.out.z);
  // The stem's frame: z up the peg, x the way it leans. The bent segment turns toward +x.
  const frame = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z));
  const bend = deg(at.bend + (at.kink || 0));
  const turn = frame.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), bend));
  const stem = new THREE.Group();
  stem.position.set(at.socket.x, at.socket.y, at.socket.z);
  stem.quaternion.copy(frame);
  if (at.loose) {
    if (at.slim) {
      // parent: the group the next piece goes in; base: where along the stem that group starts. A bent stem's
      // pieces after the first go in a group turned by the bend, past the bent piece (model.js stemFrame()).
      let z = 0, parent = stem, base = 0;
      const R = SLIM.collarD / 2;
      for (const piece of stemPlan(at)) {
        if(piece.piece === 'stem') {
          const len=piece.length,r=SLIM.shaftD/2,profile=[[0,0],[R,0],[R,SLIM.socketH],[r,SLIM.socketH+SLIM.shoulder],[r,len-SLIM.topH-SLIM.shoulder],[R,len-SLIM.topH],[R,len],[0,len]];
          const geo=new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),24).rotateX(Math.PI/2),m=shadow(new THREE.Mesh(geo,plastic(GREEN,.5)));
          m.position.z=piece.start-base;m.userData.disposable=true;parent.add(printed(m));
        } else if(piece.piece === 'leaf') {
          const leaf=new THREE.Group();leaf.position.z=piece.start-base;leaf.rotation.z=deg(at.collarLeaf);
          for(const geo of [jointBlade,jointRing])leaf.add(shadow(new THREE.Mesh(geo,plastic(LEAF))));parent.add(printed(leaf));
        } else if(piece.piece === 'bend') {
          const k=deg(piece.angle),rr=KINK.arc/k;
          const arc=new THREE.CatmullRomCurve3(Array.from({length:13},(_,j)=>{const a=k*j/12;return new THREE.Vector3(rr*(1-Math.cos(a)),0,piece.start-base+KINK.straight+rr*Math.sin(a));}));
          const straight=new THREE.CylinderGeometry(R,R,KINK.straight,20).rotateX(Math.PI/2).translate(0,0,piece.start-base+KINK.straight/2);
          const unit=printed(new THREE.Group());
          for(const geo of [straight,new THREE.TubeGeometry(arc,16,R,16)]){const m=shadow(new THREE.Mesh(geo,plastic(GREEN,.5)));m.userData.disposable=true;unit.add(m);}
          parent.add(unit);
          const upper=new THREE.Group();upper.position.set(rr*(1-Math.cos(k)),0,piece.start-base+KINK.straight+rr*Math.sin(k));upper.rotation.y=k;parent.add(upper);parent=upper;base=piece.end;
        }
        z=piece.end;
      }
      if (at.bend) {
        const joint = shadow(new THREE.Mesh(connectorGeo(at.bend), plastic(GREEN, 0.5)));
        joint.position.z = z - base; parent.add(printed(joint));
      }
    } else {
      const geo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, at.length, 20).rotateX(Math.PI / 2).translate(0, 0, at.length / 2);
      const m = shadow(new THREE.Mesh(geo, plastic(GREEN, 0.5)));
      m.userData.disposable = true; stem.add(printed(m));
    }
    return { stem, turn };
  }
  stem.add(shadow(new THREE.Mesh(bossGeo, plastic(SOIL, 0.8))));
  const segment = (parent, s, units = 1) => {
    const seg = shadow(new THREE.Mesh(stemGeo, plastic(GREEN, 0.5)));
    seg.position.z = s;
    seg.scale.z = units;
    parent.add(seg);
  };
  let s = HOLDER.boss;
  segment(stem, s);
  s += HOLDER.segment;
  if (leaves) {
    const leaf = shadow(new THREE.Mesh(leafGeo, plastic(index % 2 ? LEAF : '#327f53')));
    leaf.position.z = s + LAYER;
    leaf.rotation.z = deg((at.leafTurn || [0, 0])[0]);  // as model.js chose it
    stem.add(leaf);
    s += LAYER;
  }
  // The bent segment: 10 mm straight, then a 20 mm arc (straight when there's no bend).
  const r = bend ? 20 / bend : 0, arc = [];
  for (let k = 0; k <= 8; k++) arc.push(bend ? new THREE.Vector3(r - r * Math.cos((bend * k) / 8), 0, s + 10 + r * Math.sin((bend * k) / 8)) : new THREE.Vector3(0, 0, s + 10 + (20 * k) / 8));
  arc.unshift(new THREE.Vector3(0, 0, s));
  const tube = shadow(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc), 16, HOLDER.stemD / 2, 20), plastic(GREEN, 0.5)));
  tube.userData.disposable = true;
  stem.add(tube);
  const upper = new THREE.Group();
  upper.position.copy(arc[arc.length - 1]);
  upper.rotation.y = bend;
  let u = 0;
  if (leaves && at.segments >= 4) {  // the second leaf ring, just above the bend
    const leaf = shadow(new THREE.Mesh(leafGeo, plastic(index % 2 ? '#327f53' : LEAF)));
    leaf.position.z = LAYER;
    leaf.rotation.z = Math.PI / 2 + deg((at.leafTurn || [0, 0])[1]);
    upper.add(leaf);
    u = LAYER;
  }
  // Above the bend, draw each printed piece (or the part of one that runs past unit 2) with its joints.
  for (const p of stemPieces(at.segments, at.bend, leaves)) {
    const from = Math.max(p.start, 2), to = p.start + p.units;
    if (to > from) segment(upper, u + (from - 2) * HOLDER.segment, to - from);
  }
  stem.add(upper);
  return { stem, turn };
}

// A thin flower as printed flat and stood up (scad/parts.scad thin_lavender / thin_sprig): a foot on the peg,
// then one curving 4 mm stem in the plane of its peg's lean, with flat buds or blossom clusters.
const footGeo = new THREE.CylinderGeometry(5, 5, THIN.foot, 20).rotateX(Math.PI / 2).translate(0, 0, THIN.foot / 2);
const hubGeo = new THREE.CylinderGeometry(SPRIG.hubD / 2, SPRIG.hubD / 2, SPRIG.hubH, 24);
function buildThin(p, kind, color, index) {
  const g = new THREE.Group();
  const x = new THREE.Vector3(p.out.x, p.out.y, p.out.z), z = new THREE.Vector3(p.dir.x, p.dir.y, p.dir.z);
  g.position.set(p.socket.x, p.socket.y, p.socket.z);
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z));
  if (!p.loose) g.add(shadow(new THREE.Mesh(footGeo, plastic(GREEN, 0.5))));
  const b = deg(p.bend), r = b ? p.len / b : 0;
  const foot = p.loose ? 0 : THIN.foot;
  const at = (s) => (b ? new THREE.Vector3(r - r * Math.cos((b * s) / p.len), 0, foot + r * Math.sin((b * s) / p.len)) : new THREE.Vector3(0, 0, foot + s));
  const across = (s) => new THREE.Vector3(Math.cos((b * s) / p.len), 0, -Math.sin((b * s) / p.len));  // in the plane, square to the stem
  const along = (s) => new THREE.Vector3(Math.sin((b * s) / p.len), 0, Math.cos((b * s) / p.len));
  let part = kind === 'lavender' ? g : printed(new THREE.Group());
  if (part !== g) g.add(part); else printed(g);
  const tube = (pts, radius) => {
    const m = shadow(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, radius, 8), plastic(GREEN, 0.5)));
    m.userData.disposable = true;
    part.add(m);
  };
  tube(Array.from({ length: 13 }, (_, k) => at((p.len * k) / 12)), 1.9);
  const dot = (pos, sx, sy, sz, c) => {
    const m = shadow(new THREE.Mesh(sphere, plastic(c)));
    m.position.copy(pos);
    m.scale.set(sx, sy, sz);
    part.add(m);
  };
  if (kind === 'lavender') {
    const budGeo=geos.get('lavender-bud')||new THREE.CylinderGeometry(LAVENDER.topScale,1,LAVENDER.thick,20).rotateX(Math.PI);geos.set('lavender-bud',budGeo);
    for(const bud of lavenderFlorets(p.len)){
      const m=shadow(new THREE.Mesh(budGeo,plastic(color)));m.scale.set(bud.rx,1,bud.ry);
      m.position.copy(at(bud.s)).addScaledVector(across(bud.s),bud.x);m.position.y=-LAVENDER.thick/2;
      m.rotation.y=b*bud.s/p.len-deg(bud.angle);part.add(m);
    }
  } else {
    // A hub on the tip holds SPRIG.fins flat fins all round, each a fan of twigs ending in clusters of tiny florets.
    const up = along(p.len), side = across(p.len), top = at(p.len).addScaledVector(up, SPRIG.hubH - SPRIG.socket);
    const hub = shadow(new THREE.Mesh(hubGeo, plastic(GREEN, 0.5)));
    hub.position.copy(top).addScaledVector(up, -SPRIG.hubH / 2);
    hub.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
    g.add(printed(hub));
    for (let k = 0; k < SPRIG.fins; k++) {
      part = printed(new THREE.Group()); g.add(part);
      const radial = side.clone().applyAxisAngle(up, (2 * Math.PI * k) / SPRIG.fins), root = top.clone().addScaledVector(radial, SPRIG.root);
      for (const [ang, len] of SPRIG.twigs) {
        const a = deg(ang), dir = up.clone().multiplyScalar(Math.cos(a)).addScaledVector(radial, Math.sin(a));
        const square = radial.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, -Math.sin(a));  // in the fin, across the twig
        const end = root.clone().addScaledVector(dir, len);
        tube([root, end], 1.1);
        for (const [u, v] of SPRIG.florets) dot(end.clone().addScaledVector(square, u).addScaledVector(dir, v), SPRIG.floret, SPRIG.floret, SPRIG.floret, color);
      }
    }
  }
  return g;
}

// A filler: baby's breath (a thin flat piece) or a foliage spray on its stem (model.js FILLER).
function buildFiller(p, index) {
  if (p.thin) return buildThin(p, 'sprig', COLORS.white, index);
  const g = new THREE.Group();
  const { stem, turn } = buildStem(p, false, index);
  g.add(stem);
  const top = new THREE.Group();
  top.position.set(p.x, p.y, p.z);
  top.quaternion.copy(turn);
  if (p.slim) {
    const hub = shadow(new THREE.Mesh(new THREE.CylinderGeometry(4, 4, SLIM.foliageHubH, 20).rotateX(Math.PI / 2).translate(0, 0, SLIM.foliageHubH / 2), plastic(GREEN)));
    hub.userData.disposable = true; top.add(hub);
  }
  for (const [len, width, lean, az] of p.foliageLeaves || (p.slim ? SLIM.foliageLeaves : FILLER.foliage.leaves)) {
    const leaf = new THREE.Group();
    leaf.position.z = 6;
    leaf.rotation.set(0, 0, deg(az));
    const blade = shadow(new THREE.Mesh(petalGeo({ len, width, cup: 0.15, pointed: true, thick: 1.8 }), plastic(index % 2 ? LEAF : '#327f53')));
    blade.rotation.y = -deg(90 - lean);
    leaf.add(blade);
    top.add(leaf);
  }
  g.add(printed(top));
  return g;
}

// One flower as it assembles: its stem, then the head pieces along the stem's end.
function buildFlower(f, at, index) {
  const g = new THREE.Group();
  g.userData.fid = f.id;
  const P = new THREE.Vector3(at.x, at.y, at.z);
  if (at.thin) {
    g.add(buildThin(at, 'lavender', COLORS[f.color], index));
  } else {
    const { stem, turn } = buildStem(at, SPECIES[f.species].leaves, index);
    g.add(stem);
    const head = bloom(f);
    head.position.copy(P);
    head.quaternion.copy(turn);
    head.userData.rest = head.quaternion.clone();
    head.userData.base = P.clone();
    g.add(head);
    g.userData.head = head;
  }
  g.userData.anchor = P;
  return g;
}

// Galvanised spangle: irregular crystal facets, used for both colour and roughness.
function spangle() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#c3cccd';
  x.fillRect(0, 0, c.width, c.height);
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1500; i++) {
    const px = rnd() * c.width, py = rnd() * c.height, r = 9 + rnd() * 30, sides = 5 + Math.floor(rnd() * 3), l = 172 + Math.floor(rnd() * 56), turn = rnd() * TAU;
    x.fillStyle = `rgb(${l},${l + 5},${l + 7})`;
    x.beginPath();
    for (let k = 0; k < sides; k++) {
      const a = turn + (k / sides) * TAU, d = r * (0.65 + rnd() * 0.5);
      x[k ? 'lineTo' : 'moveTo'](px + d * Math.cos(a), py + d * Math.sin(a));
    }
    x.fill();
  }
  const make = (srgb) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1.6, 0.8);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  return { map: make(true), rough: make(false) };
}

function bucket() {
  const g = new THREE.Group();
  const { map, rough } = spangle();
  const zinc = new THREE.MeshStandardMaterial({ map, roughnessMap: rough, color: '#aeb9bb', metalness: 0.9, roughness: 0.55, envMapIntensity: 1.1, side: THREE.DoubleSide });
  const profile = [[0, -92], [34, -92], [36, -89], [38, -80], [39, -78], [41, -76], [46, -40], [47, -38], [49, -36], [54, -3], [55, 0], [56, 2], [53, 3], [50, 0]];
  const lathe = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), 64);
  const up = lathe.attributes.position, uv = lathe.attributes.uv;
  for (let i = 0; i < up.count; i++) uv.setY(i, (up.getY(i) + 92) / 95);
  const body = shadow(new THREE.Mesh(lathe, zinc));
  body.rotation.x = Math.PI / 2;
  g.add(body);
  // The printed insert's top face, where the pegs stand.
  const soil = new THREE.Mesh(new THREE.CircleGeometry(52, 48), new THREE.MeshStandardMaterial({ color: SOIL, roughness: 1 }));
  soil.position.z = HOLDER.soil;
  g.add(soil);
  for (const side of [1, -1]) {
    const ear = shadow(new THREE.Mesh(new THREE.TorusGeometry(5, 1.3, 8, 18), zinc));
    ear.position.set(side * 56, 0, -6);
    ear.rotation.x = Math.PI / 2;
    g.add(ear);
  }
  return g;
}

function vase(v = VASE) {
  const floorR = v.profile[0][0] + (v.profile[1][0] - v.profile[0][0]) * v.floor / v.profile[1][1] - v.wall;
  const profile = [[0, 0], ...v.profile, ...v.profile.slice(1).reverse().map(([r, z]) => [r - v.wall, z]), [floorR, v.floor], [0, v.floor]];
  // Lathe around y, then push each point out by its flute (model.js fluted); x = r sin(a), z = r cos(a).
  const flutes = vaseFlutes(v), geo = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), Math.max(96, flutes.count * 8)), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
    if (r < 1e-6) continue;
    const k = fluted(r, Math.atan2(x, z), flutes) / r;
    pos.setX(i, x * k); pos.setZ(i, z * k);
  }
  geo.computeVertexNormals();
  const m = shadow(new THREE.Mesh(geo, plastic(GLAZES[v.color] || GLAZES.cream, 0.34)));
  m.rotation.x = Math.PI / 2;
  m.userData.disposable = true;
  return m;
}


function contactShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const fade = x.createRadialGradient(128, 128, 18, 128, 128, 126);
  fade.addColorStop(0, 'rgba(1,14,10,.95)');
  fade.addColorStop(0.4, 'rgba(1,14,10,.62)');
  fade.addColorStop(1, 'rgba(3,22,17,0)');
  x.fillStyle = fade;
  x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(250, 250), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = FLOOR + 0.2;
  return m;
}

// Tiers of market buckets as one seamless strip (it wraps the stall's back wall), blurred like a distant,
// out-of-focus background. The bottom edge is the wall's foot, where the lowest buckets stand on the floor.
function paintStall() {
  const w = 2048, h = 640, sharp = document.createElement('canvas'), c = sharp.getContext('2d');
  sharp.width = w; sharp.height = h;
  c.fillStyle = '#0f4a3b';
  c.fillRect(0, 0, w, h);
  const palette = ['#ff7ba2', '#ffd83d', '#fff9ec', '#ef7f5f', '#d4274a', '#a896dc', '#f5a97a', '#ee6f92', '#f7c21c'];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // [bucket rim height, spacing, scale]: five shelves of small buckets, the lowest standing on the floor.
  [[112, 82, 0.5], [232, 90, 0.58], [356, 98, 0.66], [478, 106, 0.74], [590, 116, 0.82]].forEach(([y, step, s]) => {
    for (let x = 0; x < w; x += step) {
      const px = x + rnd() * 24, py = y + (rnd() - 0.5) * 16, base = palette[Math.floor(rnd() * palette.length)];
      const second = palette[Math.floor(rnd() * palette.length)], blooms = [];
      for (let k = 0; k < 34; k++) blooms.push([rnd() < 0.2 ? '#3f8a5c' : rnd() < 0.82 ? base : second, (rnd() - 0.5) * 92 * s, -14 * s + (rnd() - 0.5) * 66 * s, (8 + rnd() * 12) * s]);
      for (const dx of [0, -w, w]) {  // drawn at both ends too, so the strip wraps without a seam
        for (const [fill, bx, by, r] of blooms) { c.fillStyle = fill; c.beginPath(); c.arc(px + dx + bx, py + by, r, 0, TAU); c.fill(); }
        c.fillStyle = '#aab8b8';
        c.beginPath();
        c.moveTo(px + dx - 36 * s, py + 18 * s);
        c.lineTo(px + dx + 36 * s, py + 18 * s);
        c.lineTo(px + dx + 27 * s, py + 76 * s);
        c.lineTo(px + dx - 27 * s, py + 76 * s);
        c.fill();
        c.fillStyle = '#dbe3e3';
        c.fillRect(px + dx - 38 * s, py + 14 * s, 76 * s, 7 * s);
      }
    }
  });
  const soft = document.createElement('canvas'), out = soft.getContext('2d');
  soft.width = w; soft.height = h;
  out.filter = 'blur(7px) saturate(1.16)';
  for (const dx of [0, -w, w]) out.drawImage(sharp, dx, 0);  // blur across the wrap too
  out.filter = 'none';
  const dim = out.createLinearGradient(0, 0, 0, h);  // the upper shelves recede into the awning's shade
  dim.addColorStop(0, 'rgba(10,51,40,.55)');
  dim.addColorStop(0.55, 'rgba(10,51,40,.12)');
  dim.addColorStop(1, 'rgba(10,51,40,0)');
  out.fillStyle = dim;
  out.fillRect(0, 0, w, h);
  return soft;
}

// The stall as a place the camera moves through: a floor that the vase and its shadow stand on, and the buckets
// painted on a ring-shaped back wall. Turning the bouquet or looking down from the top now shows the same space
// from another angle; the old backdrop was a flat picture that stayed put while the bouquet turned.
// The wall is a tiered stand: shelves rise and lean back (650 at the floor, 1150 at the top), so from the usual
// 30° downward view the buckets climb away behind the bouquet instead of hiding above the frame. Two repeats of
// the strip keep the buckets in proportion on its slope.
const STALL_R = 650, STALL_TOP = 1150, STALL_H = 700;
function stallWorld() {
  const world = new THREE.Group();
  // A pool of light under the bouquet that falls into shade toward the wall, like the stall's lamp.
  const pool = document.createElement('canvas');
  pool.width = pool.height = 512;
  const p = pool.getContext('2d'), light = p.createRadialGradient(256, 256, 0, 256, 256, 256);
  light.addColorStop(0, '#2a8a63'); light.addColorStop(0.08, '#1f7a56'); light.addColorStop(0.24, '#145f45'); light.addColorStop(0.34, '#0e4636'); light.addColorStop(1, '#0a3328');
  p.fillStyle = light; p.fillRect(0, 0, 512, 512);
  const ground = new THREE.CanvasTexture(pool); ground.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(STALL_TOP * 2, 96), new THREE.MeshStandardMaterial({ map: ground, roughness: 0.96, metalness: 0, envMapIntensity: 0.35 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR - 0.6; floor.receiveShadow = true;
  const map = new THREE.CanvasTexture(paintStall());
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.repeat.x = 2; map.anisotropy = 4;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(STALL_TOP, STALL_R, STALL_H, 128, 1, true), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide }));
  wall.position.y = FLOOR - 0.6 + STALL_H / 2;
  world.add(floor, wall);
  return world;
}

export function createGarden(stage, { onPick, onFrame, onAssembly = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.querySelector('.scene').appendChild(renderer.domElement);
  const backdrop = stage.querySelector('.backdrop');
  if (backdrop) backdrop.style.display = 'none';  // the stall is now part of the 3D scene (stallWorld)

  const scene = new THREE.Scene();
  const world = stallWorld();
  scene.add(world);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
  const key = new THREE.DirectionalLight('#fff0dc', 1.35);
  key.position.set(150, 320, 210);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -280, right: 280, top: 320, bottom: -280, near: 10, far: 1000 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.6;
  scene.add(key);
  const groundShadow = contactShadow();
  scene.add(groundShadow);
  const root = new THREE.Group();
  root.rotation.x = -Math.PI / 2;
  scene.add(root);
  const pail = bucket();
  pail.scale.setScalar(0.68); pail.visible=false;
  root.add(pail);
  let vaseSpec = VASE, looseVase = vase(vaseSpec);
  looseVase.visible = false; root.add(looseVase);
  let loose = false, showVase = true;
  const setMode = (on) => { if(loose===on)return; if (loose !== on) { finishAssembly(); assemblyKey = null; } loose = on; stage.dataset.loose = String(on); pail.visible = !on && live.size>0; looseVase.visible = on && showVase && live.size>0; root.position.y = on ? FLOOR-(showVase?0:vaseSpec.floor) : 0; controls.autoRotate = !on && !STILL; };

  const camera = new THREE.PerspectiveCamera(30, 1, 1, 4000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = 1.62;
  controls.autoRotate = !STILL;
  controls.autoRotateSpeed = 0.5;
  let orbitTo = null, lift = 0, liftTo = 0, zoomTo = 1, topInset = 0, bottomInset = 0;
  renderer.domElement.addEventListener('pointerdown', () => { controls.autoRotate = false; orbitTo = null; });
  // On touch screens a vertical swipe scrolls to the kit; a sideways one turns the bouquet.
  if (matchMedia('(pointer: coarse)').matches) renderer.domElement.style.touchAction = 'pan-y';

  const live = new Map(), grow = new Map(), bend = new Map(), turning = new Set(), flights=new Map();
  let chosen = null, assembly = null, assemblyKey = null;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function finishTransfers(){for(const {g,ticket}of flights.values()){g.visible=true;ticket.cancel();}flights.clear();stage.dataset.transferring='0';}
  function finishAssembly() {
    finishTransfers();
    if (assembly) for (const a of assembly.parts) {
      a.object.position.copy(a.position); a.object.quaternion.copy(a.rotation); a.object.visible = a.visible;
    }
    assembly = null; stage.dataset.assembling = 'false'; onAssembly(false);
  }
  function replayAssembly(arrivals=null) {
    finishAssembly();
    if ((!loose && !arrivals) || motion.matches || !live.size) return;
    grow.clear(); bend.clear();
    const parts = [], stems = arrivals?[...live].filter(([id])=>arrivals.has(id)).map(([,g])=>g):[...live.values(), ...(fill?.children || [])];
    if(!stems.length)return;
    const save = (object, start, duration, height, twist, drift = 0, reveal = start) => parts.push({
      object, position: object.position.clone(), rotation: object.quaternion.clone(), visible: object.visible,
      start, duration, height, twist, drift, reveal,
    });
    // The checked lower framework stays seated; lifting or sliding it can cross the neck.
    root.updateMatrixWorld(true);
    const rim = new THREE.Box3().setFromObject(loose?looseVase:pail).max.y + 6;
    stems.forEach((stem, i) => {
      const start = arrivals?i*.07:stemTiming(i, stems.length); let units = [];
      stem.traverse(o => { if (o.userData.printed) units.push(o); });
      save(stem, start, 0.01, 0, 0);
      // Include only whole printed parts above the vase, with room for the click recoil.
      units = units.filter(o => new THREE.Box3().setFromObject(o).min.y >= rim);
      units.forEach((o, j) => save(o, arrivals?start+j*.012:pieceTiming(start, j, units.length), arrivals ? .48 : 1.05, 18 + Math.min(j, 6), (j % 2 ? 1 : -1) * 0.18));
    });
    assembly = { parts, start: performance.now(), end: Math.max(...parts.map(p => p.start + p.duration)) };
    stage.dataset.assembling = 'true'; onAssembly(true); updateAssembly(0);
  }
  function updateAssembly(elapsed) {
    if (!assembly) return;
    if (motion.matches || elapsed >= assembly.end) { finishAssembly(); return; }
    for (const a of assembly.parts) {
      const p = landing(elapsed, a.start, a.duration);
      a.object.visible = a.visible && elapsed >= a.reveal;
      a.object.position.copy(a.position);
      a.object.position.z += p.lift * a.height;
      a.object.position.x += p.turn * a.drift;
      a.object.quaternion.copy(a.rotation);
      if (a.twist) a.object.rotateZ(p.turn * a.twist);
    }
  }
  motion.addEventListener('change', () => { if (motion.matches) finishAssembly(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) finishAssembly(); });
  const offset = new THREE.Vector3(), orbit = new THREE.Spherical();
  const Z = new THREE.Vector3(0, 0, 1), want = new THREE.Quaternion(), toCamera = new THREE.Vector3(), target = new THREE.Vector3();
  let frameTo = 330, frameTop = 110, signature = new Map(), fill = null;
  const frameFor = () => {
    const portrait = stage.clientWidth / Math.max(stage.clientHeight, 1) < 1;
    const d = (frameTo + 520) * (portrait ? 1.5 : 1);
    controls.minDistance = d * 0.45;
    controls.maxDistance = d * 1.5;
    return d;
  };
  let reviewView = new URLSearchParams(location.search).get('view') || 'front';
  const viewAngles = {front:[.093,Math.PI/6],quarter:[.78,Math.PI/6],side:[Math.PI/2+.093,Math.PI/6],top:[.093,1.45]};
  const setView = name => {reviewView=name;controls.autoRotate=false;orbitTo=null;place();};
  const place = () => {
    const d = frameFor();
    // Aim over halfway up the bouquet, so its top sits below the card row, and look down about 30° so the
    // upright heads on top of a dome show their faces instead of their sides.
    const aim = (stage.clientWidth / Math.max(stage.clientHeight, 1) < 1 ? 56 : 28) + 0.55 * Math.max(0, frameTop - 60);
    controls.target.set(0, aim, 0);
    const [az,el]=loose ? (viewAngles[reviewView] || viewAngles.front) : viewAngles.front;
    camera.position.set(d*Math.sin(az)*Math.cos(el),aim+d*Math.sin(el),d*Math.cos(az)*Math.cos(el));
    fitFrame();
  };

  // Keep the whole bouquet, crown top to vase base, between the cards over the stage's top (topInset px) and the
  // message area over its bottom (bottomInset px): when it doesn't fit, zoom out and shift as little as needed.
  // Measured with an unshifted copy of the camera.
  function fitFrame() {
    let drop = 0, fit = 1;
    const h = stage.clientHeight;
    if (live.size) {
      const ref = camera.clone();
      ref.zoom = 1; ref.clearViewOffset(); ref.lookAt(controls.target); ref.updateProjectionMatrix(); ref.updateMatrixWorld();
      const screenY = (x, y, z) => ((1 - new THREE.Vector3(x, y, z).project(ref).y) / 2) * h;
      const yT = Math.min(...[...live.keys()].map((id) => { const s = screenOf(id, ref); return s ? s.y - s.r : Infinity; }));
      const box = new THREE.Box3().setFromObject(loose ? looseVase : pail);
      const yB = Math.max(...[box.min.x, box.max.x].flatMap((x) => [box.min.z, box.max.z].map((z) => screenY(x, box.min.y, z))));
      const T = topInset ? topInset + 16 : 0, B = h - bottomInset - 8, c = h / 2;
      if (yT < T || yB > B) {
        fit = Math.min(1, (B - T) / (yB - yT));
        const lo = T - c - (yT - c) * fit, hi = B - c - (yB - c) * fit;
        drop = Math.max(lo, Math.min(hi, 0));
      }
    }
    liftTo = -drop; zoomTo = fit;
  }

  // Shifts the picture up, so a taller message area under the bouquet doesn't cover it.
  function frameOffset() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (Math.abs(lift) < 0.5) camera.clearViewOffset();
    else camera.setViewOffset(w, h, 0, lift, w, h);
    camera.updateProjectionMatrix();
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / Math.max(h, 1);
    frameOffset();
    fitFrame();
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  place();

  function discard(g) {
    g.traverse((o) => { if (o.userData.disposable) o.geometry.dispose(); });
    root.remove(g);
  }

  const photos=new Map();
  function previewFlower(f){
    const photoKey=JSON.stringify({...f,id:0});if(photos.has(photoKey))return photos.get(photoKey);
    const showroom=new THREE.Scene();showroom.environment=scene.environment;
    showroom.add(new THREE.HemisphereLight('#fff8ec','#355345',2));const light=key.clone();light.castShadow=false;showroom.add(light);
    const display=new THREE.Group();display.rotation.x=-Math.PI/2;showroom.add(display);
    const p={x:0,y:0,z:183,socket:{x:0,y:0,z:0},dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},bend:0,kink:0,loose:true,slim:f.species!=='lavender',thin:f.species==='lavender',length:180,len:180,collarLeaf:0,collarLeafZ:120};
    const flower=buildFlower(f,p,0),pot=pail.clone();pot.scale.setScalar(.62);const left=flower.clone(),right=flower.clone();left.position.set(-28,0,-15);left.rotation.y=-.12;right.position.set(28,0,-8);right.rotation.y=.12;display.add(left,right,flower,pot);
    const photoCamera=new THREE.OrthographicCamera(-147,147,165,-165,1,1500);photoCamera.position.set(180,360,500);photoCamera.lookAt(0,65,0);photoCamera.updateMatrixWorld();
    const size=renderer.getSize(new THREE.Vector2());renderer.setSize(320,360,false);
    pot.visible=false;left.visible=right.visible=false;
    // Catalogue: a single bloom, framed to show its petal design rather than bare stem.
    const lavender=f.species==='lavender',half=lavender?40:47;
    if(lavender){left.visible=right.visible=true;left.position.set(-12,0,-8);right.position.set(12,0,-3);left.rotation.y=-.04;right.rotation.y=.04;}
    const detail=new THREE.OrthographicCamera(-half*8/9,half*8/9,half,-half,1,1500);detail.position.set(95,350,330);detail.lookAt(0,lavender?145:185,0);
    renderer.render(showroom,detail);const bucket=renderer.domElement.toDataURL('image/png');left.visible=right.visible=false;
    renderer.render(showroom,photoCamera);const stem=renderer.domElement.toDataURL('image/png');renderer.setSize(size.x,size.y,false);
    flower.traverse(o=>{if(o.userData.disposable)o.geometry.dispose();});
    const result={bucket,stem};if(photos.size>=32)photos.clear();photos.set(photoKey,result);return result;
  }
  function pickFlower(f,button){controls.autoRotate=false;return createStemFlight(previewFlower(f).stem,button,stage);}
  function transferFlower(id,ticket){
    const g=live.get(id);if(!g){ticket?.cancel();return;}if(!ticket)return;
    root.updateMatrixWorld(true);
    const visibility=[];scene.traverse(o=>{if(o.isMesh){visibility.push([o,o.visible]);let parent=o,belongs=false;while(parent){if(parent===g)belongs=true;parent=parent.parent;}o.visible=o.visible&&belongs;}});
    // A depth-only vessel masks the portion of the seated stem inside it.
    const writes=new Map();for(const mask of [!loose?pail:showVase?looseVase:null].filter(Boolean))mask.traverse(o=>{if(o.isMesh){o.visible=true;for(const m of [o.material].flat()){if(!writes.has(m))writes.set(m,m.colorWrite);m.colorWrite=false;}}});
    renderer.render(scene,camera);
    const box=new THREE.Box3().setFromObject(g),points=[];for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])points.push(new THREE.Vector3(x,y,z).project(camera));
    const w=stage.clientWidth,h=stage.clientHeight,x=Math.max(0,Math.floor(Math.min(...points.map(p=>(p.x+1)*w/2))-3)),y=Math.max(0,Math.floor(Math.min(...points.map(p=>(1-p.y)*h/2))-3));
    const width=Math.max(1,Math.min(w-x,Math.ceil(Math.max(...points.map(p=>(p.x+1)*w/2))-x+3))),height=Math.max(1,Math.min(h-y,Math.ceil(Math.max(...points.map(p=>(1-p.y)*h/2))-y+3)));
    const crop=document.createElement('canvas');crop.width=width*2;crop.height=height*2;const ratio=renderer.domElement.width/w;
    crop.getContext('2d').drawImage(renderer.domElement,x*ratio,y*ratio,width*ratio,height*ratio,0,0,crop.width,crop.height);
    for(const [m,write]of writes)m.colorWrite=write;for(const [o,visible]of visibility)o.visible=visible;
    const rect=stage.getBoundingClientRect();g.visible=false;flights.set(id,{g,ticket});stage.dataset.transferring=String(flights.size);
    ticket.land({src:crop.toDataURL('image/png'),x:rect.left+x,y:rect.top+y,width,height},()=>{g.visible=true;if(flights.get(id)?.ticket===ticket)flights.delete(id);stage.dataset.transferring=String(flights.size);});
  }
  function setFlowers(flowers, at, { refit = false, fillers = [], vase: requestedVase, presentation = 'vase', arrivals = new Map() } = {}) {
    const key = JSON.stringify([loose, flowers, [...at], fillers, requestedVase, presentation]);
    if (assemblyKey === key) { if (refit) place(); return; }
    finishAssembly();assemblyKey = key;
    const spec = requestedVase || vaseFor(flowers);
    if (spec !== vaseSpec) {
      root.remove(looseVase); looseVase.traverse((o) => { if (o.userData.disposable) o.geometry.dispose(); });
      vaseSpec = spec; looseVase = vase(spec); looseVase.visible = loose; root.add(looseVase);
    }
    showVase=presentation!=='bouquet';pail.visible=!loose&&flowers.length>0;looseVase.visible=loose&&showVase&&flowers.length>0;root.position.y=loose?FLOOR-(showVase?0:vaseSpec.floor):0;stage.dataset.presentation=showVase?'vase':'bouquet';
    const seen = new Set();
    flowers.forEach((f, i) => {
      const p = at.get(f.id), sig = JSON.stringify([f.species, f.color, f.width, f.mm, f.stage, f.form, p.x, p.y, p.z, p.collarLeaf, p.collarLeafZ, p.kink, p.bend, p.top, p.bendAt, p.domeRoute, p.socket, p.dir, p.out, p.head]);
      seen.add(f.id);
      if (signature.get(f.id) === sig) return;
      const old = live.get(f.id), oldWidth = old?.userData.width;
      if (old) discard(old);
      const g = buildFlower(f, p, i);
      g.userData.width = f.width;
      root.add(g);
      live.set(f.id, g);
      signature.set(f.id, sig);
      if (!loose && !old && !STILL && g.userData.head) grow.set(f.id, { t: -i * 0.012, head: g.userData.head, to: g.userData.head.scale.x });
      if (!loose && old && !STILL && oldWidth && oldWidth !== f.width) bend.set(f.id, { t: 0, head: g.userData.head, from: oldWidth / f.width });
    });
    for (const [id, g] of live) {
      if (!seen.has(id)) { discard(g); live.delete(id); signature.delete(id); }
    }
    // Fillers aren't selectable; they're rebuilt with the bouquet.
    if (fill) discard(fill);
    fill = new THREE.Group();
    if (!loose) arrange(flowers).fillers.forEach((p, i) => fill.add(buildFiller(p, i)));
    else fillers.forEach((p, i) => fill.add(buildFiller(p, i)));
    root.add(fill);
    if(loose&&!showVase&&flowers.length)root.position.y=FLOOR-Math.min(...[...at.values(),...fillers].map(p=>p.socket.z))+4;
    const reach = Math.max(120, ...[...at.values()].map((p) => Math.hypot(p.x, p.y, p.z)));
    if (refit || !flowers.length) { frameTo = reach; frameTop = Math.max(60, ...[...at.values()].map((p) => p.z + (loose ? FLOOR : 0))); place(); }
    if (chosen !== null) turning.add(chosen);
    for(const [id,ticket]of arrivals)transferFlower(id,ticket);if(!arrivals.size&&!document.body.classList.contains('guided-builder'))replayAssembly();
  }

  function select(id) {
    if (chosen !== null) turning.add(chosen);
    chosen = id;
    if (id === null) return;
    turning.add(id);
    // Swing the camera round to the side the flower faces; the root maps (x, y) to world (x, -z).
    const base = live.get(id)?.userData.head?.userData.base;
    if (base && Math.hypot(base.x, base.y) > 12) {
      controls.autoRotate = false;
      orbitTo = Math.max(-1.25, Math.min(1.25, Math.atan2(base.x, -base.y)));
    }
  }

  const tmp = new THREE.Vector3();
  const screenOf = (id, cam = camera) => {
    const g = live.get(id);
    if (!g) return null;
    tmp.copy(g.userData.head ? g.userData.head.position : g.userData.anchor);
    root.localToWorld(tmp).project(cam);
    const x = ((tmp.x + 1) / 2) * stage.clientWidth, y = ((1 - tmp.y) / 2) * stage.clientHeight;
    const head = g.userData.head;
    if (!head) return { x, y, r: 0 };
    tmp.copy(head.position).addScaledVector(new THREE.Vector3(0, 0, 1), 34 * (grow.get(id)?.to ?? head.scale.x));
    root.localToWorld(tmp).project(cam);
    return { x, y, r: Math.hypot(((tmp.x + 1) / 2) * stage.clientWidth - x, ((1 - tmp.y) / 2) * stage.clientHeight - y) };
  };

  // A drag rotates; only a still press picks a flower.
  const ray = new THREE.Raycaster();
  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const box = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, -(((e.clientY - box.top) / box.height) * 2 - 1)), camera);
    const hit = ray.intersectObjects([...live.values()], true)[0];
    let o = hit?.object;
    while (o && !o.userData.fid) o = o.parent;
    onPick(o ? o.userData.fid : null);
  });

  const clock = new THREE.Clock();
  const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
  renderer.setAnimationLoop(() => {
    const dt = clock.getDelta();
    for (const [id, a] of grow) {
      a.t += dt / 0.9;
      a.head.scale.setScalar((0.6 + 0.4 * ease(a.t)) * a.to);
      if (a.t >= 1) grow.delete(id);
    }
    for (const [id, a] of bend) {
      a.t += dt / 0.7;
      const k = a.from + (1 - a.from) * ease(a.t);
      a.head.traverse((o) => { if (o.userData.petal) o.scale.y = k; });
      if (a.t >= 1) bend.delete(id);
    }
    // The chosen flower turns to face you and leans clear of its neighbours.
    for (const id of turning) {
      const head = live.get(id)?.userData.head;
      if (!head) { turning.delete(id); continue; }
      if (loose) { head.position.copy(head.userData.base); head.quaternion.copy(head.userData.rest); turning.delete(id); continue; }
      const on = id === chosen;
      toCamera.copy(root.worldToLocal(camera.position.clone())).sub(head.userData.base).normalize();
      want.copy(on ? new THREE.Quaternion().setFromUnitVectors(Z, toCamera) : head.userData.rest);
      target.copy(head.userData.base);
      if (on) target.addScaledVector(toCamera, 90);
      const k = STILL ? 1 : 1 - Math.exp(-dt * 7);
      head.quaternion.slerp(want, k);
      head.position.lerp(target, k);
      if (!on && head.quaternion.angleTo(want) < 0.005 && head.position.distanceTo(target) < 0.05) turning.delete(id);
    }
    if (orbitTo !== null) {
      offset.copy(camera.position).sub(controls.target);
      orbit.setFromVector3(offset);
      const delta = Math.atan2(Math.sin(orbitTo - orbit.theta), Math.cos(orbitTo - orbit.theta));
      orbit.theta += STILL ? delta : delta * (1 - Math.exp(-dt * 4));
      if (Math.abs(delta) < 0.002) orbitTo = null;
      camera.position.copy(controls.target).add(offset.setFromSpherical(orbit));
    }
    if (Math.abs(liftTo - lift) > 0.3 || Math.abs(zoomTo - camera.zoom) > 0.001) {
      const k = STILL ? 1 : 1 - Math.exp(-dt * 8);
      lift += (liftTo - lift) * k;
      camera.zoom += (zoomTo - camera.zoom) * k;
      frameOffset();
    }
    if (assembly) updateAssembly((performance.now() - assembly.start) * 1.25 / 1000);
    controls.update();
    renderer.render(scene, camera);
    onFrame();
  });

  const setInsets = (top, bottom) => { if (Math.abs(top - topInset) + Math.abs(bottom - bottomInset) > 0.5) { topInset = top; bottomInset = bottom; fitFrame(); } };
  return { previewFlower, pickFlower, setFlowers, setMode, screenOf, select, setInsets, setView, replayAssembly, finishAssembly, reset: place,
    // The exported picture also lies on cream paper (the card preview), so its ground shadow is lightened
    // to a soft paper-weight shadow for the capture, then restored for the stage.
    snapshot: () => {
      // The picture is the bouquet alone on a clear background, so the stall's floor and wall stay out of it.
      const inStall = world.visible;
      finishAssembly(); world.visible = false; groundShadow.material.opacity = 0.3; renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL('image/png');
      world.visible = inStall; groundShadow.material.opacity = 1; renderer.render(scene, camera); return url;
    } };
}

// The digital gift uses the same flower shapes in its own presentation scene.
export { buildFlower, buildFiller, vase };
