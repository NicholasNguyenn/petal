import { gardenMesh } from './garden-rose.js';
import {createStemFlight} from './flower-stall.js';
// The 3D stall: each flower's printed head pieces (model.js design()), on look-only stems, in a zinc bucket.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS, SPECIES, HOLDER, VASE, vaseFor, SLIM, slimTaper, slimRadius, LAYER, FILLER, THIN, SPRIG, SPRIG_JOIN, SPRIG_FORKS, SPRIG_TIPS, PUFF_BALLS, LAVENDER, lavenderFlorets, DAISY_CENTER, KINK, arrange, design, centerSize, petalPoint, petalCup, petalGrid, leafPoint, stemPieces, slimPieces, connectorPoint, connectorOffset, stemPlan, vaseFlutes, fluted, GLAZES } from './model.js';

import { landing, stemTiming, pieceTiming } from './assembly.js';
import { swayState, swayPivot, cutGeometry, hitBall, hitRod, stepSway, turnFor, bumpCrowns } from './sway.js';

// Tag physical printed units, rather than each mesh used to draw them, with the name and size the specimen
// plate shows for them (the same wording as the printed parts list).
const printed = (object, part) => { object.userData.printed = true; if (part) object.userData.part = part; return object; };
const cap = (t) => t[0].toUpperCase() + t.slice(1);

const TAU = Math.PI * 2, deg = (d) => (d * Math.PI) / 180;
const FLOOR = -63;
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GREEN = '#58794d', LEAF = '#608252', SOIL = '#17352a';

const mix = (hex, to, t) => `#${new THREE.Color(hex).lerp(new THREE.Color(to), t).getHexString()}`;

const mats = new Map();
function plastic(color, roughness = 0.52, vertexColors = false) {
  const k = color + roughness + vertexColors;
  if (!mats.has(k)) {
    mats.set(k, new THREE.MeshPhysicalMaterial({
      color, roughness, vertexColors, clearcoat: 0.16, clearcoatRoughness: 0.5, envMapIntensity: 0.72,
      emissive: color, emissiveIntensity: 0.08, side: THREE.DoubleSide,
    }));
  }
  return mats.get(k);
}

// Printed PLA rather than glazed porcelain: matte, with faint layer lines (drawn coarser than a real 0.2 mm layer,
// one ring per LAYER_MM, so they read at bouquet scale; mipmaps keep them from shimmering when far away).
const LAYER_MM = 1.2;
let layerMap = null;
function layers() {
  if (layerMap) return layerMap;
  const c = document.createElement('canvas');
  c.width = 4; c.height = 16;
  const x = c.getContext('2d'), ring = x.createLinearGradient(0, 0, 0, 16);
  ring.addColorStop(0, '#000'); ring.addColorStop(0.18, '#fff'); ring.addColorStop(0.82, '#fff'); ring.addColorStop(1, '#000');
  x.fillStyle = ring; x.fillRect(0, 0, 4, 16);
  layerMap = new THREE.CanvasTexture(c);
  layerMap.wrapS = layerMap.wrapT = THREE.RepeatWrapping;
  return layerMap;
}
const mattes = new Map();
function printedMatte(color) {
  if (!mattes.has(color)) mattes.set(color, new THREE.MeshPhysicalMaterial({
    color, roughness: 0.66, metalness: 0, envMapIntensity: 0.55, sheen: 0.25, sheenRoughness: 0.8, sheenColor: '#ffffff',
    bumpMap: layers(), bumpScale: 0.12, emissive: color, emissiveIntensity: 0.05, side: THREE.DoubleSide,
  }));
  return mattes.get(color);
}

const geos = new Map();
function petalGeo(p, floor) {
  const k = JSON.stringify([p,floor]);
  if (geos.has(k)) return geos.get(k);
  const [nu, nv] = p.leaf ? [24, 16] : petalGrid(p), pos = [], idx = [];
  for (const under of [false, true]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u=i/nu,v=j/nv*2-1,point=p.leaf ? leafPoint(p.spray,u,v,under) : petalPoint(p,u,v,under);
    if(floor!==undefined)point[2]=under?floor:floor+p.thick+petalCup(p,u)*v*v*petalPoint(p,u,1)[1]+p.curl*p.len*u*u;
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
  if (p.rose) {
    // Recesses between overlapping petals get less ambient light. Keep the
    // tint neutral so recolouring still uses one filament colour per head.
    const light = [];
    for (const outside of [false, true]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const exposure = (outside ? 0.53 : 0.22) + (outside ? 0.47 : 0.78) * (i / nu) ** 4;
      light.push(exposure, exposure, exposure);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(light, 3));
  }
  g.setIndex(idx);
  g.computeVertexNormals();
  geos.set(k, g);
  return g;
}

const sphere = new THREE.SphereGeometry(1, 28, 20);
const shadow = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

// The printed center: a raised dome on a flat foot, with bed-supported pollen nubs (parts.scad center()). A sized
// center (model.js centerSize) scales its seed rings; ring widens the foot under a ring of stamen nubs.
function daisyEye({ d, h, ring } = centerSize({}), color = COLORS.yellow) {
  const g=new THREE.Group(),gold=plastic(color),foot=DAISY_CENTER.foot,k=d/DAISY_CENTER.diameter;
  const domeGeo=geos.get('daisy-dome')||new THREE.SphereGeometry(1,32,16,0,TAU,0,Math.PI/2).rotateX(Math.PI/2);geos.set('daisy-dome',domeGeo);
  const dome=shadow(new THREE.Mesh(domeGeo,gold));
  dome.scale.set(d/2,d/2,h);dome.position.z=foot;g.add(dome);
  const footGeo=geos.get('daisy-foot')||new THREE.CylinderGeometry(1,1,1,48).rotateX(Math.PI/2);geos.set('daisy-foot',footGeo);
  const base=shadow(new THREE.Mesh(footGeo,gold));base.scale.set(d/2+ring,d/2+ring,foot);base.position.z=foot/2;g.add(base);
  const nubGeo=geos.get('daisy-nub')||new THREE.CylinderGeometry(.65,.95,1,10).rotateX(Math.PI/2);geos.set('daisy-nub',nubGeo);
  for(const [r0,n0]of [[0,1],[2.6,6],[5.1,11],[7.2,15]]){
    const r=r0*k,n=Math.max(1,Math.round(n0*k));
    for(let i=0;i<n;i++){
      const a=deg(i*360/n+r*9),nub=shadow(new THREE.Mesh(nubGeo,gold)),z=h*Math.sqrt(Math.max(0,1-(r/(d/2))**2))+.6;nub.scale.z=z;nub.position.set(r*Math.cos(a),r*Math.sin(a),foot+z/2);g.add(nub);
    }
  }
  const stamenGeo=geos.get('stamen')||new THREE.CylinderGeometry(.45,.75,2.2,10).rotateX(Math.PI/2);geos.set('stamen',stamenGeo);
  if(ring)for(let i=0;i<18;i++){const a=deg(i*20),m=shadow(new THREE.Mesh(stamenGeo,gold));m.position.set((d/2+ring/2)*Math.cos(a),(d/2+ring/2)*Math.sin(a),foot+1.1);g.add(m);}
  return g;
}

const MESH_NAMES = { 'daisy-ring': 'Daisy petal ring', 'daisy-centre': 'Daisy center', 'tulip-open': 'Open tulip cup', 'tulip-stamens': 'Tulip stamens', 'tulip-half': 'Half-open tulip', 'lavender-spike': 'Lavender spike', 'sunflower-ring': 'Sunflower petal ring', 'sunflower-disc': 'Sunflower seed disc', 'anemone-petals': 'Anemone petals', 'anemone-centre': 'Anemone center', 'dahlia-outer': 'Dahlia outer petals', 'dahlia-heart': 'Dahlia inner petals', 'peony-outer': 'Peony outer petals', 'peony-heart': 'Peony inner petals', 'ranunculus-outer': 'Ranunculus outer petals', 'ranunculus-heart': 'Ranunculus inner petals', 'cosmos-petals': 'Cosmos petal ring', 'cosmos-centre': 'Cosmos center' };
// Use the actual indexed print surface, including the keyed underside.
function gardenGeo(dims) {
  const key = JSON.stringify(dims);
  if (geos.has(key)) return geos.get(key);
  const { position, index } = gardenMesh(dims), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  g.computeVertexNormals();
  const light = new Float32Array(position.length).fill(1);  // the rose's baked shading below is tuned to its own heights
  if (!dims.mesh) for (let i = 0; i < position.length; i += 3) {
    const h = position[i+2] / dims.garden[2], r = Math.hypot(position[i] / dims.garden[0], position[i+1] / dims.garden[1]);
    const exposure = THREE.MathUtils.smoothstep(h + .34 * r, 19, 31);
    light.fill(.36 + .64 * exposure, i, i+3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(light, 3));
  geos.set(key, g);
  return g;
}

// The flower's printed head pieces, stacked as they assemble (model.js design()).
function bloom(f) {
  const g = new THREE.Group();
  for (const piece of design(f)) {
    if (piece.piece === 'center') {
      const size = centerSize(piece), eye = daisyEye(size, COLORS[piece.color]);
      eye.position.z = piece.z;
      g.add(printed(eye, { name: `${cap(f.species)} center`, detail: `${size.d} mm across, ${piece.color}` }));
    }
    if (piece.dims?.garden) {
      const m = shadow(new THREE.Mesh(gardenGeo(piece.dims), plastic(COLORS[piece.color] || LEAF, .52, true)));
      m.position.z = piece.z;
      m.userData.petal = true;
      const name = MESH_NAMES[piece.dims.mesh] || ({half: 'Half-open rose', bud: 'Rose bud'})[f.stage] || 'Open rose';
      g.add(printed(m, { name, detail: (f.mm ? f.mm + ' mm ' + (f.stage || 'open') + ' bloom, ' : '60 mm spike, ') + piece.color }));
      continue;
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
        const m = shadow(new THREE.Mesh(petalGeo(t.petal,t.flat?-t.h:undefined), plastic(COLORS[piece.color] || LEAF, 0.52, !!t.petal.rose)));
        m.position.set(t.r, 0, t.h);
        m.rotation.y = -deg(t.tilt);
        m.userData.petal = piece.role === 'bloom';
        holder.add(m);
        layer.add(holder);
      }
    }
    g.add(printed(layer, piece.role === 'sepals' ? { name: 'Sepal star', detail: `${piece.tiers.reduce((n, t) => n + t.n, 0)} points, ${piece.color}` }
      : { name: `${cap(f.species)} head`, detail: `${f.mm} mm ${f.stage === 'bud' ? 'bud' : f.stage === 'half' ? 'half-open bloom' : 'open bloom'}, ${f.color}` }));
  }
  return g;
}

const stemGeo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, HOLDER.segment - 0.6, 20).rotateX(Math.PI / 2).translate(0, 0, HOLDER.segment / 2);
const bossGeo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, HOLDER.boss, 20).rotateX(Math.PI / 2).translate(0, 0, HOLDER.boss / 2);
const jointBlade = petalGeo({ leaf: true });
const jointRingShape = new THREE.Shape().absarc(0, 0, 5.5, 0, TAU, false);
jointRingShape.holes.push(new THREE.Path().absarc(0, 0, 2.7, 0, TAU, true));
const jointRing = new THREE.ExtrudeGeometry(jointRingShape, { depth: LAYER, bevelEnabled: false });

function leafRing() {
  const ring = new THREE.Group();
  for (const geo of [jointBlade, jointRing]) ring.add(shadow(new THREE.Mesh(geo, plastic(LEAF))));
  return ring;
}

// Matches head_connector() in scad/parts.scad: an upright column plus a round tube along the incoming stem axis
// (raised 1.4 mm over the socket roof, 45-degree keel below) that ends in a ball where the two axes meet. Both
// are cut square at the input face.
function connectorGeo(angle) {
  const key = `connector|${angle}`;
  if (geos.has(key)) return geos.get(key);
  const d = connectorOffset(angle).x, a = deg(angle), R = SLIM.collarD / 2;
  const ring = (cx, r) => Array.from({ length: 24 }, (_, k) => [cx + r * Math.cos(k * TAU / 24), r * Math.sin(k * TAU / 24)]);
  const section = [...ring(0, R), ...ring(-1.4, R), [R * Math.SQRT2, 0]];
  // socket frame (u across, w along the stem axis from the mouth) -> print coordinates
  const socket = ([u, v, w]) => [-d + u * Math.cos(a) + w * Math.sin(a), v, SLIM.mouthZ - u * Math.sin(a) + w * Math.cos(a)];
  const tube = [-1, 9.4].flatMap((w) => section.map(([u, v]) => socket([u, v, w])));  // 9.4 = HOLE_DEPTH + 1
  for (let i = 0; i <= 6; i++) for (const [u, v] of ring(0, R * Math.sin(i * Math.PI / 6)))
    tube.push(socket([u, v, d / Math.sin(a) + R * Math.cos(i * Math.PI / 6)]));
  const column = [0, SLIM.printTop].flatMap((z) => ring(0, R).map(([x, y]) => [x, y, z]));
  const side = (p) => (p[0] + d) * Math.sin(a) + (p[2] - SLIM.mouthZ) * Math.cos(a) - 0.01;
  const hull = (points) => {
    const clipped = points.filter((p) => side(p) >= 0);
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const A = points[i], B = points[j], u = side(A), v = side(B);
      if (u * v < 0) clipped.push(A.map((n, k) => n + (B[k] - n) * u / (u - v)));
    }
    return new ConvexGeometry(clipped.map((p) => new THREE.Vector3(...connectorPoint(p, angle))));
  };
  const geometry = mergeGeometries([hull(column), hull(tube)]);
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
      let z = 0, parent = stem, base = 0, shafts = 0;
      const R = SLIM.collarD / 2;
      for (const piece of stemPlan(at)) {
        if(piece.piece === 'stem') {
          const len=piece.length,H=slimTaper(len),ts=Array.from({length:9},(_,k)=>k/8),profile=[[0,0],[R,0],...ts.map(t=>[slimRadius(t),SLIM.socketH+H*t]),...ts.map(t=>[slimRadius(1-t),len-SLIM.topH-H*(1-t)]),[R,len],[0,len]];
          const geo=new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),24).rotateX(Math.PI/2),m=shadow(new THREE.Mesh(geo,plastic(GREEN,.5)));
          m.position.z=piece.start-base;m.userData.disposable=true;parent.add(printed(m,{name:shafts++?'Stem extension':'Bottom stem',detail:`${Math.round(len)} mm, green`}));
        } else if(piece.piece === 'leaf') {
          const leaf=leafRing();leaf.position.z=piece.start-base;leaf.rotation.z=deg(at.collarLeaf);
          parent.add(printed(leaf,{name:'Leaf ring',detail:'clips round the stem, green'}));
        } else if(piece.piece === 'bend') {
          const k=deg(piece.angle),rr=KINK.arc/k;
          const arc=new THREE.CatmullRomCurve3(Array.from({length:13},(_,j)=>{const a=k*j/12;return new THREE.Vector3(rr*(1-Math.cos(a)),0,piece.start-base+KINK.straight+rr*Math.sin(a));}));
          const straight=new THREE.CylinderGeometry(R,R,KINK.straight,20).rotateX(Math.PI/2).translate(0,0,piece.start-base+KINK.straight/2);
          const unit=printed(new THREE.Group(),{name:'Bent stem piece',detail:`${piece.angle}° bend, green`});
          for(const geo of [straight,new THREE.TubeGeometry(arc,16,R,16)]){const m=shadow(new THREE.Mesh(geo,plastic(GREEN,.5)));m.userData.disposable=true;unit.add(m);}
          parent.add(unit);
          const upper=new THREE.Group();upper.position.set(rr*(1-Math.cos(k)),0,piece.start-base+KINK.straight+rr*Math.sin(k));upper.rotation.y=k;parent.add(upper);parent=upper;base=piece.end;
        }
        z=piece.end;
      }
      if (at.bend) {
        const joint = shadow(new THREE.Mesh(connectorGeo(at.bend), plastic(GREEN, 0.5)));
        joint.position.z = z - base; parent.add(printed(joint, { name: 'Angled connector', detail: `${at.bend}° turn, green` }));
      }
    } else {
      const geo = new THREE.CylinderGeometry(HOLDER.stemD / 2, HOLDER.stemD / 2, at.length, 20).rotateX(Math.PI / 2).translate(0, 0, at.length / 2);
      const m = shadow(new THREE.Mesh(geo, plastic(GREEN, 0.5)));
      m.userData.disposable = true; stem.add(printed(m, { name: 'Stem', detail: `${Math.round(at.length)} mm, green` }));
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
    const leaf = leafRing();
    leaf.position.z = s;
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
    const leaf = leafRing();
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
const sleeveGeo = new THREE.CylinderGeometry(SPRIG.collar / 2, SPRIG.collar / 2, SPRIG_JOIN.long, 20).rotateX(Math.PI / 2);
// Baby's breath's printed pieces (scad/parts.scad sprig_branch, sprig_puff), the stem's tip at the origin and z up it: the
// green branch, one white puff, and where a puff sits on each twig.
let spray = null;
export function sprigGeo() {
  if (spray) return spray;
  const up = new THREE.Vector3(0, 0, 1), at = ([x, y, z]) => new THREE.Vector3(x, y, z + SPRIG.root), root = at([0, 0, 0]), forks = SPRIG_FORKS.map(at), along = (a, b) => new THREE.Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize());
  const rod = (a, b, r0, r1 = r0) => { const l = a.distanceTo(b); return new THREE.CylinderGeometry(r1, r0, l, 10).rotateX(Math.PI / 2).translate(0, 0, l / 2).applyQuaternion(along(a, b)).translate(a.x, a.y, a.z); };
  const r = SPRIG.twig / 2, green = [rod(at([0, 0, -SPRIG.collarH]), root, SPRIG.collar / 2), rod(root, at([0, 0, 3]), SPRIG.collar / 2, 2), ...forks.map(f => rod(root, f, r))], seats = [];
  SPRIG_TIPS.forEach((t, i) => {
    const from = forks[t[3]] || root, tip = at(t), turn = along(from, tip); green.push(rod(from, tip, r));
    seats.push(new THREE.Matrix4().compose(tip.clone().addScaledVector(up.clone().applyQuaternion(turn), -SPRIG.seat), turn.multiply(new THREE.Quaternion().setFromAxisAngle(up, i * 2.4)), new THREE.Vector3(1, 1, 1)));
  });
  const puff = mergeGeometries(PUFF_BALLS.map(([x, y, z, q]) => {
    const g = new THREE.SphereGeometry(q, 14, 10).rotateX(Math.PI / 2).translate(x, y, z), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getZ(i) < 0) p.setZ(i, 0);  // its flat underside
    return g;
  }));
  return spray = { branch: mergeGeometries(green), puff, seats };
}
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
  if (part !== g) g.add(part); else printed(g, { name: 'Lavender stem', detail: `${Math.round(p.len)} mm, prints flat` });
  const tube = (pts, radius) => {
    const m = shadow(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, radius, 8), plastic(GREEN, 0.5)));
    m.userData.disposable = true;
    part.add(m);
  };
  const stem = (from, to) => tube(Array.from({ length: 13 }, (_, k) => at(from + ((to - from) * k) / 12)), 1.9);
  if (p.joint) {   // two stem pieces and the sleeve between them
    const next = () => g.add(part = printed(new THREE.Group())), sleeve = shadow(new THREE.Mesh(sleeveGeo, plastic(GREEN, 0.5)));
    stem(0, p.joint - SPRIG_JOIN.off);
    next(); sleeve.position.copy(at(p.joint)); part.add(sleeve);
    next(); stem(p.joint + SPRIG_JOIN.off, p.len);
  } else stem(0, p.len);
  const dot = (pos, sx, sy, sz, c) => {
    const m = shadow(new THREE.Mesh(sphere, plastic(c)));
    m.position.copy(pos);
    m.scale.set(sx, sy, sz);
    part.add(m);
  };
  if (kind === 'lavender') {
    // A domed floret (model.js LAVENDER): a unit-sphere cap, pole toward the viewer (-Y), cut at the bed.
    const H=LAVENDER.thick+LAVENDER.sink,budGeo=geos.get('lavender-dome')||new THREE.SphereGeometry(1,20,8,0,TAU,0,Math.acos(LAVENDER.sink/H)).rotateX(Math.PI);geos.set('lavender-dome',budGeo);
    for(const bud of lavenderFlorets(p.len)){
      const m=shadow(new THREE.Mesh(budGeo,plastic(color,.6)));m.scale.set(bud.rx,H,bud.ry);
      m.position.copy(at(bud.s)).addScaledVector(across(bud.s),bud.x);m.position.y=LAVENDER.sink;
      m.rotation.y=b*bud.s/p.len-deg(bud.angle);part.add(m);
    }
  } else {
    const up = along(p.len), side = across(p.len), { branch, puff, seats } = sprigGeo();
    const tip = new THREE.Matrix4().makeBasis(side, up.clone().cross(side), up).setPosition(at(p.len));
    for (const [k, seat] of [null, ...seats].entries()) {  // the branch, then its puffs
      const m = shadow(new THREE.Mesh(k ? puff : branch, k ? plastic(color) : plastic(GREEN, 0.5)));
      m.applyMatrix4(seat ? tip.clone().multiply(seat) : tip); g.add(printed(m));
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
  const h = p.slim ? SLIM.foliageHubH : 10;
  const hub = shadow(new THREE.Mesh(new THREE.CylinderGeometry(4, 4, h, 24).rotateX(Math.PI / 2).translate(0, 0, h / 2), plastic(LEAF)));
  hub.userData.disposable = true;
  top.add(hub);
  for (const spray of p.foliageLeaves || (p.slim ? SLIM.foliageLeaves : FILLER.foliage.leaves)) {
    const blade = shadow(new THREE.Mesh(petalGeo({ leaf: true, spray }), plastic(LEAF)));
    blade.rotation.z = deg(spray[3]);
    top.add(blade);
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
  if (at.thin) {  // a lavender pose has no head point: tie on near the top of the spike
    g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g), mid = box.getCenter(new THREE.Vector3());
    g.userData.anchor = new THREE.Vector3(mid.x, mid.y, box.min.z + 0.85 * (box.max.z - box.min.z));
  }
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
  // Map v to height, so the layer-line texture lies in horizontal rings like a spiral-vase print.
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / LAYER_MM);
  const m = shadow(new THREE.Mesh(geo, printedMatte(GLAZES[v.color] || GLAZES.cream)));
  m.rotation.x = Math.PI / 2;
  m.userData.disposable = true;
  return m;
}


function contactShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const fade = x.createRadialGradient(128, 128, 18, 128, 128, 126);
  fade.addColorStop(0, 'rgba(70,48,24,.6)');
  fade.addColorStop(0.4, 'rgba(70,48,24,.3)');
  fade.addColorStop(1, 'rgba(70,48,24,0)');
  x.fillStyle = fade;
  x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(250, 250), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = FLOOR + 0.2;
  return m;
}

// The greenhouse's glazing as one seamless strip (it wraps the back wall): bright sage glass in daylight, white
// mullions and transoms, and plants behind the glass, all out of focus so the bouquet is the only sharp thing.
// The bottom of the strip is a wooden sill that meets the table; the top is the brightest, nearest the roof.
function paintGreenhouse() {
  const w = 2048, h = 640, pane = 256, canvas = document.createElement('canvas'), c = canvas.getContext('2d');
  canvas.width = w; canvas.height = h;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#f7faf3'); sky.addColorStop(0.45, '#e6eee1'); sky.addColorStop(0.8, '#d3dfcc'); sky.addColorStop(1, '#c4d3bd');
  c.fillStyle = sky; c.fillRect(0, 0, w, h);
  // Plants on benches behind the glass: loose clusters of leaves, a few pale blooms, very soft.
  const plants = document.createElement('canvas'), q = plants.getContext('2d');
  plants.width = w; plants.height = h;
  const greens = ['#8fae88', '#a5c09c', '#7c9f78', '#b9cfae', '#6f9470'];
  for (let k = 0; k < 70; k++) {
    const x = rnd() * w, y = h * (0.5 + rnd() * 0.36), r = 30 + rnd() * 70;
    for (const dx of [0, -w, w]) {
      for (let j = 0; j < 9; j++) {
        q.globalAlpha = 0.28 + rnd() * 0.3; q.fillStyle = greens[Math.floor(rnd() * greens.length)];
        q.beginPath(); q.ellipse(x + dx + (rnd() - 0.5) * r * 1.6, y + (rnd() - 0.5) * r * 0.8, r * (0.35 + rnd() * 0.4), r * (0.2 + rnd() * 0.25), rnd() * Math.PI, 0, TAU); q.fill();
      }
      if (rnd() < 0.3) { q.globalAlpha = 0.45; q.fillStyle = rnd() < 0.5 ? '#fbf6ee' : '#efd3d6'; q.beginPath(); q.arc(x + dx, y - r * 0.3, 9 + rnd() * 10, 0, TAU); q.fill(); }
    }
  }
  c.filter = 'blur(16px)'; c.drawImage(plants, 0, 0); c.filter = 'none';
  // Daylight falling through the panes in soft diagonal shafts.
  c.globalAlpha = 0.18;
  for (let x = -h; x < w + h; x += 180 + rnd() * 140) {
    const shaft = c.createLinearGradient(x, 0, x + 120, 0);
    shaft.addColorStop(0, 'rgba(255,255,255,0)'); shaft.addColorStop(0.5, '#ffffff'); shaft.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = shaft; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 120, 0); c.lineTo(x + 120 + h * 0.5, h); c.lineTo(x + h * 0.5, h); c.fill();
  }
  c.globalAlpha = 1;
  // Glazing bars: white mullions every pane, a transom across, slightly blurred like the rest.
  const bars = document.createElement('canvas'), g = bars.getContext('2d');
  bars.width = w; bars.height = h;
  g.fillStyle = '#fbfdf8';
  for (let x = 0; x <= w; x += pane) { g.fillRect(x - 6, 0, 12, h * 0.86); }
  for (const y of [h * 0.08, h * 0.44]) g.fillRect(0, y - 5, w, 10);
  g.fillStyle = 'rgba(120,145,118,.35)';
  for (let x = 0; x <= w; x += pane) g.fillRect(x + 6, 0, 3, h * 0.86);   // each bar's shaded side
  c.filter = 'blur(3px)'; c.globalAlpha = 0.72; c.drawImage(bars, 0, 0); c.globalAlpha = 1; c.filter = 'none';
  // The stall's stock on the sill, inside the glass: zinc buckets of cut flowers in the bouquet's palette, out of
  // focus but plainly colour, so the stage reads as a flower stall rather than empty glass. Each bucket's blooms are
  // drawn once and repeated at the strip's ends, so the wrap has no seam.
  const stock = document.createElement('canvas'), t = stock.getContext('2d');
  stock.width = w; stock.height = h;
  const tones = ['#ff7ba2', '#ffd83d', '#fff4e4', '#f59a7a', '#e9a3c4', '#c9a8e3', '#ffb3c6', '#ffe9a8'];
  for (let x = 50; x < w - 60; x += 150 + rnd() * 60) {
    const bw = 64 + rnd() * 28, top = h * (0.72 + rnd() * 0.04), base = h * 0.865, mound = h * (0.07 + rnd() * 0.05);
    const tone = tones[Math.floor(rnd() * tones.length)], accent = tones[Math.floor(rnd() * tones.length)];
    const dots = Array.from({ length: 30 }, () => [(rnd() - 0.5) * bw * 1.15, -rnd() * mound, 9 + rnd() * 11, rnd() < 0.72 ? tone : rnd() < 0.5 ? accent : '#7fa477']);
    for (const dx of [0, -w, w]) {
      const cx = x + dx;
      for (const [ox, oy, r, fill] of dots) { t.globalAlpha = 1; t.fillStyle = fill; t.beginPath(); t.arc(cx + ox, top + oy, r, 0, TAU); t.fill(); }
      const zinc = t.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0);
      zinc.addColorStop(0, '#8f9b98'); zinc.addColorStop(0.42, '#dfe5e2'); zinc.addColorStop(1, '#86918f');
      t.globalAlpha = 1; t.fillStyle = zinc;
      t.beginPath(); t.moveTo(cx - bw / 2, top); t.lineTo(cx + bw / 2, top); t.lineTo(cx + bw * 0.4, base); t.lineTo(cx - bw * 0.4, base); t.closePath(); t.fill();
      t.fillStyle = 'rgba(255,255,255,.55)'; t.fillRect(cx - bw / 2, top - 2, bw, 5);   // the rolled rim catching the light
    }
  }
  c.filter = 'blur(4px) saturate(1.15)'; c.drawImage(stock, 0, 0); c.filter = 'none';
  // The wooden sill along the foot of the glass, which meets the table.
  const sill = c.createLinearGradient(0, h * 0.86, 0, h);
  sill.addColorStop(0, '#c9b48c'); sill.addColorStop(0.25, '#cdb78d'); sill.addColorStop(1, '#d3bb8e');   // shaded under the glass, into the floor's edge
  c.fillStyle = sill; c.fillRect(0, h * 0.86, w, h * 0.14);
  return canvas;
}

// The stall's table, also under the gift: pale oak boards, lit brightest in the middle. Its warmth sets off the
// greens and pinks.
export function oakTexture() {
  const S = 2048, pool = document.createElement('canvas');
  pool.width = pool.height = S;
  const p = pool.getContext('2d');
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const boards = ['#cfa66f', '#c79c64', '#d6b07c', '#c0945c', '#d2aa75'];
  for (let y = 0, k = 0; y < S; y += 58, k++) {
    p.globalAlpha = 1; p.fillStyle = boards[(k * 3 + Math.floor(rnd() * 2)) % 5]; p.fillRect(0, y, S, 58);
    for (let j = 0; j < 26; j++) {   // grain: long, faint, slightly wavering streaks
      const gy = y + 3 + rnd() * 52, gx = rnd() * S, len = 200 + rnd() * 700;
      p.globalAlpha = 0.06 + rnd() * 0.12; p.strokeStyle = rnd() < 0.7 ? '#a97f4c' : '#fff3da'; p.lineWidth = 0.8 + rnd() * 1.6;
      p.beginPath(); p.moveTo(gx, gy); p.quadraticCurveTo(gx + len / 2, gy + (rnd() - 0.5) * 7, gx + len, gy + (rnd() - 0.5) * 3); p.stroke();
    }
    p.globalAlpha = 0.5; p.fillStyle = '#9b7443'; p.fillRect(0, y, S, 1.6);
    p.globalAlpha = 0.4; p.fillStyle = '#fff6e2'; p.fillRect(0, y + 1.6, S, 1.4);
  }
  p.globalAlpha = 1;
  const light = p.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  light.addColorStop(0, 'rgba(255,248,230,.3)'); light.addColorStop(0.14, 'rgba(255,246,226,.16)'); light.addColorStop(0.32, 'rgba(255,246,226,0)'); light.addColorStop(1, 'rgba(120,96,60,.18)');
  p.fillStyle = light; p.fillRect(0, 0, S, S);
  const oak = new THREE.CanvasTexture(pool); oak.colorSpace = THREE.SRGBColorSpace; oak.anisotropy = 4;
  return oak;
}

// The greenhouse as a place the camera moves through: a floor that the vase and its shadow stand on, and the
// glazing painted on a ring-shaped back wall. Turning the bouquet or looking down from the top now shows the same space
// from another angle; the old backdrop was a flat picture that stayed put while the bouquet turned.
// The wall is a tiered stand: shelves rise and lean back (650 at the floor, 1150 at the top), so from the usual
// 30° downward view the buckets climb away behind the bouquet instead of hiding above the frame. Two repeats of
// the strip keep the buckets in proportion on its slope.
const STALL_R = 650, STALL_TOP = 1150, STALL_H = 700;
function stallWorld() {
  const world = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.CircleGeometry(STALL_TOP * 2, 96), new THREE.MeshStandardMaterial({ map: oakTexture(), roughness: 0.96, metalness: 0, envMapIntensity: 0.35 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR - 0.6; floor.receiveShadow = true;
  const map = new THREE.CanvasTexture(paintGreenhouse());
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.repeat.x = 2; map.anisotropy = 4;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(STALL_TOP, STALL_R, STALL_H, 128, 1, true), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide }));
  wall.position.y = FLOOR - 0.6 + STALL_H / 2;
  // Open daylight through the roof: a dome round everything, brightest overhead and matching the glazing's top,
  // so zooming out or looking up never shows where the wall ends.
  const air = document.createElement('canvas');
  air.width = 4; air.height = 512;
  const a = air.getContext('2d'), sky = a.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#fdfefb'); sky.addColorStop(0.3, '#f8fbf4'); sky.addColorStop(0.46, '#f4f8f0'); sky.addColorStop(0.5, '#e8efe3'); sky.addColorStop(1, '#b8c7b0');
  a.fillStyle = sky; a.fillRect(0, 0, 4, 512);
  const airMap = new THREE.CanvasTexture(air); airMap.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2600, 48, 24), new THREE.MeshBasicMaterial({ map: airMap, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.position.y = FLOOR; dome.renderOrder = -1;
  world.add(dome, floor, wall);
  return world;
}

// The picture cut to what's drawn on it plus a small margin, so the bouquet fills the card and the share page at any
// window shape.
function cropped(source) {
  const W = source.width, H = source.height, k = 8, c = document.createElement('canvas'), w = (c.width = Math.ceil(W / k)), h = (c.height = Math.ceil(H / k)), x = c.getContext('2d');
  x.drawImage(source, 0, 0, w, h);
  const a = x.getImageData(0, 0, w, h).data;
  let l = w, r = -1, t = h, b = -1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (a[(j * w + i) * 4 + 3] > 24) { l = Math.min(l, i); r = Math.max(r, i); t = Math.min(t, j); b = j; }
  if (r < 0) throw new Error('Nothing was drawn.');   // a lost graphics context: share without a picture
  const pad = 3, left = Math.max(0, l - pad) * k, top = Math.max(0, t - pad) * k, out = document.createElement('canvas');
  out.width = Math.min(W, (r + 1 + pad) * k) - left; out.height = Math.min(H, (b + 1 + pad) * k) - top;
  out.getContext('2d').drawImage(source, -left, -top);
  return out;
}

export function createGarden(stage, { onPick, onFrame, onAssembly = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.querySelector('.scene').appendChild(renderer.domElement);
  const backdrop = stage.querySelector('.backdrop');
  if (backdrop) backdrop.style.display = 'none';  // the stall is now part of the 3D scene (stallWorld)

  const scene = new THREE.Scene();
  // Greenhouse air: everything further than the bouquet's far side fades toward pale daylight, so the floor runs into
  // the glazing without a hard edge. It starts past the flowers (HAZE_NEAR beyond the target) and follows the zoom.
  const HAZE_NEAR = 360, HAZE_FAR = 1500;   // light enough that the buckets on the sill keep their colour
  scene.fog = new THREE.Fog('#eef0e4', 800, 2000);
  const world = stallWorld();
  scene.add(world);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
  // Greenhouse daylight: a high, warm-white sun (a short shadow under the bouquet) and a sky fill that keeps
  // the shaded side soft instead of black.
  scene.add(new THREE.HemisphereLight('#f8faf2', '#c2b08c', 0.62));
  const key = new THREE.DirectionalLight('#fff4e0', 1.65);
  key.position.set(110, 520, 190);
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
  const setMode = (on) => { if(loose===on)return; if (loose !== on) { finishAssembly(); assemblyKey = null; } loose = on; stage.dataset.loose = String(on); pail.visible = !on && live.size>0; looseVase.visible = on && showVase; root.position.y = on ? FLOOR-(showVase?0:vaseSpec.floor) : 0; controls.autoRotate = !on && !STILL; };

  const camera = new THREE.PerspectiveCamera(30, 1, 1, 8000);   // far enough for the sky dome at any zoom
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = 1.62;
  controls.autoRotate = !STILL;
  controls.autoRotateSpeed = 0.5;
  let orbitTo = null, lift = 0, liftTo = 0, zoomTo = 1, topInset = 0, bottomInset = 0, shift = 0, shiftTo = 0, side = 0, closeUp = false, wholeZoom = 1;
  renderer.domElement.addEventListener('pointerdown', () => { controls.autoRotate = false; orbitTo = null; });
  // A loose bouquet left alone turns slowly, like one on a stall's turntable; touching, zooming, choosing a flower
  // or changing the bouquet stops it until the stage has been still for a while again.
  let idleSince = performance.now();
  const wake = () => { idleSince = performance.now(); if (loose) controls.autoRotate = false; };
  renderer.domElement.addEventListener('pointerdown', wake);
  renderer.domElement.addEventListener('wheel', wake, { passive: true });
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
    finishAssembly(); calmStems(); landStems();   // a stem still gliding would be put back where the replay found it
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
  motion.addEventListener('change', () => { if (motion.matches) { finishAssembly(); landStems(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { finishAssembly(); landStems(); } });
  const offset = new THREE.Vector3(), orbit = new THREE.Spherical();
  const Z = new THREE.Vector3(0, 0, 1), want = new THREE.Quaternion(), toCamera = new THREE.Vector3(), target = new THREE.Vector3();
  let frameTo = 330, frameTop = 110, signature = new Map(), fill = null, dollyTo = null;
  const frameFor = () => {
    const portrait = stage.clientWidth / Math.max(stage.clientHeight, 1) < 1;
    const d = (frameTo + 450) * (portrait ? 1.5 : 1);
    controls.minDistance = d * 0.45;
    controls.maxDistance = d * 1.5;
    return d;
  };
  let reviewView = new URLSearchParams(location.search).get('view') || 'front';
  const viewAngles = {front:[.093,Math.PI/6],quarter:[.78,Math.PI/6],side:[Math.PI/2+.093,Math.PI/6],top:[.093,1.45]};
  const setView = name => {reviewView=name;controls.autoRotate=false;orbitTo=null;place();};
  // Aim over halfway up the bouquet, so its top sits below the card row, and look down about 30° so the
  // upright heads on top of a dome show their faces instead of their sides.
  const aimFor = () => (stage.clientWidth / Math.max(stage.clientHeight, 1) < 1 ? 56 : 28) + 0.55 * Math.max(0, frameTop - 60);
  let aimTo = null, frameD = null, refitting = false;
  const place = () => {
    dollyTo = null; aimTo = null; refitting = false;
    const d = frameD = frameFor(), aim = aimFor();
    controls.target.set(0, aim, 0);
    const [az,el]=loose ? (viewAngles[reviewView] || viewAngles.front) : viewAngles.front;
    camera.position.set(d*Math.sin(az)*Math.cos(el),aim+d*Math.sin(el),d*Math.cos(az)*Math.cos(el));
    fitFrame();
  };
  // A bouquet on show that grows or shrinks glides to its new framing instead of cutting back to the front view:
  // the angle you were looking from stays, and so does how far you'd zoomed in or out. Reduced motion jumps there.
  function glideFrame() {
    const was = frameD, d = frameD = frameFor(), aim = aimFor();
    const far = THREE.MathUtils.clamp(camera.position.distanceTo(controls.target) * (was ? d / was : 1), controls.minDistance, controls.maxDistance);
    if (motion.matches) {
      offset.copy(camera.position).sub(controls.target).setLength(far);
      controls.target.y = aim; camera.position.copy(controls.target).add(offset); dollyTo = aimTo = null; fitFrame(); return;
    }
    dollyTo = far; aimTo = aim; refitting = true;
  }

  // Keep the whole bouquet, crown top to vase base, clear of the awning that hangs over the stage, and between the cards over the stage's top (topInset px) and the
  // message area over its bottom (bottomInset px): when it doesn't fit, zoom out and shift as little as needed.
  // With the flower's tag over the stage's right (setShift), it also stays within what the tag leaves free, however it is turned.
  // Measured with an unshifted copy of the camera. A low stage (phones) has no room to spare, so there the bouquet fills it.
  const unshifted = () => { const ref = camera.clone(); ref.zoom = 1; ref.clearViewOffset(); ref.lookAt(controls.target); ref.updateProjectionMatrix(); ref.updateMatrixWorld(); return ref; };
  function fitFrame() {
    let drop = 0, fit = 1;
    const h = stage.clientHeight;
    if (live.size) {
      const ref = unshifted();
      const screenY = (x, y, z) => ((1 - new THREE.Vector3(x, y, z).project(ref).y) / 2) * h;
      const yT = Math.min(...[...live.keys()].map((id) => { const s = screenOf(id, ref); return s ? s.y - s.r : Infinity; }));
      const box = new THREE.Box3().setFromObject(loose ? looseVase : pail);
      const yB = Math.max(...[box.min.x, box.max.x].flatMap((x) => [box.min.z, box.max.z].map((z) => screenY(x, box.min.y, z))));
      const low = h < 460, awning = document.querySelector('.awning')?.offsetHeight || 0, c = h / 2;
      const T = low ? awning + 10 : Math.max(topInset ? topInset + 16 : 0, awning + 22), B = h - (low ? 14 : bottomInset + 28);
      const reach = Math.max(...vaseSpec.profile.map(([r]) => r), ...[...poses.values()].map((p) => Math.hypot(p.x, p.y) + 32)) / mmPerPx(ref);
      fit = Math.min(low ? 1.8 : 1, (B - T) / Math.max(1, yB - yT), Math.max(0.3, (stage.clientWidth / 2 - side - 8) / reach));
      const lo = T - c - (yT - c) * fit, hi = B - c - (yB - c) * fit;
      drop = low ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, 0));
    }
    liftTo = -drop; zoomTo = wholeZoom = fit; shiftTo = side;
    aimClose();
  }
  const mmPerPx = (cam) => (2 * cam.position.distanceTo(controls.target) * Math.tan(deg(cam.fov / 2))) / (Math.max(stage.clientHeight, 1) * cam.zoom);
  // Under a low stage's tag the flowers are too small to judge, so the picture closes in on the chosen one and stays with it.
  function aimClose() {
    const at = closeUp && chosen !== null && bloomOf(chosen, unshifted());
    if (!at) return;
    zoomTo = Math.max(wholeZoom, Math.min(wholeZoom * 2, stage.clientHeight * 0.2 / at.r));
    shiftTo = (at.x - stage.clientWidth / 2) * zoomTo; liftTo = (at.y - stage.clientHeight / 2) * zoomTo - 8;
  }

  // Shifts the picture up, so a taller message area under the bouquet doesn't cover it.
  function frameOffset() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (Math.abs(lift) < 0.5 && Math.abs(shift) < 0.5) camera.clearViewOffset();
    else camera.setViewOffset(w, h, shift, lift, w, h);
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
    if (hovered === g) hover(null);
    for (const part of [g, ...g.children]) joinStem(part);   // g, or each filler when g holds them
    g.traverse((o) => { if (o.userData.disposable) o.geometry.dispose(); });
    root.remove(g);
  }

  // Loose stems move instead of jumping. A changed stem is rebuilt at its new pose, then drawn from where the old
  // one stood and eased home: a turn that carries the old stem's line onto the new one, pivoting on the head while
  // the head slides across. A new stem is lowered into the vase along its own line as its head opens, and a
  // removed one lets go, lifts out and fades. Poses are in the root's frame, where every stem group sits at the
  // identity, so a glide is just that group's transform easing back to the identity. Reduced motion swaps outright.
  const glides = new Map(), leaving = new Set(), poses = new Map();
  let fillPoses = [], wasLoose = false;
  const IDENTITY = new THREE.Quaternion(), tmpV = new THREE.Vector3();
  const tipOf = (p) => new THREE.Vector3(p.x, p.y, p.z), footOf = (p) => new THREE.Vector3(p.socket.x, p.socket.y, p.socket.z);
  // Where the stem drawn for pose p stands now, glide included.
  const standing = (g, p) => { g.updateMatrix(); return { tip: tipOf(p).applyMatrix4(g.matrix), foot: footOf(p).applyMatrix4(g.matrix) }; };
  function poseAt(g, m, k) {
    g.quaternion.copy(m.from).slerp(IDENTITY, k);
    g.position.copy(m.a).lerp(m.b, k).sub(tmpV.copy(m.b).applyQuaternion(g.quaternion));
    if (m.head) m.head.scale.setScalar((0.6 + 0.4 * k) * m.to);
  }
  function glide(g, was, p, delay) {
    const tip = tipOf(p), line = tip.clone().sub(footOf(p)).normalize(), wasLine = was.tip.clone().sub(was.foot).normalize();
    if (was.tip.distanceTo(tip) < 0.5 && line.angleTo(wasLine) < 0.003) return;
    const m = { from: new THREE.Quaternion().setFromUnitVectors(line, wasLine), a: was.tip, b: tip, t: -delay / 0.55, length: 0.55 };
    glides.set(g, m); poseAt(g, m, 0);
  }
  function lower(g, p, delay) {
    const tip = tipOf(p), line = tip.clone().sub(footOf(p)).normalize(), head = g.userData.head;
    const m = { from: new THREE.Quaternion(), a: tip.clone().addScaledVector(line, 150), b: tip, t: -delay / 0.7, length: 0.7, head, to: head?.scale.x };
    glides.set(g, m); poseAt(g, m, 0); g.visible = false;
  }
  function leave(g, p) {
    if (marked.has(g)) mark(markIds.filter((id) => live.get(id) !== g));
    if (hovered === g) hover(null);
    shed(headAt(g), g.userData.color, 5);
    sways.delete(g); joinStem(g);   // it lets go from wherever it leans
    const up = tipOf(p).sub(footOf(p)).normalize().applyQuaternion(g.quaternion);
    g.traverse((o) => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone(); for (const m of [o.material].flat()) m.transparent = true; } });
    leaving.add({ g, from: g.position.clone(), up, t: 0 });
  }
  function moveStems(dt) {
    for (const [g, m] of glides) {
      m.t += dt / m.length;
      if (m.t < 0) continue;
      g.visible = true;
      poseAt(g, m, ease(m.t));
      if (m.t >= 1) { g.position.set(0, 0, 0); g.quaternion.identity(); glides.delete(g); if (m.head) shed(headAt(g), g.userData.color); }
    }
    for (const l of leaving) {
      l.t += dt / 0.42;
      const k = Math.min(l.t, 1);
      l.g.position.copy(l.from).addScaledVector(l.up, 120 * k * k);   // lets go, then rises away
      l.g.traverse((o) => { if (!o.isMesh) return; for (const m of [o.material].flat()) m.opacity = 1 - k; if (k > 0.5) o.castShadow = false; });
      if (l.t >= 1) { l.g.traverse((o) => { if (o.isMesh) for (const m of [o.material].flat()) m.dispose(); }); discard(l.g); leaving.delete(l); }
    }
  }
  // Hidden pages and reduced motion jump to the end.
  function landStems() {
    for (const [g, m] of glides) { g.visible = true; poseAt(g, m, 1); g.position.set(0, 0, 0); g.quaternion.identity(); }
    glides.clear();
    for (const l of leaving) { l.g.traverse((o) => { if (o.isMesh) for (const m of [o.material].flat()) m.dispose(); }); discard(l.g); }
    leaving.clear();
  }

  // Stems the pointer touches give way a little and spring back, like stems standing in a vase: a flower the pointer
  // moves across is carried a short way along with it, bumps the heads beside it and wobbles home. Only a real touch
  // counts: the pointer's path since the last frame is hit-tested against the flowers' own shapes, with the vase in
  // front of the stems it hides. A stem turns rigidly by at most SWAY_MAX (sway.js) about its foot, or in a vase
  // about the vase's mouth, where the part inside the vase is cut off and stands still. The turn is a small
  // rotation vector (axis × angle, in the root's frame) on a damped spring. Mouse and pen only, and never while
  // dragging the view, during an assembly or a glide, or with reduced motion.
  const sways = new Map(), brush = { x: 0, y: 0, vx: 0, vy: 0, t: 0, on: false, px: null, py: null };
  const swayRight = new THREE.Vector3(), swayUp = new THREE.Vector3(), swayTurn = new THREE.Quaternion(), swayAxis = new THREE.Vector3();
  const swayA = new THREE.Vector3(), swayPush = new THREE.Vector3(), swayFollow = new THREE.Vector3();
  const swayRay = new THREE.Raycaster(), swayAt = new THREE.Vector2();
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || e.buttons) { brush.on = false; return; }
    const box = renderer.domElement.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    const dt = (e.timeStamp - brush.t) / 1000;
    if (brush.on && dt > 0.002 && dt < 0.1) {
      brush.vx += ((x - brush.x) / dt - brush.vx) * 0.5; brush.vy += ((y - brush.y) / dt - brush.vy) * 0.5;
      const speed = Math.hypot(brush.vx, brush.vy);
      if (speed > 2400) { brush.vx *= 2400 / speed; brush.vy *= 2400 / speed; }
    } else brush.vx = brush.vy = 0;
    Object.assign(brush, { x, y, t: e.timeStamp, on: true });
  });
  renderer.domElement.addEventListener('pointerleave', () => { brush.on = false; });
  renderer.domElement.addEventListener('pointerdown', () => { brush.on = false; });
  const rest = (g) => { joinStem(g); if (!glides.has(g)) { g.position.set(0, 0, 0); g.quaternion.identity(); } };
  function calmStems() { for (const g of sways.keys()) rest(g); sways.clear(); }
  // What the mouse is on, tested against simple shapes: an ellipsoid round each head (or a filler's top), a rod along
  // each piece of stem, and a coarse vase that hides what's behind it. Testing the drawn surfaces instead took 20 to
  // 100 ms a frame.
  const shapes = new WeakMap(), rodA = new THREE.Vector3(), rodB = new THREE.Vector3(), rodR = new THREE.Vector3(), toUnit = new THREE.Matrix4();
  let coarse = null, coarseOf = null;
  function shapeOf(g) {
    if (shapes.has(g)) return shapes.get(g);
    const [stem, ...tops] = g.children, rods = [], shape = { rods, frame: tops[0], ball: null };
    stem.traverse((o) => { if (o.isMesh) rods.push(o); });
    if (tops.length) {
      const box = new THREE.Box3().setFromPoints(samples(tops, tops[0])), half = box.getSize(new THREE.Vector3()).multiplyScalar(0.5).clampScalar(1, Infinity);
      shape.ball = new THREE.Matrix4().makeScale(half.x, half.y, half.z).setPosition(box.getCenter(new THREE.Vector3()));
    }
    shapes.set(g, shape);
    return shape;
  }
  function vesselHit() {
    const vessel = loose ? (showVase ? looseVase : null) : pail;
    if (!vessel?.visible) return Infinity;
    if (vessel === pail) return swayRay.intersectObject(pail, true)[0]?.distance ?? Infinity;
    if (coarseOf !== vaseSpec) {
      coarse?.geometry.dispose(); coarseOf = vaseSpec;
      coarse = new THREE.Mesh(new THREE.LatheGeometry(vaseSpec.profile.map(([r, z]) => new THREE.Vector2(r, z)), 32), new THREE.MeshBasicMaterial());
    }
    coarse.matrixWorld.copy(looseVase.matrixWorld);
    return swayRay.intersectObject(coarse)[0]?.distance ?? Infinity;
  }
  // The stems at a point of the canvas, nearest first, as [stem, distance]; slack widens the heads.
  function under(x, y, targets, slack = 1) {
    const canvas = renderer.domElement;
    swayAt.set((x / canvas.clientWidth) * 2 - 1, 1 - (y / canvas.clientHeight) * 2);
    swayRay.setFromCamera(swayAt, camera);
    const hits = [];
    for (const g of targets) {
      const { frame, ball, rods } = shapeOf(g);
      let t = ball ? hitBall(swayRay.ray, toUnit.multiplyMatrices(frame.matrixWorld, ball).scale(rodR.setScalar(slack)).invert()) : Infinity;
      for (const o of rods) {
        if (!o.visible) continue;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        // Its longest side is the rod's axis, and the next longest is as thick as it gets.
        const { min, max } = o.geometry.boundingBox, [l, w] = ['x', 'y', 'z'].sort((a, b) => max[b] - min[b] - (max[a] - min[a]));
        rodA.copy(min).add(max).multiplyScalar(0.5); rodB.copy(rodA); rodR.copy(rodA); rodA[l] = min[l]; rodB[l] = max[l]; rodR[w] = max[w];
        const r = rodR.applyMatrix4(o.matrixWorld).distanceTo(swayA.copy(min).add(max).multiplyScalar(0.5).applyMatrix4(o.matrixWorld));
        t = Math.min(t, hitRod(swayRay.ray, rodA.applyMatrix4(o.matrixWorld), rodB.applyMatrix4(o.matrixWorld), r * slack));
      }
      if (t < Infinity) hits.push([g, t]);
    }
    return hits.sort((a, b) => a[1] - b[1]);
  }
  // The nearest stem there and its distance, or null.
  function pointedAt(x, y, targets) {
    const first = under(x, y, targets)[0];
    return first && vesselHit() > first[1] ? first : null;
  }
  // The flowers the pointer's path since the last frame crosses, each with the point it touched (in the root's
  // frame). The path is tested about every 10 px, at most 5 times a frame.
  function touchedStems() {
    const touched = new Map(), canvas = renderer.domElement;
    if (!brush.on || Math.hypot(brush.vx, brush.vy) < 30) return touched;
    const targets = [...live.values(), ...(fill?.children || [])].filter((g) => g.visible && !glides.has(g));
    const x0 = brush.px ?? brush.x, y0 = brush.py ?? brush.y;
    const steps = Math.min(5, Math.max(1, Math.ceil(Math.hypot(brush.x - x0, brush.y - y0) / 10)));
    for (let k = 1; k <= steps; k++) {
      const x = x0 + ((brush.x - x0) * k) / steps, y = y0 + ((brush.y - y0) * k) / steps;
      const [g, t] = pointedAt(x, y, targets) || [];
      if (g && !touched.has(g)) touched.set(g, root.worldToLocal(swayRay.ray.at(t, new THREE.Vector3())));
    }
    return touched;
  }
  // While a stem in the vase sways, only what's above the mouth moves: what's below is drawn standing still, in a
  // group of its own, so no foot swings out through the vase. g's first child is its stem. A leaf ring isn't cut,
  // since its blades can hang outside: it goes with the side its ring is on.
  const halves = new Map();   // stem group -> { still, undo }
  function cutStem(g, mouth) {
    const still = new THREE.Group(), undo = [], toRoot = new THREE.Matrix4(), inverse = new THREE.Matrix4(), box = new THREE.Box3();
    g.updateWorldMatrix(true, true); inverse.copy(root.matrixWorld).invert();
    const leave = (o, geometry) => {
      const m = new THREE.Mesh(geometry, o.userData.unwarmed || o.userData.shared || o.material);
      m.applyMatrix4(toRoot); m.receiveShadow = true; still.add(m);
    };
    g.children[0].traverse((o) => {
      if (!o.isMesh) return;
      toRoot.multiplyMatrices(inverse, o.matrixWorld);
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      box.copy(o.geometry.boundingBox).applyMatrix4(toRoot);
      const whole = o.parent.userData.part?.name === 'Leaf ring';
      if (whole ? toRoot.elements[14] >= mouth : box.min.z >= mouth) return;
      if (whole || box.max.z <= mouth) { leave(o, o.geometry); o.visible = false; undo.push(() => { o.visible = true; }); return; }
      const uncut = o.geometry, lower = cutGeometry(uncut, toRoot, mouth, false);
      o.geometry = cutGeometry(uncut, toRoot, mouth, true); leave(o, lower);
      undo.push(() => { o.geometry.dispose(); lower.dispose(); o.geometry = uncut; });
    });
    root.add(still); halves.set(g, { still, undo });
  }
  function joinStem(g) {
    const half = halves.get(g);
    if (!half) return;
    for (const back of half.undo) back();
    root.remove(half.still); halves.delete(g);
  }
  // Give a stem its spring (sway.js) the first time it's touched or bumped. In the vase it turns about the point
  // where it passes the mouth, so it can't swing through the neck; the vase's own z is the root frame's.
  function wakeStem(st) {
    const mouth = loose && looseVase.visible ? vaseSpec.profile.at(-1)[1] : null, tip = tipOf(st.p);
    const s = swayState(swayPivot(footOf(st.p), tip, mouth), tip, st.i);
    if (s) { sways.set(st.g, s); if (mouth !== null && footOf(st.p).z < mouth && tip.z > mouth) cutStem(st.g, mouth); }
    return s;
  }
  // About 60 points from each mesh of some parts, in a frame's own coordinates.
  function samples(parts, frame) {
    frame.updateWorldMatrix(true, true);
    const back = new THREE.Matrix4().copy(frame.matrixWorld).invert(), m = new THREE.Matrix4(), pts = [];
    for (const part of parts) part.traverse((o) => {
      const pos = o.isMesh && o.geometry?.attributes.position;
      if (!pos) return;
      m.multiplyMatrices(back, o.matrixWorld);
      for (let k = 0, step = Math.max(1, Math.floor(pos.count / 60)); k < pos.count; k += step) pts.push(new THREE.Vector3().fromBufferAttribute(pos, k).applyMatrix4(m));
    });
    return pts;
  }
  // A stem's crown (a flower's head, or a filler's leaves) as one ball round its points, in the root's frame with
  // the stem upright, for the bumps in sway.js. Lavender and sprigs have none: a ball is a poor fit for a spike.
  // Kept on the group, which is rebuilt whenever its flower changes.
  function crownOf(g) {
    if ('crown' in g.userData) return g.userData.crown;
    const top = g.userData.head || (g.children.length === 2 && g.children[1].userData.printed ? g.children[1] : null);
    let crown = null;
    if (top) {
      const pts = samples([top], g);
      if (pts.length) {
        const c = new THREE.Box3().setFromPoints(pts).getCenter(new THREE.Vector3());
        let r2 = 0;
        for (const q of pts) r2 = Math.max(r2, q.distanceToSquared(c));
        crown = { c, r: Math.sqrt(r2) };
      }
    }
    g.userData.crown = crown;
    return crown;
  }
  function swayStems(dt) {
    if (motion.matches || assembly || document.hidden) { if (sways.size) calmStems(); return; }
    const fade = Math.exp(-dt * 9);
    brush.vx *= fade; brush.vy *= fade;
    if (!brush.on && !sways.size) { brush.px = brush.py = null; return; }
    const touched = touchedStems();
    brush.px = brush.on ? brush.x : null; brush.py = brush.on ? brush.y : null;
    if (!touched.size && !sways.size) return;
    dt = Math.min(dt, 0.05);
    // The screen's axes in the root's frame, and about how many mm one pixel spans at the bouquet.
    swayTurn.copy(root.quaternion).invert();
    swayRight.set(1, 0, 0).applyQuaternion(camera.quaternion).applyQuaternion(swayTurn);
    swayUp.set(0, 1, 0).applyQuaternion(camera.quaternion).applyQuaternion(swayTurn);
    const perPx = mmPerPx(camera);
    // Every stem that can sway now. A head that is growing, reshaping or turned to face you stays out of the bumps.
    const stems = [];
    let n = 0;
    for (const [id, g] of live) {
      const p = poses.get(id);
      if (p?.socket && g.visible && !glides.has(g)) stems.push({ g, p, i: n, still: grow.has(id) || bend.has(id) || turning.has(id) });
      n++;
    }
    fill?.children.forEach((c, i) => { const p = fillPoses[i]; if (p?.socket && c.visible && !glides.has(c)) stems.push({ g: c, p, i: i + 0.5, still: false }); });
    // Springs, and the pointer carrying along what it touches, harder the higher up it touches.
    for (const st of stems) {
      const at = touched.get(st.g);
      const s = sways.get(st.g) || (at ? wakeStem(st) : null);
      if (!s) continue;
      s.held = Boolean(at);
      if (!at) { stepSway(s, dt); continue; }
      const near = 0.3 + 0.7 * THREE.MathUtils.clamp(swayA.copy(at).sub(s.foot).dot(s.lever) / s.L2, 0, 1);
      swayPush.copy(swayRight).multiplyScalar(brush.vx * perPx).addScaledVector(swayUp, -brush.vy * perPx);
      stepSway(s, dt, turnFor(swayFollow, s.lever, swayPush), 10 * near);
    }
    // Heads bump their neighbours instead of passing through them. Only stems near a swaying one take part; a
    // bumped stem brings its own neighbours in from the next frame.
    if (sways.size) {
      const moving = stems.filter((st) => sways.has(st.g)).map((st) => tipOf(st.p)), balls = [];
      for (const st of stems) {
        if (st.still || (!sways.has(st.g) && !moving.some((t) => t.distanceToSquared(tipOf(st.p)) < 160 * 160))) continue;
        const crown = crownOf(st.g);
        if (crown) balls.push({ st, crown, s: sways.get(st.g) || null });
      }
      bumpCrowns(balls, (ball) => wakeStem(ball.st));
    }
    // Pose each swaying stem; one back at rest and left alone goes to sleep.
    const seen = new Set();
    for (const st of stems) {
      const s = sways.get(st.g);
      if (!s) continue;
      seen.add(st.g);
      const angle = s.turn.length();
      if (!s.held && angle < 2e-4 && s.spin.lengthSq() < 1e-6) { rest(st.g); sways.delete(st.g); continue; }
      st.g.quaternion.setFromAxisAngle(swayAxis.copy(s.turn).divideScalar(angle || 1), angle);
      st.g.position.copy(s.foot).sub(swayA.copy(s.foot).applyQuaternion(st.g.quaternion));
    }
    for (const g of sways.keys()) if (!seen.has(g)) { rest(g); sways.delete(g); }
  }

  // Hover: the flower under the mouse warms a little and shows a pointer, so it reads as something to click. Its
  // meshes swap to a warm copy of their shared material (one copy per material, kept for reuse) and the glow eases
  // in. The chosen flower already glows and fillers can't be chosen, so neither warms.
  const warm = new Map();
  let hovered = null, hoverDue = false, hoverGlow = 0;
  const warmOf = (m) => { if (!warm.has(m)) { const c = m.clone(); c.emissive.set('#ffd98a'); warm.set(m, c); } return warm.get(m); };
  function hover(g) {
    if (g === hovered) return;
    hovered?.traverse((o) => { if (o.userData.unwarmed) { o.material = o.userData.unwarmed; delete o.userData.unwarmed; } });
    hovered = g; hoverGlow = 0;
    renderer.domElement.style.cursor = g ? 'pointer' : '';
    if (!g || g.userData.fading) return;
    g.traverse((o) => { if (o.isMesh && o.material?.emissive && !o.userData.shared) { o.userData.unwarmed = o.material; o.material = warmOf(o.material); } });
  }
  function pointedFlower() {
    return (brush.on && pointedAt(brush.x, brush.y, [...live.values()].filter((g) => g.visible))?.[0]) || null;
  }
  // The flower drawn at a point, tested against its own surface: exact but slow, so only for a click or a mouse at
  // rest, and only on the flowers near that point, nearest first.
  function flowerAt(x, y) {
    let best = null, at = Infinity;
    for (const [g, t] of under(x, y, [...live.values()].filter((g) => g.visible), 1.25)) {
      if (t > at) break;
      const hit = swayRay.intersectObject(g, true)[0];
      if (hit && hit.distance < at) { at = hit.distance; best = g; }
    }
    return vesselHit() > at ? best : null;
  }
  let moving = 0;   // seconds until the mouse counts as resting
  function glowHover(dt) {
    if (hoverDue) { hoverDue = false; moving = 0.2; hover(pointedFlower()); }
    else if (moving > 0 && (moving -= Math.min(dt, 0.05)) <= 0 && brush.on) hover(flowerAt(brush.x, brush.y));
    if (!hovered || hoverGlow >= 1) return;
    hoverGlow = Math.min(1, hoverGlow + dt / 0.15);
    for (const [m, c] of warm) c.emissiveIntensity = m.emissiveIntensity + 0.16 * ease(hoverGlow);
  }
  renderer.domElement.addEventListener('pointermove', (e) => { if (brush.on) hoverDue = true; else if (e.buttons) hover(null); });
  renderer.domElement.addEventListener('pointerleave', () => hover(null));
  renderer.domElement.addEventListener('pointerdown', () => hover(null));

  // Loose petals: a flower landing in the vase or lifted out sheds a few petals that tumble down from its head and
  // shrink away. One instanced mesh holds every petal (SHED_MAX at most), so a burst costs a single draw call.
  const SHED_MAX = 48, sheds = [];
  const shedMesh = new THREE.InstancedMesh(petalGeo({ len: 13, width: 9, cup: 0.3, thick: 0.8 }), new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide }), SHED_MAX);
  shedMesh.count = 0; shedMesh.frustumCulled = false; shedMesh.setColorAt(0, new THREE.Color()); root.add(shedMesh);
  const shedM = new THREE.Matrix4(), shedQ = new THREE.Quaternion(), shedS = new THREE.Vector3();
  function shed(at, color, n = 7) {
    if (motion.matches || document.hidden) return;
    for (let k = 0; k < n; k++) {
      if (sheds.length >= SHED_MAX) sheds.shift();
      const a = Math.random() * TAU, r = 6 + Math.random() * 16, out = 18 + Math.random() * 22;
      sheds.push({
        p: new THREE.Vector3(at.x + Math.cos(a) * r, at.y + Math.sin(a) * r, at.z - Math.random() * 12),
        v: new THREE.Vector3(Math.cos(a) * out, Math.sin(a) * out, 18 + Math.random() * 24),
        spin: new THREE.Vector3(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 4 - 2),
        turn: new THREE.Euler(Math.random() * TAU, Math.random() * TAU, Math.random() * TAU),
        t: 0, life: 1.5 + Math.random() * 0.7, sway: Math.random() * TAU, color: new THREE.Color(color),
      });
    }
  }
  function moveSheds(dt) {
    if (!sheds.length) { shedMesh.count = 0; return; }
    dt = Math.min(dt, 0.05);
    for (let k = sheds.length - 1; k >= 0; k--) {
      const s = sheds[k];
      s.t += dt;
      if (s.t >= s.life) { sheds.splice(k, 1); continue; }
      // Gravity against strong air drag gives a slow fall (about 55 mm/s), with a sideways flutter.
      s.v.z -= 120 * dt; s.v.multiplyScalar(Math.exp(-dt * 2.2));
      s.p.addScaledVector(s.v, dt); s.p.x += Math.sin(s.t * 6 + s.sway) * 14 * dt;
      s.turn.set(s.turn.x + s.spin.x * dt, s.turn.y + s.spin.y * dt, s.turn.z + s.spin.z * dt);
    }
    sheds.forEach((s, i) => {
      const grow = Math.min(1, s.t / 0.12), fade = 1 - THREE.MathUtils.smoothstep(s.t / s.life, 0.55, 1);
      shedMesh.setMatrixAt(i, shedM.compose(s.p, shedQ.setFromEuler(s.turn), shedS.setScalar(grow * fade)));
      shedMesh.setColorAt(i, s.color);
    });
    shedMesh.count = sheds.length;
    shedMesh.instanceMatrix.needsUpdate = true; shedMesh.instanceColor.needsUpdate = true;
  }
  const headAt = (g) => { g.updateMatrix(); return (g.userData.head ? g.userData.head.position.clone() : g.userData.anchor.clone()).applyMatrix4(g.matrix); };

  // A recoloured flower's petals fade from the old colour to the new one instead of switching. Only the colour
  // changed, so the rebuilt head has the same pieces in the same order as the old one; each piece whose colour
  // differs gets a private copy of its material for the 0.4 s fade, then goes back to the shared one.
  const fades = [];
  const colorsOf = (g) => { const out = []; g.userData.head?.traverse((o) => { if (o.isMesh) out.push(o.material?.color?.clone()); }); return out; };
  function fadeColors(g, from) {
    let k = 0;
    g.userData.head?.traverse((o) => {
      if (!o.isMesh) return;
      const was = from[k++];
      if (!was || !o.material?.color || was.equals(o.material.color)) return;
      const original = o.material, clone = original.clone();
      clone.color.copy(was); o.material = clone;
      fades.push({ g, mesh: o, from: was, to: original.color.clone(), clone, original, t: 0 });
    });
    g.userData.fading = fades.some((f) => f.g === g);
  }
  function moveFades(dt) {
    for (let i = fades.length - 1; i >= 0; i--) {
      const f = fades[i], m = f.mesh;
      f.t += dt / 0.4;
      m.material.color.lerpColors(f.from, f.to, ease(f.t));   // the chosen flower's glow copy fades too
      if (f.t < 1) continue;
      if (m.material === f.clone) m.material = f.original; else m.material.color.copy(f.to);
      if (m.userData.shared === f.clone) m.userData.shared = f.original;
      f.clone.dispose(); fades.splice(i, 1);
      if (!fades.some((x) => x.g === f.g)) f.g.userData.fading = false;
    }
  }

  const photos=new Map();
  function previewFlower(f){
    const photoKey=JSON.stringify({...f,id:0});if(photos.has(photoKey))return photos.get(photoKey);
    const showroom=new THREE.Scene();showroom.environment=scene.environment;
    showroom.add(new THREE.HemisphereLight('#fff8ec','#355345',2));const light=key.clone();light.castShadow=false;showroom.add(light);
    const display=new THREE.Group();display.rotation.x=-Math.PI/2;showroom.add(display);
    const p={x:0,y:0,z:183,socket:{x:0,y:0,z:0},dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},bend:0,kink:0,loose:true,slim:true,length:180,len:180,collarLeaf:0,collarLeafZ:120};
    const spray=f.species==='sprig',flower=spray?buildFiller({...p,thin:true,kind:'sprig',r:2.3},0):buildFlower(f,p,0),pot=pail.clone();pot.scale.setScalar(.62);const left=flower.clone(),right=flower.clone();left.position.set(-28,0,-15);left.rotation.y=-.12;right.position.set(28,0,-8);right.rotation.y=.12;display.add(left,right,flower,pot);
    const photoCamera=new THREE.OrthographicCamera(-147,147,165,-165,1,1500);photoCamera.position.set(180,360,500);photoCamera.lookAt(0,65,0);photoCamera.updateMatrixWorld();
    const size=renderer.getSize(new THREE.Vector2());renderer.setSize(320,360,false);
    pot.visible=false;left.visible=right.visible=false;
    // Catalogue: a single bloom, framed to show its petal design rather than bare stem.
    const lavender=f.species==='lavender',half=f.species==='sprig'?34:47;  // the 60 mm spike stands taller than a bloom: frame it higher
    if(lavender){left.visible=right.visible=true;left.position.set(-12,0,-8);right.position.set(12,0,-3);left.rotation.y=-.04;right.rotation.y=.04;}
    const detail=new THREE.OrthographicCamera(-half*8/9,half*8/9,half,-half,1,1500);detail.position.set(95,350,330);detail.lookAt(0,lavender?205:spray?198:185,0);
    renderer.render(showroom,detail);const bucket=renderer.domElement.toDataURL('image/png');left.visible=right.visible=false;
    renderer.render(showroom,photoCamera);const stem=renderer.domElement.toDataURL('image/png');renderer.setSize(size.x,size.y,false);
    flower.traverse(o=>{if(o.userData.disposable)o.geometry.dispose();});
    const result={bucket,stem};if(photos.size>=32)photos.clear();photos.set(photoKey,result);return result;
  }
  // A whole bouquet (vase, stems, fillers) as a small picture from the front view, for the ready-made picker.
  // Framed by projecting its bounding box into an orthographic camera, then drawn at 1x into width x height.
  function previewBouquet(flowers,{at,fillers=[],vase:spec},{width=208,height=256}={}){
    const showroom=new THREE.Scene();showroom.environment=scene.environment;
    showroom.add(new THREE.HemisphereLight('#fff8ec','#355345',2));const light=key.clone();light.castShadow=false;showroom.add(light);
    const display=new THREE.Group();display.rotation.x=-Math.PI/2;showroom.add(display);
    if(spec!==false)display.add(vase(spec||vaseFor(flowers)));flowers.forEach((f,i)=>display.add(buildFlower(f,at.get(f.id),i)));fillers.forEach((p,i)=>display.add(buildFiller(p,i)));
    showroom.updateMatrixWorld(true);
    const box=new THREE.Box3().setFromObject(display),center=box.getCenter(new THREE.Vector3()),[az,el]=viewAngles.front;
    const cam=new THREE.OrthographicCamera(-1,1,1,-1,1,6000);cam.position.copy(center).add(new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(2500));cam.lookAt(center);cam.updateMatrixWorld();
    let x=0,y=0;for(let i=0;i<8;i++){const v=new THREE.Vector3(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).applyMatrix4(cam.matrixWorldInverse);x=Math.max(x,Math.abs(v.x));y=Math.max(y,Math.abs(v.y));}
    const half=1.06*Math.max(y,x*height/width);cam.left=-half*width/height;cam.right=half*width/height;cam.top=half;cam.bottom=-half;cam.updateProjectionMatrix();
    const size=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio();renderer.setPixelRatio(1);renderer.setSize(width,height,false);
    renderer.render(showroom,cam);const url=renderer.domElement.toDataURL('image/webp',.85);
    renderer.setPixelRatio(ratio);renderer.setSize(size.x,size.y,false);
    display.traverse(o=>{if(o.userData.disposable)o.geometry.dispose();});
    return url;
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
    ticket.land({src:crop.toDataURL('image/png'),x:rect.left+x,y:rect.top+y,width,height},()=>{g.visible=true;shed(headAt(g),g.userData.color);if(flights.get(id)?.ticket===ticket)flights.delete(id);stage.dataset.transferring=String(flights.size);});
  }
  function setFlowers(flowers, at, { refit = false, fillers = [], vase: requestedVase, presentation = 'vase', arrivals = new Map() } = {}) {
    const key = JSON.stringify([loose, flowers, [...at], fillers, requestedVase, presentation]);
    if (assemblyKey === key) { if (refit) place(); return; }
    const shown = live.size > 0;
    finishAssembly();assemblyKey = key;wake();
    const spec = requestedVase || vaseFor(flowers);
    if (spec !== vaseSpec) {
      root.remove(looseVase); looseVase.traverse((o) => { if (o.userData.disposable) o.geometry.dispose(); });
      vaseSpec = spec; looseVase = vase(spec); looseVase.visible = loose; root.add(looseVase);
    }
    showVase=presentation!=='bouquet';pail.visible=!loose&&flowers.length>0;looseVase.visible=loose&&showVase;groundShadow.visible=looseVase.visible||flowers.length>0;root.position.y=loose?FLOOR-(showVase?0:vaseSpec.floor):0;stage.dataset.presentation=showVase?'vase':'bouquet';
    // Loose stems move between two loose layouts of a bouquet already on show, unless the whole assembly replays.
    const replay = !arrivals.size && !document.body.classList.contains('guided-builder');
    const moving = loose && wasLoose && live.size > 0 && !motion.matches && !replay;
    wasLoose = loose;
    const seen = new Set(), entering = [], stoodAt = poses.get(chosen);
    flowers.forEach((f, i) => {
      const p = at.get(f.id), sig = JSON.stringify([f.species, f.color, f.heart, f.width, f.mm, f.stage, f.form, p.x, p.y, p.z, p.collarLeaf, p.collarLeafZ, p.kink, p.bend, p.top, p.bendAt, p.domeRoute, p.socket, p.dir, p.out, p.head]);
      seen.add(f.id);
      if (signature.get(f.id) === sig) return;
      const old = live.get(f.id), oldWidth = old?.userData.width, before = poses.get(f.id);
      const was = old && moving && before?.socket && p.socket ? standing(old, before) : null;
      // The signature with its colour blanked: equal when a rebuild changes nothing but the colour.
      const shape = sig.replace(`,${JSON.stringify(f.color)},`, ',"",');
      const recolor = old && !motion.matches && old.userData.color !== COLORS[f.color] && old.userData.shape === shape ? colorsOf(old) : null;
      if (old) { glides.delete(old); discard(old); }
      const g = buildFlower(f, p, i);
      g.userData.width = f.width; g.userData.color = COLORS[f.color] || COLORS.pink;
      g.userData.shape = shape;
      if (recolor) fadeColors(g, recolor);
      root.add(g);
      live.set(f.id, g);
      signature.set(f.id, sig);
      poses.set(f.id, p);
      if (was) glide(g, was, p, Math.min(i, 12) * 0.012);
      else if (!old && moving && !arrivals.has(f.id) && p.socket) entering.push([g, p]);
      if (!loose && !old && !STILL && g.userData.head) grow.set(f.id, { t: -i * 0.012, head: g.userData.head, to: g.userData.head.scale.x });
      if (!loose && old && !STILL && oldWidth && oldWidth !== f.width) bend.set(f.id, { t: 0, head: g.userData.head, from: oldWidth / f.width });
    });
    // A few new or removed stems are shown going in or out; a whole new bouquet simply appears.
    entering.forEach(([g, p], k) => { if (entering.length <= 8) lower(g, p, k * 0.08); });
    const gone = [...live].filter(([id]) => !seen.has(id));
    for (const [id, g] of gone) {
      const before = poses.get(id);
      live.delete(id); signature.delete(id); poses.delete(id); glides.delete(g);
      if (moving && gone.length <= 8 && before?.socket) leave(g, before); else discard(g);
    }
    // Fillers aren't selectable; they're rebuilt with the bouquet, and one still near its old spot glides there.
    const stood = fill ? fill.children.map((c, i) => (moving && fillPoses[i]?.socket ? standing(c, fillPoses[i]) : null)) : [];
    if (fill) { for (const c of fill.children) glides.delete(c); discard(fill); }
    fill = new THREE.Group();
    fillPoses = !loose ? arrange(flowers).fillers : fillers;
    fillPoses.forEach((p, i) => {
      const c = buildFiller(p, i), was = stood[i];
      fill.add(c);
      if (was && p.socket && was.tip.distanceTo(tipOf(p)) < 90) glide(c, was, p, 0);
    });
    root.add(fill);
    if(loose&&!showVase&&flowers.length)root.position.y=FLOOR-Math.min(...[...at.values(),...fillers].map(p=>p.socket.z))+4;
    const reach = Math.max(120, ...[...at.values()].map((p) => Math.hypot(p.x, p.y, p.z)));
    if (refit || !flowers.length) { frameTo = reach; frameTop = Math.max(60, ...[...at.values()].map((p) => p.z + (loose ? FLOOR : 0))); if (shown && flowers.length) glideFrame(); else place(); }
    if (chosen !== null) turning.add(chosen);
    // A change that stands the chosen flower somewhere else in the bouquet turns to it again; any other leaves the view alone.
    const standsAt = poses.get(chosen);
    if (stoodAt && standsAt && Math.hypot(stoodAt.x - standsAt.x, stoodAt.y - standsAt.y) > 40) faceChosen();
    if (markIds.some((id) => !marked.has(live.get(id)))) mark(markIds);   // rebuilt or rejoined: outline again
    for(const [id,ticket]of arrivals)transferFlower(id,ticket);if(!arrivals.size&&!document.body.classList.contains('guided-builder'))replayAssembly();
  }

  // The flowers the tag is about glow faintly (their meshes get their own copies of the shared materials) and their
  // blooms are outlined like the string, marigold cased in ink. The outline is the bloom again, a little bigger, drawn
  // only where the stencil says the bloom isn't; the part of a bloom behind others shows through them as a tint.
  const outlines = [['#ffd83d', 0.3, 1], ['#ffd83d', 1, 1.07], ['#17211d', 0.75, 1.1]].map(([color, opacity, size], i) => ({ size, order: 2 + i,
    material: new THREE.MeshBasicMaterial({ color, opacity, transparent: true, toneMapped: false, fog: false, side: THREE.DoubleSide, depthTest: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp }) }));
  let marked = new Set(), markIds = [];
  function outlineHead(g) {
    const head = g.userData.head, ball = shapeOf(g).ball, c = new THREE.Vector3().setFromMatrixPosition(ball), meshes = [];
    head.updateWorldMatrix(true, true);
    const back = head.matrixWorld.clone().invert();
    head.traverse((o) => { if (o.isMesh) meshes.push(o); });
    for (const { size, order, material } of outlines) for (const o of meshes) {
      const line = new THREE.Mesh(o.geometry, material);
      line.userData.outline = true; line.raycast = () => {}; line.renderOrder = order; line.matrixAutoUpdate = false;
      line.matrix.makeScale(size, size, size).setPosition(c.clone().multiplyScalar(1 - size)).multiply(back).multiply(o.matrixWorld);
      head.add(line);
    }
  }
  function mark(ids) {
    hover(null);
    for (const g of marked) {
      g.userData.head?.remove(...g.userData.head.children.filter((o) => o.userData.outline));
      g.traverse((o) => { if (o.userData.shared) { o.material.dispose(); o.material = o.userData.shared; delete o.userData.shared; o.renderOrder = 0; } });
    }
    markIds = ids; marked = new Set(ids.map((id) => live.get(id)).filter(Boolean));
    for (const g of marked) {
      g.traverse((o) => {
        if (!o.isMesh || !o.material?.emissive) return;
        o.userData.shared = o.material; o.material = o.material.clone();
        o.material.emissiveIntensity += 0.25;   // in its own color, so a new color reads true while it is chosen
        Object.assign(o.material, { stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }); o.renderOrder = 1;   // after the flowers in front, so only what shows counts
      });
      if (g.userData.head) outlineHead(g);
    }
  }
  const unmarked = (draw) => { const ids = markIds; mark([]); try { return draw(); } finally { mark(ids); } };   // for pictures of the bouquet
  function select(id) {
    if (id === chosen) return;   // an edit redraws the bouquet, but the view stays where it was turned to
    wake();
    if (chosen !== null) turning.add(chosen);
    chosen = id;
    if (id !== null) { turning.add(id); faceChosen(); }
  }
  // Swing the camera round to the side the chosen flower faces; the root maps (x, y) to world (x, -z).
  function faceChosen() {
    const p = poses.get(chosen);
    if (p && Math.hypot(p.x, p.y) > 12) { controls.autoRotate = false; orbitTo = Math.atan2(p.x, -p.y); }
  }

  const tmp = new THREE.Vector3();
  const screenOf = (id, cam = camera) => {
    const g = live.get(id);
    if (!g) return null;
    g.updateMatrix();   // a stem mid-glide is offset from its pose
    tmp.copy(g.userData.head ? g.userData.head.position : g.userData.anchor).applyMatrix4(g.matrix);
    root.localToWorld(tmp).project(cam);
    const x = ((tmp.x + 1) / 2) * stage.clientWidth, y = ((1 - tmp.y) / 2) * stage.clientHeight;
    const head = g.userData.head;
    if (!head) return { x, y, r: 0 };
    tmp.copy(head.position).addScaledVector(new THREE.Vector3(0, 0, 1), 34 * (grow.get(id)?.to ?? head.scale.x)).applyMatrix4(g.matrix);
    root.localToWorld(tmp).project(cam);
    return { x, y, r: Math.hypot(((tmp.x + 1) / 2) * stage.clientWidth - x, ((1 - tmp.y) / 2) * stage.clientHeight - y) };
  };

  // The middle of a bloom on the stage and its radius, in pixels: where the string ties on.
  const bloomOf = (id, cam = camera) => {
    const g = live.get(id), head = g?.userData.head;
    if (!head) return g ? screenOf(id, cam) : null;
    const { ball } = shapeOf(g), at = new THREE.Vector3().setFromMatrixPosition(ball);
    head.updateWorldMatrix(true, false);
    at.applyMatrix4(head.matrixWorld).project(cam);
    return { x: ((at.x + 1) / 2) * stage.clientWidth, y: ((1 - at.y) / 2) * stage.clientHeight, r: (Math.max(ball.elements[0], ball.elements[5], ball.elements[10]) * head.scale.x) / mmPerPx(cam) };
  };

  // A drag rotates; only a still press picks a flower. A fingertip that lands just beside one picks it too.
  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const box = renderer.domElement.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    const g = flowerAt(x, y) || (e.pointerType === 'touch' && under(x, y, [...live.values()].filter((f) => f.visible), 1.5)[0]?.[0]);
    onPick(g ? g.userData.fid : null);
  });

  const clock = new THREE.Clock();
  const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
  renderer.setAnimationLoop(() => {
    const dt = clock.getDelta();
    moveStems(dt); moveSheds(dt); moveFades(dt);
    if (loose && !STILL && chosen === null && reviewView === 'front' && !controls.autoRotate && orbitTo === null && performance.now() - idleSince > 9000) controls.autoRotate = true;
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
    if (dollyTo !== null) {  // the zoom buttons: ease the camera's distance like a wheel step
      offset.copy(camera.position).sub(controls.target);
      const d = offset.length(), next = STILL ? dollyTo : d + (dollyTo - d) * (1 - Math.exp(-dt * 10));
      camera.position.copy(controls.target).addScaledVector(offset.normalize(), next);
      if (Math.abs(dollyTo - next) < 0.5) dollyTo = null;
    }
    if (aimTo !== null) {   // a refit moving the view's centre up or down, the camera keeping its angle
      const y = controls.target.y, next = y + (aimTo - y) * (1 - Math.exp(-dt * 6));
      controls.target.y = next; camera.position.y += next - y;
      if (Math.abs(aimTo - next) < 0.3) { camera.position.y += aimTo - next; controls.target.y = aimTo; aimTo = null; }
    }
    if (refitting && aimTo === null && dollyTo === null) { refitting = false; fitFrame(); }
    if (closeUp) aimClose();
    if (Math.abs(liftTo - lift) > 0.3 || Math.abs(zoomTo - camera.zoom) > 0.001 || Math.abs(shiftTo - shift) > 0.3) {
      const k = STILL ? 1 : 1 - Math.exp(-dt * 8);
      lift += (liftTo - lift) * k;
      shift += (shiftTo - shift) * k;
      camera.zoom += (zoomTo - camera.zoom) * k;
      frameOffset();
    }
    if (assembly) updateAssembly((performance.now() - assembly.start) * 1.25 / 1000);
    controls.update();
    swayStems(dt);
    glowHover(dt);
    const reach = camera.position.distanceTo(controls.target);
    scene.fog.near = reach + HAZE_NEAR; scene.fog.far = reach + HAZE_FAR;
    renderer.render(scene, camera);
    onFrame();
  });

  const setInsets = (top, bottom) => { if (Math.abs(top - topInset) + Math.abs(bottom - bottomInset) > 0.5) { topInset = top; bottomInset = bottom; fitFrame(); } };
  // Zoom buttons: step the camera's distance by a factor, within the same limits as the wheel.
  const zoom = factor => { wake(); controls.autoRotate = false; dollyTo = THREE.MathUtils.clamp((dollyTo ?? camera.position.distanceTo(controls.target)) * factor, controls.minDistance, controls.maxDistance); };
  // Arrow keys: turn the view about the bouquet's upright axis by deg, like a short drag.
  const turn = deg => { wake(); controls.autoRotate = false; orbitTo = null; const off = camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(deg)); camera.position.copy(controls.target).add(off); controls.update(); };
  // Slide the bouquet left by px (the flower's tag covers the stage's right side), or close in on the chosen flower.
  const setShift = (px, close = false) => { if (px !== side || close !== closeUp) { side = px; closeUp = close; fitFrame(); } };
  // The stage as it looks now, small: the page opens on it, out of focus, next time.
  const look = () => {
    const w = 480, h = Math.round(w * stage.clientHeight / Math.max(1, stage.clientWidth)), small = Object.assign(document.createElement('canvas'), { width: w, height: h }), pen = small.getContext('2d');
    pen.fillStyle = '#dde7d7'; pen.fillRect(0, 0, w, h);
    unmarked(() => { renderer.render(scene, camera); pen.drawImage(renderer.domElement, 0, 0, w, h); });
    return small.toDataURL('image/webp', 0.7);
  };
  return { look, previewFlower, previewBouquet, pickFlower, zoom, turn, setShift, setFlowers, setMode, bloomOf, select, mark, setInsets, setView, replayAssembly, finishAssembly, reset: place,
    // The exported picture also lies on cream paper (the card preview), so its ground shadow is lightened
    // to a soft paper-weight shadow for the capture, then restored for the stage.
    snapshot: () => {
      // The picture is the bouquet alone on a clear background, so the stall's floor and wall stay out of it.
      const inStall = world.visible;
      finishAssembly(); calmStems(); hover(null); moveFades(1); shedMesh.visible = false; world.visible = false; groundShadow.material.opacity = 0.3; renderer.render(scene, camera);
      try { return unmarked(() => { renderer.render(scene, camera); return cropped(renderer.domElement).toDataURL('image/png'); }); }
      finally { world.visible = inStall; shedMesh.visible = true; groundShadow.material.opacity = 1; renderer.render(scene, camera); }
    } };
}

// The specimen plate: one flower standing upright and taken apart along its stem (an exploded view), turning
// slowly on its own small canvas in the selected flower's tag.
// It has its own renderer and environment, since a WebGL texture can't cross contexts.
export function createPlate(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene(), display = new THREE.Group(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 6000);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.add(new THREE.HemisphereLight('#fff8ec', '#8f7d5c', 1.5), display);
  const key = new THREE.DirectionalLight('#fff0dc', 1.5); key.position.set(160, 300, 320); scene.add(key);
  const GAP = 14, ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const view = new THREE.Vector3(0, Math.sin(0.2), Math.cos(0.2));
  let pieces = [], hovered = -1, chosen = -1, onPick = () => {}, onFrame = () => {}, t0 = 0;

  const tint = (i, level) => pieces[i]?.group.traverse((m) => {
    if (!m.isMesh) return;
    const base = m.userData.base;
    m.material.emissive.copy(level ? new THREE.Color('#ffc21a') : base.color);
    m.material.emissiveIntensity = level === 2 ? 0.28 : level === 1 ? 0.15 : base.intensity;   // a warm glow, not a recolour
  });
  const emphasise = () => pieces.forEach((_, i) => tint(i, i === chosen ? 2 : i === hovered ? 1 : 0));
  function clear() {
    display.traverse((o) => { if (o.isMesh) { if (o.userData.disposable) o.geometry.dispose(); o.material.dispose(); } });
    display.clear(); pieces = []; hovered = chosen = -1;
  }
  // Fit the turning assembly: as tall as its pieces reach, as wide as they swing round the turning axis.
  function fit() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    let low = Infinity, high = -Infinity, swing = 0;
    for (const p of pieces) {
      const c = p.group.position;
      low = Math.min(low, c.y - p.height / 2); high = Math.max(high, c.y + p.height / 2);
      swing = Math.max(swing, Math.hypot(c.x, c.z) + p.reach);
    }
    const mid = new THREE.Vector3(0, (low + high) / 2, 0);
    camera.position.copy(mid).addScaledVector(view, 2500); camera.lookAt(mid); camera.updateMatrixWorld();
    const half = 1.06 * Math.max((high - low) / 2 * Math.cos(0.2) + swing * Math.sin(0.2), swing * h / w);
    Object.assign(camera, { left: -half * w / h, right: half * w / h, top: half, bottom: -half }); camera.updateProjectionMatrix();
  }
  // Each piece's anchor for its label line: the middle of its right edge as seen now, in canvas pixels.
  const right = new THREE.Vector3(), centre = new THREE.Vector3();
  const anchors = () => {
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    return pieces.map((p) => {
      const v = p.group.getWorldPosition(centre).addScaledVector(right, p.reach).project(camera);
      return { x: (v.x + 1) / 2 * canvas.clientWidth, y: (1 - v.y) / 2 * canvas.clientHeight };
    });
  };
  function frame(now) {
    const t = (now - t0) / 1000;
    display.rotation.y = STILL ? 0.6 : 0.6 + t * 0.35;        // the whole assembly turns slowly
    display.position.y = STILL ? 0 : 1.8 * Math.sin(t * 1.1);  // and floats
    display.updateMatrixWorld(true);
    renderer.render(scene, camera);
    onFrame(anchors());
  }
  // The flower stood upright on its own stem (its lean in the bouquet undone), then taken apart: each printed piece
  // moves out along its own axis by GAP more than the piece below it, so a bent stem keeps its true angle.
  function show(f, pose) {
    clear();
    display.rotation.set(0, 0, 0); display.position.set(0, 0, 0); display.updateMatrixWorld(true);
    const flower = buildFlower(f, pose, 0), base = flower.children[0], upright = new THREE.Group();
    const undo = base.quaternion.clone().invert();
    flower.quaternion.copy(undo); flower.position.copy(base.position).applyQuaternion(undo).negate();
    upright.rotation.x = -Math.PI / 2; upright.add(flower); upright.updateMatrixWorld(true);
    const units = [];
    flower.traverse((o) => { if (o.userData.printed) units.push(o); });
    const push = new THREE.Vector3(), turn = new THREE.Quaternion(), box = new THREE.Box3();
    const laid = units.map((o) => {
      o.getWorldQuaternion(turn);
      push.addScaledVector(new THREE.Vector3(0, 0, 1).applyQuaternion(turn),
        /inner petals$/.test(o.userData.part?.name) ? GAP + f.mm * 0.4 : GAP);   // assembly order: bottom up; a heart clears the cup it sits in
      box.setFromObject(o);
      const group = new THREE.Group(), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
      group.position.copy(c).add(push); display.add(group); group.updateMatrixWorld(true);
      group.attach(o); o.position.add(push);   // attach kept it in place; move it out with its group
      o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.userData.base = { color: m.material.emissive.clone(), intensity: m.material.emissiveIntensity }; } });
      return { group, height: size.y, reach: Math.hypot(size.x, size.z) / 2, part: o.userData.part || { name: 'Printed piece', detail: '' } };
    });
    // Turn round the middle of the assembly, numbered from the top piece down.
    const mid = new THREE.Box3(); laid.forEach((p) => mid.expandByPoint(p.group.position));
    const shift = mid.getCenter(new THREE.Vector3()).setY(0);
    laid.forEach((p) => p.group.position.sub(shift));
    pieces = laid.reverse();
    pieces.forEach((p, i) => p.group.traverse((m) => { m.userData.index = i; }));
    fit(); t0 = performance.now(); renderer.setAnimationLoop(frame);
    return pieces.map((p) => p.part);
  }
  function hit(event) {
    const r = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObject(display, true)[0]?.object.userData.index ?? -1;
  }
  canvas.addEventListener('pointermove', (e) => { const i = hit(e); if (i !== hovered) { hovered = i; canvas.style.cursor = i < 0 ? '' : 'pointer'; emphasise(); } });
  canvas.addEventListener('pointerleave', () => { hovered = -1; canvas.style.cursor = ''; emphasise(); });
  canvas.addEventListener('click', (e) => { const i = hit(e); if (i >= 0) { select(i); onPick(i); } });
  function select(i) { chosen = i; emphasise(); }
  new ResizeObserver(() => { if (pieces.length) fit(); }).observe(canvas);
  return {
    show, select, onPick: (fn) => { onPick = fn; }, onFrame: (fn) => { onFrame = fn; },
    stop: () => { renderer.setAnimationLoop(null); clear(); },
  };
}

// The digital gift uses the same flower shapes in its own presentation scene.
export { buildFlower, buildFiller, bloom as buildHead, vase };
