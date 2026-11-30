import {COLORS,SPECIES,LIMITS,readRequest,pinkRoses} from './model.js';
import {canRound} from './dome.js';
export const BUILDER_STEPS=['flowers','colors','arrangement'];
export const PALETTES=[
  {id:'pink',name:'Pink & cream',swatches:['pink','blush','cream'],colors:{rose:['pink','blush','cream'],daisy:['white'],tulip:['pink'],dahlia:['blush'],lavender:['white']}},
  {id:'sunshine',name:'Peach & sunshine',swatches:['peach','yellow','coral'],colors:{rose:['peach','cream','coral'],daisy:['yellow'],tulip:['coral'],dahlia:['peach'],lavender:['white']}},
  {id:'lilac',name:'Lilac & white',swatches:['lavender','white','blush'],colors:{rose:['lavender','white','blush'],daisy:['white'],tulip:['lavender'],dahlia:['purple'],lavender:['lavender']}},
];
export function setFlowerCount(flowers,species,count){
  if(!Object.hasOwn(SPECIES,species)||!Number.isInteger(count)||count<0||count>LIMITS.flowers)throw new Error('Choose a whole number from 0 to 40.');
  const current=flowers.filter(f=>f.species===species).length;
  if(flowers.length-current+count>LIMITS.flowers)throw new Error('This bouquet can hold up to 40 flowers.');
  if(current===count)return flowers;
  if(count<current){let kept=0;return flowers.filter(f=>f.species!==species||kept++<count);}
  const result=readRequest(`add ${count-current} ${species}`,flowers);
  if(!result.ok)throw new Error(result.message);return result.flowers;
}
export function colorBouquet(flowers,color,species='all'){
  if(!Object.hasOwn(COLORS,color)||species!=='all'&&!Object.hasOwn(SPECIES,species))throw new Error('Choose an available flower and color.');
  return flowers.map(f=>species==='all'||f.species===species?{...f,color}:f);
}
export function applyPalette(flowers,id){
  const palette=PALETTES.find(p=>p.id===id);if(!palette)throw new Error('Choose an available palette.');
  const counts={};return flowers.map(f=>{const i=counts[f.species]||0;counts[f.species]=i+1;const colors=palette.colors[f.species];return {...f,color:colors[i%colors.length]};});
}
export const supportsCrown=flowers=>flowers.length>0&&flowers.every(f=>f.species==='rose')&&[12,18,24,30].includes(flowers.length);
export function crownFlowers(flowers){
  if(canRound(flowers))return flowers;
  if(!supportsCrown(flowers))throw new Error('Rounded crowns use rose sets of 12, 18, 24 or 30.');
  return pinkRoses(flowers.length,{classic:flowers.length!==30}).map((f,i)=>({...f,id:flowers[i].id,color:flowers[i].color}));
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const icon=species=>{
  const art={rose:'<path d="M25 15c-12-9-24 6-12 15 11 9 27-5 14-11-8-4-14 6-5 8 5 1 8-5 3-7"/>',daisy:'<path d="M22 8c-10-9-17 3-7 9-15-3-18 11-3 13-10 7-2 17 7 7 1 15 15 15 15 0 9 10 17-1 6-7 15-2 11-16-3-13 10-7 2-18-7-9 0-13-11-13-8 0Z"/><circle cx="25" cy="23" r="6" fill="#ffd83d"/>',tulip:'<path d="M10 13 20 21 25 9 30 21 40 13C40 40 10 40 10 13Z"/>',dahlia:'<path d="m25 5 5 11 11-6-5 12 12 3-12 5 5 12-12-6-4 12-5-12-12 6 5-12L2 25l12-4-5-11 12 6Z"/>',lavender:'<path d="M25 42V7"/><ellipse cx="20" cy="12" rx="6" ry="4"/><ellipse cx="29" cy="21" rx="7" ry="4"/><ellipse cx="19" cy="29" rx="6" ry="4"/>'};
  return `<svg viewBox="0 0 50 50" aria-hidden="true"><g fill="${COLORS[SPECIES[species].color]}" stroke="#254b38" stroke-width="1.4" stroke-linejoin="round">${art[species]}</g></svg>`;
};
export function createBuilderGuide({snapshot,commit,restored=false}){
  const $=id=>document.getElementById(id),sheet=document.querySelector('aside.sheet'),stage=$('stage'),title=$('kit-title');
  document.body.classList.add('guided-builder');
  const storageKey='petal:builder-journey';let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey))||{};}catch{}
  let step=restored?Math.max(0,BUILDER_STEPS.indexOf(new URL(location.href).searchParams.get('builderStep')||saved.step)):0;
  if(!PALETTES.some(p=>p.id===saved.palette))saved.palette='';
  let furthest=restored?Math.max(step,Math.min(2,Number(saved.furthest)||0)):0,chosenPalette=restored?saved.palette||'':'',lastSignature='';
  const nav=el('nav',undefined,'builder-progress');nav.setAttribute('aria-label','Build your bouquet steps');
  const labels=['Flowers','Colors','Arrangement'],titles=['Choose your flowers','Choose your colors','Arrange your bouquet'];
  const navButtons=labels.map((text,i)=>{const b=el('button',text);b.type='button';b.onclick=()=>go(i);nav.append(b);return b;});
  const summaries=el('div',undefined,'builder-summaries'),total=el('p',undefined,'builder-total');
  const groups=BUILDER_STEPS.map(name=>{const s=el('section',undefined,'builder-step');s.dataset.builderStep=name;return s;});
  const counts=el('div',undefined,'flower-choices'),inputs=new Map(),controls=new Map();groups[0].append(total,counts);
  const error=el('p',undefined,'builder-error');error.setAttribute('role','alert');
  const change=(next,caption,mode={})=>{if(next===snapshot().flowers&&!Object.keys(mode).length)return;commit(next,caption,mode);};
  for(const species of ['rose','daisy','tulip','dahlia','lavender']){
    const row=el('div',undefined,'flower-choice'),picture=el('span',undefined,'flower-icon');picture.innerHTML=icon(species);
    const name=el('span',cap(SPECIES[species].plural)),stepper=el('div',undefined,'flower-count'),minus=el('button','−'),plus=el('button','+'),input=el('input');
    minus.type=plus.type='button';minus.setAttribute('aria-label',`Remove one ${species}`);plus.setAttribute('aria-label',`Add one ${species}`);
    input.type='number';input.min=0;input.max=40;input.step=1;input.required=true;input.inputMode='numeric';input.setAttribute('aria-label',`Number of ${SPECIES[species].plural}`);
    const set=count=>{try{let next=setFlowerCount(snapshot().flowers,species,count);if(snapshot().rounded&&supportsCrown(next))next=crownFlowers(next);error.textContent='';change(next,`${count} ${SPECIES[species].plural}`);}catch(e){error.textContent=e.message;}};
    minus.onclick=()=>set(snapshot().flowers.filter(f=>f.species===species).length-1);plus.onclick=()=>set(snapshot().flowers.filter(f=>f.species===species).length+1);input.oninput=()=>{if(input.checkValidity())set(input.valueAsNumber);};input.onchange=()=>set(input.valueAsNumber);
    stepper.append(minus,input,plus);row.append(picture,name,stepper);counts.append(row);inputs.set(species,input);controls.set(species,{minus,plus});
  }
  const sets=el('details',undefined,'builder-presets');sets.append(el('summary','Rose sets'),$('pink-roses').parentElement);groups[0].append(sets);
  const paletteChoices=el('div',undefined,'palette-choices'),paletteButtons=new Map();
  for(const p of PALETTES){const b=el('button',undefined,'palette-choice');b.type='button';const swatches=el('span',undefined,'palette-dots');for(const c of p.swatches){const dot=el('span');dot.style.background=COLORS[c];swatches.append(dot);}b.append(swatches,el('span',p.name));b.onclick=()=>{chosenPalette=p.id;change(applyPalette(snapshot().flowers,p.id),p.name);};paletteChoices.append(b);paletteButtons.set(p.id,b);}
  const currentColors=el('p',undefined,'builder-current-colors');
  const custom=el('details',undefined,'builder-custom'),scopeLabel=el('label','Color these flowers'),scope=el('select');scope.id='builder-color-scope';scopeLabel.append(scope);
  const swatches=el('div',undefined,'builder-swatches');for(const [name,hex]of Object.entries(COLORS)){const b=el('button');b.type='button';b.style.setProperty('--color',hex);b.setAttribute('aria-label',`Color ${name}`);b.title=cap(name);b.onclick=()=>{chosenPalette='';change(colorBouquet(snapshot().flowers,name,scope.value),`${scope.value==='all'?'Flowers':cap(scope.value)} in ${name}`);};swatches.append(b);}
  scope.onchange=()=>refresh();
  custom.append(el('summary','Choose colors by flower'),scopeLabel,swatches);groups[1].append(currentColors,paletteChoices,custom);
  const arrangements=[['rounded','Rounded crown','A full, rounded rose bouquet.'],['loose','Loose & natural','Stems lean together in a vase.'],['pegged','Pegged stand','Stems slot into a printed holder.']],arrangementButtons=new Map();
  for(const [id,name,description]of arrangements){const b=el('button',undefined,'arrangement-choice');b.type='button';b.append(el('strong',name),el('span',description));
    b.onclick=()=>{try{const next=id==='rounded'?crownFlowers(snapshot().flowers):snapshot().flowers;error.textContent='';change(next,name,{loose:id!=='pegged',rounded:id==='rounded',earlier:false});}catch(e){error.textContent=e.message;}};groups[2].append(b);arrangementButtons.set(id,b);}
  const crownHint=el('p',undefined,'builder-note');groups[2].append(crownHint);
  const footer=el('div',undefined,'builder-actions'),back=el('button','Back','builder-back'),next=el('button',undefined,'send'),share=$('download');back.type=next.type='button';back.onclick=()=>go(step-1);next.onclick=()=>go(step+1);footer.append(back,next,share);
  const reply=$('reply'); // Capture status before its parent moves out of the document.
  const fine=el('details',undefined,'builder-fine');fine.id='builder-fine';fine.append(el('summary','Fine tune a flower'),$('palette'),document.querySelector('.ask'));
  const oldHeading=$('bouquet-tools').querySelectorAll('h2');oldHeading.forEach(h=>h.remove());$('bouquet-tools').querySelector('summary').textContent='More tools';
  const legacy=el('div');legacy.hidden=true;legacy.append($('loose-mode').parentElement);$('bouquet-tools').querySelector('.tools-paper').append(legacy);
  const technical=sheet.querySelector('.kit-details'),undo=$('undo'),retry=$('retry-preview'),said=$('said');fine.append(said);
  sheet.replaceChildren(nav,summaries,title,...groups,error,footer,reply,retry,undo,fine,technical);
  const remember=()=>{try{localStorage.setItem(storageKey,JSON.stringify({step:BUILDER_STEPS[step],furthest,palette:chosenPalette}));}catch{}};
  function refresh(){
    const s=snapshot(),f=s.flowers,signature=JSON.stringify(f.map(x=>[x.id,x.species,x.color]));
    if(!f.length)step=0;
    document.body.dataset.builderStep=BUILDER_STEPS[step];title.textContent=titles[step];title.tabIndex=-1;groups.forEach((g,i)=>g.hidden=i!==step);
    navButtons.forEach((b,i)=>{b.disabled=i>furthest||i>0&&!f.length;if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    for(const [species,input]of inputs){const count=f.filter(x=>x.species===species).length;if(document.activeElement!==input)input.value=count;input.max=40-(f.length-count);controls.get(species).minus.disabled=count===0;controls.get(species).plus.disabled=f.length>=40;}
    total.textContent=`${f.length} ${f.length===1?'flower':'flowers'} · up to 40`;
    if(signature!==lastSignature){
      const previous=scope.value;scope.replaceChildren();for(const id of ['all',...new Set(f.map(x=>x.species))]){const o=el('option',id==='all'?'All flowers':cap(SPECIES[id].plural));o.value=id;scope.append(o);}if([...scope.options].some(o=>o.value===previous))scope.value=previous;
      if(chosenPalette&&f.some((x,i)=>x.color!==applyPalette(f,chosenPalette)[i].color))chosenPalette='';lastSignature=signature;
    }
    currentColors.textContent=`Current colors: ${[...new Set(f.map(x=>x.color))].map(cap).join(', ')||'none yet'}.`;
    const scoped=f.filter(x=>scope.value==='all'||x.species===scope.value);for(const b of swatches.children)b.setAttribute('aria-pressed',String(scoped.length>0&&scoped.every(x=>`Color ${x.color}`===b.getAttribute('aria-label'))));
    for(const [id,b]of paletteButtons)b.setAttribute('aria-pressed',String(chosenPalette===id));
    const mode=s.rounded?'rounded':s.loose?'loose':'pegged';for(const [id,b]of arrangementButtons){b.setAttribute('aria-pressed',String(mode===id));b.disabled=id==='rounded'&&!supportsCrown(f);}
    crownHint.textContent=supportsCrown(f)?'':'Rounded crowns use rose sets of 12, 18, 24 or 30. Loose & natural and Pegged stand work with any bouquet.';
    summaries.replaceChildren();if(step>0){const b=el('button',`${f.length} flowers`);b.type='button';b.onclick=()=>go(0);b.setAttribute('aria-label','Edit flowers');summaries.append(b);}if(step>1){const b=el('button',PALETTES.find(p=>p.id===chosenPalette)?.name||'Your colors');b.type='button';b.onclick=()=>go(1);b.setAttribute('aria-label','Edit colors');summaries.append(b);}
    back.hidden=step===0;next.hidden=step===2;share.hidden=step!==2;next.textContent=step===0?'Choose colors':'Choose arrangement';next.disabled=!f.length;remember();
  }
  function go(index,{push=true,focus=true}={}){
    const i=Math.max(0,Math.min(2,index));if(i>0&&!snapshot().flowers.length){error.textContent='Choose at least one flower to continue.';return;}
    if(i>step&&step===0){const bad=[...inputs.values()].find(n=>!n.checkValidity());if(bad){error.textContent='Check the flower quantities before continuing.';bad.reportValidity();bad.focus();return;}}
    step=i;furthest=Math.max(furthest,step);error.textContent='';refresh();const url=new URL(location.href);url.searchParams.set('builderStep',BUILDER_STEPS[step]);if(push&&url.href!==location.href)window.history.pushState(null,'',url);else window.history.replaceState(null,'',url);
    if(focus){title.focus({preventScroll:true});title.scrollIntoView({block:'nearest'});}
  }
  $('start-over').addEventListener('click',()=>go(0));
  window.addEventListener('popstate',()=>go(Math.max(0,BUILDER_STEPS.indexOf(new URL(location.href).searchParams.get('builderStep'))),{push:false}));
  refresh();return {refresh,revealFineTune:()=>{fine.open=true;},go:name=>go(Math.max(0,BUILDER_STEPS.indexOf(name)))};
}
