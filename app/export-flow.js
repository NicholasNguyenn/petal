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
// A kit request answers with a JSON line after each part, then {"bytes"} and the file itself (serve.py do_POST).
export async function answerOf(response,onProgress=()=>{}){
  if(!response.ok)throw new Error((await response.json().catch(()=>({}))).error||`The server answered ${response.status}.`);
  if(response.headers.get('Content-Type')!=='application/x-ndjson')return response.blob();
  const reader=response.body.getReader(),more=async()=>{const {value,done}=await reader.read();if(done)throw new Error('The connection to Petal’s server was lost.');return value;};
  let held=new Uint8Array();
  for(;;){
    held=new Uint8Array(await new Blob([held,await more()]).arrayBuffer());
    for(let end;(end=held.indexOf(10))>=0;){
      const line=JSON.parse(new TextDecoder().decode(held.subarray(0,end)));held=held.slice(end+1);
      if(line.error)throw new Error(line.error);
      if('bytes'in line){const parts=[held];for(let got=held.length;got<line.bytes;got+=parts.at(-1).length)parts.push(await more());return new Blob(parts);}
      onProgress(line.done,line.total);
    }
  }
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const read=(storage,key)=>{try{return JSON.parse(storage.getItem(key));}catch{return null;}};
export function createExportFlow({order,onRoute,getPlan,isBusy,saveCard}){
  const $=id=>document.getElementById(id),print=$('print-panel'),card=$('digital-panel'),printSheet=print.querySelector('.sheet'),form=$('card-form');
  print.classList.add('guided-view');card.classList.add('guided-view');
  let hash=2166136261;for(const c of JSON.stringify(order.rows))hash=Math.imul(hash^c.charCodeAt(0),16777619);
  const key=`petal:journey:${hash>>>0}`,saved=read(localStorage,key)||{};
  const state={print:{index:0,furthest:0,...saved.print},digital:{index:0,furthest:0,...saved.digital}};
  for(const route of ['print','digital']){const max=route==='print'?3:2;state[route].index=Math.max(0,Math.min(max,Number(state[route].index)||0));state[route].furthest=Math.max(state[route].index,Math.min(max,Number(state[route].furthest)||0));}
  delete state.print.kit;  // the last step used to be two
  const hadSavedSetup=!!read(localStorage,'petal:printer')?.id;
  let route='',lastPrinter;
  const settings=()=>({id:$('printer').value,width:Number($('bed-width').value),depth:Number($('bed-depth').value),height:Number($('bed-height').value),automatic:$('color-mode').value==='automatic',slots:Number($('color-slots').value)});
  const section=(id,title,nodes=[])=>{const s=el('section',undefined,'flow-step');s.dataset.flowStep=id;const h=el('h2',title);h.tabIndex=-1;s.append(h,...nodes);return s;};
  const label=id=>$(id).closest('label');
  const printer=$('printer-heading').closest('section'),colors=$('colors-heading').closest('section'),files=$('files-heading').closest('section');
  const noPrinter=()=>$('printer').value==='none';
  printer.dataset.flowStep='printer';colors.dataset.flowStep='colors';files.dataset.flowStep='files';
  for(const s of [printer,colors,files]){s.classList.add('flow-step');s.querySelector('h2').tabIndex=-1;}
  const colorControls=[label('color-mode'),$('slots-label'),$('color-explanation')];
  for(const n of colorControls)colors.insertBefore(n,$('palette-caption'));
  $('printer-heading').textContent='Your printer';$('colors-heading').textContent='Your colors';
  $('printer-dimensions').append($('printer-source'));
  $('gift-message').rows=3;
  const savedSetup=el('button','Use my saved setup · review plates','text-button');savedSetup.type='button';savedSetup.id='reuse-setup';printer.append(savedSetup);
  const review=section('plates','Your build plates',[printSheet.querySelector('.facts'),$('estimate-note'),$('plan-assumptions'),$('plan-status'),$('blocked'),$('include-vase-label')]);
  const note=section('note','Your note · optional',[label('gift-to'),label('gift-message'),label('gift-from'),$('message-ideas')]);
  const wrapping=section('wrapping','Choose the paper',[form.querySelector('.wrap-options')]);
  const cardReview=section('review','Your card is ready'),cardSummary=el('p',undefined,'note');cardSummary.id='card-summary';
  cardReview.append(cardSummary,$('ways-to-send'),form.querySelector('.fine'));
  const oldActions=form.querySelector('.sheet-actions'),giftStatus=$('gift-status'),kit=$('download-kit');form.append(giftStatus);oldActions.remove();
  const groups={print:[printer,colors,review,files],digital:[note,wrapping,cardReview]},roots={print, digital:card},sheets={print:printSheet,digital:form},names={print:PRINT_STEPS,digital:CARD_STEPS};
  const labels={print:['Printer','Colors','Plates','Files'],digital:['Note','Wrapping','Send']};
  const controls={};
  for(const r of ['print','digital']){
    const nav=el('nav',undefined,'flow-progress');nav.setAttribute('aria-label',r==='print'?'Print preparation steps':'Card steps');
    const buttons=names[r].map((name,i)=>{const b=el('button',labels[r][i]);b.type='button';b.onclick=()=>go(i);nav.append(b);return b;});
    const summaries=el('div',undefined,'flow-summaries');summaries.setAttribute('aria-label','Your choices');
    const error=el('p',undefined,'flow-error');error.setAttribute('role','alert');
    // One bar, always in reach: what Petal is doing or has to say, then Back on the left and the next thing to do on the right.
    const footer=el('div',undefined,'flow-actions'),back=el('button','Back','text-button'),next=el('button',undefined,'button send');back.type=next.type='button';
    back.onclick=()=>state[r].index?go(state[r].index-1):open('');next.onclick=()=>go(state[r].index+1);footer.append(error,r==='print'?$('print-state'):giftStatus,back,next,...(r==='print'?[kit]:[]));
    sheets[r].append(nav,summaries,...groups[r],footer);
    controls[r]={nav,buttons,summaries,error,footer,back,next};
  }
  const remember=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{/* Navigation still works without persistence. */}};
  const gate=(r,i)=>r==='print'?printGate(i,settings()):null;
  function writeURL(mode='push'){
    const url=new URL(location.href);if(route){url.searchParams.set('delivery',route);url.searchParams.set('step',names[route][state[route].index]);}
    else{url.searchParams.delete('delivery');url.searchParams.delete('step');}
    url.searchParams.delete('kit');
    if(mode==='push'&&url.href!==location.href)history.pushState({petalFlow:true},'',url);else if(mode==='replace')history.replaceState({petalFlow:true},'',url);
    remember();
  }
  function summary(r,i){
    if(r==='digital')return i===0?($('gift-to').value.trim()?`For ${$('gift-to').value.trim()}`:[$('gift-message').value.trim(),$('gift-from').value.trim()].some(Boolean)?'Your note':'Without a note'):`${document.querySelector('input[name="gift-wrap"]:checked')?.parentElement.textContent.trim()||'Kraft'} paper`;
    if(i===0)return noPrinter()?'No printer':$('printer').selectedOptions[0]?.textContent||'Printer';if(i===1)return `${$('color-count').textContent} colors${noPrinter()?'':` · ${settings().automatic?'automatic':'single spool'}`}`;return getPlan()?`${getPlan().plates.length} plates`:'Your plates';
  }
  function refresh(){
    // Without a printer there are no dimensions, color modes or fit measurements to ask about: the files go to someone else.
    const none=noPrinter();
    $('printer-dimensions').hidden=!$('printer').value||none;label('color-mode').hidden=none;
    if(lastPrinter!==$('printer').value){$('printer-dimensions').open=$('printer').value==='custom';lastPrinter=$('printer').value;}
    savedSetup.hidden=!hadSavedSetup||!!printGate(2,settings());
    const hasNote=[$('gift-to'),$('gift-message'),$('gift-from')].some(n=>n.value.trim());
    cardSummary.textContent=`${hasNote?'Your note is saved on this device.':'A bouquet without a note.'}`;
    for(const r of ['print','digital']){
      const index=state[r].index,c=controls[r];roots[r].dataset.step=names[r][index];
      groups[r].forEach((g,i)=>g.hidden=i!==index);
      c.buttons.forEach((b,i)=>{b.disabled=isBusy()||i>state[r].furthest||!!gate(r,i);if(i===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
      c.summaries.replaceChildren();for(let i=0;i<index;i++){const b=el('button',summary(r,i),'choice-summary');b.type='button';b.setAttribute('aria-label',`Edit ${labels[r][i]}: ${summary(r,i)}`);b.disabled=isBusy();b.onclick=()=>go(i);c.summaries.append(b);}
      c.back.setAttribute('aria-label',index?'Back':'Back to your share options');c.back.disabled=isBusy();c.next.hidden=index===names[r].length-1;
      c.next.textContent=r==='print'?['Choose colors','Review plates','Get the files'][index]:[hasNote?'Choose wrapping':'Continue without a note','Review card'][index];
      c.next.disabled=isBusy()||(r==='print'&&index===2&&!!getPlan()?.blocked.length);
    }
    kit.hidden=state.print.index!==3;
    (state.print.index===3?$('files-heading'):$('plan-status')).after($('blocked'));
  }
  function go(index,{focus=true,mode='push'}={}){
    if(!route||isBusy())return;const r=route,i=Math.max(0,Math.min(names[r].length-1,index)),problem=gate(r,i),c=controls[r];
    c.error.textContent=problem?.message||'';if(problem){$(problem.field)?.focus();return;}
    if(r==='digital')saveCard();
    if($('retry-measure').hidden)$('download-status').textContent='';giftStatus.textContent='';
    state[r].index=i;state[r].furthest=Math.max(state[r].furthest,i);refresh();writeURL(mode);
    if(focus){const h=groups[r][i].querySelector('h2');h?.focus({preventScroll:true});scrollTo(0,0);}
  }
  function open(nextRoute,{mode='push',fromURL=false}={}){
    if(route==='digital')saveCard();
    route=['print','digital'].includes(nextRoute)?nextRoute:'';
    if(route){const url=new URL(location.href),wanted=fromURL?url.searchParams.get('step'):null;
      if(wanted)state[route].index=resolveStep(names[route],wanted,i=>gate(route,i));
      else state[route].index=resolveStep(names[route],names[route][state[route].index],i=>gate(route,i));
      state[route].furthest=Math.max(state[route].furthest,state[route].index);
    }
    onRoute(route);refresh();writeURL(mode);
  }
  savedSetup.onclick=()=>go(2);
  for(const root of [print,card])root.addEventListener('input',()=>{
    controls[route]?.error.replaceChildren();refresh();remember();
  });
  window.addEventListener('pagehide',()=>{if(route==='digital')saveCard();remember();});
  window.addEventListener('popstate',()=>open(new URLSearchParams(location.search).get('delivery'),{mode:'replace',fromURL:true}));
  return {refresh,open,next:()=>go(state[route].index+1),start:()=>open(new URLSearchParams(location.search).get('delivery'),{mode:'replace',fromURL:true})};
}
