import { PRINTERS } from './print-planner.js';
// Small, resumable journeys around the existing editor and export controls.
export const PRINT_STEPS=['printer','colors','plates','files'],CARD_STEPS=['note','wrapping','review'];
export function printGate(index,s){
  if(index>0){
    if(!PRINTERS.some(p=>p.id===s.id))return {message:'Choose your printer first.',field:'printer'};
    const bad=[['bed-width',s.width],['bed-depth',s.depth],['bed-height',s.height]].find(([,n])=>!Number.isFinite(n)||n<80||n>1000);
    if(bad)return {message:'Enter usable dimensions between 80 and 1,000 mm.',field:bad[0]};
  }
  if(index>1&&s.automatic&&(!Number.isInteger(s.slots)||s.slots<2||s.slots>16))return {message:'Enter between 2 and 16 loaded color slots.',field:'color-slots'};
  return null;
}
export function resolveStep(names,wanted,gate=()=>null){
  const target=Math.max(0,names.indexOf(wanted));for(let i=1;i<=target;i++)if(gate(i))return i-1;return target;
}
// A tapped message idea may fill an empty message or take the place of another idea, never words someone wrote.
export const ownWords=(message,occasions)=>Boolean(message.trim())&&!occasions.some(o=>o.messages.includes(message.trim()));
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const read=(storage,key)=>{try{return JSON.parse(storage.getItem(key));}catch{return null;}};
export function createExportFlow({order,onRoute,getPlan,isBusy,saveCard}){
  const $=id=>document.getElementById(id),print=$('print-panel'),card=$('digital-panel'),printSheet=print.querySelector('.sheet'),form=$('card-form');
  print.classList.add('guided-view');card.classList.add('guided-view');
  let hash=2166136261;for(const c of JSON.stringify(order.rows))hash=Math.imul(hash^c.charCodeAt(0),16777619);
  const key=`petal:journey:${hash>>>0}`,saved=read(localStorage,key)||{};
  const state={print:{index:0,furthest:0,kit:false,...saved.print},digital:{index:0,furthest:0,...saved.digital}};
  for(const route of ['print','digital']){const max=route==='print'?3:2;state[route].index=Math.max(0,Math.min(max,Number(state[route].index)||0));state[route].furthest=Math.max(state[route].index,Math.min(max,Number(state[route].furthest)||0));}
  state.print.kit=state.print.kit===true;
  const hadSavedSetup=!!read(localStorage,'petal:printer')?.id;
  let route='',lastPrinter;
  const settings=()=>({id:$('printer').value,width:Number($('bed-width').value),depth:Number($('bed-depth').value),height:Number($('bed-height').value),automatic:$('color-mode').value==='automatic',slots:Number($('color-slots').value)});
  const section=(id,title,nodes=[])=>{const s=el('section',undefined,'flow-step');s.dataset.flowStep=id;const h=el('h2',title);h.tabIndex=-1;s.append(h,...nodes);return s;};
  const label=id=>$(id).closest('label');
  const printer=$('printer-heading').closest('section'),colors=$('colors-heading').closest('section'),calibration=$('fit-heading').closest('section');
  const noPrinter=()=>$('printer').value==='none',fitExtras=[...calibration.querySelectorAll('p.note:not(#calibration-status)'),label('test-filament'),label('joint-tested'),$('vase-calibration')],hasVase=!$('vase-calibration').hidden;
  printer.dataset.flowStep='printer';colors.dataset.flowStep='colors';calibration.dataset.flowStep='files';
  for(const s of [printer,colors,calibration]){s.classList.add('flow-step');s.querySelector('h2').tabIndex=-1;}
  const colorControls=[label('color-mode'),$('slots-label'),$('color-explanation')];
  for(const n of colorControls)colors.insertBefore(n,$('palette-caption'));
  $('printer-heading').textContent='Your printer';$('colors-heading').textContent='Your colors';
  $('printer-dimensions').append($('printer-source'));
  $('gift-message').rows=3;
  const savedSetup=el('button','Use my saved setup · review plates','text-button');savedSetup.type='button';savedSetup.id='reuse-setup';printer.append(savedSetup);
  const review=section('plates','Your build plates',[printSheet.querySelector('.facts'),$('estimate-note'),$('plan-status'),$('blocked'),$('include-vase-label'),$('include-fit-label')]);
  const result=el('details',undefined,'fit-results'),resultSummary=el('summary','Already printed the test? Enter results');result.append(resultSummary);
  const calTitle=calibration.querySelector('h2'),calButton=$('download-calibration'),calStatus=$('calibration-status');
  for(const n of [...calibration.children])if(![calTitle,calButton,calStatus].includes(n))result.append(n);
  const calIntro=el('p','Print a few small parts before the whole bouquet. You can leave and return here with your results.','note');
  const full=el('button','Continue without a fit test','text-button');full.type='button';full.id='prepare-full-kit';
  const files=el('div',undefined,'ready-files'),testBack=el('button','Back to the fit test','text-button');testBack.type='button';
  const fullState=el('p',undefined,'note');fullState.id='full-kit-fit';
  const downloadArea=printSheet.querySelector('.download-area'),kitNote=printSheet.querySelector('.kit-note');
  const serverStatus=el('div',undefined,'flow-server-status');serverStatus.append($('download-status'),$('retry-measure'));
  files.append(kitNote,fullState,downloadArea,testBack);
  calibration.append(calTitle,calIntro,calButton,result,calStatus,full,files);
  const note=section('note','Your note · optional',[label('gift-to'),label('gift-message'),$('message-ideas'),label('gift-from')]);
  const wrapping=section('wrapping','Choose the paper',[form.querySelector('.wrap-options')]);
  const cardReview=section('review','Your card is ready'),cardSummary=el('p',undefined,'note');cardSummary.id='card-summary';
  cardReview.append(cardSummary,$('ways-to-send'),form.querySelector('.fine'));
  const oldActions=form.querySelector('.sheet-actions'),giftStatus=$('gift-status');form.append(giftStatus);oldActions.remove();
  const groups={print:[printer,colors,review,calibration],digital:[note,wrapping,cardReview]},roots={print, digital:card},sheets={print:printSheet,digital:form},names={print:PRINT_STEPS,digital:CARD_STEPS};
  const labels={print:['Printer','Colors','Plates','Files'],digital:['Note','Wrapping','Send']};
  const controls={};
  for(const r of ['print','digital']){
    const nav=el('nav',undefined,'flow-progress');nav.setAttribute('aria-label',r==='print'?'Print preparation steps':'Card steps');
    const buttons=names[r].map((name,i)=>{const b=el('button',labels[r][i]);b.type='button';b.onclick=()=>go(i);nav.append(b);return b;});
    const summaries=el('div',undefined,'flow-summaries');summaries.setAttribute('aria-label','Your choices');
    const error=el('p',undefined,'flow-error');error.setAttribute('role','alert');
    const footer=el('div',undefined,'flow-actions'),back=el('button','Back','text-button'),next=el('button',undefined,'button send');back.type=next.type='button';
    back.onclick=()=>go(state[r].index-1);next.onclick=()=>go(state[r].index+1);footer.append(back,next);
    sheets[r].append(nav,summaries,...groups[r],error,footer,r==='print'?serverStatus:giftStatus);
    controls[r]={nav,buttons,summaries,error,footer,back,next};
  }
  const remember=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{/* Navigation still works without persistence. */}};
  const gate=(r,i)=>r==='print'?printGate(i,settings()):null;
  function writeURL(mode='push'){
    const url=new URL(location.href);if(route){url.searchParams.set('delivery',route);url.searchParams.set('step',names[route][state[route].index]);if(route==='print'&&state.print.kit)url.searchParams.set('kit','1');else url.searchParams.delete('kit');}
    else{url.searchParams.delete('delivery');url.searchParams.delete('step');url.searchParams.delete('kit');}
    if(mode==='push'&&url.href!==location.href)history.pushState({petalFlow:true},'',url);else if(mode==='replace')history.replaceState({petalFlow:true},'',url);
    remember();
  }
  function summary(r,i){
    if(r==='digital')return i===0?($('gift-to').value.trim()?`For ${$('gift-to').value.trim()}`:[$('gift-message').value.trim(),$('gift-from').value.trim()].some(Boolean)?'Your note':'Without a note'):`${document.querySelector('input[name="gift-wrap"]:checked')?.parentElement.textContent.trim()||'Kraft'} paper`;
    if(i===0)return noPrinter()?'No printer':$('printer').selectedOptions[0]?.textContent||'Printer';if(i===1)return `${$('color-count').textContent} colors${noPrinter()?'':` · ${settings().automatic?'automatic':'single spool'}`}`;return getPlan()?`${getPlan().plates.length} plates`:'Your plates';
  }
  function refresh(){
    // Without a printer there are no dimensions, color modes or fit measurements to ask about: the files go to someone else.
    const none=noPrinter(),ready=none||state.print.kit;
    $('printer-dimensions').hidden=!$('printer').value||none;label('color-mode').hidden=none;
    if(lastPrinter!==$('printer').value){$('printer-dimensions').open=$('printer').value==='custom';lastPrinter=$('printer').value;
      resultSummary.textContent=none?'Did another hole fit better?':'Already printed the test? Enter results';for(const n of fitExtras)n.hidden=none||(n.id==='vase-calibration'&&!hasVase);if(none)files.after(result);else calButton.after(result);}
    savedSetup.hidden=!hadSavedSetup||!!printGate(2,settings());
    const hasNote=[$('gift-to'),$('gift-message'),$('gift-from')].some(n=>n.value.trim());
    cardSummary.textContent=`${hasNote?'Your note is saved on this device.':'A bouquet without a note.'}`;
    for(const r of ['print','digital']){
      const index=state[r].index,c=controls[r];roots[r].dataset.step=names[r][index];
      groups[r].forEach((g,i)=>g.hidden=i!==index);
      c.buttons.forEach((b,i)=>{b.disabled=isBusy()||i>state[r].furthest||!!gate(r,i);if(i===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
      c.summaries.replaceChildren();for(let i=0;i<index;i++){const b=el('button',summary(r,i),'choice-summary');b.type='button';b.setAttribute('aria-label',`Edit ${labels[r][i]}: ${summary(r,i)}`);b.disabled=isBusy();b.onclick=()=>go(i);c.summaries.append(b);}
      c.back.hidden=index===0;c.back.disabled=isBusy();c.next.hidden=index===names[r].length-1;
      c.next.textContent=r==='print'?['Choose colors','Review plates',none?'Get the files':'Test & get files'][index]:[hasNote?'Choose wrapping':'Continue without a note','Review card'][index];
      c.next.disabled=isBusy()||(r==='print'&&index===2&&(!getPlan()||!!getPlan().blocked.length));
      if(r==='print'&&index===2&&!getPlan())c.next.textContent='Preparing plates…';
    }
    print.dataset.files=String(ready);files.hidden=!ready;calIntro.hidden=calButton.hidden=calStatus.hidden=full.hidden=ready;result.hidden=ready&&!none;testBack.hidden=fullState.hidden=none;
    calTitle.textContent=none?'Files for whoever prints it':ready?'Your print files':'Start with a small test';
    calButton.className=$('joint-tested').checked?'button outline':'button send';full.className=$('joint-tested').checked?'button send':'text-button';full.textContent=$('joint-tested').checked?'Get the full kit':'Continue without a fit test';
    fullState.textContent=$('joint-tested').checked?'Hand-fit recorded. Confirm these layouts in your slicer.':$('include-fit-test').checked?'Physical fit is untested. Print the included joint test before the rest of the kit.':'Physical fit is untested. Add the joint fit test under Your build plates to print it first.';
  }
  function go(index,{focus=true,mode='push'}={}){
    if(!route||isBusy())return;const r=route,i=Math.max(0,Math.min(names[r].length-1,index)),problem=gate(r,i),c=controls[r];
    c.error.textContent=problem?.message||'';if(problem){$(problem.field)?.focus();return;}
    if(r==='digital')saveCard();
    state[r].index=i;state[r].furthest=Math.max(state[r].furthest,i);refresh();writeURL(mode);
    if(focus){const h=groups[r][i].querySelector('h2');h?.focus({preventScroll:true});h?.scrollIntoView({block:'nearest'});}
  }
  function open(nextRoute,{mode='push',fromURL=false}={}){
    if(route==='digital')saveCard();
    route=['print','digital'].includes(nextRoute)?nextRoute:'';
    if(route){const url=new URL(location.href),wanted=fromURL?url.searchParams.get('step'):null;
      if(wanted)state[route].index=resolveStep(names[route],wanted,i=>gate(route,i));
      else state[route].index=resolveStep(names[route],names[route][state[route].index],i=>gate(route,i));
      state[route].furthest=Math.max(state[route].furthest,state[route].index);
      if(fromURL&&route==='print'&&url.searchParams.has('step'))state.print.kit=url.searchParams.get('kit')==='1';
    }
    onRoute(route);refresh();writeURL(mode);
  }
  savedSetup.onclick=()=>go(2);full.onclick=()=>{state.print.kit=true;refresh();writeURL();};testBack.onclick=()=>{state.print.kit=false;refresh();writeURL();};
  for(const root of [print,card])root.addEventListener('input',event=>{
    if(root===print&&['printer','bed-width','bed-depth','bed-height','color-mode','color-slots','include-vase','include-fit-test','joint-fit','test-filament'].includes(event.target.id))state.print.kit=false;
    controls[route]?.error.replaceChildren();refresh();remember();
  });
  window.addEventListener('pagehide',()=>{if(route==='digital')saveCard();remember();});
  window.addEventListener('popstate',()=>open(new URLSearchParams(location.search).get('delivery'),{mode:'replace',fromURL:true}));
  return {refresh,open,next:()=>go(state[route].index+1),start:()=>open(new URLSearchParams(location.search).get('delivery'),{mode:'replace',fromURL:true})};
}
