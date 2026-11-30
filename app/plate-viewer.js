import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};

// Match the packer's lower-left XY bounds after its optional 90 degree turn.
export function placePart(mesh, part) {
  mesh.geometry.computeBoundingBox();const b=mesh.geometry.boundingBox;
  mesh.rotation.z=part.rotated?Math.PI/2:0;
  mesh.position.set(part.x-(part.rotated?-b.max.y:b.min.x),part.y-(part.rotated?b.min.x:b.min.y),-b.min.z);
  return mesh;
}
export function createPlateViewer(host,colorHex) {
  host.className='plate-browser';
  const header=el('div',undefined,'plate-heading'),title=el('h3'),subtitle=el('p',undefined,'small'),nav=el('div',undefined,'plate-arrows');
  const previous=el('button','←'),next=el('button','→');previous.type=next.type='button';previous.setAttribute('aria-label','Previous plate');next.setAttribute('aria-label','Next plate');nav.append(previous,next);header.append(title,nav);
  const save=el('button','Save view','text-button');save.type='button';save.setAttribute('aria-label','Save plate image');nav.prepend(save);
  const stage=el('div',undefined,'plate-stage'),status=el('p',undefined,'small plate-load'),strip=el('div',undefined,'plate-strip'),details=el('details'),summary=el('summary','Parts on this plate'),list=el('ul');
  strip.setAttribute('aria-label','Select a build plate');strip.setAttribute('role','group');status.setAttribute('role','status');details.append(summary,list);host.append(header,subtitle,stage,status,strip,details);
  let renderer,scene,camera,objects,plan,rows,selected=0,generation=0,sampleMode=false,lastKey='',assets=new Map();
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setClearColor('#e9ece4');
    renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.5;
    stage.append(renderer.domElement);renderer.domElement.setAttribute('role','img');
    renderer.domElement.addEventListener('webglcontextlost',event=>{
      event.preventDefault();renderer=null;save.hidden=true;clear();
      status.textContent='3D preview interrupted. Measured footprints are shown; reload to retry the 3D view.';
      if(plan?.plates[selected])stage.replaceChildren(fallback(plan.plates[selected]));
      for(const [i,b]of [...strip.children].entries()){b.querySelector('img')?.remove();b.querySelector('svg')?.remove();if(plan?.plates[i])b.prepend(fallback(plan.plates[i]));}
    });
    scene=new THREE.Scene();scene.add(new THREE.HemisphereLight('#ffffff','#607460',3));const light=new THREE.DirectionalLight('#fff7e5',3);light.position.set(-100,-200,400);scene.add(light);
    camera=new THREE.PerspectiveCamera(35,1,1,5000);camera.up.set(0,0,1);objects=new THREE.Group();scene.add(objects);
  }catch{save.hidden=true;status.textContent='3D preview unavailable. Showing measured footprints instead.';}
  const clear=()=>{if(!objects)return;for(const o of [...objects.children]){objects.remove(o);o.traverse(n=>{if(!n.userData.shared)n.geometry?.dispose();if(n.material)for(const m of [n.material].flat())m.dispose();});}};
  function fallback(plate){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',`0 0 ${plan.printer.width} ${plan.printer.depth}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Measured part footprints');
    for(const p of plate.parts){const r=document.createElementNS(svg.namespaceURI,'rect');for(const [k,v]of Object.entries({x:p.x,y:p.y,width:p.width,height:p.depth,fill:colorHex(p.color),stroke:'#455648','stroke-width':.5}))r.setAttribute(k,v);svg.append(r);}return svg;
  }
  function draw(plate,thumbnail=false){
    if(!renderer){stage.replaceChildren(fallback(plate));return;}
    clear();const {width:w,depth:d}=plan.printer;
    const bed=new THREE.Mesh(new THREE.BoxGeometry(w,d,3),new THREE.MeshStandardMaterial({color:'#718278',roughness:.88,metalness:.18}));bed.position.set(w/2,d/2,-1.7);objects.add(bed);
    const grid=new THREE.GridHelper(Math.max(w,d),Math.ceil(Math.max(w,d)/10),'#adb9b0','#86988c');grid.rotation.x=Math.PI/2;grid.position.set(w/2,d/2,-.12);objects.add(grid);
    for(const p of plate.parts){const original=assets.get(p.file)?.geometry;if(!original)continue;const mesh=placePart(new THREE.Mesh(original,new THREE.MeshStandardMaterial({color:colorHex(p.color),roughness:.64,metalness:.02})),p);
      mesh.userData.shared=true;objects.add(mesh);}
    if(plate.tower){const t=plate.tower;const mesh=new THREE.Mesh(new THREE.BoxGeometry(t.w,t.h,1),new THREE.MeshStandardMaterial({color:'#a0a69c',wireframe:true}));mesh.position.set(t.x+t.w/2,t.y+t.h/2,1);objects.add(mesh);}
    const bounds=new THREE.Box3().setFromObject(objects),sphere=bounds.getBoundingSphere(new THREE.Sphere()),target=sphere.center;
    const cw=thumbnail?240:Math.max(240,stage.clientWidth),ch=thumbnail?180:Math.round(cw*.75);renderer.setSize(cw,ch,false);camera.aspect=cw/ch;const half=Math.min(camera.fov*Math.PI/360,Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect));
    camera.position.copy(target).add(new THREE.Vector3(.6,-.88,.91).normalize().multiplyScalar(sphere.radius/Math.sin(half)*1.08));camera.lookAt(target);camera.updateProjectionMatrix();renderer.render(scene,camera);
    renderer.domElement.setAttribute('aria-label',`Plate ${plate.number}: ${plate.parts.length} printed parts on a ${w} by ${d} millimeter bed`);
  }
  function select(index,scroll=false){
    if(!plan?.plates.length)return;selected=Math.max(0,Math.min(plan.plates.length-1,index));const plate=plan.plates[selected];
    save.disabled=false;title.textContent=sampleMode?`Model plate ${plate.number} of ${plan.plates.length}`:`Plate ${plate.number} of ${plan.plates.length}`;
    subtitle.textContent=sampleMode?'256 × 256 mm reference bed · choose your printer to calculate your plates.':`${plate.kind==='fit'?'Joint test first':plate.kind==='vase'?'Vase only':'Bouquet pieces'} · ${plate.parts.length} ${plate.parts.length===1?'piece':'pieces'} · ${plate.colors.join(', ')} · ${plan.printer.width} × ${plan.printer.depth} mm`;
    previous.disabled=selected===0;next.disabled=selected===plan.plates.length-1;
    [...strip.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    if(scroll)strip.children[selected]?.scrollIntoView({block:'nearest',inline:'nearest'});
    list.replaceChildren();const counts=new Map();for(const p of plate.parts){const key=`${p.name} · ${p.color}`;counts.set(key,(counts.get(key)||0)+1);}for(const [name,count]of counts)list.append(el('li',`${count} × ${name}`));
    draw(plate);
  }
  save.onclick=()=>{if(!renderer||!plan?.plates[selected])return;const a=el('a');a.download=sampleMode?'petal-model-plate.png':`petal-plate-${selected+1}.png`;renderer.domElement.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');};
  previous.onclick=()=>select(selected-1,true);next.onclick=()=>select(selected+1,true);
  strip.addEventListener('keydown',e=>{let i=[...strip.children].indexOf(e.target);if(i<0)return;if(e.key==='ArrowRight')i++;else if(e.key==='ArrowLeft')i--;else if(e.key==='Home')i=0;else if(e.key==='End')i=plan.plates.length-1;else return;e.preventDefault();select(i,true);strip.children[selected]?.focus();});
  new ResizeObserver(()=>{if(plan?.plates[selected]&&!host.closest('[hidden]'))select(selected);}).observe(stage);
  async function show(nextPlan,nextRows,sample=false){
    const key=JSON.stringify([nextPlan.plates,nextPlan.printer,nextRows.map(r=>r.mesh),sample]);if(key===lastKey)return;lastKey=key;const own=++generation;plan=nextPlan;rows=nextRows;sampleMode=sample;selected=Math.min(selected,Math.max(0,plan.plates.length-1));strip.replaceChildren();
    for(const [i,p]of plan.plates.entries()){const b=el('button',undefined,'plate-thumb');b.type='button';b.setAttribute('aria-label',`Plate ${p.number}, ${p.parts.length} ${p.parts.length===1?'piece':'pieces'}, ${p.colors.join(', ')}`);const image=el('img');image.alt='';b.append(image,el('span',`${p.number} · ${p.kind==='fit'?'Test':p.kind==='vase'?'Vase':p.colors.join(' + ')}`));b.onclick=()=>select(i);strip.append(b);}
    if(!plan.plates.length){clear();renderer?.clear();save.disabled=true;title.textContent='No parts fit this plate';subtitle.textContent='Adjust the build volume to see a layout.';previous.disabled=next.disabled=true;list.replaceChildren();return;}
    status.textContent=renderer?'Loading the checked part shapes…':'3D preview unavailable. Showing measured footprints instead.';
    const needed=rows.filter(r=>r.mesh&&!assets.has(r.file+'|'+r.mesh));
    let cursor=0;await Promise.all(Array.from({length:Math.min(4,needed.length)},async()=>{while(cursor<needed.length){const r=needed[cursor++];let entry;try{
      const response=await fetch(r.mesh,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error('Part preview could not load.');const geometry=new STLLoader().parse(await response.arrayBuffer());entry={geometry};
    }catch(error){entry={error};}assets.set(r.file+'|'+r.mesh,entry);}}));
    if(own!==generation)return;
    for(const r of rows){const entry=assets.get(r.file+'|'+r.mesh);if(entry)assets.set(r.file,entry);}
    const failed=rows.some(r=>r.mesh&&assets.get(r.file)?.error);
    status.textContent=failed?'Some part shapes could not load. Reload this page to retry.':renderer?(sample?'Reference model · not a printer-specific plan.':'Checked STL geometry · original scale. Upright parts keep their support-free print orientation.'):'3D preview unavailable. Showing measured footprints instead.';
    for(const [i,p]of plan.plates.entries()){
      draw(p,true);if(renderer)strip.children[i].querySelector('img').src=renderer.domElement.toDataURL('image/png');else {strip.children[i].querySelector('img')?.remove();strip.children[i].querySelector('svg')?.remove();strip.children[i].prepend(fallback(p));}
    }
    select(selected);
  }
  function sample(){
    if(lastKey==='sample')return;lastKey='sample';++generation;sampleMode=true;
    // Immediate local model while the real kit is being measured.
    const petal=new THREE.Shape();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,r=14+4*Math.cos(6*a);const x=Math.cos(a)*r,y=Math.sin(a)*r;i?petal.lineTo(x,y):petal.moveTo(x,y);}
    if(!assets.has('model-flower'))assets.set('model-flower',{geometry:new THREE.ExtrudeGeometry(petal,{depth:3,bevelEnabled:true,bevelSize:1,bevelThickness:1,bevelSegments:2,steps:1})});
    plan={printer:{width:256,depth:256},plates:[{number:1,kind:'parts',colors:['pink','green'],parts:Array.from({length:9},(_,i)=>({file:'model-flower',name:'Sample petal layer',color:i%3?'pink':'cream',copy:i+1,x:45+i%3*65,y:45+Math.floor(i/3)*65,width:38,depth:38}))}]};
    strip.replaceChildren();details.hidden=true;status.textContent='Reference model · your checked part shapes will replace this as they become ready.';select(0);
  }
  const originalShow=show;return {sample,show:(...args)=>{details.hidden=false;return originalShow(...args);}};
}
