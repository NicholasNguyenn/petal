import {needsLooseKit, sizeWords} from './builder-state.js';
import { answerOf, createExportFlow, ownWords } from './export-flow.js';
import { OCCASIONS } from './occasions.js';
import { createPlateViewer } from './plate-viewer.js';
import { printGuide, printBrief, briefText, briefPage } from './print-guide.js';
import { previewTag, tagPdf } from './gift-tag.js';
import { downloadGift } from './portable-gift.js';
import { COLORS, GLAZES } from './model.js';
import { PRINTERS, palette, planPlates, estimate, rough } from './print-planner.js';
import { encodeGift, decodeGift } from './gift-data.js';
import { GIFT_HOME } from './gift-home.js';
import { normalizeWrap, wrapPreview } from './wraps.js';

const $ = id => document.getElementById(id);
const read = (storage, key) => { try { return JSON.parse(storage.getItem(key)); } catch { return null; } };
const node = (tag, text, className) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (className) n.className = className; return n; };
const colorHex = color => COLORS[color] || GLAZES[color] || ({ green: '#245b3d', 'dark green': '#173c2c', silver: '#9da9a8' })[color] || '#a8b8a2';
const saveFile = (content, type, filename) => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = node('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};

// A server that has stopped answers with the browser's own "Failed to fetch".
const why = error => error instanceof TypeError ? 'Petal’s server isn’t answering. Make sure it’s running, then try again.' : error.message;

function init() {
  const bundle = read(sessionStorage, 'petal:export');
  if (!bundle?.order?.rows?.length) { $('no-bouquet').hidden = false; $('back-bouquet').hidden = true; return; }
  if(needsLooseKit(bundle.order)){
    if(read(sessionStorage,'petal:builder')?.flowers?.length)location.replace('./?resume=export&builderStep=arrangement');
    else{$('no-bouquet').querySelector('h1').textContent='Reopen your bouquet.';$('no-bouquet').querySelector('p').textContent='It was made with an older Petal. Open it once in the builder, then come back to send it or print it.';$('no-bouquet').querySelector('a').textContent='Open the builder';$('no-bouquet').hidden=false;$('back-bouquet').hidden=true;}
    return;
  }
  const order = bundle.order;
  let measured = null, checking = null, currentPlan = null, building = false, drawn = false, flow;
  let plateViewer;
  const getPlateViewer=()=>plateViewer ||= createPlateViewer($('plates'),colorHex);
  const modelPlate=()=>{if(!$('print-panel').hidden)getPlateViewer().sample();};
  const calibration=read(localStorage,'petal:fit')||{};
  if([.1,.2,.3,.4,.5].includes(calibration.rib))$('joint-fit').value=calibration.rib;
  $('test-filament').value=typeof calibration.filament==='string'?calibration.filament:'';
  const vaseRow=order.rows.find(r=>r.geometry.piece==='vase');
  // The joint fit test (coupon and test peg) is opt-in: the box starts unticked on every visit and isn't remembered.
  const fitSettings=()=>({fitTest:$('include-fit-test').checked,rib:Number($('joint-fit').value),filament:$('test-filament').value, tested:$('joint-tested').checked, printer:$('printer').value, neckMeasured: vaseRow && Number($('neck-measured').value)>=1 && Number($('neck-measured').value)<=200 ? Number($('neck-measured').value) : null});
  const printOrder=()=>({...order,calibration:fitSettings()});
  function fitStatus(){
    if(currentPlan)currentPlan.calibration=fitSettings();
    const expected=vaseRow?(vaseRow.geometry.profile.at(-1)[0]-vaseRow.geometry.wall)*2:0;
    const actual=Number($('neck-measured').value);
    $('neck-result').textContent=!expected?'':!actual?`It should be about ${expected.toFixed(1)} mm.`:`It should be about ${expected.toFixed(1)} mm, and yours is ${actual.toFixed(1)} mm. ${actual<expected-.5?'That’s too tight. Check flow and horizontal expansion in your slicer, then print the ring again.':Math.abs(actual-expected)>.5?'That’s wider than planned. Check flow in your slicer, then print the ring again.':'That’s close enough.'}`;
    filesWords();
  }
  for(const id of ['joint-fit','test-filament','joint-tested','neck-measured'])$(id).addEventListener('input',()=>{
    if(id!=='joint-tested')$('joint-tested').checked=false;
    try{localStorage.setItem('petal:fit',JSON.stringify(fitSettings()));}catch{}
    fitStatus();
    if(id==='joint-fit'){measured=null;measure();}
  });
  const noPrinter=()=>$('printer').value==='none';
  // What the last step says depends on whose printer it is and whether the small test has been tried.
  function filesWords(){
    const none=noPrinter(),tested=$('joint-tested').checked&&!none,hole=$('joint-fit').selectedOptions[0].textContent[0];
    $('files-heading').textContent=none?'Files for whoever prints it':'Your print files';
    document.querySelector('.kit-note').textContent=none?'One ZIP with every part as an STL file, a parts list and the brief.':`One ZIP with every part as an STL file, and a parts list. Open the parts in your slicer, the free program that goes with your printer, such as Bambu Studio or PrusaSlicer.${vaseRow?' Print the vase on its own, in its “spiral vase” mode.':''}`;
    $('fit-heading').firstChild.textContent=none?'Ask for the fit test first ':'Try a small test first ';
    $('fit-intro').textContent=tested?`You tried hole ${hole}, and the kit is made to match. Put one or two stems together before you print the rest.`:`No whole Petal bouquet has been printed yet, so how tightly the parts fit is untested. ${none?'The fit test is a block with five holes and a peg. If a hole other than 4 fits best, choose it here and download the kit again.':'A few small parts show what suits your printer before you print the rest.'}`;
    $('include-fit-test').nextElementSibling.textContent='Put the fit test in the kit, on its own plate';$('include-fit-label').hidden=!none;  // with a printer of your own the small test kit does this
    for(const n of [$('download-calibration'),$('test-howto'),$('test-filament').parentElement,$('joint-tested').parentElement])n.hidden=none;
    $('vase-calibration').hidden=none||!vaseRow;for(const n of document.querySelectorAll('#test-howto [data-vase]'))n.hidden=!vaseRow;
    document.querySelector('.fit-results summary').textContent=none?'Did another hole fit better?':'Enter your results';
  }
  $('include-fit-test').addEventListener('input',()=>{measured=null;measure();});
  fitStatus();
  // One line of real progress for whatever is being made: "Checking part 12 of 53".
  const jobs=new Map();
  function track(job,done,total){
    if(done===undefined)jobs.delete(job);else jobs.set(job,[done,total]);
    const [name,at]=[...jobs].at(-1)||[];$('checking').hidden=!name;if(!name)return;
    if(at[1]){$('checking-bar').max=at[1];$('checking-bar').value=at[0];}else $('checking-bar').removeAttribute('value');
    $('checking-text').textContent=at[1]?`${name} part ${Math.min(at[0]+1,at[1])} of ${at[1]}`:`${name} the parts`;
  }
  async function make(job,path,body,signal=AbortSignal.timeout(300000)){
    track(job,0);
    return answerOf(await fetch(path,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/x-ndjson'},body:JSON.stringify(body),signal}),(done,total)=>{if(!signal.aborted)track(job,done,total);});
  }
  $('download-calibration').addEventListener('click',async()=>{
    const button=$('download-calibration');button.disabled=true;$('download-status').textContent='';
    try{
      saveFile(await make('Making','api/calibration',printOrder()),'application/zip','petal-test-kit.zip');
      $('download-status').textContent=`Downloaded petal-test-kit.zip: a block with five holes, a peg, a short stem${vaseRow?' and a ring of the vase’s neck':''}.`;$('test-howto').open=true;
    }catch(error){$('download-status').textContent=`Couldn’t make the test kit. ${why(error)}`;}finally{track('Making');button.disabled=false;}
  });
  $('export-content').hidden = false;
  try { const back = new URL(bundle.returnUrl, location.href); if (back.origin === location.origin) $('back-bouquet').href = back.pathname + back.search; } catch { /* Keep the builder link. */ }
  $('bouquet-caption').textContent = `${bundle.flowerCount} ${bundle.flowerCount === 1 ? 'flower' : 'flowers'}${bundle.size ? `, ${sizeWords(bundle.size)}` : ''}.`;
  $('print-route-note').textContent = `${order.rows.reduce((n, r) => n + r.qty, 0)} small parts to print and press together, on your printer or someone else’s.`;
  const selectedRows = () => (measured?.rows || order.rows.map(r => ({ ...r, piece: r.geometry.piece }))).filter(r => $('include-vase').checked || r.piece !== 'vase');
  $('include-vase-label').hidden = !order.rows.some(r => r.geometry.piece === 'vase');

  function show(route) {
    for (const id of ['choose', 'digital-panel', 'print-panel']) $(id).hidden = id !== (route === 'digital' ? 'digital-panel' : route === 'print' ? 'print-panel' : 'choose');
    if (route === 'print') { update(); measure(); }
    window.scrollTo(0, 0);
    const title = $(route === 'digital' ? 'digital-title' : route === 'print' ? 'print-title' : 'choose-title');
    title.tabIndex = -1; title.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-route]').forEach(b => b.addEventListener('click', () => flow.open(b.dataset.route)));

  const draft = read(localStorage, 'petal:card-draft') || {};
  for (const key of ['to', 'from', 'message']) $(key === 'message' ? 'gift-message' : `gift-${key}`).value = typeof draft[key] === 'string' ? draft[key].slice(0, key === 'message' ? 400 : 60) : '';
  const selectedWrap=()=>normalizeWrap(document.querySelector('input[name="gift-wrap"]:checked')?.value);
  for(const input of document.querySelectorAll('input[name="gift-wrap"]'))input.checked=input.value===normalizeWrap(draft.wrap);
  for(const art of document.querySelectorAll('[data-wrap-art]'))art.innerHTML=wrapPreview(art.dataset.wrapArt);
  // The light pool sits where the vase stands: the lowest solid row of the bouquet picture (its framing varies).
  $('choose-image').addEventListener('load', ({ target: img }) => {
    const c = document.createElement('canvas'), w = (c.width = 80), h = (c.height = Math.max(1, Math.round((80 * img.naturalHeight) / img.naturalWidth))), x = c.getContext('2d');
    x.drawImage(img, 0, 0, w, h);
    const a = x.getImageData(0, 0, w, h).data;
    let foot = h;
    while (foot > 0 && ![...Array(w).keys()].some((i) => a[((foot - 1) * w + i) * 4 + 3] > 200)) foot--;
    img.parentElement.style.setProperty('--floor', foot ? foot / h : 0.9);
  }, { once: true });
  for (const id of ['gift-image', 'choose-image']) {
    if (typeof bundle.preview === 'string' && bundle.preview.startsWith('data:image/png;base64,')) $(id).src = bundle.preview;
    else $(id).hidden = true;
  }
  function previewCard() {
    const to=$('gift-to').value.trim(), message=$('gift-message').value.trim(), from=$('gift-from').value.trim();
    $('preview-to').textContent = !to ? '' : message ? `Dear ${to},` : `For ${to}`;  // as the gift says it
    $('preview-message').textContent = message;
    $('preview-from').textContent = from;
    for (const id of ['preview-to','preview-message','preview-from']) $(id).hidden = !$(id).textContent;
    if (!to && !message && !from) { $('preview-message').textContent = 'Your note will appear here.'; $('preview-message').hidden = false; }
    $('preview-message').parentElement.toggleAttribute('data-empty', !to && !message && !from);
  }
  // Three messages for the occasion picked in the builder, or for any other one chosen here. They step aside once someone writes their own.
  const occasion=$('idea-occasion'),chosen=()=>OCCASIONS.find(o=>o.id===occasion.value);
  for(const {id,name} of OCCASIONS){const option=node('option',name);option.value=id;occasion.append(option);}
  occasion.value='just-because';
  {let id;try{id=localStorage.getItem('petal:occasion');}catch{/* Start with the general set. */}if(OCCASIONS.some(o=>o.id===id)){occasion.value=id;$('message-ideas').open=true;}}
  function messageIdeas(){
    const message=$('gift-message').value;$('message-ideas').hidden=ownWords(message,OCCASIONS);
    $('idea-list').replaceChildren(...chosen().messages.map(text=>{
      const b=node('button',text);b.type='button';b.setAttribute('aria-pressed',String(message.trim()===text));
      b.addEventListener('click',()=>{if(ownWords($('gift-message').value,OCCASIONS))return;$('gift-message').value=text;$('gift-message').dispatchEvent(new Event('input',{bubbles:true}));for(const other of $('idea-list').children)if(other.textContent===text)other.focus();});
      return b;
    }));
  }
  occasion.addEventListener('input',messageIdeas);$('gift-message').addEventListener('input',messageIdeas);messageIdeas();
  let draftTimer;
  $('card-form').addEventListener('input',()=>{previewCard();clearTimeout(draftTimer);draftTimer=setTimeout(()=>rememberCard(),300);});previewCard();
  $('card-form').addEventListener('submit',e=>{e.preventDefault();rememberCard();flow.next();});
  async function giftLink() {
    const builder = read(sessionStorage, 'petal:builder');
    if (!Array.isArray(builder?.flowers) || !builder.flowers.length) throw new Error('Return to your bouquet and export it again to prepare its 3D surprise.');
    const data = { v: 1, flowers: builder.flowers, loose: builder.loose, rounded: builder.rounded, filler: builder.filler, to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() };
    const url = new URL('receive.html', GIFT_HOME || location.href); url.hash = await encodeGift(data);
    return url;
  }
  const localLinks = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(GIFT_HOME || location.href).hostname);
  $('link-way').hidden = localLinks;  // such a link opens on this computer only, so it can't be sent
  // Phones and some desktops can hand the link straight to a messaging app.
  $('share-gift-link').hidden = !navigator.share;
  $('share-gift-link').addEventListener('click', async () => {
    try { const url = await giftLink(); rememberCard(); await navigator.share({ title: 'A card for you', text: 'I made you a bouquet.', url: url.href }); $('gift-status').textContent = 'Gift link shared.'; }
    catch (error) { if (error.name !== 'AbortError') $('gift-status').textContent = error.message; }
  });
  const rememberCard = () => { try { localStorage.setItem('petal:card-draft', JSON.stringify({ to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() })); } catch { /* The link itself carries the note. */ } };
  // On the wrapping and review steps the card stage plays the real gift page in a frame, so the sender sees what
  // the recipient will: the parcel, the unwrapping and the chosen paper. It reloads when the paper changes.
  const reveal = Object.assign(document.createElement('iframe'), { id: 'reveal-preview', title: 'Your card as it will open' });
  const frame = node('div', undefined, 'reveal-frame'); frame.append(reveal); frame.hidden = true; document.querySelector('#digital-panel .view-stage').append(frame);
  reveal.addEventListener('load', () => {
    const page = reveal.contentDocument?.body, look = () => frame.toggleAttribute('data-opened', !['loading', 'waiting'].includes(page.dataset.phase));
    if (page) { look(); new MutationObserver(look).observe(page, { attributes: true, attributeFilter: ['data-phase'] }); }
  });
  let revealKey = '', revealTimer = 0;
  async function syncReveal() {
    const step = new URLSearchParams(location.search).get('step'), on = !$('digital-panel').hidden && ['wrapping', 'review'].includes(step);
    document.querySelector('#digital-panel .gift-preview').hidden = on; frame.hidden = !on;
    if (!on) return;
    try {
      const url = new URL('receive.html', location.href); url.hash = (await giftLink()).hash; url.searchParams.set('preview', '1'); url.searchParams.set('embed', '1');
      if (url.href !== revealKey) { revealKey = url.href; reveal.src = url.href; }
    } catch { frame.hidden = true; document.querySelector('#digital-panel .gift-preview').hidden = false; }
  }
  const queueReveal = () => { clearTimeout(revealTimer); revealTimer = setTimeout(syncReveal, 250); };
  new MutationObserver(queueReveal).observe($('digital-panel'), { attributes: true, subtree: true, attributeFilter: ['hidden'] });
  for (const input of document.querySelectorAll('input[name="gift-wrap"]')) input.addEventListener('change', queueReveal);
  addEventListener('popstate', queueReveal);
  $('preview-surprise').addEventListener('click', async () => {
    $('preview-surprise').disabled = true;
    try { const url = await giftLink(); rememberCard(); url.searchParams.set('preview', '1'); location.assign(url); }
    catch (error) { $('gift-status').textContent = error.message; $('preview-surprise').disabled = false; }
  });
  // The video is made once for each version of the card, so saving it again is instant.
  let video = null, making = null;
  const forgetVideo = () => { video = null; $('share-video').hidden = true; if (!making && !$('save-video').hidden) $('video-status').textContent = ''; };
  $('card-form').addEventListener('input', forgetVideo);
  if (!window.VideoEncoder && !(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream)) {
    $('save-video').hidden = $('video-use').hidden = true; $('download-gift').className = 'button send';
    $('video-status').textContent = 'This browser can’t make a video. Use the gift file below, or open Petal in an up-to-date Chrome, Edge or Safari.';
  }
  $('save-video').addEventListener('click', async () => {
    const save = $('save-video'), status = $('video-status');
    if (making) return;
    making = new AbortController(); save.disabled = true; $('video-progress').value = 0;
    try {
      const packet = (await giftLink()).hash.slice(1); rememberCard();
      let made = video;
      if (made?.packet !== packet) {
        save.textContent = 'Making your video…'; $('video-making').hidden = false; $('share-video').hidden = true; $('cancel-video').focus({ preventScroll: true });
        status.textContent = 'This can take up to a minute. Keep this page open.';
        const [{ makeGiftVideo }, gift] = await Promise.all([import('./gift-video.js'), decodeGift(packet)]);
        made = { packet, file: await makeGiftVideo(gift, { signal: making.signal, onProgress: share => { $('video-progress').value = share; } }) };
      }
      saveFile(made.file, made.file.type, made.file.name);
      status.textContent = made.file.type === 'video/mp4' ? `Saved as ${made.file.name}. Attach it to a message like any other video.` : `Saved as ${made.file.name}. Some chat apps don’t take this kind of video. For those, make it in Chrome, Edge or Safari.`;
      // Changed while it was being made? Then only this copy is kept, and the next one starts fresh.
      if ((await giftLink()).hash.slice(1) === packet) { video = made; $('share-video').hidden = !navigator.canShare?.({ files: [made.file] }); }
    } catch (error) { status.textContent = error.name === 'AbortError' ? 'Stopped. No video was saved.' : `The video couldn’t be made. ${/[.!]$/.test(error.message) ? error.message : 'Try again.'} You can send the gift file instead.`; }
    finally {
      const focused = $('video-making').contains(document.activeElement);
      making = null; save.disabled = false; save.textContent = 'Save video'; $('video-making').hidden = true; if (focused) save.focus({ preventScroll: true });
    }
  });
  $('cancel-video').addEventListener('click', () => making?.abort());
  $('share-video').addEventListener('click', async () => {
    try { await navigator.share({ files: [video.file] }); $('video-status').textContent = 'Video shared.'; }
    catch (error) { if (error.name !== 'AbortError') $('video-status').textContent = 'The video couldn’t be shared from here. Save it, then attach it to a message.'; }
  });
  $('download-gift').addEventListener('click',async()=>{
    $('download-gift').disabled=true;$('gift-status').textContent='Preparing the card file…';
    try{const url=await giftLink();rememberCard();await downloadGift(url.hash.slice(1));$('gift-status').textContent='Saved as petal-gift.html. Attach it to an email; it opens in any browser.';}
    catch(error){$('gift-status').textContent=`The gift file couldn’t be made. ${why(error)}`;}finally{$('download-gift').disabled=false;}
  });
  $('copy-gift-link').addEventListener('click', async () => {
    try {
      const url = await giftLink(); rememberCard();
      $('gift-link-label').hidden = false; $('gift-link').value = url.href;
      try { await navigator.clipboard.writeText(url.href); $('gift-status').textContent = 'Gift link copied. Anyone with the link can open this card.'; }
      catch { $('gift-link').focus(); $('gift-link').select(); $('gift-status').textContent = 'Copy the selected link to share your card.'; }
    } catch (error) { $('gift-status').textContent = error.message; }
  });

  for (const printer of PRINTERS) { const option = node('option', printer.name); option.value = printer.id; $('printer').append(option); }
  const settings = read(localStorage, 'petal:printer') || {};
  if (PRINTERS.some(p => p.id === settings.id)) {
    $('printer').value = settings.id;
    const size = Array.isArray(settings.size) && settings.size.length === 3 ? settings.size : PRINTERS.find(p => p.id === settings.id).size;
    ['bed-width', 'bed-depth', 'bed-height'].forEach((id, i) => { $(id).value = size[i]; });
    $('color-mode').value = settings.automatic ? 'automatic' : 'single';
    $('color-slots').value = settings.slots || 4;
    $('include-vase').checked = settings.includeVase !== false;
    if (settings.id === 'none') { $('include-fit-test').checked = true; }
    filesWords();
  }
  const price = read(localStorage, 'petal:filament-price'), perKg = () => { const n = $('filament-price').valueAsNumber; return n >= 0 && n <= 1000 ? n : 20; };
  if (Number.isFinite(price)) $('filament-price').value = price;
  $('filament-price').value = perKg();
  $('filament-price').addEventListener('input', () => { try { localStorage.setItem('petal:filament-price', JSON.stringify(perKg())); } catch { /* Optional preference storage. */ } updatePlan(); });
  $('filament-price').addEventListener('change', () => { $('filament-price').value = perKg(); });
  function printerSettings() {
    return { width: Number($('bed-width').value), depth: Number($('bed-depth').value), height: Number($('bed-height').value), automatic: $('color-mode').value === 'automatic', slots: Number($('color-slots').value) };
  }
  function rememberPrinter() {
    const s = printerSettings();
    try { localStorage.setItem('petal:printer', JSON.stringify({ id: $('printer').value, size: [s.width, s.depth, s.height], automatic: s.automatic, slots: s.slots, includeVase: $('include-vase').checked })); } catch { /* Optional preference storage. */ }
  }
  let lastPrinter = $('printer').value;
  $('printer').addEventListener('change', () => {
    // Whoever prints it for them should try the fit test first, so it comes ticked; going back to a printer of your own unticks it.
    if (noPrinter() || lastPrinter === 'none') { $('include-fit-test').checked = noPrinter(); measured = null; }
    if (noPrinter()) $('color-mode').value = 'single';
    lastPrinter = $('printer').value;
    const printer = PRINTERS.find(p => p.id === $('printer').value);
    if (printer) ['bed-width', 'bed-depth', 'bed-height'].forEach((id, i) => { $(id).value = printer.size[i]; });
    $('joint-tested').checked=false;$('neck-measured').value='';fitStatus();
    update(); rememberPrinter(); measure();
  });
  for (const id of ['bed-width', 'bed-depth', 'bed-height', 'color-mode', 'color-slots', 'include-vase']) $(id).addEventListener('input', () => { $('joint-tested').checked=false;fitStatus();update();rememberPrinter(); });

  async function measure() {
    const kit = `${$('include-fit-test').checked} ${$('joint-fit').value}`;
    if (measured || checking?.kit === kit) return;
    checking?.stop.abort();  // the answer for another fit test or hole is no use now; the parts it finished stay ready
    const mine = checking = { kit, stop: new AbortController() }, late = setTimeout(() => mine.stop.abort(new Error('It took too long.')), 300000);
    $('retry-measure').hidden = true; $('download-status').textContent = '';
    update(); track('Checking', 0);
    try {
      const health = await fetch('api/status', { signal: mine.stop.signal }), status = health.ok && await health.json();
      if (status && !status.print_available) throw new Error(status.message);
      const answer = JSON.parse(await (await make('Checking', 'api/measure', printOrder(), mine.stop.signal)).text());
      if (checking === mine) measured = answer;
    } catch (error) {
      if (checking !== mine) return;
      $('download-status').textContent = `Couldn’t check the print parts. ${why(error)}`;
      $('retry-measure').hidden = false;
    } finally { clearTimeout(late); if (checking === mine) { checking = null; track('Checking'); update(); } }
  }
  $('retry-measure').addEventListener('click', measure);

  function update(){updatePlan();flow?.refresh();}
  function updatePlan() {
    currentPlan = null;
    $('download-kit').disabled = true; $('download-plan').disabled = true;
    const selected = PRINTERS.find(p => p.id === $('printer').value), s = printerSettings();
    $('dimensions').disabled = !selected || building;
    for (const id of ['printer', 'color-mode', 'color-slots', 'include-vase','include-fit-test','joint-fit','test-filament','joint-tested','neck-measured','download-calibration']) $(id).disabled = building || (id==='download-calibration' && jobs.has('Making'));
    $('printer-source').replaceChildren();
    if (selected?.source) {
      const a = node('a', 'Manufacturer’s dimensions'); a.href = selected.source; a.target = '_blank'; a.rel = 'noopener';
      $('printer-source').append(a, '. Make these smaller if yours can’t use the whole bed.');
    } else $('printer-source').textContent = 'You’ll find these in your printer’s manual or in your slicer.';
    $('slots-label').hidden = !s.automatic; $('no-printer-note').hidden = !noPrinter();
    $('color-explanation').textContent = s.automatic ? 'One plate can hold as many colors as you have loaded.' : noPrinter() ? 'Each piece is a single color, so any printer can make them.' : 'Each piece is a single color, and so is each plate. Change the spool between plates.';
    const rows = selectedRows(), colors = palette(rows), weight = measured && estimate(rows, perKg());
    $('print-colors').replaceChildren();
    for (const c of colors) {
      const li = node('li'), swatch = node('span', undefined, 'swatch'); swatch.style.background = colorHex(c.color);
      const description = node('div'); description.append(node('strong', c.color), node('small', c.uses.join(' · ')));
      if (weight) description.append(node('span', `about ${rough(weight.colors[c.color])} g`, 'grams'));
      li.append(swatch, description, node('span', `${c.qty} ${c.qty===1?'piece':'pieces'}`, 'qty')); $('print-colors').append(li);
    }
    $('palette-caption').textContent = `${colors.length} filament colors in this bouquet.${!weight ? '' : noPrinter() ? ' The weights are estimates, and they’re in the brief too.' : Math.max(...Object.values(weight.colors)) < 900 ? ' The weights are estimates; one 1 kg spool of each is plenty.' : ' The weights are estimates, so buy a little extra.'}`;
    for (const n of document.querySelectorAll('.estimate')) n.hidden = !weight;
    if (weight) { $('filament-total').textContent = `About ${rough(weight.grams)} g`; $('print-time').textContent = `${rough(weight.low)} to ${rough(weight.high)} hours`; $('filament-cost').textContent = !weight.cost ? '$0' : weight.cost < 1 ? 'Under $1' : `About $${rough(weight.cost)}`; }
    $('color-count').textContent = colors.length;
    $('piece-count').textContent = rows.reduce((n, r) => n + r.qty, measured || !$('include-fit-test').checked ? 0 : 2);
    $('plate-count').textContent = '—'; $('blocked').hidden = true; $('blocked').replaceChildren(); $('plan-assumptions').hidden = true;
    $('plan-status').textContent = !selected ? 'Choose your printer to see the plate estimate.' : !measured ? 'Your plates appear here once every part has been checked.' : '';
    $('plan-summary')?.setAttribute('aria-busy', String(!!checking));
    if (!selected || !measured) {
      if(measured){try{renderPlates(planPlates(rows,{width:256,depth:256,height:300}),true);}catch{modelPlate();}}
      else if(!drawn)modelPlate();
      return;
    }
    try {
      currentPlan = planPlates(rows, s);
      // For someone else's printer there is no size to keep to: the brief asks for the smallest usual bed that holds every part.
      if (noPrinter()) for (const n of [256, 300, 350]) if (currentPlan.blocked.length) currentPlan = planPlates(rows, { ...s, width: n, depth: n, height: n });
    }
    catch (error) { $('plan-status').textContent = error.message;modelPlate();return; }
    currentPlan.estimate = weight;
    $('plate-count').textContent = currentPlan.blocked.length ? `${currentPlan.plates.length}+` : currentPlan.plates.length;
    $('plan-status').textContent = currentPlan.blocked.length ? '' : `Planned for ${noPrinter() || selected.id === 'custom' ? `a ${currentPlan.printer.width} × ${currentPlan.printer.depth} mm bed` : `the ${selected.name}`}. ${noPrinter() && currentPlan.printer.width > s.width ? 'Some parts are too long for smaller printers, so ask about that first.' : 'One plate is one print: clear it, then start the next.'}${rows.some(r => r.piece === 'vase') ? ' The vase gets a plate of its own.' : ''}`;
    $('plan-assumptions').hidden = false;
    if (currentPlan.blocked.length) {
      $('blocked').hidden = false; $('blocked').replaceChildren(node('strong', noPrinter() ? 'Some parts are too big for most printers.' : 'Some parts are too big for this printer.'));
      const problems = new Map(); for (const p of currentPlan.blocked) { if (!problems.has(p.name)) problems.set(p.name, { ...p, qty: 0 }); problems.get(p.name).qty++; }  // the largest of each comes first
      const list = node('ul'); for (const p of [...problems.values()].slice(0, 6)) list.append(node('li', `${p.name} × ${p.qty}: ${p.reason}`));
      const too = piece => currentPlan.blocked.some(p => p.piece === piece);
      $('blocked').append(list, node('p', [too('vase') && 'Untick “Print the vase too” and use a vase you already own.', too('thin_sprig') && 'Press Edit bouquet and take out the baby’s breath.', !noPrinter() && 'Or choose “I don’t have a printer” to get files for someone with a bigger one.', 'Don’t shrink the parts: they wouldn’t fit together.'].filter(Boolean).join(' ')));
    }
    renderPlates(currentPlan);
    $('print-brief').hidden = !noPrinter() || currentPlan.blocked.length > 0;
    if (noPrinter()) $('brief-text').textContent = briefText(brief());
    $('download-kit').disabled = building || currentPlan.blocked.length > 0;
    $('download-plan').disabled = currentPlan.blocked.length > 0;
  }

  function renderPlates(plan,sample=false) {
    plan.calibration=fitSettings();
    if(!$('print-panel').hidden){drawn=true;getPlateViewer().show(plan,measured.rows,sample);}
  }
  $('download-plan').addEventListener('click', () => { if (currentPlan && !currentPlan.blocked.length) saveFile(printGuide(currentPlan),'text/html','petal-plate-guide.html'); });
  const brief = () => printBrief({ plan: currentPlan, rows: selectedRows(), flowers: bundle.flowerCount, size: bundle.size ? sizeWords(bundle.size) : '' });
  $('save-brief').addEventListener('click', () => { if (currentPlan) saveFile(briefPage(brief()), 'text/html', 'petal-print-brief.html'); });
  $('copy-brief').addEventListener('click', async () => {
    if (!currentPlan) return;
    try { await navigator.clipboard.writeText(briefText(brief())); $('download-status').textContent = 'Brief copied. Paste it into a message.'; }
    catch { $('download-status').textContent = 'This browser didn’t allow copying. Save the brief instead.'; }
  });
  // The gift tag edits the digital card's own fields, so the card and the tag always say the same.
  const tagFields = ['to', 'message', 'from'], tagWords = () => Object.fromEntries(tagFields.map(k => [k, $(`tag-${k}`).value]));
  $('gift-tag').addEventListener('toggle', () => { if (!$('gift-tag').open) return; for (const k of tagFields) $(`tag-${k}`).value = $(`gift-${k}`).value; previewTag($('tag-preview'), tagWords()); });
  for (const k of tagFields) $(`tag-${k}`).addEventListener('input', () => { $(`gift-${k}`).value = $(`tag-${k}`).value; $(`gift-${k}`).dispatchEvent(new Event('input', { bubbles: true })); previewTag($('tag-preview'), tagWords()); });
  $('save-tag').addEventListener('click', async () => {
    try { saveFile(await tagPdf(tagWords()), 'application/pdf', 'petal-gift-tag.pdf'); $('tag-status').textContent = 'Saved as petal-gift-tag.pdf. Print it at 100%.'; }
    catch (error) { $('tag-status').textContent = error.message; }
  });
  // The LEGO-style assembly guide: its 3D renders load only when asked for.
  const assembly = $('download-assembly');
  assembly.addEventListener('click', async () => {
    const status = $('download-status'); assembly.disabled = true; status.textContent = 'Preparing the assembly guide…';
    try {
      const flowers = read(sessionStorage, 'petal:builder')?.flowers;
      if (!flowers?.length || !bundle.poses) throw new Error('Return to your bouquet and export it again to make its assembly guide.');
      const { assemblyGuidePdf } = await import('./assembly-guide.js');
      saveFile(await assemblyGuidePdf({ flowers, order, poses: bundle.poses }, text => { status.textContent = text; }), 'application/pdf', 'petal-assembly-guide.pdf');
      status.textContent = 'Assembly guide saved as petal-assembly-guide.pdf.';
    } catch (error) { status.textContent = `The assembly guide couldn’t be made. ${why(error)}`; }
    finally { assembly.disabled = false; }
  });
  $('download-kit').addEventListener('click', async () => {
    if (!currentPlan || currentPlan.blocked.length || building) return;
    building = true; update(); $('download-kit').disabled = true; $('download-status').textContent = '';
    const plan = currentPlan, rows = order.rows.filter(r => $('include-vase').checked || r.geometry.piece !== 'vase');
    try {
      saveFile(await make('Packing', 'api/build', { ...printOrder(), rows, print_plan: plan, ...(noPrinter() ? { brief: briefPage(brief()) } : {}) }), 'application/zip', 'petal-kit.zip');
      $('download-status').textContent = `Downloaded petal-kit.zip. ${noPrinter() ? 'Send it to whoever is printing your bouquet.' : 'Unzip it and open the parts in your slicer. Save the assembly guide for putting them together.'}`;
    } catch (error) { $('download-status').textContent = `Couldn’t make the kit. ${why(error)}`; }
    finally { track('Packing'); building = false; update(); }
  });
  flow=createExportFlow({order,onRoute:show,getPlan:()=>currentPlan,isBusy:()=>building,saveCard:rememberCard});
  update();flow.start();
  // Checking new parts takes a while, so it starts while someone is still choosing. If it fails, only the print kit says so.
  setTimeout(measure,400);
}
init();
