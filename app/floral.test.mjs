import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LAVENDER,lavenderFlorets,DAISY_CENTER,stemShapes,design,petalCup,petalGrid,petalPoint} from './model.js';
import {segDist} from './geometry.js';
const scad=readFileSync(new URL('../scad/parts.scad',import.meta.url),'utf8');
for(const [key,value]of Object.entries(LAVENDER)){
 const name=key==='topScale'?'TOP_SCALE':key.toUpperCase();
 assert.equal(Number(scad.match(new RegExp(`^LAVENDER_${name} = ([0-9.]+);`,'m'))[1]),value,`shared lavender ${name}`);
}
for(const [key,name]of [['diameter','D'],['height','H'],['foot','FOOT'],['roofD','ROOF_D']])assert.equal(Number(scad.match(new RegExp(`^DAISY_${name} = ([0-9.]+);`,'m'))[1]),DAISY_CENTER[key]);
for(const length of [60,165,240,300])for(const bend of [0,20,35]){
 const p={thin:true,loose:true,len:length,length,bend,dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},socket:{x:0,y:0,z:0}},shapes=stemShapes(p,false,'lavender').shapes,b=bend*Math.PI/180;
 const buds=lavenderFlorets(length),H=LAVENDER.thick+LAVENDER.sink;assert.equal(buds.length,LAVENDER.nodes*5+2);
 assert.ok(Math.max(...buds.slice(0,3).map(q=>Math.abs(q.x)+q.rx))>Math.max(...buds.slice(-4).map(q=>Math.abs(q.x)+q.rx)),'spike tapers');
 // Each floret is an ellipsoid cap centred sink below the bed: sample its rim at the bed, half height and near the peak.
 for(const q of buds)for(const depth of [0,LAVENDER.thick/2,LAVENDER.thick*.9])for(let k=0,scale=Math.sqrt(1-((depth+LAVENDER.sink)/H)**2);k<20;k++){
  const a=k*Math.PI/10,turn=q.angle*Math.PI/180,dx=q.rx*Math.cos(a)*scale,dz=q.ry*Math.sin(a)*scale;
  const across=q.x+dx*Math.cos(turn)-dz*Math.sin(turn),along=dx*Math.sin(turn)+dz*Math.cos(turn),arc=b*q.s/length;
  const x=(b?length/b*(1-Math.cos(arc)):0)+across*Math.cos(arc)+along*Math.sin(arc),z=(b?length/b*Math.sin(arc):q.s)-across*Math.sin(arc)+along*Math.cos(arc),point=[x,-depth,z];
  assert.ok(shapes.some(s=>segDist(point,point,s.a,s.b)<=s.r+1e-8),`lavender ${length}/${bend} collision bounds hold printed floret`);
 }
}
// Meshy daisies and tulips: a petal part on the head peg and, for the daisy and the open tulip, a yellow cap
// seated on its floor. Heights never shrink (the fixed sockets keep their roofs), so small blooms only steepen.
for(const stage of ['open','half','bud'])for(const mm of [40,55,110]){
 const [ring,centre,...rest]=design({species:'daisy',stage,width:1,mm,form:0});
 assert.deepEqual([ring.dims.mesh,centre.dims.mesh,centre.color,rest.length],['daisy-ring','daisy-centre','yellow',0]);
 assert.ok(Math.abs(ring.dims.garden[0]-mm/55)<1e-12&&ring.dims.garden[2]>=1&&ring.dims.garden[2]>=ring.dims.garden[0],'daisy scales with its bloom, never flatter');
 assert.equal(centre.z,2*ring.dims.garden[2],'the centre sits on the ring floor');
}
// The other flat flower cut into petals and a centre, in the same stack.
for(const [species,petals,eye,color,ref]of [['sunflower','sunflower-ring','sunflower-disc','brown',65],['anemone','anemone-petals','anemone-centre','ink',60],['cosmos','cosmos-petals','cosmos-centre','yellow',60]])for(const mm of [40,ref,110]){
 const [ring,centre,...rest]=design({species,stage:'open',width:1,mm,form:0});
 assert.deepEqual([ring.dims.mesh,centre.dims.mesh,centre.color,rest.length],[petals,eye,color,0]);
 assert.ok(Math.abs(ring.dims.garden[0]-mm/ref)<1e-12&&ring.dims.garden[2]>=Math.max(1,ring.dims.garden[0]),species+' scales with its bloom, never flatter');
 assert.equal(centre.z,2*ring.dims.garden[2],species+': the centre sits on the ring floor');
}
// Full blooms in two layers on a sepal star: outer petals, and the inner petals on the peg that is left.
for(const [species,ref,floor]of [['dahlia',70,1.4],['peony',70,1.4],['ranunculus',50,1.2]])for(const stage of ['open','half','bud'])for(const mm of [40,110]){
 const [sepals,bloom,heart,...rest]=design({species,color:'pink',heart:'cream',stage,width:1,mm,form:0});
 assert.deepEqual([sepals.role,bloom.dims.mesh,bloom.z,heart.dims.mesh,heart.z,rest.length],['sepals',species+'-outer',2,species+'-heart',2+floor*bloom.dims.garden[2],0]);
 assert.deepEqual([bloom.color,heart.color,design({species,color:'pink',stage,width:1,mm,form:0})[2].color],['pink','cream','pink'],'the inner petals follow the rest unless they have a color');
 assert.ok(8-heart.z>=3,`${species} ${mm} mm: at least 3 mm of peg holds the inner petals`);
 assert.ok(Math.abs(bloom.dims.garden[0]-mm/ref)<1e-12&&bloom.dims.garden[2]>=Math.max(1,bloom.dims.garden[0]));
}
for(const stage of ['open','half','bud'])for(const mm of [45,110]){
 const parts=design({species:'tulip',stage,width:1,mm,form:0});
 assert.deepEqual(parts.map(p=>p.dims.mesh),stage==='open'?['tulip-open','tulip-stamens']:['tulip-half']);
 if(stage==='open')assert.equal(parts[1].z,2*parts[0].dims.garden[2],'the stamens sit on the cup floor');
}
console.log('Floral profiles: print constants, tapered whorls, curved-stem collision containment and the Meshy daisy and tulip stacks pass.');

const roofTop=6.39+(5.6-DAISY_CENTER.roofD)/2+.01;
const roofWall=DAISY_CENTER.foot+DAISY_CENTER.height*Math.sqrt(1-(DAISY_CENTER.roofD/DAISY_CENTER.diameter)**2)-roofTop;
assert.ok(roofWall>=1.2,'daisy socket ceiling retains at least 1.2 mm of material');

// Inspect the actual preview mesh: the narrow face belongs above the print bed.
// A cylinder's native +Y top must face -Y in the flat flower's drawing frame.
globalThis.matchMedia=()=>({matches:true});
const {buildFlower}=await import('./garden.js');
const pose={x:0,y:0,z:183,socket:{x:0,y:0,z:0},dir:{x:0,y:0,z:1},out:{x:1,y:0,z:0},bend:0,loose:true,thin:true,len:180,length:180};
const spike=buildFlower({id:1,species:'lavender',color:'lavender'},pose,0);spike.updateMatrixWorld(true);
const cap=Math.acos(LAVENDER.sink/(LAVENDER.thick+LAVENDER.sink)),meshes=[];spike.traverse(o=>{if(o.geometry?.parameters?.thetaLength===cap)meshes.push(o);});
const florets=lavenderFlorets(180);assert.equal(meshes.length,florets.length);
for(let i=0;i<meshes.length;i++){
 const m=meshes[i],q=florets[i],position=m.geometry.attributes.position,values=[[],[]],a=-q.angle*Math.PI/180;
 for(let j=0;j<position.count;j++){
  const point=m.position.clone().set(position.getX(j),position.getY(j),position.getZ(j)).applyMatrix4(m.matrixWorld);
  const dx=point.x-q.x,dz=point.z-q.s,r=Math.hypot((dx*Math.cos(a)-dz*Math.sin(a))/q.rx,(dx*Math.sin(a)+dz*Math.cos(a))/q.ry);
  values[0].push(r);values[1].push(point.y);
 }
 assert.ok(Math.max(...values[0])<=1+1e-6,'domed floret stays inside its printed footprint');
 assert.ok(Math.abs(Math.max(...values[1]))<1e-5&&Math.abs(Math.min(...values[1])+LAVENDER.thick)<1e-5,'dome rises from the bed to the printed thickness');
}
console.log('Actual preview mesh matches the printed floret taper.');

const legacy={species:'tulip',mm:80,width:1,form:0};
assert.deepEqual(design(legacy),design({...legacy,stage:'open'}),'omitted legacy stage still means open');

// Exercise Three.js too: all three stages use their exact indexed print surfaces.
for (const stage of ['open', 'half', 'bud']) {
  const f = { id: 3, species: 'rose', stage, width: 1, mm: 55, form: 0, color: 'pink' };
  const flower = buildFlower(f, { ...pose, thin: false, slim: true }, 0);
  const bloom = design(f).find(p => p.role === 'bloom'), petals = [];
  flower.traverse(o => { if (o.userData.petal) petals.push(o); });
  const { gardenMesh, sources, fitGarden } = await import('./garden-rose.js'), { default: envelopes } = await import('./garden-envelopes.js');
  for (const mesh of Object.keys(sources).filter((m) => !/^(dahlia|peony|ranunculus)-/.test(m))) assert.deepEqual(envelopes[mesh], JSON.parse(JSON.stringify(fitGarden(mesh))), `${mesh}: stored envelope is stale; run node app/fit-gardens.mjs`);
  const { position, index } = gardenMesh(bloom.dims);
  assert.equal(petals.length, 1);
  const [m] = petals;
  assert.equal(m.position.z, bloom.z);
  assert.deepEqual(m.geometry.attributes.position.array, position);
  assert.deepEqual(m.geometry.index.array, index);
  assert.equal(index.length / 3, {open: 135346, half: 85412, bud: 56438}[stage]);
}
// The daisy and tulip parts too: every coloured part the preview draws is its print surface.
for (const f of [{ species: 'daisy', stage: 'open', mm: 60 }, { species: 'tulip', stage: 'open', mm: 45 }, { species: 'tulip', stage: 'half', mm: 50 }, { species: 'sunflower', stage: 'open', mm: 70 }, { species: 'anemone', stage: 'half', mm: 55 }, { species: 'dahlia', stage: 'open', mm: 75 }, { species: 'peony', stage: 'half', mm: 65 }, { species: 'ranunculus', stage: 'open', mm: 55 }, { species: 'cosmos', stage: 'open', mm: 60 }]) {
  const flower = buildFlower({ id: 4, width: 1, form: 0, color: 'white', ...f }, { ...pose, thin: false, slim: true }, 0), meshes = [];
  flower.traverse(o => { if (o.userData.petal) meshes.push(o); });
  const { gardenMesh } = await import('./garden-rose.js'), parts = design({ width: 1, form: 0, ...f }).filter((p) => p.dims);
  assert.equal(meshes.length, parts.length, `${f.species} ${f.stage}: one preview mesh per printed part`);
  for (const [i, part] of parts.entries()) {
    assert.equal(meshes[i].position.z, part.z);
    assert.deepEqual(meshes[i].geometry.attributes.position.array, gardenMesh(part.dims).position);
  }
}
console.log('All Meshy previews match their printable surfaces.');
