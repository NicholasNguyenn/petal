import {stallFlower} from './flower-stall.js';
import {COLORS,SPECIES,LIMITS,GLAZES,addFlowers,pinkRoses,recolor} from './model.js';
import {canRound,canStandTall} from './dome.js';
import {VASE_SHAPES,designedShape,shapeVase} from './vase-shapes.js';
import {styledVase,sizeWords} from './builder-state.js';
import {MOST_SPRIGS} from './gift-data.js';
// A changed count rolls to its new number: up when it grew, down when it shrank. Reduced motion just swaps it.
const roll=(node,up)=>{if(!node.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;node.animate([{transform:`translateY(${up?'':'-'}55%)`,opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'cubic-bezier(.16,1,.3,1)'});};
export const BUILDER_STEPS=['flowers','colors','arrangement'];
export const PALETTES=[
  {id:'pink',name:'Pink & cream',swatches:['pink','blush','cream'],colors:{rose:['pink','blush','cream'],daisy:['white'],tulip:['pink'],dahlia:['blush'],lavender:['white'],ranunculus:['blush','pink'],anemone:['white'],cosmos:['pink','blush'],sunflower:['cream'],peony:['blush','pink']}},
  {id:'sunshine',name:'Peach & sunshine',swatches:['peach','yellow','coral'],colors:{rose:['peach','cream','coral'],daisy:['yellow'],tulip:['coral'],dahlia:['peach'],lavender:['white'],ranunculus:['peach','coral'],anemone:['cream'],cosmos:['yellow','peach'],sunflower:['yellow'],peony:['peach','coral']}},
  {id:'lilac',name:'Lilac & white',swatches:['lavender','white','blush'],colors:{rose:['lavender','white','blush'],daisy:['white'],tulip:['lavender'],dahlia:['purple'],lavender:['lavender'],ranunculus:['lavender','blush'],anemone:['purple','white'],cosmos:['white','lavender'],sunflower:['cream'],peony:['blush','lavender']}},
  {id:'berry',name:'Red & berry',swatches:['red','berry','coral'],colors:{rose:['red','red','berry'],daisy:['white'],tulip:['red'],dahlia:['berry'],lavender:['purple'],ranunculus:['coral','red'],anemone:['white','red'],cosmos:['berry'],sunflower:['yellow'],peony:['berry','red']}},
  {id:'white',name:'All white',swatches:['white','cream'],colors:{rose:['white','cream'],daisy:['white'],tulip:['white'],dahlia:['cream'],lavender:['white'],ranunculus:['cream','white'],anemone:['white'],cosmos:['white'],sunflower:['cream'],peony:['white','cream']}},
  {id:'jewel',name:'Jewel tones',swatches:['purple','berry','yellow'],colors:{rose:['berry','purple','red'],daisy:['yellow'],tulip:['purple','berry'],dahlia:['berry'],lavender:['purple'],ranunculus:['yellow','berry'],anemone:['purple','red'],cosmos:['berry','purple'],sunflower:['yellow'],peony:['berry','purple']}},
  {id:'autumn',name:'Autumn',swatches:['coral','yellow','red'],colors:{rose:['coral','red','peach'],daisy:['yellow'],tulip:['yellow','red'],dahlia:['coral'],lavender:['cream'],ranunculus:['yellow','coral'],anemone:['cream','red'],cosmos:['peach','yellow'],sunflower:['yellow','coral'],peony:['coral','peach']}},
  {id:'garden',name:'Mixed garden',swatches:['pink','yellow','lavender'],colors:{rose:['pink','peach','cream'],daisy:['white'],tulip:['yellow','coral'],dahlia:['berry'],lavender:['lavender'],ranunculus:['coral','yellow'],anemone:['purple','white'],cosmos:['pink','white'],sunflower:['yellow'],peony:['pink','blush']}},
];
export function setFlowerCount(flowers,species,count){
  if(!Object.hasOwn(SPECIES,species)||!Number.isInteger(count)||count<0||count>LIMITS.flowers)throw new Error('Choose a whole number from 0 to 40.');
  const current=flowers.filter(f=>f.species===species).length;
  if(flowers.length-current+count>LIMITS.flowers)throw new Error('This bouquet can hold up to 40 flowers.');
  if(current===count)return flowers;
  if(count<current){let kept=0;return flowers.filter(f=>f.species!==species||kept++<count);}
  // More of a kind come in the colors it already has: a rose added to pink roses is pink.
  const own=flowers.filter(f=>f.species===species);
  return addFlowers(flowers,species,count-current).map((f,i)=>{const like=i>=flowers.length&&own[(i-flowers.length)%current];return like?{...f,color:like.color,...(like.heart&&{heart:like.heart})}:f;});
}
// `scope` is 'all', a species, or a Set of flower ids.
export function colorBouquet(flowers,color,scope='all'){
  const ids=scope instanceof Set;
  if(!Object.hasOwn(COLORS,color)||!ids&&scope!=='all'&&!Object.hasOwn(SPECIES,scope))throw new Error('Choose an available flower and color.');
  return flowers.map(f=>(ids?scope.has(f.id):scope==='all'||f.species===scope)?recolor(f,color):f);
}
// The rows of the Colors step: all flowers, then each kind, then each color of a kind that has several. `held` ids
// (the open row's) stay one row while colors are tried on them, even when they match others of their kind.
export function colorGroups(flowers,held=new Set()){
  const groupBy=(list,of)=>{const m=new Map();for(const x of list)m.set(of(x),[...m.get(of(x))||[],x]);return m;};
  const rows=[],kinds=groupBy(flowers,f=>f.species),row=(key,scope,kind,members,text)=>rows.push({key,scope,text,kind:`${kind==='all'?'all':members.length} ${kind==='all'?'flowers':members.length===1?kind:SPECIES[kind].plural}`,count:members.length,colors:[...new Set(members.map(f=>f.color))]});
  const named=(s,members)=>{const name=members.length===1?s:SPECIES[s].plural;return cap(members[0].color===s?name:`${members[0].color} ${name}`);};
  if(kinds.size>1)row('all','all','all',flowers,'All flowers');
  for(const [s,of]of kinds){
    const groups=groupBy(of,f=>held.has(f.id)?'held':f.color);
    if(groups.size===1&&new Set(of.map(f=>f.color)).size===1){row(s,s,s,of,named(s,of));continue;}
    row(s,s,s,of,`All ${SPECIES[s].plural}`);
    for(const [id,members]of groups)row(`${s}|${id}`,new Set(members.map(f=>f.id)),s,members,named(s,members));
  }
  return rows;
}
export function applyPalette(flowers,id){
  const palette=PALETTES.find(p=>p.id===id);if(!palette)throw new Error('Choose an available palette.');
  const counts={};return flowers.map(f=>{const i=counts[f.species]||0;counts[f.species]=i+1;const colors=palette.colors[f.species];return recolor(f,colors[i%colors.length]);});
}
// The bouquet as a sentence: "A large bouquet of roses and tulips in red & berry". A size is the count its button makes.
export const SIZES=[['small',5,8],['medium',12,15],['large',18,24],['very large',30,LIMITS.flowers]];   // word, flowers made, most it names
export const sizeOf=count=>SIZES.find(([,,most])=>count<=most)[0];
export const kindsOf=flowers=>Object.keys(SPECIES).filter(s=>flowers.some(f=>f.species===s));
export const paletteOf=flowers=>flowers.length?PALETTES.find(p=>applyPalette(flowers,p.id).every((f,i)=>f.color===flowers[i].color)):undefined;
const listed=names=>names.join(', ').replace(/, ([^,]*)$/,' and $1');
export function sentenceOf(flowers){
  const kinds=kindsOf(flowers),names=kinds.map(s=>SPECIES[s].plural),colors=[...new Set(flowers.map(f=>f.color))],palette=paletteOf(flowers);
  return {size:sizeOf(flowers.length||12),kinds:names.length>3?`${names.slice(0,2).join(', ')} and ${names.length-2} more`:listed(names),
    colors:colors.length>1&&palette?palette.name.toLowerCase().replace(/autumn|garden$/,'$& colors'):colors.length>3?'mixed colors':listed(colors)};
}
// The same bouquet made of these kinds and about this many flowers. Kinds it has keep their proportions and their own
// flowers, a new kind gets an average share, and flowers added follow the colors already there.
export function mixBouquet(flowers,kinds,total){
  const have=kinds.map(s=>flowers.filter(f=>f.species===s).length),held=have.filter(Boolean),share=held.length?held.reduce((a,b)=>a+b)/held.length:1;
  const weight=have.map(n=>n||share),sum=weight.reduce((a,b)=>a+b),size=Math.min(LIMITS.flowers,Math.max(total,kinds.length)),ideal=weight.map(w=>size*w/sum),count=ideal.map(n=>Math.max(1,Math.floor(n)));
  for(let left=size-count.reduce((a,b)=>a+b);left;left-=Math.sign(left)){   // the rounding goes to whichever kind is furthest off
    const off=ideal.map((n,i)=>left<0&&count[i]===1?-Infinity:(n-count[i])*Math.sign(left));count[off.indexOf(Math.max(...off))]+=Math.sign(left);
  }
  const old=new Set(flowers.map(f=>f.id)),palette=paletteOf(flowers),colors=[...new Set(flowers.map(f=>f.color))];
  let next=flowers.filter(f=>kinds.includes(f.species));
  for(const grow of [false,true])kinds.forEach((s,i)=>{if(grow===count[i]>have[i])next=setFlowerCount(next,s,count[i]);});   // shrink first: 40 is the most
  if(palette)return applyPalette(next,palette.id);
  const added={};return next.map(f=>{
    if(old.has(f.id))return f;
    const own=flowers.filter(x=>x.species===f.species).map(x=>x.color),from=own.length?own:colors.length<4?colors:[],k=added[f.species]=(added[f.species]??-1)+1;
    return from.length?{...f,color:from[k%from.length]}:f;});
}
const glide=node=>node.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
export const supportsCrown=flowers=>flowers.length>0&&flowers.every(f=>f.species==='rose')&&[12,18,24,30].includes(flowers.length);
export function crownFlowers(flowers){
  if(canRound(flowers))return flowers;
  if(!supportsCrown(flowers))throw new Error('Rounded crowns use rose sets of 12, 18, 24 or 30.');
  return pinkRoses(flowers.length,{classic:flowers.length!==30}).map((f,i)=>({...f,id:flowers[i].id,color:flowers[i].color}));
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const cap=s=>s[0].toUpperCase()+s.slice(1);
export function createBuilderGuide({snapshot,commit,ideas,onPick=()=>{},restored=false}){
  const $=id=>document.getElementById(id),sheet=document.querySelector('aside.sheet'),stage=$('stage'),title=$('kit-title');
  const storageKey='petal:builder-journey';let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey))||{};}catch{}
  let step=restored?Math.max(0,BUILDER_STEPS.indexOf(new URL(location.href).searchParams.get('builderStep')||saved.step)):0;
  if(!PALETTES.some(p=>p.id===saved.palette))saved.palette='';
  let furthest=restored?Math.max(step,Math.min(2,Number(saved.furthest)||0)):0,chosenPalette=restored?saved.palette||'':'',lastSignature='';
  const nav=el('nav',undefined,'builder-progress');nav.setAttribute('aria-label','Build your bouquet steps');
  const labels=['Flowers','Colors','Arrangement'],titles=['Choose your flowers','Choose your colors','Arrange your bouquet'];
  // Numbered steps; any of them can be opened once there are flowers (only an empty bouquet locks Colors and Arrangement).
  const navButtons=labels.map((text,i)=>{const b=el('button');b.type='button';b.append(el('span',String(i+1),'step-n'),el('span',text));b.onclick=()=>go(i);nav.append(b);return b;});
  const total=el('p',undefined,'builder-total');
  const groups=BUILDER_STEPS.map(name=>{const s=el('section',undefined,'builder-step');s.dataset.builderStep=name;return s;});
  // The sentence reads out the bouquet on show; its words are buttons, and each opens its choices underneath.
  const sentence=el('div',undefined,'sentence'),line=el('p',undefined,'sentence-line'),blanks={},panels={};let openBlank='';
  const counts=el('div',undefined,'flower-choices'),countsHead=el('div',undefined,'builder-heading'),inputs=new Map(),controls=new Map(),reply=$('reply'); // Found before its parent leaves the document.
  countsHead.append(el('h3','Add or remove flowers'),total);groups[0].append($('occasions'),sentence,countsHead,counts);
  const error=el('p',undefined,'builder-error');error.setAttribute('role','alert');
  // The controls already show what they did, so their own messages are only read out.
  const change=(next,caption,mode={})=>{if(next===snapshot().flowers&&!Object.keys(mode).length)return;commit(next,caption,mode);reply.classList.add('sr');};
  for(const species of ['rose','sunflower','daisy','tulip','peony','dahlia','ranunculus','anemone','cosmos','lavender'].filter(s=>SPECIES[s])){
    const row=el('div',undefined,'flower-choice'),pick=el('button',undefined,'stall-pick'),picture=el('span',undefined,'stall-bunch');picture.innerHTML=stallFlower(species);pick.type='button';pick.tabIndex=-1;pick.setAttribute('aria-label',`Add one ${species}`);pick.append(picture,el('span',cap(SPECIES[species].plural),'stall-label'));
    const stepper=el('div',undefined,'flower-count'),minus=el('button','−'),plus=el('button','+'),input=el('input');
    minus.type=plus.type='button';minus.setAttribute('aria-label',`Remove one ${species}`);plus.setAttribute('aria-label',`Add one ${species}`);
    input.type='number';input.min=0;input.max=40;input.step=1;input.required=true;input.inputMode='numeric';input.setAttribute('aria-label',`Number of ${SPECIES[species].plural}`);
    const set=(count,picked=false)=>{try{const before=snapshot().flowers;let next=setFlowerCount(snapshot().flowers,species,count);if(snapshot().rounded&&supportsCrown(next))next=crownFlowers(next);error.textContent='';if(picked){onPick(next.filter(f=>!before.some(old=>old.id===f.id)),pick);}change(next,`${count} ${count===1?species:SPECIES[species].plural}`);}catch(e){error.textContent=e.message;}};
    minus.onclick=()=>set(snapshot().flowers.filter(f=>f.species===species).length-1);plus.onclick=()=>set(snapshot().flowers.filter(f=>f.species===species).length+1,true);input.onclick=()=>input.select();input.onchange=()=>{set(input.valueAsNumber);input.value=snapshot().flowers.filter(f=>f.species===species).length;};   // on change, not input: "12" must not pass through 1
    pick.onclick=()=>set(snapshot().flowers.filter(f=>f.species===species).length+1,true);
    stepper.append(minus,input,plus);row.append(pick,stepper);counts.append(row);inputs.set(species,input);controls.set(species,{minus,plus,pick});
  }
  // Baby's breath is picked like a flower. Its sprigs go into the gaps between the flowers, so there is room for a few.
  const sprigRow=el('div',undefined,'flower-choice sprig-choice'),sprigPick=el('button',undefined,'stall-pick'),sprigPicture=el('span',undefined,'stall-bunch'),sprigMinus=el('button','−'),sprigPlus=el('button','+'),sprigCount=el('output','0'),sprigStepper=el('div',undefined,'flower-count'),sprigNote=el('small');let sprigs=0;
  sprigPicture.innerHTML=stallFlower();sprigPick.type=sprigMinus.type=sprigPlus.type='button';sprigPick.tabIndex=-1;sprigPick.setAttribute('aria-label','Add one sprig of baby’s breath');sprigMinus.setAttribute('aria-label','Remove one sprig of baby’s breath');sprigPlus.setAttribute('aria-label','Add one sprig of baby’s breath');
  const setSprigs=by=>{const {filler,fitted}=snapshot(),n=(typeof filler==='number'&&!fitted?filler:sprigs)+by;if(n<0||n>MOST_SPRIGS)return;change(snapshot().flowers,`${n||'No'} ${n===1?'sprig':'sprigs'} of baby’s breath`,{filler:n});};
  sprigMinus.onclick=()=>setSprigs(-1);sprigPlus.onclick=sprigPick.onclick=()=>setSprigs(1);
  const sprigLabel=el('span',undefined,'stall-label');sprigLabel.append('Baby’s breath',sprigNote);sprigPick.append(sprigPicture,sprigLabel);sprigStepper.append(sprigMinus,sprigCount,sprigPlus);sprigRow.append(sprigPick,sprigStepper);counts.append(sprigRow);
  const paletteButtons=PALETTES.map(p=>[p.id,[]]);
  const paletteGrid=()=>{const grid=el('div',undefined,'palette-choices');for(const [i,p]of PALETTES.entries()){const b=el('button',undefined,'palette-choice');b.type='button';const swatches=el('span',undefined,'palette-dots');for(const c of p.swatches){const dot=el('span');dot.style.background=COLORS[c];swatches.append(dot);}b.append(swatches,el('span',p.name));b.onclick=()=>{chosenPalette=p.id;change(applyPalette(snapshot().flowers,p.id),p.name);};grid.append(b);paletteButtons[i][1].push(b);}return grid;};
  const paletteChoices=paletteGrid();
  // Each kind and color in the bouquet is a row; opening one shows the colors to change it to, right there.
  const dots=colors=>{const d=el('span',undefined,'palette-dots');d.append(...colors.slice(0,4).map(c=>{const s=el('span');s.style.background=COLORS[c];return s;}));return d;};
  // The sentence's blanks. A bouquet that becomes a set of 12, 18 or 30 roses stands as its rounded crown in the tall vase,
  // and one that stops being such a crown goes to the short vase. A height chosen for anything else stays.
  const remix=(kinds,total,caption)=>{const s=snapshot(),next=mixBouquet(s.flowers,kinds,total),was=supportsCrown(s.flowers),crown=supportsCrown(next)&&(s.rounded||!was);error.textContent='';change(crown?crownFlowers(next):next,caption,crown||was&&s.rounded?{rounded:crown,earlier:false}:{});};
  const choices=()=>el('div',undefined,'vase-sides sentence-choices');panels.size=choices();panels.size.classList.add('sizes');panels.kinds=choices();panels.colors=paletteGrid();
  for(const [word,n]of SIZES){const b=el('button',cap(word));b.append(el('small',`${n} flowers`));b.type='button';b.dataset.size=word;b.onclick=()=>{const f=snapshot().flowers;if(f.length!==n)remix(f.length?kindsOf(f):['rose'],n,`${cap(word)} bouquet`);};panels.size.append(b);}
  for(const s of inputs.keys()){const name=cap(SPECIES[s].plural),b=el('button',name);b.type='button';b.dataset.kind=s;b.onclick=()=>{const f=snapshot().flowers,kinds=kindsOf(f),on=kinds.includes(s);if(on&&kinds.length===1){error.textContent='A bouquet needs at least one kind of flower. Add another first.';return;}remix(on?kinds.filter(k=>k!==s):[...kinds,s],f.length||12,`${on?'No':'With'} ${SPECIES[s].plural}`);};panels.kinds.append(b);}
  for(const [key,label]of [['size','Size'],['kinds','Flowers'],['colors','Colors']]){
    const b=blanks[key]=el('button',undefined,'blank'),panel=panels[key];b.type='button';panel.hidden=true;panel.id=`sentence-${key}`;panel.setAttribute('role','group');panel.setAttribute('aria-label',label);
    b.setAttribute('aria-controls',panel.id);b.setAttribute('aria-expanded','false');b.onclick=()=>openWord(openBlank===key?'':key);
  }
  const openWord=key=>{openBlank=key;for(const k of Object.keys(blanks)){panels[k].hidden=k!==key;blanks[k].setAttribute('aria-expanded',String(k===key));}note.textContent=key==='kinds'&&snapshot().flowers.length?'The number of flowers stays the same.':'Change any underlined word.';if(key)glide(sentence);};
  sentence.addEventListener('keydown',e=>{if(e.key==='Escape'&&openBlank){e.stopPropagation();const b=blanks[openBlank];openWord('');b.focus();}});
  const inColors=el('span');inColors.append(' in ',blanks.colors);line.append('A ',blanks.size,' bouquet of ',blanks.kinds,inColors);
  const note=el('p','Change any underlined word.','builder-note');sentence.append(line,note,...Object.values(panels));
  // Three finished bouquets to choose from (ready-made.js): a small, a medium and a large one for the occasion picked, or
  // three of the sentence's size. Opening one makes it the bouquet.
  const ideaBox=el('div',undefined,'ideas'),ideaCards=el('div',undefined,'idea-cards'),ideaMore=el('div',undefined,'vase-sides'),offer=el('button'),like=el('button','More like this'),hide=el('button','Hide'),ideaNote=el('p',undefined,'sr');
  ideaCards.setAttribute('role','group');ideaCards.setAttribute('aria-label','Three bouquets to choose from');ideaNote.setAttribute('role','status');offer.type=like.type=hide.type='button';hide.setAttribute('aria-label','Hide these bouquets');let offered=[],offeredFor='',rounds={},picked=null;
  const shown=i=>{const f=snapshot().flowers;return i.flowers.length===f.length&&i.flowers.every((x,k)=>['species','color','heart','mm','width','stage','form'].every(p=>x[p]===f[k][p]));};   // is this the bouquet on show?
  const fold=()=>{offered=[];ideaCards.replaceChildren();offer.textContent='Show me three bouquets';offer.className='idea-offer';like.hidden=hide.hidden=true;};fold();
  const show=list=>{offered=list;offeredFor=snapshot().occasion;ideaCards.replaceChildren(...list.map(idea=>{
    const say=sentenceOf(idea.flowers),b=el('button'),thumb=el('span',undefined,'ready-thumb'),name=idea.size?cap(idea.size):PALETTES.find(p=>p.id===idea.palette).name;
    b.type='button';thumb.append(dots([...new Set(idea.flowers.map(f=>f.color))]));b.append(thumb,el('strong',name),el('small',cap(say.kinds)),el('small',`${ideas.pieces(idea)} pieces`));b.onclick=()=>{picked=idea;error.textContent='';ideas.open(idea,`${name}: ${say.kinds}`);reply.classList.add('sr');};
    // Drawn one at a time once the cards are up, so the press answers at once.
    setTimeout(()=>{if(offered!==list)return;const url=ideas.picture(idea);if(!url)return;const img=el('img');img.alt='';img.src=url;thumb.replaceChildren(img);},30);
    return b;}));
    offer.textContent='Three more';offer.className='';hide.hidden=false;ideaNote.textContent=`Three bouquets to choose from: ${list.map(i=>sentenceOf(i.flowers)).map(s=>`${s.kinds} in ${s.colors}`).join('; ')}.`;refresh();glide(ideaBox);};
  const turn=key=>rounds[key]=(rounds[key]??-1)+1;   // each size, and each bouquet liked, has its own run of ideas
  let basis='';offer.onclick=()=>{const {flowers:f,occasion}=snapshot();if(occasion)return show(ideas.occasion(occasion,turn(occasion)));const size=sizeOf(f.length||12);if(!rounds[size]&&rounds[size]!==0)basis=paletteOf(f)?.id||'';let list;do list=ideas.three(size,basis,turn(size));while(list.some(shown));show(list);};
  like.onclick=()=>show(ideas.like(picked,turn(`${picked.id} ${picked.palette}`)));
  hide.onclick=()=>{fold();offer.focus({preventScroll:true});};ideaMore.append(offer,like,hide);ideaBox.append(ideaCards,ideaMore,ideaNote);sentence.before(ideaBox);
  // A new occasion shows its three at once; none puts the offer back.
  const offerFor=()=>{if(snapshot().occasion)offer.onclick();else fold();};
  const groupRows=el('div',undefined,'color-groups');let openKey='',openRow=null,held=new Set();
  const swatches=el('div',undefined,'builder-swatches');swatches.setAttribute('role','group');for(const [name,hex]of Object.entries(COLORS)){const b=el('button');b.type='button';b.dataset.color=name;b.style.setProperty('--color',hex);b.setAttribute('aria-label',cap(name));b.title=cap(name);b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;chosenPalette='';change(colorBouquet(snapshot().flowers,name,openRow.scope),`${cap(openRow.kind)} in ${name}`);};swatches.append(b);}
  const drawGroups=()=>{
    const focused=document.activeElement,rows=colorGroups(snapshot().flowers,held);openRow=rows.find(r=>r.key===openKey)||null;if(!openRow){openKey='';held=new Set();}
    groupRows.replaceChildren(...rows.flatMap((r,i)=>{
      const open=r===openRow,b=el('button',undefined,`color-group${r.scope instanceof Set?' part-of-kind':''}`);b.type='button';b.setAttribute('aria-expanded',String(open));b.append(dots(r.colors),el('strong',r.text),el('span',`× ${r.count}`));
      b.onclick=()=>{held=new Set(!open&&r.scope instanceof Set?r.scope:[]);openKey=open?'':held.size?`${r.key.split('|')[0]}|held`:r.key;drawGroups();(groupRows.querySelector('[aria-expanded=true]')||groupRows.querySelectorAll('.color-group')[i])?.focus({preventScroll:true});if(openKey)swatches.scrollIntoView({block:'nearest'});};
      return open?[b,swatches]:[b];}));
    if(!openRow)return;swatches.setAttribute('aria-label',`New color for ${openRow.kind}`);
    for(const b of swatches.children)b.setAttribute('aria-pressed',String(openRow.colors.length===1&&openRow.colors[0]===b.dataset.color));
    if(swatches.contains(focused))focused.focus({preventScroll:true});
  };
  // One flower at a time without the 3D view: each bloom is a button that opens its tag, as clicking it there does.
  const fine=el('details',undefined,'builder-fine');fine.append(el('summary','Change one flower'),el('p','Pick a flower to change its color, size or bloom.','builder-note'),$('palette'));
  groups[1].append(paletteChoices,el('h3','Or pick the flowers to recolor'),groupRows,fine);
  const arrangements=[['vase','In a vase'],['bouquet','Loose bouquet']],arrangementChoices=el('div',undefined,'arrangement-choices'),arrangementButtons=new Map();
  for(const [id,name]of arrangements){const b=el('button',name,'arrangement-choice');b.type='button';b.onclick=()=>change(snapshot().flowers,name,{presentation:id});arrangementChoices.append(b);arrangementButtons.set(id,b);}
  groups[2].append(arrangementChoices);
  // The finished bouquet's real size, kept up to date with every change.
  const size=el('p',undefined,'bouquet-size');size.id='bouquet-size';groups[2].prepend(size);
  // The vase (only while the flowers stand in a vase): a body shape, a glaze, and ribbed or smooth sides.
  const vaseBox=el('section',undefined,'vase-choices'),vaseShapes=el('div',undefined,'vase-sides vase-shapes'),vaseShapeButtons=new Map(),glazes=el('div',undefined,'builder-swatches vase-glazes'),sides=el('div',undefined,'vase-sides'),glazeButtons=new Map(),sideButtons=new Map();
  vaseBox.setAttribute('aria-label','Vase');
  for(const [name,hex]of Object.entries(GLAZES)){const b=el('button');b.type='button';b.style.setProperty('--color',hex);b.setAttribute('aria-label',`${cap(name)} vase`);b.title=cap(name);
    b.onclick=()=>change(snapshot().flowers,`${cap(name)} vase`,{vase:{...snapshot().vaseStyle,glaze:name}});glazes.append(b);glazeButtons.set(name,b);}
  for(const shape of VASE_SHAPES){const b=el('button');b.type='button';const name=shape==='baluster'?'Classic':cap(shape);b.append(el('span',undefined,'shape-outline'),el('span',name));b.onclick=()=>change(snapshot().flowers,`${name} vase`,{vase:{...snapshot().vaseStyle,shape}});vaseShapes.append(b);vaseShapeButtons.set(shape,b);}
  for(const [ribbed,name]of [[true,'Ribbed'],[false,'Smooth']]){const b=el('button',name);b.type='button';b.onclick=()=>change(snapshot().flowers,`${name} vase`,{vase:{...snapshot().vaseStyle,ribbed}});sides.append(b);sideButtons.set(ribbed,b);}
  // Height: Tall stands the bouquet in the tall vase (12, 18, 24 or 30 roses as its verified rounded crown);
  // Short gathers the stems naturally in the short bottle. It is the same choice as Bouquet shape, which only shows for a loose bouquet (no vase).
  const heights=el('div',undefined,'vase-sides vase-heights'),heightButtons=new Map(),heightNote=el('p',undefined,'builder-note');
  const toCrown=(rounded,caption)=>{try{const next=rounded&&supportsCrown(snapshot().flowers)?crownFlowers(snapshot().flowers):snapshot().flowers;error.textContent='';change(next,caption,{rounded,earlier:false});}catch(e){error.textContent=e.message;}};
  for(const [rounded,name]of [[true,'Tall'],[false,'Short']]){const b=el('button',name);b.type='button';b.onclick=()=>toCrown(rounded,`${name} vase`);heights.append(b);heightButtons.set(rounded,b);}
  // One line per choice: its name on the left, the options on the right. A value under the name says what the buttons can't.
  const row=(name,controls,...notes)=>{const value=el('span',undefined,'vase-value'),label=el('p',undefined,'vase-label');label.append(el('span',name),value);const r=el('div',undefined,'vase-row');r.append(label,controls,...notes);return {r,value};};
  const shapeRow=row('Vase shape',vaseShapes),glazeRow=row('Vase color',glazes);shapeRow.r.classList.add('stacked');
  vaseBox.append(row('Vase height',heights,heightNote).r,shapeRow.r,glazeRow.r,row('Vase sides',sides).r);groups[2].append(vaseBox);
  // A shape button shows that shape's outline, drawn from the vase it would make ([radius, height] points, bottom up).
  const outline=v=>{const p=v.profile,H=p.at(-1)[1],R=Math.max(...p.map(q=>q[0])),s=Math.min(30/H,12/R),pt=(r,z)=>`${(14+r*s).toFixed(1)} ${(32-z*s).toFixed(1)}`;
    return `<svg viewBox="0 0 28 34" aria-hidden="true"><path d="M${p.map(([r,z])=>pt(r,z)).join('L')}L${[...p].reverse().map(([r,z])=>pt(-r,z)).join('L')}Z"/></svg>`;};
  let outlinedFor=null;
  const crowns=el('div',undefined,'vase-sides'),shapeButtons=new Map(),crownHint=el('p',undefined,'builder-note');
  for(const [id,name]of [['natural','Natural'],['rounded','Rounded crown']]){const b=el('button',name);b.type='button';b.onclick=()=>toCrown(id==='rounded',name);crowns.append(b);shapeButtons.set(id,b);}
  const shape=row('Shape',crowns,crownHint).r;groups[2].append(shape,sheet.querySelector('.kit-details'));
  const footer=el('div',undefined,'builder-actions'),back=el('button','Back','builder-back'),next=el('button',undefined,'send'),share=$('download');back.type=next.type='button';back.onclick=()=>go(step-1);next.onclick=()=>go(step+1);
  // Every step ends the same way, pinned to the sheet's foot: Back, a small Undo, then Next (or Share or print).
  const undo=$('undo');undo.className='builder-undo';undo.title='Undo last change';undo.setAttribute('aria-label','Undo last change');
  undo.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
  // What the last change did, or why it didn't, shows here too, so it is in view whatever part of the sheet is.
  footer.append(error,reply,$('retry-preview'),back,undo,next,share);
  sheet.replaceChildren(nav,title,...groups,footer);
  // Pressing what is already chosen changes nothing, so it must not become a step to undo.
  sheet.addEventListener('click',e=>{if(e.target.closest('.palette-choice,.arrangement-choice,.vase-row button,.idea-cards button')?.getAttribute('aria-pressed')==='true')e.stopPropagation();},true);
  const remember=()=>{try{localStorage.setItem(storageKey,JSON.stringify({step:BUILDER_STEPS[step],furthest,palette:chosenPalette}));}catch{}};
  function refresh(){
    const s=snapshot(),f=s.flowers,signature=JSON.stringify(f.map(x=>[x.id,x.species,x.color]));
    if(!f.length)step=0;
    document.body.dataset.builderStep=BUILDER_STEPS[step];title.textContent=titles[step];document.title=`${titles[step]} · Petal`;title.tabIndex=-1;groups.forEach((g,i)=>g.hidden=i!==step);
    navButtons.forEach((b,i)=>{b.disabled=i>0&&!f.length;if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    for(const [species,input]of inputs){const count=f.filter(x=>x.species===species).length;if(document.activeElement!==input&&input.value!==String(count)){const up=count>Number(input.value);input.value=count;if(input.dataset.shown)roll(input,up);}input.dataset.shown='1';input.max=40-(f.length-count);controls.get(species).minus.disabled=count===0;controls.get(species).plus.disabled=f.length>=40;controls.get(species).pick.disabled=f.length>=40;input.closest('.flower-choice').classList.toggle('chosen',count>0);}
    total.textContent=f.length<LIMITS.flowers?`${f.length} of ${LIMITS.flowers} flowers`:`Full: ${LIMITS.flowers} flowers`;
    if(signature!==lastSignature){
      if(chosenPalette&&f.some((x,i)=>x.color!==applyPalette(f,chosenPalette)[i].color))chosenPalette='';lastSignature=signature;error.textContent='';drawGroups();
    }
    const saying=sentenceOf(f);for(const [key,b]of Object.entries(blanks))b.textContent=saying[key]||'flowers';line.lastChild.hidden=!f.length;
    for(const b of panels.size.children)b.setAttribute('aria-pressed',String(f.length>0&&b.dataset.size===saying.size));
    for(const b of panels.kinds.children){const on=f.some(x=>x.species===b.dataset.kind);b.setAttribute('aria-pressed',String(on));}
    if(offered.length&&offeredFor!==s.occasion)fold();   // Undo, or a new bouquet from the Menu, changed what they were for
    [...ideaCards.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(shown(offered[k])&&offered[k].rounded===!!s.rounded)));like.hidden=!offered.length||!picked||!shown(picked);
    for(const [id,both]of paletteButtons)for(const b of both)b.setAttribute('aria-pressed',String((chosenPalette||paletteOf(f)?.id)===id));
    for(const [id,b]of arrangementButtons)b.setAttribute('aria-pressed',String((s.presentation||'vase')===id));
    const base=s.baseVase,vase=base?styledVase(base,s.vaseStyle):{},glaze=vase.color||'cream',ribbed=vase.flutes>0,vaseShape=s.vaseStyle?.shape||(base&&designedShape(base));vaseBox.hidden=(s.presentation||'vase')!=='vase'||!base;
    glazeRow.value.textContent=cap(glaze);
    for(const [name,b]of vaseShapeButtons){const v=base&&(name===designedShape(base)?base:shapeVase(base,name));b.setAttribute('aria-pressed',String(vaseShape===name));b.disabled=!!base&&!v;
      if(base!==outlinedFor)b.querySelector('.shape-outline').innerHTML=v?outline(v):'';}
    outlinedFor=base;
    for(const [name,b]of glazeButtons)b.setAttribute('aria-pressed',String(glaze===name));for(const [r,b]of sideButtons)b.setAttribute('aria-pressed',String(ribbed===r));
    for(const [id,b]of shapeButtons){b.setAttribute('aria-pressed',String((s.rounded?'rounded':'natural')===id));b.disabled=id==='rounded'&&!s.rounded&&!supportsCrown(f);}
    crownHint.textContent=s.rounded||supportsCrown(f)?'':'A rounded crown needs 12, 18, 24 or 30 roses and nothing else.';crownHint.hidden=!crownHint.textContent;
    const fitted=s.fitted;
    // While a change settles, the last size and count stay up.
    if(fitted||!f.length){
      const words=sizeWords(fitted?.size),full=!!fitted?.full,n=fitted?.sprigs||0;size.hidden=!words;size.textContent=words?`${cap(words)}.`:'';
      if(n!==sprigs){roll(sprigCount,n>sprigs);sprigs=n;sprigCount.value=n;}
      sprigRow.classList.toggle('chosen',n>0);sprigMinus.disabled=!n;sprigPlus.disabled=sprigPick.disabled=!f.length||full||n>=MOST_SPRIGS;
      sprigNote.textContent=!f.length?'Goes in with other flowers':full?'No room for more':'Fills the gaps';
    }
    shape.hidden=(s.presentation||'vase')==='vase';
    for(const [r,b]of heightButtons){b.setAttribute('aria-pressed',String(!!s.rounded===r));b.disabled=r&&!canStandTall(f);}
    heightNote.textContent=s.rounded?`About 25 cm (10 in) high. The ${supportsCrown(f)?'roses form a rounded crown':'flowers form a dome'}.`:`About 11 cm (4 in) high. The stems gather naturally.${supportsCrown(f)?' Tall makes a rounded crown.':''}`;
    back.hidden=step===0;next.hidden=step===2;share.hidden=step!==2;next.textContent=step===0?'Choose colors':'Arrange';next.disabled=!f.length;remember();
  }
  function go(index,{push=true,focus=true}={}){
    const i=Math.max(0,Math.min(2,index));if(i>0&&!snapshot().flowers.length){error.textContent='Choose at least one flower to continue.';return;}
    if(i!==step){openKey='';held=new Set();drawGroups();}step=i;furthest=Math.max(furthest,step);error.textContent='';refresh();const url=new URL(location.href);url.searchParams.set('builderStep',BUILDER_STEPS[step]);if(push&&url.href!==location.href)window.history.pushState(null,'',url);else window.history.replaceState(null,'',url);
    if(focus){title.focus({preventScroll:true});nav.scrollIntoView({block:'nearest'});}
  }
  $('start-over').addEventListener('click',()=>go(0));
  window.addEventListener('popstate',()=>go(Math.max(0,BUILDER_STEPS.indexOf(new URL(location.href).searchParams.get('builderStep'))),{push:false}));
  refresh();return {refresh,offer:offerFor,setStallRenderer:render=>{for(const species of controls.keys()){const f={id:-1,species,color:SPECIES[species].color,width:1,mm:SPECIES[species].bloomMm,stage:'open',form:0};const image=el('img');image.alt='';image.src=render(f).bucket;controls.get(species).pick.querySelector('.stall-bunch').replaceChildren(image);}const sprig=el('img');sprig.alt='';sprig.src=render({id:-1,species:'sprig'}).bucket;sprigPicture.replaceChildren(sprig);},go:name=>go(Math.max(0,BUILDER_STEPS.indexOf(name)))};
}
