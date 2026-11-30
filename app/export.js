import { printGuide } from './print-guide.js';
import { downloadGift } from './portable-gift.js';
import { COLORS, GLAZES } from './model.js';
import { PRINTERS, palette, planPlates } from './print-planner.js';
import { encodeGift } from './gift-data.js';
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
  const order = bundle.order;
  $('export-content').hidden = false;
  try { const back = new URL(bundle.returnUrl, location.href); if (back.origin === location.origin) $('back-bouquet').href = back.pathname + back.search; } catch { /* Keep the builder link. */ }
  $('bouquet-caption').textContent = `${bundle.flowerCount} flowers, chosen by you. Your bouquet stays the same whichever path you take.`;
  let measured = null, measuring = null, currentPlan = null, building = false;
  const selectedRows = () => (measured?.rows || order.rows.map(r => ({ ...r, piece: r.geometry.piece }))).filter(r => $('include-vase').checked || r.piece !== 'vase');
  $('include-vase-label').hidden = !order.rows.some(r => r.geometry.piece === 'vase');

  function show(route) {
    for (const id of ['choose', 'digital-panel', 'print-panel']) $(id).hidden = id !== (route === 'digital' ? 'digital-panel' : route === 'print' ? 'print-panel' : 'choose');
    const url = new URL(location.href); if (route) url.searchParams.set('delivery', route); else url.searchParams.delete('delivery');
    history.replaceState(null, '', url);
    if (route === 'print') { update(); measure(); }
    window.scrollTo(0, 0);
    const title = $(route === 'digital' ? 'digital-title' : route === 'print' ? 'print-title' : 'choose-title');
    title.tabIndex = -1; title.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-route]').forEach(b => b.addEventListener('click', () => show(b.dataset.route)));
  document.querySelectorAll('[data-choose]').forEach(b => b.addEventListener('click', () => show('')));

  const draft = read(localStorage, 'petal:card-draft') || {};
  for (const key of ['to', 'from', 'message']) $(key === 'message' ? 'gift-message' : `gift-${key}`).value = typeof draft[key] === 'string' ? draft[key].slice(0, key === 'message' ? 400 : 60) : '';
  const selectedWrap=()=>normalizeWrap(document.querySelector('input[name="gift-wrap"]:checked')?.value);
  for(const input of document.querySelectorAll('input[name="gift-wrap"]'))input.checked=input.value===normalizeWrap(draft.wrap);
  for(const art of document.querySelectorAll('[data-wrap-art]'))art.innerHTML=wrapPreview(art.dataset.wrapArt);
  if (typeof bundle.preview === 'string' && bundle.preview.startsWith('data:image/png;base64,')) $('gift-image').src = bundle.preview;
  else $('gift-image').hidden = true;
  function previewCard() {
    const to=$('gift-to').value.trim(), message=$('gift-message').value.trim(), from=$('gift-from').value.trim();
    $('preview-to').textContent = to ? `FOR ${to}` : '';
    $('preview-message').textContent = message;
    $('preview-from').textContent = from ? `— ${from}` : '';
    for (const id of ['preview-to','preview-message','preview-from']) $(id).hidden = !$(id).textContent;
    $('preview-message').parentElement.hidden = !to && !message && !from;
  }
  let draftTimer;
  $('card-form').addEventListener('input',()=>{previewCard();clearTimeout(draftTimer);draftTimer=setTimeout(()=>rememberCard(),300);});previewCard();
  $('card-form').addEventListener('submit', e => {
    e.preventDefault();
    try {
      localStorage.setItem('petal:card-draft', JSON.stringify({ to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() }));
      $('gift-status').textContent = 'Draft saved on this device. Nothing has been sent.';
    } catch { $('gift-status').textContent = 'This browser couldn’t save the draft. Keep this page open to retain your note.'; }
  });

  async function giftLink() {
    const builder = read(sessionStorage, 'petal:builder');
    if (!Array.isArray(builder?.flowers) || !builder.flowers.length) throw new Error('Return to your bouquet and export it again to prepare its 3D surprise.');
    const data = { v: 1, flowers: builder.flowers, loose: builder.loose, rounded: builder.rounded, to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() };
    const url = new URL('receive.html', location.href); url.hash = await encodeGift(data);
    return url;
  }
  if(['localhost','127.0.0.1','[::1]'].includes(location.hostname))$('copy-gift-link').textContent='Copy local preview link';
  const rememberCard = () => { try { localStorage.setItem('petal:card-draft', JSON.stringify({ to: $('gift-to').value, from: $('gift-from').value, message: $('gift-message').value, wrap: selectedWrap() })); } catch { /* The link itself carries the note. */ } };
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
      const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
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
    update(); rememberPrinter();
  });
  for (const id of ['bed-width', 'bed-depth', 'bed-height', 'color-mode', 'color-slots', 'include-vase']) $(id).addEventListener('input', () => { update(); rememberPrinter(); });

  async function measure() {
    if (measured || measuring) return;
    $('retry-measure').hidden = true;
    measuring=(async()=>{
      const health=await fetch('api/status',{signal:AbortSignal.timeout(10000)});
      if(health.ok){const status=await health.json();if(!status.print_available)throw new Error(status.message);}
      return fetch('api/measure',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(order),signal:AbortSignal.timeout(300000)});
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

  function update() {
    currentPlan = null;
    $('download-kit').disabled = true; $('download-plan').disabled = true;
    const selected = PRINTERS.find(p => p.id === $('printer').value), s = printerSettings();
    $('dimensions').disabled = !selected || building;
    for (const id of ['printer', 'color-mode', 'color-slots', 'include-vase']) $(id).disabled = building;
    $('printer-source').replaceChildren();
    if (selected?.source) {
      const a = node('a', 'Manufacturer dimensions ↗'); a.href = selected.source; a.target = '_blank'; a.rel = 'noopener';
      $('printer-source').append(a, ' · You can edit these to match your usable build volume.');
    } else $('printer-source').textContent = selected ? 'Use your printer’s usable X, Y and Z dimensions.' : 'Pick a model or enter your own dimensions.';
    $('slots-label').hidden = !s.automatic;
    $('color-explanation').textContent = s.automatic ? 'Choose this only if a compatible feeder or toolchanger is fitted. More colors can share a plate; color changes can add time and waste.' : 'No multicolor upgrade needed. Every piece is a single color; change spools between plates, then assemble.';
    const rows = selectedRows(), colors = palette(rows);
    $('print-colors').replaceChildren();
    for (const c of colors) {
      const li = node('li'), swatch = node('span', undefined, 'swatch'); swatch.style.background = colorHex(c.color);
      const description = node('div'); description.append(node('strong', c.color), node('small', c.uses.join(' · ')));
      li.append(swatch, description, node('span', `${c.qty} ${c.qty===1?'piece':'pieces'}`, 'qty')); $('print-colors').append(li);
    }
    $('palette-caption').textContent = `${colors.length} colors to match this bouquet. The two fit-test pieces can use any one of them.`;
    $('color-count').textContent = colors.length;
    $('piece-count').textContent = rows.reduce((n, r) => n + r.qty, measured ? 0 : 2);
    $('plate-count').textContent = '—'; $('plates').replaceChildren(); $('blocked').hidden = true; $('blocked').replaceChildren(); $('plan-assumptions').hidden = true;
    $('plan-status').textContent = !selected ? 'Choose your printer to see the plate estimate.' : measuring ? 'Measuring the printed pieces. New designs can take a few seconds per unique part.' : !measured ? 'Part measurements are needed before the plate estimate is ready.' : '';
    $('plan-summary')?.setAttribute('aria-busy', String(!!measuring));
    if (!selected || !measured) return;
    try { currentPlan = planPlates(rows, s); }
    catch (error) { $('plan-status').textContent = error.message; return; }
    $('plate-count').textContent = currentPlan.blocked.length ? `${currentPlan.plates.length}+` : currentPlan.plates.length;
    $('plan-status').textContent = currentPlan.blocked.length ? 'This count covers the parts that fit. Resolve the items below before downloading this printer’s kit.' : `${currentPlan.plates.length} estimated plates, including a separate joint test${rows.some(r => r.piece === 'vase') ? ' and vase' : ''}. Confirm the layout in your slicer.`;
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

  function renderPlates(plan) {
    const svgNode = (tag, attrs) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [key, value] of Object.entries(attrs)) n.setAttribute(key, value); return n; };
    for (const plate of plan.plates) {
      const card = node('article', undefined, 'plate-card');
      card.append(node('h3', `Plate ${plate.number} · ${plate.kind === 'fit' ? 'Joint test first' : plate.kind === 'vase' ? 'Vase only' : 'Bouquet pieces'}`), node('p', `${plate.parts.length} ${plate.parts.length===1?'piece':'pieces'} · ${plate.colors.join(', ')}${plate.singleColor ? ' · no tower' : ''}`));
      const svg = svgNode('svg', { viewBox: `0 0 ${plan.printer.width} ${plan.printer.depth}`, role: 'img', 'aria-label': `Plate ${plate.number}, ${plate.parts.length} parts arranged on a ${plan.printer.width} by ${plan.printer.depth} millimeter plate` });
      if (plate.tower) { const r = svgNode('rect', { x: plate.tower.x, y: plate.tower.y, width: plate.tower.w, height: plate.tower.h, class: 'tower' }); const title = svgNode('title', {}); title.textContent = 'Reserved color-change tower area'; r.append(title); svg.append(r); }
      for (const p of plate.parts) { const r = svgNode('rect', { x: p.x, y: p.y, width: p.width, height: p.depth, rx: Math.min(3, p.width / 4), fill: colorHex(p.color), stroke: '#214532', 'stroke-width': '.5' }); const title = svgNode('title', {}); title.textContent = `${p.name}, ${p.color}, copy ${p.copy}`; r.append(title); svg.append(r); }
      card.append(svg);
      const details = node('details'), summary = node('summary', 'Parts on this plate'); details.append(summary);
      const counts = new Map(); for (const p of plate.parts) { const key = `${p.name} · ${p.color}`; counts.set(key, (counts.get(key) || 0) + 1); }
      for (const [name, count] of counts) details.append(node('p', `${count} × ${name}`));
      card.append(details); $('plates').append(card);
    }
  }
  $('download-plan').addEventListener('click', () => { if (currentPlan && !currentPlan.blocked.length) saveFile(printGuide(currentPlan),'text/html','petal-plate-guide.html'); });
  $('download-kit').addEventListener('click', async () => {
    if (!currentPlan || currentPlan.blocked.length || building) return;
    building = true; update(); $('download-kit').disabled = true; $('download-status').textContent = 'Checking the meshes and preparing your kit…';
    const plan = currentPlan, rows = order.rows.filter(r => $('include-vase').checked || r.geometry.piece !== 'vase');
    try {
      const response = await fetch('api/build', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...order, rows, print_plan: plan }),signal:AbortSignal.timeout(300000) });
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || `The server answered ${response.status}.`);
      saveFile(await response.blob(), 'application/zip', 'petal-kit.zip');
      $('download-status').textContent = 'Downloaded: checked STLs, parts list and plate guide. Open the STLs in your slicer to make the printer-specific print files.';
    } catch (error) { $('download-status').textContent = `Couldn’t make the kit: ${error.message}`; }
    finally { building = false; update(); }
  });
  update();
  const route = new URLSearchParams(location.search).get('delivery');
  show(route === 'digital' || route === 'print' ? route : '');
}
init();
