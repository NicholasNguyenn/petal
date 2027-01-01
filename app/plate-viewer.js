import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { plateTitle } from './print-planner.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};

// Match the packer's lower-left XY bounds after its optional 90 degree turn.
export function placePart(mesh, part) {
  mesh.geometry.computeBoundingBox();const b=mesh.geometry.boundingBox;
  mesh.rotation.z=part.rotated?Math.PI/2:0;
  mesh.position.set(part.x-(part.rotated?-b.max.y:b.min.x),part.y-(part.rotated?b.min.x:b.min.y),-b.min.z);
  return mesh;
}

// Plate carousel: one 3D scene with the selected plate centred and its neighbours peeking in at the sides,
// turned toward the centre and fading into the paper. Moving between plates follows an under-damped spring,
// so each plate overshoots a little and settles. Only the selected plate and its two neighbours stay built,
// so a large kit never holds every plate's buffers on the GPU.
const SPRING={stiffness:220,damping:16};
const PAPER='#f3ead6';

export function createPlateViewer(host,colorHex) {
  host.className='plate-browser';
  const header=el('div',undefined,'plate-heading'),title=el('h3'),subtitle=el('p',undefined,'small');
  const save=el('button','Save view','text-button');save.type='button';save.setAttribute('aria-label','Save plate image');header.append(title,save);
  const arrow=(cls,label,d)=>{const b=el('button',undefined,`plate-nav ${cls}`);b.type='button';b.setAttribute('aria-label',label);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;return b;};
  const previous=arrow('prev','Previous plate','M15 6l-6 6 6 6'),next=arrow('next','Next plate','M9 6l6 6-6 6');
  const stage=el('div',undefined,'plate-stage'),view=el('div',undefined,'plate-view');
  stage.tabIndex=0;stage.setAttribute('role','group');stage.setAttribute('aria-roledescription','carousel');stage.setAttribute('aria-label','Build plates. Use the left and right arrow keys to move between plates.');
  stage.append(view,previous,next);
  const status=el('p',undefined,'small plate-load'),details=el('details'),summary=el('summary','Parts on this plate'),list=el('ul');
  status.setAttribute('role','status');details.append(summary,list);host.append(header,subtitle,stage,status,details);

  let renderer,scene,camera,track,plan,rows,selected=0,generation=0,sampleMode=false,lastKey='';
  let pos=0,vel=0,frame=0,last=0,drag=null;
  const assets=new Map(),built=new Map(),heights=new Map(),materials=new Map(),beds=new Map();
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const bedMaterial=new THREE.MeshStandardMaterial({color:'#718278',roughness:.88,metalness:.18});
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor(PAPER);
    renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.5;
    view.append(renderer.domElement);renderer.domElement.setAttribute('role','img');
    renderer.domElement.addEventListener('webglcontextlost',event=>{
      event.preventDefault();cancelAnimationFrame(frame);frame=0;renderer=null;save.hidden=true;disposeAll();
      status.textContent='3D preview interrupted. Measured footprints are shown; reload to retry the 3D view.';showFallback();
    });
    scene=new THREE.Scene();scene.fog=new THREE.Fog(PAPER,1,2);
    scene.add(new THREE.HemisphereLight('#ffffff','#607460',3));const light=new THREE.DirectionalLight('#fff7e5',3);light.position.set(-100,-200,400);scene.add(light);
    camera=new THREE.PerspectiveCamera(30,16/9,1,6000);camera.up.set(0,0,1);track=new THREE.Group();scene.add(track);
  }catch{renderer=null;save.hidden=true;status.textContent='3D preview unavailable. Showing measured footprints instead.';}

  function fallback(plate){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',`0 0 ${plan.printer.width} ${plan.printer.depth}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Measured part footprints');
    for(const p of plate.parts){const r=document.createElementNS(svg.namespaceURI,'rect');for(const [k,v]of Object.entries({x:p.x,y:p.y,width:p.width,height:p.depth,fill:colorHex(p.color),stroke:'#455648','stroke-width':.5}))r.setAttribute(k,v);svg.append(r);}return svg;
  }
  const showFallback=()=>{if(plan?.plates[selected])view.replaceChildren(fallback(plan.plates[selected]));};
  // A piece that changes filament part-way up is coloured by height.
  const twoTone=(geometry,from,{color,at})=>{
    if(!geometry.attributes.color){const p=geometry.attributes.position,tint=[from,color].map(c=>new THREE.Color(colorHex(c)).toArray());geometry.computeBoundingBox();const change=geometry.boundingBox.min.z+at;geometry.setAttribute('color',new THREE.Float32BufferAttribute(Array.from({length:p.count},(_,i)=>tint[p.getZ(i)>change?1:0]).flat(),3));}
    if(!materials.has('two'))materials.set('two',new THREE.MeshStandardMaterial({vertexColors:true,roughness:.64,metalness:.02}));return materials.get('two');
  };
  const material=color=>{if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color:colorHex(color),roughness:.64,metalness:.02}));return materials.get(color);};
  const bedGeometry=(w,d)=>{const key=`${w}x${d}`;if(!beds.has(key))beds.set(key,new THREE.BoxGeometry(w,d,3));return beds.get(key);};

  // Each plate is a group centred on its bed, so moving, turning and scaling it pivots about the plate's middle.
  function build(i){
    if(!renderer||built.has(i)||!plan?.plates[i])return;
    const plate=plan.plates[i],{width:w,depth:d}=plan.printer,group=new THREE.Group(),content=new THREE.Group();content.position.set(-w/2,-d/2,0);group.add(content);
    const bed=new THREE.Mesh(bedGeometry(w,d),bedMaterial);bed.position.set(w/2,d/2,-1.7);bed.userData.keep=true;content.add(bed);
    const grid=new THREE.GridHelper(Math.max(w,d),Math.ceil(Math.max(w,d)/10),'#adb9b0','#86988c');grid.rotation.x=Math.PI/2;grid.position.set(w/2,d/2,-.12);content.add(grid);
    for(const p of plate.parts){const geometry=assets.get(p.file)?.geometry;if(!geometry)continue;const mesh=placePart(new THREE.Mesh(geometry,plate.swap?twoTone(geometry,p.color,plate.swap):material(p.color)),p);mesh.userData.part=true;content.add(mesh);}
    if(plate.tower){const t=plate.tower,tower=new THREE.Mesh(new THREE.BoxGeometry(t.w,t.h,1),new THREE.MeshStandardMaterial({color:'#a0a69c',wireframe:true}));tower.position.set(t.x+t.w/2,t.y+t.h/2,1);content.add(tower);}
    built.set(i,group);track.add(group);
  }
  // Part geometry is shared between copies and plates: dispose() frees only its GPU buffers and keeps the CPU mesh.
  function release(group){track.remove(group);group.traverse(n=>{if(n.userData.part||n.userData.keep)return;n.geometry?.dispose();if(n.material)for(const m of [n.material].flat())m.dispose();});}
  // Keep the plates around the destination and around the moving position (during a slide); release the rest.
  const wanted=i=>Math.abs(i-selected)<=1||Math.abs(i-pos)<1.9;
  function prune(){
    const removed=[];for(const [i,g]of built)if(!wanted(i)){release(g);built.delete(i);removed.push(g);}
    if(!removed.length)return;const used=new Set();for(const g of built.values())g.traverse(n=>{if(n.userData.part)used.add(n.geometry);});
    for(const g of removed)g.traverse(n=>{if(n.userData.part&&!used.has(n.geometry))n.geometry.dispose();});
  }
  function disposeAll(){for(const g of built.values()){release(g);g.traverse(n=>{if(n.userData.part)n.geometry.dispose();});}built.clear();}
  function ensureWindow(){
    if(!plan?.plates.length)return;const n=plan.plates.length;
    for(const c of [pos,selected])for(let i=Math.max(0,Math.floor(c)-1);i<=Math.min(n-1,Math.ceil(c)+1);i++)if(wanted(i))build(i);
  }

  function heightOf(i){
    if(heights.has(i))return heights.get(i);let h=4;
    for(const p of plan.plates[i]?.parts||[]){const g=assets.get(p.file)?.geometry;if(!g)continue;if(!g.boundingBox)g.computeBoundingBox();h=Math.max(h,g.boundingBox.max.z-g.boundingBox.min.z);}
    heights.set(i,h);return h;
  }
  // Camera distance that frames plate i: the bed takes a bit over half the width, leaving room for the neighbours.
  function fit(i){
    const {width:w,depth:d}=plan.printer,h=heightOf(i),tanV=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanH=tanV*camera.aspect;
    const share=camera.aspect>1.5?.42:.6; // wide stages show more of the neighbours; narrow ones favour the centre plate
    return {dist:Math.max(.71*(d+h)/2/(tanV*.72),(w/2)/(tanH*share)),z:h*.35};
  }
  function place(){
    const n=plan.plates.length,{width:w,depth:d}=plan.printer,spacing=w*1.12;
    for(const [i,g]of built){
      const r=i-pos,a=Math.min(Math.abs(r),1.6);
      g.visible=Math.abs(r)<1.9;g.position.set(r*spacing,a*d*.16,0);g.scale.setScalar(1-.14*Math.min(a,1));g.rotation.z=-THREE.MathUtils.clamp(r,-1,1)*.16;
    }
    const lo=THREE.MathUtils.clamp(Math.floor(pos),0,n-1),hi=THREE.MathUtils.clamp(Math.ceil(pos),0,n-1),t=THREE.MathUtils.clamp(pos-Math.floor(pos),0,1);
    const A=fit(lo),B=fit(hi),dist=A.dist+(B.dist-A.dist)*t,z=A.z+(B.z-A.z)*t;
    camera.position.set(0,0,z).addScaledVector(new THREE.Vector3(0,-1,1.02).normalize(),dist);camera.lookAt(0,0,z);
    camera.near=dist*.1;camera.far=dist*5;scene.fog.near=dist+d*.45;scene.fog.far=scene.fog.near+dist*1.5;camera.updateProjectionMatrix();
  }
  const render=()=>{if(renderer&&plan?.plates.length)renderer.render(scene,camera);};
  function resize(){if(!renderer)return;const cw=Math.max(240,view.clientWidth),ch=Math.max(150,view.clientHeight||Math.round(cw*9/16));renderer.setSize(cw,ch,false);camera.aspect=cw/ch;}
  function redraw(){if(!renderer||!plan?.plates.length)return;resize();ensureWindow();place();render();}

  function tick(now){
    const dt=Math.min(1/30,Math.max(1/240,(now-last)/1000));last=now;
    if(!drag){vel+=(SPRING.stiffness*(selected-pos)-SPRING.damping*vel)*dt;pos+=vel*dt;}
    ensureWindow();prune();place();render();
    if(!drag&&Math.abs(selected-pos)<5e-4&&Math.abs(vel)<5e-3){pos=selected;vel=0;place();render();prune();frame=0;return;}
    frame=requestAnimationFrame(tick);
  }
  function animate(){
    if(!renderer)return;
    if(reduceMotion.matches){cancelAnimationFrame(frame);frame=0;pos=selected;vel=0;redraw();prune();return;}
    if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}
  }
  function describe(){
    const n=plan.plates.length,plate=plan.plates[selected];
    save.disabled=!renderer;title.textContent=sampleMode?`Reference plate ${plate.number}`:`Plate ${plate.number} of ${n}`;
    subtitle.textContent=sampleMode?'256 × 256 mm reference bed · choose your printer to calculate your plates.':`${plateTitle(plate)} · ${plate.parts.length} ${plate.parts.length===1?'piece':'pieces'} · ${plate.colors.join(', ')} · ${plan.printer.width} × ${plan.printer.depth} mm`;
    previous.disabled=selected===0;next.disabled=selected===n-1;previous.hidden=next.hidden=n<2;
    list.replaceChildren();const counts=new Map();for(const p of plate.parts){const key=`${p.name} · ${p.color}`;counts.set(key,(counts.get(key)||0)+1);}for(const [name,count]of counts)list.append(el('li',`${count} × ${name}`));
    renderer?.domElement.setAttribute('aria-label',`Plate ${plate.number}: ${plate.parts.length} printed parts on a ${plan.printer.width} by ${plan.printer.depth} millimeter bed`);
  }
  function go(index){
    if(!plan?.plates.length)return;selected=THREE.MathUtils.clamp(index,0,plan.plates.length-1);describe();
    if(!renderer){showFallback();return;}animate();
  }

  previous.onclick=()=>go(selected-1);next.onclick=()=>go(selected+1);
  stage.addEventListener('keydown',e=>{
    if(!plan?.plates.length)return;const n=plan.plates.length;
    const to=e.key==='ArrowLeft'?selected-1:e.key==='ArrowRight'?selected+1:e.key==='Home'?0:e.key==='End'?n-1:null;
    if(to===null)return;e.preventDefault();go(to);
  });
  // Drag or swipe the plates sideways; a short tap on a neighbour brings it to the centre.
  view.addEventListener('pointerdown',e=>{if(!renderer||!plan?.plates.length||e.button>0)return;drag={x:e.clientX,start:pos,moved:false,lastX:e.clientX,lastT:e.timeStamp,v:0};view.setPointerCapture(e.pointerId);});
  view.addEventListener('pointermove',e=>{
    if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<6)return;drag.moved=true;view.classList.add('dragging');
    const n=plan.plates.length,width=Math.max(1,view.clientWidth*.55);let p=drag.start-dx/width;
    if(p<0)p*=.3;else if(p>n-1)p=n-1+(p-(n-1))*.3;
    const t=(e.timeStamp-drag.lastT)/1000;if(t>0)drag.v=-(e.clientX-drag.lastX)/width/t;drag.lastX=e.clientX;drag.lastT=e.timeStamp;
    pos=p;vel=0;ensureWindow();prune();place();render();
  });
  view.addEventListener('pointerup',e=>{
    if(!drag)return;const d=drag;drag=null;view.classList.remove('dragging');
    if(!d.moved){const r=view.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(x<.22)go(selected-1);else if(x>.78)go(selected+1);return;}
    vel=THREE.MathUtils.clamp(d.v,-6,6);go(Math.round(pos+THREE.MathUtils.clamp(d.v*.08,-.45,.45)));if(!frame)animate();
  });
  view.addEventListener('pointercancel',()=>{if(!drag)return;drag=null;view.classList.remove('dragging');go(Math.round(pos));});

  save.onclick=()=>{
    if(!renderer||!plan?.plates[selected])return;const shown=pos;pos=selected;ensureWindow();place();for(const [i,g]of built)g.visible=i===selected;render();
    const filename=sampleMode?'petal-model-plate.png':`petal-plate-${selected+1}.png`;
    renderer.domElement.toBlob(blob=>{
      if(!blob)return;const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=filename;
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    },'image/png');
    pos=shown;place();render();prune();
  };
  new ResizeObserver(()=>{if(!host.closest('[hidden]'))redraw();}).observe(view);

  async function show(nextPlan,nextRows,sample=false){
    const key=JSON.stringify([nextPlan.plates,nextPlan.printer,nextRows.map(r=>r.mesh),sample]);if(key===lastKey)return;lastKey=key;const own=++generation;
    cancelAnimationFrame(frame);frame=0;drag=null;
    plan=nextPlan;rows=nextRows;sampleMode=sample;selected=THREE.MathUtils.clamp(selected,0,Math.max(0,plan.plates.length-1));
    if(!plan.plates.length){disposeAll();renderer?.clear();save.disabled=true;title.textContent='No parts fit this plate';subtitle.textContent='Adjust the build volume to see a layout.';previous.hidden=next.hidden=true;list.replaceChildren();return;}
    describe();status.textContent=renderer?'Loading the checked part shapes…':'3D preview unavailable. Showing measured footprints instead.';
    const needed=rows.filter(r=>r.mesh&&!assets.has(r.file+'|'+r.mesh));
    let cursor=0;await Promise.all(Array.from({length:Math.min(4,needed.length)},async()=>{while(cursor<needed.length){const r=needed[cursor++];let entry;try{
      const response=await fetch(r.mesh,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error('Part preview could not load.');const geometry=new STLLoader().parse(await response.arrayBuffer());entry={geometry};
    }catch(error){entry={error};}assets.set(r.file+'|'+r.mesh,entry);}}));
    if(own!==generation)return;
    for(const r of rows){const entry=assets.get(r.file+'|'+r.mesh);if(entry)assets.set(r.file,entry);}
    const failed=rows.some(r=>r.mesh&&assets.get(r.file)?.error);
    status.textContent=failed?'Some part shapes could not load. Reload this page to retry.':renderer?(sample?'Reference model · not a printer-specific plan.':'Checked STL geometry · original scale. Upright parts keep their support-free print orientation.'):'3D preview unavailable. Showing measured footprints instead.';
    disposeAll();heights.clear();pos=selected;vel=0;
    if(!renderer){showFallback();return;}redraw();
  }
  function sample(){
    if(lastKey==='sample')return;lastKey='sample';++generation;cancelAnimationFrame(frame);frame=0;drag=null;sampleMode=true;
    // Immediate local model while the real kit is being measured.
    const petal=new THREE.Shape();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,r=14+4*Math.cos(6*a);const x=Math.cos(a)*r,y=Math.sin(a)*r;i?petal.lineTo(x,y):petal.moveTo(x,y);}
    if(!assets.has('model-flower'))assets.set('model-flower',{geometry:new THREE.ExtrudeGeometry(petal,{depth:3,bevelEnabled:true,bevelSize:1,bevelThickness:1,bevelSegments:2,steps:1})});
    plan={printer:{width:256,depth:256},plates:[{number:1,kind:'parts',colors:['pink','green'],parts:Array.from({length:9},(_,i)=>({file:'model-flower',name:'Sample petal layer',color:i%3?'pink':'cream',copy:i+1,x:45+i%3*65,y:45+Math.floor(i/3)*65,width:38,depth:38}))}]};
    rows=[];disposeAll();heights.clear();selected=0;pos=0;vel=0;details.hidden=true;
    status.textContent='Reference model · your checked part shapes will replace this as they become ready.';describe();
    if(!renderer){showFallback();return;}redraw();
  }
  const originalShow=show;return {sample,show:(...args)=>{details.hidden=false;return originalShow(...args);}};
}
