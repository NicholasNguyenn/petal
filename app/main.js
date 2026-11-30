import { createBuilderGuide } from './builder-guide.js';
import { rememberArrangement, readRequest, kit as peggedKit, builds as peggedBuilds, collisions as peggedCollisions, layout as peggedLayout, start, pinkRoses, naturalRoses, EXAMPLE, COLORS, SPECIES } from './model.js';
import { looseArrangement, looseKit, rememberLoose } from './settle.js';
import { canRound } from './dome.js';

import { DRAFT_KEY, normalizeBuilder, encodeBuilder, decodeBuilder } from './builder-state.js';

// Explicit preset URLs start a new design; ordinary visits and reloads restore local work.
const params=new URLSearchParams(location.search);
let exportDraft=null, draftError='';
try {
  if(params.get('resume')==='export') {
    const raw=sessionStorage.getItem('petal:builder');if(raw)exportDraft=normalizeBuilder(JSON.parse(raw));
  }
  if(!exportDraft && (params.get('resume')==='draft' || !['loose','roses','dome','earlier'].some(k=>params.has(k)))) {
    const raw=localStorage.getItem(DRAFT_KEY);if(raw)exportDraft=decodeBuilder(raw);
  }
} catch { draftError='The saved bouquet could not be restored. You can open a saved bouquet file or start again.'; }
let loose = exportDraft?.loose ?? new URLSearchParams(location.search).has('loose');
let rounded = exportDraft?.rounded ?? (loose && new URLSearchParams(location.search).has('dome'));
let earlier = exportDraft?.earlier ?? new URLSearchParams(location.search).has('earlier');
const kit = (f) => loose ? looseKit(f) : peggedKit(f);
const builds = (f) => loose ? looseKit(f).builds : peggedBuilds(f);
const collisions = (f) => loose ? looseArrangement(f).collisions : peggedCollisions(f);
const layout = (f) => loose ? looseArrangement(f).at : peggedLayout(f);
let settlingWorker = null, drawVersion = 0, settleTimer=null;
const previewCache = new Map();

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const CARD_COLORS = ['yellow', 'pink', 'cream'];
const THINK_MS = 550;  // scripted replies still show the arranging state the real AI will need

const rosePreset = new URLSearchParams(location.search).has('roses');
const roseCount = { 18: 18, 24: 24, 30: 30 }[new URLSearchParams(location.search).get('roses')] || 12;
let flowers = exportDraft?.flowers || (rosePreset ? pinkRoses(roseCount,{classic:earlier||!rounded}) : start());
let selected = null;
let said = exportDraft?.said || (rosePreset ? `${roseCount} roses in three pinks, with buds and open blooms` : EXAMPLE);
let changes = exportDraft?.changes || [];
let previousKit = new Map();
const history = [];
let garden = null, builderGuide = null;
const pendingPicks=new Map();

function outline(shape, width = 1) {
  const pts = [], lower = [];
  for (let i = 0; i <= 18; i++) {
    const u = i / 18;
    const s = shape === 'pointed' ? Math.pow(Math.sin(Math.PI * Math.pow(u, 0.86)), 0.78) : Math.pow(Math.sin(Math.PI * Math.pow(u, 1.55)), 0.58);
    const x = 2 + 34 * u, y = Math.min(11 * s * width * 0.82, 13);
    pts.push(`${x.toFixed(1)} ${(14 - y).toFixed(1)}`);
    lower.unshift(`${x.toFixed(1)} ${(14 + y).toFixed(1)}`);
  }
  return `M${pts.join('L')}L${lower.join('L')}Z`;
}

function silhouette(row) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 38 28');
  svg.setAttribute('aria-hidden', 'true');
  const shape = (d, fill) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', fill);
    p.setAttribute('stroke', '#17211d');
    p.setAttribute('stroke-width', '1');
    svg.appendChild(p);
  };
  const green = '#4d8f58';
  if (row.part === 'head') shape(outline(row.shape, row.width), COLORS[row.color]);
  else if (row.part === 'center') shape('M11 14a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z', COLORS.yellow);
  else if (row.part === 'sepals') shape('M10 14L20 9L30 14L20 19Z', green);
  else if (row.part === 'leaf' || row.part === 'foliage') shape('M2 14C12 3 26 5 36 14C26 23 12 25 2 14Z', green);
  else if (row.part === 'lavender' || row.part === 'sprig') shape('M4 14C8 8 12 8 16 10C20 7 26 7 29 10C32 9 35 11 36 14C35 17 32 19 29 18C26 21 20 21 16 18C12 20 8 20 4 14Z', COLORS[row.color]);
  else shape('M2 12.5H36V15.5H2Z', green);
  return svg;
}

function renderKit({ flag = true } = {}) {
  const { rows, total } = kit(flowers);
  const list = $('parts');
  list.replaceChildren();
  for (const r of rows) {
    const li = document.createElement('li');
    const before = previousKit.get(r.key);
    const changed = flag && before !== r.qty;
    li.className = `part${changed ? ' changed' : ''}`;
    const name = document.createElement('span');
    name.className = 'part-name';
    name.textContent = r.name;
    if (changed) {
      const tag = document.createElement('span');
      tag.className = 'part-flag';
      tag.textContent = before === undefined ? 'New' : 'Changed';
      name.append(tag);
    }
    const note = [r.part === 'head' || r.part === 'lavender' ? r.color : '', r.detail].filter(Boolean).join(', ');
    if (note) {
      const small = document.createElement('span');
      small.className = 'part-note';
      small.textContent = note;
      name.append(small);
    }
    const qty = document.createElement('span');
    qty.className = 'part-qty';
    const digits = document.createElement('span');
    digits.textContent = r.qty;
    if (changed) digits.className = 'roll';
    qty.append(digits);
    // A changed row stays lit until the person has noticed it.
    if (changed) {
      const seen = () => li.classList.remove('changed');
      li.addEventListener('pointerenter', seen, { once: true });
    }
    li.append(silhouette(r), name, qty);
    list.append(li);
  }
  previousKit = new Map(rows.map((r) => [r.key, r.qty]));
  $('total').textContent = total;
  const lines = flowers.length ? [`From "${said}"`] : ['Nothing in the bucket yet.'];
  if (flowers.length && changes.length) lines.push(`Then ${changes.length === 1 ? `"${changes[0]}"` : `${changes.length} changes, latest "${changes[changes.length - 1]}"`}`);
  $('said').replaceChildren(...lines.map((t) => Object.assign(document.createElement('p'), { textContent: t })));
  $('download').disabled = total === 0;
  const clash = collisions(flowers);
  $('clash').textContent = !flowers.length ? '' : loose
    ? `Slim stems in a vase: ${clash.length ? `${clash.length} ${clash.length === 1 ? 'contact remains' : 'contacts remain'}; deepest overlap ${clash[0].depth.toFixed(2)} mm.` : 'No predicted overlap.'} ${looseArrangement(flowers).fillers.length} filler ${looseArrangement(flowers).fillers.length === 1 ? 'stem fits' : 'stems fit'} between the blooms. ${rounded ? 'Rounded crown with outward stem bends.' : 'Heads face out on angled connectors.'} Try a small print to check fit and stability.`
    : clash.length
    ? `Collision check: ${clash.length} ${clash.length === 1 ? 'place where parts would' : 'places where parts would'} touch, the worst ${clash[0].depth.toFixed(1)} mm (${clash[0].a} and ${clash[0].b}). Try fewer or smaller flowers.`
    : 'Collision check: no two parts come within 1 mm, and nothing touches the bucket.';
}

function renderCards() {
  const list = $('cards');
  list.replaceChildren();
  const groups = new Map();
  for (const f of flowers) groups.set(`${f.species}|${f.color}`, [...(groups.get(`${f.species}|${f.color}`) || []), f]);
  [...groups.entries()].slice(0, 6).forEach(([, members], i) => {
    const f = members[0], s = SPECIES[f.species];
    const li = document.createElement('li');
    li.className = `card ${CARD_COLORS[i % 3]}`;
    li.style.setProperty('--tilt', `${[-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][i]}deg`);
    li.style.animationDelay = `${i * 45}ms`;
    const count = document.createElement('div');
    count.className = 'card-count';
    count.textContent = `${members.length} ${members.length === 1 ? f.species : s.plural}`;
    const color = document.createElement('span');
    color.className = 'card-color';
    color.textContent = f.color;
    const dots = document.createElement('div');
    dots.className = 'dots';
    members.forEach((m, n) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.dataset.fid = m.id;
      dot.style.setProperty('--bloom',COLORS[m.color]);
      dot.setAttribute('aria-pressed', m.id === selected);
      dot.setAttribute('aria-label', `Change just ${f.color} ${f.species} ${n + 1}`);
      dot.addEventListener('click', () => select(m.id === selected ? null : m.id));
      dots.append(dot);
    });
    li.append(count, color, dots);
    list.append(li);
  });
  $('empty').hidden = flowers.length > 0;
  $('drag').hidden = flowers.length === 0;
}

function select(id) {
  selected = id;
  garden?.select(id);
  document.querySelectorAll('.dot').forEach((d) => d.setAttribute('aria-pressed', Number(d.dataset.fid) === id));
  const f = flowers.find((x) => x.id === id);
  $('target').hidden = !f;
  $('target-name').textContent = f ? `Just this ${f.species}` : '';
  $('say').placeholder = f ? 'Say the change' : 'Describe a bouquet or a change';
  renderIdeas();
  if(f)builderGuide?.revealFineTune();
  if (f) $('say').focus({ preventScroll: true });
}

const IDEA_SETS = (f) => (f
  ? ['wider petals on this flower', `make this flower ${f.color === 'peach' ? 'yellow' : 'peach'}`, 'make this flower bigger', 'remove this flower']
  : flowers.length
    ? [`wider petals on the left ${flowers.find((x) => x.species !== 'lavender')?.species || 'flower'}`, 'add a tulip', `make the ${SPECIES[flowers[0].species].plural} peach`, 'two daisies and one tulip']
    : ['two daisies and one tulip', EXAMPLE]);

function renderIdeas() {
  const f = flowers.find((x) => x.id === selected);
  const box = $('ideas');
  box.replaceChildren();
  for (const idea of IDEA_SETS(f).slice(0, f ? 4 : 3)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'idea';
    b.textContent = idea;
    b.addEventListener('click', () => { $('say').value = idea; submit(); });
    box.append(b);
  }
}

function reply(message, kind = '') {
  const el = $('reply');
  el.hidden = false;
  $('drag').classList.add('answered');
  el.className = `reply ${kind}`;
  el.textContent = message;
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

function apply(next, message, text, fresh, mode={}) {
  const refit = next.length !== flowers.length;
  history.push({ flowers, said, changes, loose, rounded, earlier });
  loose=mode.loose??loose;rounded=mode.rounded??rounded;earlier=mode.earlier??earlier;
  flowers = next;
  if (fresh) { said = text; changes = []; } else changes = [...changes, text];
  if (!flowers.some((f) => f.id === selected)) selected = null;
  $('undo').disabled = false;
  draw({ refit });
  reply(message);
}

// The settling loader: petal k of 8 unfolds as progress passes k/8, with the solver's current phase.
const PHASES = { seed: 'Placing the stems', settle: 'Letting the stems settle', fill: "Tucking in baby's breath", finish: 'Final touches' };
$('bloom-petals').innerHTML = Array.from({ length: 8 }, (_, k) => `<path class="bloom-petal" style="--turn:${k * 45}deg" d="M0 -8C14 -18 14 -42 0 -54C-14 -42 -14 -18 0 -8Z"/>`).join('');
function bloom(progress, phase) {
  if (progress === null) { $('bloom').hidden = true; return; }
  $('bloom').hidden = false;
  [...$('bloom-petals').children].forEach((petal, k) => petal.style.setProperty('--open', Math.min(1, Math.max(0, progress * 8 - k)).toFixed(2)));
  $('bloom-phase').textContent = PHASES[phase] || PHASES.settle;
  $('bloom-pct').textContent = `${Math.round(progress * 100)}%`;
  $('bloom').setAttribute('aria-valuenow', Math.round(progress * 100));
  $('bloom').setAttribute('aria-valuetext', `${$('bloom-phase').textContent}, ${Math.round(progress * 100)}%`);
}

function draw({ refit = false, flag = true } = {}) {
  if (!loose || !canRound(flowers)) rounded = false;
  earlier=canRound(flowers)&&flowers.length===30&&flowers[0].stage==='bud';
  document.body.classList.toggle('rounded',rounded);
  (builderGuide || rounded ? $('palette') : stage).appendChild($('cards'));
  $('earlier-crown').hidden = !(rounded && flowers.length===30 && canRound(flowers));
  $('earlier-crown').textContent = earlier ? 'Show tighter bouquet' : 'Compare earlier';
  $('dome-mode').disabled = !canRound(flowers);
  $('dome-mode').setAttribute('aria-pressed', rounded);
  const url = new URL(location.href);
  if(earlier && flowers.length===30) url.searchParams.set('earlier','');else url.searchParams.delete('earlier');
  if (rounded) url.searchParams.set('dome',''); else url.searchParams.delete('dome');
  if(loose)url.searchParams.set('loose','');else url.searchParams.delete('loose');
  url.searchParams.delete('roses');url.searchParams.set('resume','draft');
  $('loose-mode').setAttribute('aria-pressed',loose);
  try{localStorage.setItem(DRAFT_KEY,encodeBuilder({flowers,said,changes,loose,rounded,earlier}));$('save-state').textContent='Saved on this device';}
  catch{$('save-state').textContent='Storage unavailable · use Save bouquet';}
  window.history.replaceState(null,'',url);
  renderCards();builderGuide?.refresh();
  for (const [id, count] of [['pink-roses', 12], ['full-roses', 18], ['wide-roses', 24], ['jar-roses', 30]]) $(id).setAttribute('aria-pressed', loose && flowers.length === count && flowers.every((f) => f.species === 'rose'));
  const version = ++drawVersion;
  settlingWorker?.terminate(); settlingWorker = null; clearTimeout(settleTimer); bloom(null);
  const ready = () => {
    if (version !== drawVersion) return;
    $('retry-preview').hidden=true;stage.setAttribute('aria-busy','false');
    renderKit({ flag }); select(selected);builderGuide?.refresh();
    if (garden) { garden.setMode(loose); garden.setFlowers(flowers, layout(flowers), { refit, fillers: loose ? looseArrangement(flowers).fillers : [], vase: loose ? looseArrangement(flowers).vase : undefined, arrivals:pendingPicks }); pendingPicks.clear(); }
  };
  const previewKey=JSON.stringify([loose,rounded,flowers]);
  if(previewCache.has(previewKey)){(loose?rememberLoose:rememberArrangement)(flowers,previewCache.get(previewKey));return ready();}
  $('download').disabled = true;
  $('clash').textContent=loose?'Settling the loose stems…':'Arranging the stems…';
  stage.setAttribute('aria-busy','true');bloom(0, 'seed');
  const failed=message=>{if(version!==drawVersion)return;for(const ticket of pendingPicks.values())ticket?.cancel();pendingPicks.clear();clearTimeout(settleTimer);settlingWorker?.terminate();settlingWorker=null;bloom(null);stage.setAttribute('aria-busy','false');$('clash').textContent=message;reply(message,'no');$('retry-preview').hidden=false;};
  settleTimer=setTimeout(()=>failed('This arrangement is taking too long. Try fewer flowers or retry the preview.'),60000);
  try{settlingWorker=new Worker(new URL(loose?'./settle-worker.js':'./arrange-worker.js',import.meta.url),{type:'module'});}
  catch{failed('Your browser could not start the preview worker. Reload the page or try another browser.');return;}
  settlingWorker.onmessage = ({ data }) => {
    if (version !== drawVersion) return;
    if (data.progress !== undefined) return bloom(data.progress, data.phase);
    settlingWorker.terminate(); settlingWorker = null; clearTimeout(settleTimer); bloom(null);
    if(data.error){failed(`Couldn’t arrange this bouquet: ${data.error}`);return;}
    if(previewCache.size>=8)previewCache.clear();
    previewCache.set(previewKey,data.result);
    (loose?rememberLoose:rememberArrangement)(flowers,data.result);ready();
  };
  settlingWorker.onerror=()=>failed('The preview could not load. Retry it or choose a smaller bouquet.');
  settlingWorker.postMessage({ flowers, rounded });
}

$('earlier-crown').addEventListener('click',()=>{
  const nextEarlier=!earlier;
  apply(pinkRoses(30,{classic:nextEarlier}),nextEarlier?'Earlier 30-rose crown.':'Tighter 30-rose bouquet.',nextEarlier?'Earlier crown':'Tighter bouquet',true,{loose:true,rounded:true,earlier:nextEarlier});
});
$('dome-mode').addEventListener('click', () => {
  history.push({flowers,said,changes,loose,rounded,earlier});$('undo').disabled=false;
  rounded = !rounded; loose = true;
  $('loose-mode').setAttribute('aria-pressed',true);
  const url = new URL(location.href); url.searchParams.set('loose','');
  window.history.replaceState(null,'',url);
  draw({refit:true,flag:false});
});
$('loose-mode').setAttribute('aria-pressed', loose);
$('loose-mode').addEventListener('click', () => {
  history.push({flowers,said,changes,loose,rounded,earlier});$('undo').disabled=false;
  loose = !loose;
  $('loose-mode').setAttribute('aria-pressed', loose);
  const url = new URL(location.href);
  if (loose) url.searchParams.set('loose', ''); else url.searchParams.delete('loose');
  window.history.replaceState(null, '', url);
  draw({ refit: true, flag: false });
});
for(const [id,count] of [['pink-roses',12],['full-roses',18],['wide-roses',24],['jar-roses',30]])$(id).addEventListener('click',()=>{
  apply(count===30?naturalRoses():pinkRoses(count),`${count} pink roses.`,`${count} roses in three pinks`,true,{loose:true,rounded:true,earlier:false});
  $('bouquet-tools').open=false;
});

let busy = false;
function submit() {
  if (busy) return;
  const input = $('say'), text = input.value.trim();
  if(!text){input.focus();return;}
  busy = true;
  $('send').disabled = true;
  $('send').textContent = 'Arranging';
  reply('Arranging your flowers', 'busy');
  setTimeout(() => {
    const result = readRequest(text, flowers, selected);
    busy = false;
    $('send').disabled = false;
    $('send').textContent = 'Change it';
    if (result.ok) {
      apply(result.flowers, result.message, text, result.fresh);
      input.value = '';
    } else {
      reply(result.message, 'no');
    }
  }, THINK_MS);
}

$('form').addEventListener('submit', (e) => { e.preventDefault(); submit(); });
$('target-clear').addEventListener('click', () => select(null));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && selected !== null) select(null); });
$('undo').addEventListener('click', () => {
  const last = history.pop();
  if (!last) return;
  flowers = last.flowers;
  said = last.said;
  changes = last.changes;loose=last.loose;rounded=last.rounded;earlier=last.earlier;
  if (!flowers.some((f) => f.id === selected)) selected = null;
  $('undo').disabled = history.length === 0;
  draw({ refit: true });
  reply('Undid the last change.');
});
$('retry-preview').addEventListener('click',()=>{$('reply').hidden=true;draw({refit:true,flag:false});});
$('save-bouquet').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([encodeBuilder({flowers,said,changes,loose,rounded,earlier})],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='petal-bouquet.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('open-bouquet').addEventListener('click',()=>$('bouquet-file').click());
$('bouquet-file').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>100000)throw new Error('Choose a bouquet file smaller than 100 KB.');
    const data=decodeBuilder(await file.text());apply(data.flowers,'Bouquet opened.',data.said,true,data);changes=data.changes;draw({flag:false});$('bouquet-tools').open=false;
  }catch(error){reply(error.name==='NotReadableError'?'The file could not be read. Select it again from a folder this browser can access.':error.message,'no');}finally{e.target.value='';}
});
$('start-over').addEventListener('click',()=>{apply(start(),'Started a new mixed bouquet.',EXAMPLE,true,{loose:false,rounded:false,earlier:false});$('bouquet-tools').open=false;});
// Export uses the same checked kit, with a return draft to preserve custom edits.
$('download').addEventListener('click', () => {
  try {
    const returnUrl = new URL(location.href); returnUrl.searchParams.set('resume', 'export');
    sessionStorage.setItem('petal:builder', JSON.stringify({ flowers, said, changes, loose, rounded, earlier }));
    const bundle = { order: { request: [said, ...changes].join(', then '), mode: loose ? 'loose' : 'pegged', rows: kit(flowers).rows, builds: builds(flowers), collisions: collisions(flowers) }, flowerCount: flowers.length, returnUrl: returnUrl.pathname + returnUrl.search };
    const placed=loose?looseArrangement(flowers):{at:layout(flowers)};
    bundle.poses={at:[...placed.at],fillers:placed.fillers||[],vase:placed.vase};
    try { bundle.preview = garden?.snapshot(); } catch { /* Export still works if a snapshot is unavailable. */ }
    try { sessionStorage.setItem('petal:export', JSON.stringify(bundle)); }
    catch { delete bundle.preview; sessionStorage.setItem('petal:export', JSON.stringify(bundle)); }
    location.assign('export.html');
  } catch { reply('This browser couldn’t keep the bouquet for export. Enable site storage, then try again.', 'no'); }
});

// The string ties the selected flower's card dot to its bloom.
function drawString() {
  const path = $('string'), casing = $('string-case'), tie = $('string-tie');
  const dot = selected !== null && document.querySelector(`.dot[data-fid="${selected}"]`);
  let to = dot && garden?.screenOf(selected);
  if (!to) { path.removeAttribute('d'); casing.removeAttribute('d'); tie.setAttribute('visibility', 'hidden'); return; }
  const a = dot.getBoundingClientRect(), box = stage.getBoundingClientRect();
  const x = a.left + a.width / 2 - box.left, y = a.top + a.height / 2 - box.top;
  // Tie on at the bloom's eye, so there's no doubt which flower it is; arch over or round the others.
  const tx = to.x, ty = to.y;
  const sideways = Math.abs(tx - x) > Math.abs(ty - y);
  const cx = sideways ? (x + tx) / 2 : Math.min(x, tx) - 70, cy = sideways ? Math.min(y, ty) - 90 : (y + ty) / 2;
  to = { x: tx, y: ty };
  const d = `M${x} ${y}Q${cx} ${cy} ${tx} ${ty}`;
  path.setAttribute('d', d);
  casing.setAttribute('d', d);
  tie.setAttribute('cx', to.x);
  tie.setAttribute('cy', to.y);
  tie.setAttribute('visibility', 'visible');
}

// Twelve-point market burst behind the piece count.
const burst = [];
for (let i = 0; i < 24; i++) {
  const r = i % 2 ? 37 : 50, a = (i / 24) * Math.PI * 2;
  burst.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`);
}
$('burst-shape').setAttribute('d', `M${burst.join('L')}Z`);

builderGuide=createBuilderGuide({snapshot:()=>({flowers,loose,rounded,earlier}),restored:!!exportDraft,onPick:(added,button)=>added.forEach(f=>pendingPicks.set(f.id,garden?.pickFlower(f,button)||null)),commit:(next,caption,mode)=>{selected=null;apply(next,caption,caption,false,mode);}});
renderIdeas();
draw({ flag: false });
if(draftError)reply(draftError,'no');

import('./garden.js').then(({ createGarden }) => {
  $('preview-loading').hidden=true;
  garden = createGarden(stage, { onPick: (id) => select(id === selected ? null : id), onFrame: drawString, onAssembly: active => {
    $('assembly').textContent = active ? 'Skip build' : 'Replay build';
    $('assembly').setAttribute('aria-label', active ? 'Skip to the finished bouquet' : 'Replay the printed pieces assembling');
  } });
  builderGuide.setStallRenderer(garden.previewFlower);
  $('assembly').disabled = false;
  $('assembly').addEventListener('click', () => stage.dataset.assembling === 'true' ? garden.finishAssembly() : garden.replayAssembly());
  draw({ refit: true, flag: false });
  document.querySelectorAll('[data-view]').forEach(button => {button.setAttribute('aria-pressed',button.dataset.view===(new URLSearchParams(location.search).get('view')||'front'));button.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed',b===button));
    garden.setView(button.dataset.view);
  });});
  // Keep the whole bouquet, crown to vase base, between the colour cards (a row over the crown in the rounded view)
  // and the message area, which grows with a reply or the selected-flower chip.
  const cards = document.querySelector('.cards'), ask = document.querySelector('.ask');
  const frame = () => {
    const box = stage.getBoundingClientRect();
    garden.setInsets(document.body.classList.contains('rounded') ? 76 : 52, stage.contains(ask) ? Math.max(0,box.bottom-ask.getBoundingClientRect().top) : 24);
  };
  const watch = new ResizeObserver(frame);
  [cards, ask, stage].forEach((el) => watch.observe(el));
}).catch(() => {
  $('preview-loading').hidden=true;
  const note = document.createElement('p');
  note.className = 'no3d';
  note.textContent = 'The 3D view couldn\'t load, so your kit list is still here. Check your connection and refresh to see the bouquet.';
  stage.append(note);
  $('drag').hidden = true;
  const retry=document.createElement('button');retry.type='button';retry.textContent='Reload 3D preview';retry.className='mode';retry.addEventListener('click',()=>location.reload());note.append(document.createElement('br'),retry);
});
