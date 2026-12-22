import {needsLooseKit} from './builder-state.js';
import { createExportFlow } from './export-flow.js';
import { createPlateViewer } from './plate-viewer.js';
import { printGuide } from './print-guide.js';
import { downloadGift } from './portable-gift.js';
import { COLORS, GLAZES } from './model.js';
import { PRINTERS, palette, planPlates } from './print-planner.js';
import { encodeGift } from './gift-data.js';
import { GIFT_HOME } from './gift-home.js';
import { packLayout } from './settle.js';
import { canRound } from './dome.js';
import { normalizeWrap, wrapPreview } from './wraps.js';

const $ = id => document.getElementById(id);
const read = (storage, key) => { try { return JSON.parse(storage.getItem(key)); } catch { return null; } };
const node = (tag, text, className) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (className) n.className = className; return n; };
const colorHex = color => COLORS[color] || GLAZES[color] || ({ green: '#245b3d', 'dark green': '#173c2c', silver: '#9da9a8' })[color] || '#a8b8a2';
const saveFile = (content, type, filename) => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = node('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

function init() {
  const bundle = read(sessionStorage, 'petal:export');
  if (!bundle?.order?.rows?.length) { $('no-bouquet').hidden = false; return; }
  if(needsLooseKit(bundle.order)){
    if(read(sessionStorage,'petal:builder')?.flowers?.length)location.replace('./?resume=export&builderStep=arrangement');
    else{$('no-bouquet').querySelector('h1').textContent='Reopen your bouquet.';$('no-bouquet').querySelector('p').textContent='Open your saved bouquet to prepare its loose stems for printing.';$('no-bouquet').hidden=false;}
    return;
  }
  const order = bundle.order;
  let measured = null, measuring = null, currentPlan = null, building = false, flow;
  let plateViewer;
  const getPlateViewer=()=>plateViewer ||= createPlateViewer($('plates'),colorHex);
  const modelPlate=()=>{if(!$('print-panel').hidden)getPlateViewer().sample();};
  const calibration=read(localStorage,'petal:fit')||{};
  if([.1,.2,.3,.4,.5].includes(calibration.rib))$('joint-fit').value=calibration.rib;
  $('test-filament').value=typeof calibration.filament==='string'?calibration.filament:'';
  const vaseRow=order.rows.find(r=>r.geometry.piece==='vase');
  $('vase-calibration').hidden=!vaseRow;
  // The joint fit test (coupon and test peg) is opt-in: the box starts unticked on every visit and isn't remembered.
  const fitSettings=()=>({fitTest:$('include-fit-test').checked,rib:Number($('joint-fit').value),filament:$('test-filament').value, tested:$('joint-tested').checked, printer:$('printer').value, neckMeasured: vaseRow && Number($('neck-measured').value)>=1 && Number($('neck-measured').value)<=200 ? Number($('neck-measured').value) : null});
  const printOrder=()=>({...order,calibration:fitSettings()});
  function fitStatus(){
    if(currentPlan)currentPlan.calibration=fitSettings();
    $('calibration-status').textContent=$('joint-tested').checked?'Hand-fit recorded for this session. Retest when changing filament or slicer settings.':'Physical fit hasn’t been tested yet.';
    const expected=vaseRow?(vaseRow.geometry.profile.at(-1)[0]-vaseRow.geometry.wall)*2:0;
    const actual=Number($('neck-measured').value);
    $('neck-result').textContent=!expected?'':!actual?`Designed inner diameter: ${expected.toFixed(1)} mm.`:`Designed ${expected.toFixed(1)} mm · measured ${actual.toFixed(1)} mm. ${actual<expected-.5?'Opening is too tight. Check extrusion flow and horizontal expansion in your slicer; print the sleeve again.':Math.abs(actual-expected)>.5?'Check extrusion and dimensions, then retest the sleeve.':'Close to the designed opening. Still test a few assembled stems and check the full vase with dry ballast.'}`;
  }
  for(const id of ['joint-fit','test-filament','joint-tested','neck-measured'])$(id).addEventListener('input',()=>{
    if(id!=='joint-tested')$('joint-tested').checked=false;
    try{localStorage.setItem('petal:fit',JSON.stringify(fitSettings()));}catch{}
    fitStatus();
    if(id==='joint-fit'){measured=null;measure();}
  });
  fitStatus();
  const kitNote=()=>{const fit=$('include-fit-test').checked;document.querySelector('.kit-note').textContent=(vaseRow?`The kit holds STLs and a parts list for your slicer. ${fit?'Print the joint test first, and the vase alone':'Print the vase alone'} with spiral-vase settings.`:`${fit?'Print the joint test first. ':''}Assemble the stems bottom-up, then arrange the loose flowers by hand.`)+(fit?' Physical fit still needs a small test print.':' It has no joint fit test unless you add one under Your build plates.');};
  $('include-fit-test').addEventListener('input',()=>{kitNote();measured=null;measure();update();});
  kitNote();
  $('download-calibration').addEventListener('click',async()=>{
    const button=$('download-calibration');button.disabled=true;$('calibration-status').textContent='Checking the small test parts…';
    try{
      const response=await fetch('api/calibration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(printOrder()),signal:AbortSignal.timeout(300000)});
      if(!response.ok)throw new Error((await response.json()).error||'Could not build the test kit.');
      saveFile(await response.blob(),'application/zip','petal-calibration.zip');
      $('calibration-status').textContent='Downloaded the coupon, peg, short stem'+(vaseRow?' and vase-neck sleeve':'')+'. Print and test these before the full kit.';
    }catch(error){$('calibration-status').textContent=error.message;}finally{button.disabled=false;}
  });
  $('export-content').hidden = false;
  try { const back = new URL(bundle.returnUrl, location.href); if (back.origin === location.origin) $('back-bouquet').href = back.pathname + back.search; } catch { /* Keep the builder link. */ }
  $('bouquet-caption').textContent = `${bundle.flowerCount} ${bundle.flowerCount === 1 ? 'flower' : 'flowers'}, arranged exactly as you left them, either way.`;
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
  document.querySelectorAll('[data-choose]').forEach(b => b.addEventListener('click', () => flow.open('')));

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
    $('preview-to').textContent = to ? `For ${to}` : '';
    $('preview-message').textContent = message;
    $('preview-from').textContent = from ? `— ${from}` : '';
    for (const id of ['preview-to','preview-message','preview-from']) $(id).hidden = !$(id).textContent;
    $('preview-message').parentElement.hidden = !to && !message && !from;
  }
  let draftTimer;
  $('card-form').addEventListener('input',()=>{previewCard();clearTimeout(draftTimer);draftTimer=setTimeout(()=>rememberCard(),300);});previewCard();
  $('card-form').addEventListener('submit',e=>{e.preventDefault();rememberCard();flow.next();});
  async function giftLink() {
    const builder = read(sessionStorage, 'petal:builder');
    if (!Array.isArray(builder?.flowers) || !builder.flowers.length) throw new Error('Return to your bouquet and export it again to prepare its 3D surprise.');
    const data = { v: 1, flowers: builder.flowers, loose: builder.loose, rounded: builder.rounded, to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap(), stems: senderLayout(builder) };
    const url = new URL('receive.html', GIFT_HOME || location.href); url.hash = await encodeGift(data);
    return url;
  }
  // The arrangement on the sender's screen, so the card shows the same one (a loose vase bouquet, short or tall;
  // the rose-set crowns and pegged bouquets arrange the same everywhere, and a hand-tied one goes as the flowers).
  function senderLayout(builder) {
    const poses = bundle?.poses;
    if (!builder.loose || (builder.rounded && canRound(builder.flowers)) || !poses || poses.handTied || !Array.isArray(poses.at)) return undefined;
    const at = new Map(poses.at);
    return builder.flowers.every(f => at.has(f.id)) ? packLayout(builder.flowers, { at, fillers: poses.fillers || [] }) : undefined;
  }
  const localLinks = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(GIFT_HOME || location.href).hostname);
  if (localLinks) $('copy-gift-link').textContent = 'Copy local preview link';
  // Phones and some desktops can hand the link straight to a messaging app.
  $('share-gift-link').hidden = localLinks || !navigator.share;
  $('share-gift-link').addEventListener('click', async () => {
    try { const url = await giftLink(); rememberCard(); await navigator.share({ title: 'A card for you', text: 'I made you a bouquet.', url: url.href }); $('gift-status').textContent = 'Gift link shared.'; }
    catch (error) { if (error.name !== 'AbortError') $('gift-status').textContent = error.message; }
  });
  const rememberCard = () => { try { localStorage.setItem('petal:card-draft', JSON.stringify({ to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() })); } catch { /* The link itself carries the note. */ } };
  // On the wrapping and review steps the card stage plays the real gift page in a frame, so the sender sees what
  // the recipient will: the envelope, the pop-up card and the chosen paper. It reloads when the paper changes.
  const reveal = Object.assign(document.createElement('iframe'), { id: 'reveal-preview', title: 'Your card as it will open' });
  reveal.hidden = true; document.querySelector('#digital-panel .view-stage').append(reveal);
  let revealKey = '', revealTimer = 0;
  async function syncReveal() {
    const step = new URLSearchParams(location.search).get('step'), on = !$('digital-panel').hidden && ['wrapping', 'review'].includes(step);
    document.querySelector('#digital-panel .gift-preview').hidden = on; reveal.hidden = !on;
    if (!on) return;
    try {
      const url = new URL('receive.html', location.href); url.hash = (await giftLink()).hash; url.searchParams.set('preview', '1'); url.searchParams.set('embed', '1');
      if (url.href !== revealKey) { revealKey = url.href; reveal.src = url.href; }
    } catch { reveal.hidden = true; document.querySelector('#digital-panel .gift-preview').hidden = false; }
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
  $('download-gift').addEventListener('click',async()=>{
    $('download-gift').disabled=true;$('gift-status').textContent='Preparing the card file…';
    try{const url=await giftLink();rememberCard();await downloadGift(url.hash.slice(1),bundle.poses);$('gift-status').textContent='Gift file downloaded. Send petal-gift.html as an attachment; it opens in a browser without Petal running.';}
    catch(error){$('gift-status').textContent=error.message;}finally{$('download-gift').disabled=false;}
  });
  $('copy-gift-link').addEventListener('click', async () => {
    try {
      const url = await giftLink(); rememberCard();
      const local = localLinks;
      $('gift-link-label').hidden = false; $('gift-link').value = url.href;
      try { await navigator.clipboard.writeText(url.href); $('gift-status').textContent = local ? 'Local preview link copied. To send this gift now, download the gift file instead.' : 'Gift link copied. Anyone with the link can open this card.'; }
      catch { $('gift-link').focus(); $('gift-link').select(); $('gift-status').textContent = local ? 'This link works on this computer only. Download the gift file to send it to someone.' : 'Copy the selected link to share your card.'; }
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
  }
  function printerSettings() {
    return { width: Number($('bed-width').value), depth: Number($('bed-depth').value), height: Number($('bed-height').value), automatic: $('color-mode').value === 'automatic', slots: Number($('color-slots').value) };
  }
  function rememberPrinter() {
    const s = printerSettings();
    try { localStorage.setItem('petal:printer', JSON.stringify({ id: $('printer').value, size: [s.width, s.depth, s.height], automatic: s.automatic, slots: s.slots, includeVase: $('include-vase').checked })); } catch { /* Optional preference storage. */ }
  }
  $('printer').addEventListener('change', () => {
    const printer = PRINTERS.find(p => p.id === $('printer').value);
    if (printer) ['bed-width', 'bed-depth', 'bed-height'].forEach((id, i) => { $(id).value = printer.size[i]; });
    $('joint-tested').checked=false;$('neck-measured').value='';fitStatus();
    update(); rememberPrinter();
  });
  for (const id of ['bed-width', 'bed-depth', 'bed-height', 'color-mode', 'color-slots', 'include-vase']) $(id).addEventListener('input', () => { $('joint-tested').checked=false;fitStatus();update();rememberPrinter(); });

  async function measure() {
    if (measured || measuring) return;
    $('retry-measure').hidden = true;
    measuring=(async()=>{
      const health=await fetch('api/status',{signal:AbortSignal.timeout(10000)});
      if(health.ok){const status=await health.json();if(!status.print_available)throw new Error(status.message);}
      return fetch('api/measure',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(printOrder()),signal:AbortSignal.timeout(300000)});
    })();
    update();
    try {
      const response = await measuring;
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || `The server answered ${response.status}.`);
      measured = await response.json();
    } catch (error) {
      $('download-status').textContent = `Couldn’t measure the print parts: ${error.message}. Check that the local server is running, then try again.`;
      $('retry-measure').hidden = false;
    } finally { measuring = null; update(); }
  }
  $('retry-measure').addEventListener('click', () => { $('download-status').textContent = ''; measure(); });

  function update(){updatePlan();flow?.refresh();}
  function updatePlan() {
    currentPlan = null;
    $('download-kit').disabled = true; $('download-plan').disabled = true;
    const selected = PRINTERS.find(p => p.id === $('printer').value), s = printerSettings();
    $('dimensions').disabled = !selected || building;
    for (const id of ['printer', 'color-mode', 'color-slots', 'include-vase','include-fit-test','joint-fit','test-filament','joint-tested','neck-measured','download-calibration']) $(id).disabled = building || ((id==='joint-fit'||id==='include-fit-test') && !!measuring);
    $('printer-source').replaceChildren();
    if (selected?.source) {
      const a = node('a', 'Manufacturer’s dimensions'); a.href = selected.source; a.target = '_blank'; a.rel = 'noopener';
      $('printer-source').append(a, ' · You can edit these to match your usable build volume.');
    } else $('printer-source').textContent = selected ? 'Use your printer’s usable X, Y and Z dimensions.' : 'Pick a model or enter your own dimensions.';
    $('slots-label').hidden = !s.automatic;
    $('color-explanation').textContent = s.automatic ? 'For a printer with a feeder or toolchanger. Each plate can share your loaded colors.' : 'Each piece uses one color. Change spools between plates, then assemble.';
    const rows = selectedRows(), colors = palette(rows);
    $('print-colors').replaceChildren();
    for (const c of colors) {
      const li = node('li'), swatch = node('span', undefined, 'swatch'); swatch.style.background = colorHex(c.color);
      const description = node('div'); description.append(node('strong', c.color), node('small', c.uses.join(' · ')));
      li.append(swatch, description, node('span', `${c.qty} ${c.qty===1?'piece':'pieces'}`, 'qty')); $('print-colors').append(li);
    }
    $('palette-caption').textContent = `${colors.length} filament colors in this bouquet.`;
    $('color-count').textContent = colors.length;
    $('piece-count').textContent = rows.reduce((n, r) => n + r.qty, measured ? 0 : 2);
    $('plate-count').textContent = '—'; $('blocked').hidden = true; $('blocked').replaceChildren(); $('plan-assumptions').hidden = true;
    $('plan-status').textContent = !selected ? 'Choose your printer to see the plate estimate.' : measuring ? 'Measuring the printed pieces. New designs can take a few seconds per unique part.' : !measured ? 'Part measurements are needed before the plate estimate is ready.' : '';
    $('plan-summary')?.setAttribute('aria-busy', String(!!measuring));
    if (!selected || !measured) {
      if(measured){try{renderPlates(planPlates(rows,{width:256,depth:256,height:300}),true);}catch{modelPlate();}}
      else modelPlate();
      return;
    }
    try { currentPlan = planPlates(rows, s); }
    catch (error) { $('plan-status').textContent = error.message;modelPlate();return; }
    $('plate-count').textContent = currentPlan.blocked.length ? `${currentPlan.plates.length}+` : currentPlan.plates.length;
    $('plan-status').textContent = currentPlan.blocked.length ? 'This count covers the parts that fit. Resolve the items below before downloading this printer’s kit.' : `${currentPlan.plates.length} estimated plates${(apart => apart.length ? `, including a separate ${apart.join(' and ')}` : '')([rows.some(r => r.fit_test) && 'joint test', rows.some(r => r.piece === 'vase') && 'vase'].filter(Boolean))}. Confirm the layout in your slicer.`;
    $('plan-assumptions').hidden = false;
    if (currentPlan.blocked.length) {
      $('blocked').hidden = false; $('blocked').replaceChildren(node('strong', 'A few parts need more room.'));
      const problems = new Map(); for (const p of currentPlan.blocked) { if (!problems.has(p.file)) problems.set(p.file, { ...p, qty: 0 }); problems.get(p.file).qty++; }
      const list = node('ul'); for (const p of [...problems.values()].slice(0, 6)) list.append(node('li', `${p.name} × ${p.qty}: ${p.reason}`));
      $('blocked').append(list, node('p', 'Try a larger build volume. If only the vase is too tall, untick “Print the vase too” and use one you already own. Keep the parts at their original scale so the joints fit.'));
    }
    renderPlates(currentPlan);
    $('download-kit').disabled = building || currentPlan.blocked.length > 0;
    $('download-plan').disabled = currentPlan.blocked.length > 0;
  }

  function renderPlates(plan,sample=false) {
    plan.calibration=fitSettings();
    if(!$('print-panel').hidden)getPlateViewer().show(plan,measured.rows,sample);
  }
  $('download-plan').addEventListener('click', () => { if (currentPlan && !currentPlan.blocked.length) saveFile(printGuide(currentPlan),'text/html','petal-plate-guide.html'); });
  // The LEGO-style assembly guide: its 3D renders load only when asked for.
  const assembly = node('button', 'Save assembly guide (PDF)', 'button outline'); assembly.type = 'button'; assembly.id = 'download-assembly'; $('download-plan').after(assembly);
  assembly.addEventListener('click', async () => {
    const status = $('download-status'); assembly.disabled = true; status.textContent = 'Preparing the assembly guide…';
    try {
      const flowers = read(sessionStorage, 'petal:builder')?.flowers;
      if (!flowers?.length || !bundle.poses) throw new Error('Return to your bouquet and export it again to make its assembly guide.');
      const { assemblyGuidePdf } = await import('./assembly-guide.js');
      saveFile(await assemblyGuidePdf({ flowers, order, poses: bundle.poses }, text => { status.textContent = text; }), 'application/pdf', 'petal-assembly-guide.pdf');
      status.textContent = 'Assembly guide saved as petal-assembly-guide.pdf.';
    } catch (error) { status.textContent = error.message; }
    finally { assembly.disabled = false; }
  });
  $('download-kit').addEventListener('click', async () => {
    if (!currentPlan || currentPlan.blocked.length || building) return;
    building = true; update(); $('download-kit').disabled = true; $('download-status').textContent = 'Checking the meshes and preparing your kit…';
    const plan = currentPlan, rows = order.rows.filter(r => $('include-vase').checked || r.geometry.piece !== 'vase');
    try {
      const response = await fetch('api/build', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...printOrder(), rows, print_plan: plan }),signal:AbortSignal.timeout(300000) });
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || `The server answered ${response.status}.`);
      saveFile(await response.blob(), 'application/zip', 'petal-kit.zip');
      $('download-status').textContent = 'Downloaded: checked STLs, parts list and plate guide. Open the STLs in your slicer to make the printer-specific print files.';
    } catch (error) { $('download-status').textContent = `Couldn’t make the kit: ${error.message}`; }
    finally { building = false; update(); }
  });
  flow=createExportFlow({order,onRoute:show,getPlan:()=>currentPlan,isBusy:()=>building,saveCard:rememberCard});
  update();flow.start();
}
init();
