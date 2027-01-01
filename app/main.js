import { createBuilderGuide, supportsCrown, crownFlowers } from './builder-guide.js';
import { readRequest, start, pinkRoses, naturalRoses, EXAMPLE, COLORS, SPECIES, LIMITS, STAGES, STAGE_NAME, vaseFor } from './model.js';
import { looseArrangement, looseKit, rememberLoose, withSprigs, bouquetSize } from './settle.js';
import { handTieArrangement } from './hand-tie.js';
import { loadLayout, saveLayout } from './layout-cache.js';
import { canRound, roundedArrangement, canStandTall, tallVase } from './dome.js';
import { READY_MADE, readyMade, shapeOf, storedLayout } from './ready-made.js';
import { OCCASIONS } from './occasions.js';

import { decodeGift } from './gift-data.js';
import { DRAFT_KEY, normalizeBuilder, encodeBuilder, decodeBuilder, normalizePresentation, presentationKit, styledVase } from './builder-state.js';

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
// "Make this bouquet" on a gift opens its flowers here (?design=1#packet). The visitor's own bouquet is one Undo away, for as
// long as this tab is open, and its saved draft is left alone until they change the one they were sent.
let ownDraft=null, designNote='', untouchedDesign=false;
const KEPT='petal:own-draft', alike=(a,b)=>!!a&&!!b&&encodeBuilder({...a,said:'',changes:[]})===encodeBuilder({...b,said:'',changes:[]});
if(params.has('design')) {
  const packet=location.hash;window.history.replaceState(null,'',location.pathname);
  try {
    const sent=await decodeGift(packet), design=normalizeBuilder({...sent,said:'a bouquet you were sent'});
    if(exportDraft?.flowers.length&&!alike(exportDraft,design)) {
      ownDraft=exportDraft;untouchedDesign=true;
      try{sessionStorage.setItem(KEPT,encodeBuilder(ownDraft));}catch{/* Undo still works until the page is left. */}
    }
    exportDraft=design;draftError='';designNote=`Here’s the bouquet you were sent.${ownDraft?' Undo brings back your own.':' Change anything you like.'}`;
  } catch { designNote='That bouquet link is incomplete, so it couldn’t be opened. Ask for the full link.'; }
} else try {
  const kept=sessionStorage.getItem(KEPT);if(kept)ownDraft=decodeBuilder(kept);
  if(!exportDraft||alike(ownDraft,exportDraft)){ownDraft=null;sessionStorage.removeItem(KEPT);}
} catch { /* Nothing was kept. */ }
const loose = true;
let presentation=normalizePresentation(params.get('presentation')||exportDraft?.presentation);
// A first visit (nothing saved, no preset link) opens the 30-rose crown: a stored, pre-solved layout, so the
// opening preview needs no live settling. "New mixed bouquet" still starts the mixed example.
const firstRoses = !exportDraft && !params.has('roses');
let rounded = exportDraft?.rounded ?? (loose && (params.has('dome') || firstRoses));
let earlier = exportDraft?.earlier ?? new URLSearchParams(location.search).has('earlier');
let vaseStyle = exportDraft?.vase || {};
let filler = exportDraft?.filler || 'some';   // baby's breath: none, some or more
// The arrangement with the chosen vase finish applied, so the preview and the printed vase row both show it.
// The styled vase is reused while the arrangement and style are unchanged, so the 3D view doesn't rebuild it.
const styledVases = new WeakMap();
const arranged = f => {
  const base = withSprigs(looseArrangement(f), filler), a = presentation==='bouquet' ? handTieArrangement(f,base) : base, style = JSON.stringify(vaseStyle);
  let kept = styledVases.get(a);
  if (kept?.style !== style) { kept = { style, vase: styledVase(a.vase || vaseFor(f), vaseStyle) }; styledVases.set(a, kept); }
  return { ...a, vase: kept.vase };
};
// The vase as it will look, without settling: the crown's own vase or the one sized for these flowers.
const designedVase = () => (rounded ? (canRound(flowers) ? roundedArrangement(flowers).vase : tallVase(flowers)) : vaseFor(flowers));
const kit = f => presentationKit(looseKit(f,arranged(f)),presentation);
const builds = f => looseKit(f,arranged(f)).builds;
const collisions = f => arranged(f).collisions;
const layout = f => arranged(f).at;
// A finished settle worker stays for the next change, keeping its warm code and the head shapes it has built;
// one still settling is stopped instead.
let settlingWorker = null, idleWorker = null, drawVersion = 0, settleTimer=null;
// The loose layout on screen: the next edit settles from it (settle.js warm start) instead of from scratch.
let shownLayout = null;
const previewCache = new Map();
// Solved layouts depend on each flower's shape, not its colour, so recolouring reuses the layout instantly.
const layoutKey = (fs, isRounded) => JSON.stringify([loose, isRounded, fs.map(({ color, ...shape }) => shape)]);
const deviceStore = (() => { try { return localStorage; } catch { return null; } })();

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const CARD_COLORS = ['yellow', 'pink', 'cream'];
const THINK_MS = 550;  // scripted replies still show the arranging state the real AI will need

const rosePreset = new URLSearchParams(location.search).has('roses');
const roseCount = { 18: 18, 24: 24, 30: 30 }[new URLSearchParams(location.search).get('roses')] || 12;
let flowers = exportDraft?.flowers || (rosePreset ? pinkRoses(roseCount,{classic:earlier||!rounded}) : firstRoses ? naturalRoses() : start());
let selected = null;
let said = exportDraft?.said || (rosePreset ? `${roseCount} roses in three pinks, with buds and open blooms` : firstRoses ? '30 roses in three pinks' : EXAMPLE);
let changes = exportDraft?.changes || [];
let previousKit = new Map();
const history = ownDraft ? [{ ...ownDraft, vaseStyle: ownDraft.vase }] : [], ownState = history[0];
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
  else if (row.part === 'center') shape('M11 14a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z', COLORS[row.color] || COLORS.yellow);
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
  const lines = flowers.length ? [`From "${said}"`] : ['No flowers yet.'];
  if (flowers.length && changes.length) lines.push(`Then ${changes.length === 1 ? `"${changes[0]}"` : `${changes.length} changes, latest "${changes[changes.length - 1]}"`}`);
  $('said').replaceChildren(...lines.map((t) => Object.assign(document.createElement('p'), { textContent: t })));
  $('download').disabled = total === 0;
  const clash = collisions(flowers);
  $('clash').textContent = !flowers.length ? '' : `${presentation==='vase'?'Loose stems in a vase':'Gathered loose stems'}: ${clash.length ? `${clash.length} ${clash.length===1?'contact remains':'contacts remain'}; deepest overlap ${clash[0].depth.toFixed(2)} mm.` : 'No predicted overlap.'} ${arranged(flowers).fillers.length} filler stems accompany the blooms. ${rounded?'Rounded crown with outward stem bends.':'Heads face out on angled connectors.'} Try a small print to check fit.`;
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
  $('say').placeholder = f ? 'Say the change' : 'Try “a dozen red roses”';
  tagFlower(f);
  if (f && !matchMedia('(pointer: coarse)').matches) $('say').focus({ preventScroll: true });
}

// A selected bloom gets a paper tag on the stage, tied to it by the string: the request box and its reply move
// onto the tag, and go back to their places in the sheet when the flower is let go.
const tagMarks = new Map();
function tagFlower(f) {
  const tag = $('flower-tag');
  for (const el of [$('reply'), document.querySelector('.ask')]) {
    if (f && !tag.contains(el)) { const mark = document.createComment('tagged'); el.replaceWith(mark); tagMarks.set(el, mark); tag.append(el); if (el.id === 'reply') el.hidden = true; }
    else if (!f && tagMarks.has(el)) { tagMarks.get(el).replaceWith(el); tagMarks.delete(el); }
  }
  if (f) $('tag-name').textContent = f.color === f.species ? SPECIES[f.species].plural.replace(/^./, (c) => c.toUpperCase()) : `${f.color[0].toUpperCase()}${f.color.slice(1)} ${f.species}`;
  tag.hidden = !f; stage.dataset.tagged = String(!!f);
  renderTagControls(f);
  showPlate(f);
}

// The tag's direct controls for the selected flower: colour swatches (the bouquet's colours first), arrows for
// bloom size and petal width, the bloom stage, and remove. Size and petal steps go through the request reader, so
// its limits and messages apply (10 mm and 25% steps; tulip petals stop at their printable width).
function changeSelected(text) {
  const result = readRequest(text, flowers, selected);
  if (result.ok) apply(result.flowers, result.message, text, result.fresh); else reply(result.message, 'no');
}
const svgIcon = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
const makeEl = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
let tagMoreOpen = false;
function renderTagControls(f) {
  const box = $('tag-controls');
  box.replaceChildren();
  if (!f) return;
  const row = (label, control) => { box.append(makeEl('span', 'tag-label', label), control); };
  const used = [...new Set(flowers.map((x) => x.color))], swatches = makeEl('div', 'tag-swatches');
  for (const name of [...used, ...Object.keys(COLORS).filter((c) => !used.includes(c))]) {
    const b = makeEl('button'); b.type = 'button'; b.style.setProperty('--color', COLORS[name]); b.title = name[0].toUpperCase() + name.slice(1);
    b.setAttribute('aria-label', `Make this flower ${name}`); b.setAttribute('aria-pressed', String(f.color === name));
    b.addEventListener('click', () => { if (f.color !== name) changeSelected(`make this flower ${name}`); });
    swatches.append(b);
  }
  row('Color', swatches);
  if (!SPECIES[f.species].bloomMm) { box.append(remover(f)); return; }
  const stepper = (value, less, more, lessLabel, moreLabel, atMin, atMax) => {
    const s = makeEl('div', 'stepper'), down = makeEl('button'), up = makeEl('button'), out = makeEl('output', '', value);
    down.type = up.type = 'button'; down.innerHTML = svgIcon('M10 3 5 8l5 5'); up.innerHTML = svgIcon('M6 3l5 5-5 5');
    down.setAttribute('aria-label', lessLabel); up.setAttribute('aria-label', moreLabel); down.title = lessLabel; up.title = moreLabel;
    down.disabled = atMin; up.disabled = atMax;
    down.addEventListener('click', () => changeSelected(less)); up.addEventListener('click', () => changeSelected(more));
    s.append(down, out, up); return s;
  };
  row('Size', stepper(`${f.mm} mm`, 'make this flower smaller', 'make this flower bigger', 'Smaller bloom', 'Bigger bloom', f.mm <= LIMITS.minMm, f.mm >= LIMITS.maxMm));
  // Petal width and bloom stage fold away (open once opened, for every flower) so colour and size lead.
  const more = makeEl('details', 'tag-more'), rows = makeEl('div', 'tag-more-rows'), now = makeEl('span', 'tag-more-now', `${STAGE_NAME[f.species][f.stage].replace(/^./, (c) => c.toUpperCase())}, ${Math.round(f.width * 100)}% petals`);
  more.open = tagMoreOpen; more.addEventListener('toggle', () => { tagMoreOpen = more.open; });
  const summary = makeEl('summary', '', 'Petals and bloom'); summary.append(now); more.append(summary, rows);
  const inner = (label, control) => { rows.append(makeEl('span', 'tag-label', label), control); };
  inner('Petals', stepper(`${Math.round(f.width * 100)}%`, 'narrower petals on this flower', 'wider petals on this flower', 'Narrower petals', 'Wider petals',
    f.width <= LIMITS.minWidth, f.width >= (f.species === 'tulip' ? 1 : LIMITS.maxWidth)));
  const stages = makeEl('div', 'tag-stages');
  for (const s of [...STAGES].reverse()) {
    const name = STAGE_NAME[f.species][s], b = makeEl('button', '', name[0].toUpperCase() + name.slice(1));
    b.type = 'button'; b.setAttribute('aria-pressed', String(f.stage === s));
    b.addEventListener('click', () => { if (f.stage !== s) apply(flowers.map((x) => (x.id === f.id ? { ...x, stage: s } : x)), `Made this ${f.species} ${name}.`, `${name} ${f.species}`, false); });
    stages.append(b);
  }
  inner('Bloom', stages);
  box.append(more);
  if (rounded && canRound(flowers)) box.append(makeEl('p', 'tag-note', 'Size, petal and bloom changes settle this crown afresh in the tall vase.'));
  box.append(remover(f));
}
function remover(f) {
  const b = makeEl('button', 'tag-remove');
  b.type = 'button';
  b.innerHTML = svgIcon('M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.7 8.5h4.6l.7-8.5');
  b.append(makeEl('span', '', `Remove this ${f.species}`));
  b.addEventListener('click', () => changeSelected('remove this flower'));
  return b;
}
$('tag-close').addEventListener('click', () => select(null));

// The specimen plate on wide screens: the selected flower's printed pieces laid apart in its tag, numbered from the
// top with hairline leaders to their labels. Clicking a piece or its label picks it. The bouquet slides left so the
// tag, now on the stage's right, doesn't cover it.
let makePlate = null, plate = null, plateKey = '', plateParts = [], labelsPlaced = false, layoutReady = false;
const wideStage = matchMedia('(min-width: 781px)');
// The plate keeps the printed kit's names; clicking a piece also says what it does, in plain words.
function plainPiece(name) {
  const said = [[/head$/i, 'the bloom itself'], [/center$/i, 'the middle of the flower, set on top of the petals'],
    [/^sepal/i, 'the green star that cups the bloom from below'], [/connector/i, 'a joint that links two stem pieces at an angle, so the stem can lean'],
    [/extension/i, 'a straight piece that makes the stem longer'], [/^bent/i, 'a stem piece with a bend in it'],
    [/^bottom stem/i, 'the lowest stem piece, the end that stands in the vase'], [/leaf/i, 'a leaf that fits onto the stem'],
    [/stem$/i, 'the stem, printed flat and stood up']];
  return said.find(([re]) => re.test(name))?.[1] || '';
}
function pickPiece(i) {
  [...$('plate-labels').querySelectorAll('button')].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const part = plateParts[i];
  const plain = part && plainPiece(part.name);
  $('plate-detail').textContent = part ? `${i + 1}. ${part.name}${plain ? `: ${plain}` : ''}${part.detail ? ` (${part.detail})` : ''}.` : '';
}
function showPlate(f) {
  const on = !!(f && makePlate && wideStage.matches);
  stage.dataset.plate = String(on);
  garden?.setShift(on ? ($('flower-tag').offsetWidth + 24) / 2 : 0);
  if (!on) { if (plateKey) { plate?.stop(); plateKey = ''; } return; }
  if (!layoutReady) return;  // the plate catches up in ready()
  const pose = layout(flowers).get(f.id);
  const key = JSON.stringify([f, pose?.x, pose?.y, pose?.z, pose?.bend]);
  if (!pose || key === plateKey) return;
  plateKey = key;
  if (!plate) {
    plate = makePlate($('plate-canvas'));
    plate.onPick(pickPiece);
    plate.onFrame(drawLeaders);
    new ResizeObserver(() => { labelsPlaced = false; }).observe($('plate'));
  }
  plateParts = plate.show(f, pose);
  const list = $('plate-labels'), lines = $('plate-lines');
  list.replaceChildren(); lines.replaceChildren();
  plateParts.forEach((part, i) => {
    const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('span'), name = document.createElement('span'), detail = document.createElement('small');
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); n.className = 'n'; n.textContent = i + 1; name.textContent = part.name; detail.textContent = part.detail;
    b.title = part.detail ? `${part.name}: ${part.detail}` : part.name; b.append(n, name, detail); b.addEventListener('click', () => { plate.select(i); pickPiece(i); });
    li.append(b); list.append(li);
    lines.append(document.createElementNS('http://www.w3.org/2000/svg', 'line'));
  });
  $('plate-detail').textContent = `${plateParts.length} printed ${plateParts.length === 1 ? 'piece' : 'pieces'}. Click one to see what it is.`;
  labelsPlaced = false;
}
// Labels sit level with their pieces where they can, at least LABEL px apart; each line runs from the piece's
// right edge to its label.
function drawLeaders(anchors) {
  const items = [...$('plate-labels').children], lines = [...$('plate-lines').children], box = $('plate').clientHeight;
  if (!items.length) return;
  if (!labelsPlaced) {
    const gap = Math.min(30, box / items.length), order = anchors.map((a, i) => i).sort((a, b) => anchors[a].y - anchors[b].y);
    let y = 0;
    for (const i of order) { y = Math.max(anchors[i].y, y + (y || order[0] !== i ? gap : 0)); items[i].dataset.y = y; }
    const over = Math.max(0, y + gap / 2 - box);
    items.forEach((li) => { li.style.top = `${Math.max(2, li.dataset.y - over - 12)}px`; });
    labelsPlaced = true;
  }
  const left = $('plate-labels').offsetLeft - 3;
  anchors.forEach((a, i) => {
    const line = lines[i], li = items[i]; if (!line || !li) return;
    line.setAttribute('x1', a.x + 3); line.setAttribute('y1', a.y);
    line.setAttribute('x2', left); line.setAttribute('y2', li.offsetTop + 10);
  });
}
const replate = () => showPlate(flowers.find((x) => x.id === selected) || null);
wideStage.addEventListener('change', replate);
addEventListener('resize', () => { if ((stage.dataset.plate === 'true') !== wideStage.matches && selected !== null) replate(); });

// Tap an example under "What can I type?" to send it.
for (const idea of ['a dozen red roses', 'pastel spring bouquet', 'flowers for a birthday', 'add two tulips', 'make the roses peach', 'make it smaller']) {
  const b = makeEl('button', 'idea', idea);
  b.type = 'button';
  b.addEventListener('click', () => { $('say').value = idea; submit(); });
  $('ideas').append(b);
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

// A stage note tied to the last change, with its own Undo; it goes with the next change or after a while.
function stageNote(text) {
  let note = $('stage-note');
  if (!note) {
    note = document.createElement('div'); note.id = 'stage-note'; note.className = 'stage-note'; note.setAttribute('role', 'status');
    note.append(document.createElement('p'), Object.assign(document.createElement('button'), { type: 'button', textContent: 'Undo' }));
    note.querySelector('button').onclick = () => { note.hidden = true; $('undo').click(); };
    stage.appendChild(note);
  }
  clearTimeout(stageNote.timer);
  note.hidden = !text;
  if (text) note.querySelector('p').textContent = text;
  // The note's time starts once the changed bouquet is on show, not while it settles.
  stageNote.arm = text ? () => { stageNote.arm = null; stageNote.timer = setTimeout(() => { note.hidden = true; }, 9000); } : null;
}

function apply(next, message, text, fresh, mode={}) {
  const refit = fresh || next.length !== flowers.length;
  history.push({ flowers, said, changes, loose, rounded, earlier, presentation, vaseStyle, filler });
  presentation=normalizePresentation(mode.presentation??presentation);vaseStyle=mode.vase??vaseStyle;filler=mode.filler??filler;rounded=mode.rounded??rounded;earlier=mode.earlier??earlier;
  stageNote('');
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
  layoutReady = false;  // until ready(): asking for the layout now would solve it on the main thread
  if (!loose || !canStandTall(flowers)) rounded = false;
  earlier=canRound(flowers)&&flowers.length===30&&flowers[0].stage==='bud';
  document.body.classList.toggle('rounded',rounded);
  (builderGuide || rounded ? $('palette') : stage).appendChild($('cards'));
  $('earlier-crown').hidden = !(rounded && flowers.length===30 && canRound(flowers));
  $('earlier-crown').textContent = earlier ? 'Show tighter bouquet' : 'Compare earlier';
  const url = new URL(location.href);
  if(earlier && flowers.length===30) url.searchParams.set('earlier','');else url.searchParams.delete('earlier');
  if (rounded) url.searchParams.set('dome',''); else url.searchParams.delete('dome');
  url.searchParams.set('loose','');
  if(presentation==='bouquet')url.searchParams.set('presentation','bouquet');else url.searchParams.delete('presentation');
  url.searchParams.delete('roses');url.searchParams.set('resume','draft');
  if(history.length>1)untouchedDesign=false;
  if(untouchedDesign)$('save-state').textContent='Your own bouquet stays saved until you change this one.';
  else try{localStorage.setItem(DRAFT_KEY,encodeBuilder({flowers,said,changes,loose,rounded,earlier,presentation,vase:vaseStyle,filler}));$('save-state').textContent='Saved on this device';}
  catch{$('save-state').textContent='Storage unavailable · use Save bouquet';}
  window.history.replaceState(null,'',url);
  renderCards();builderGuide?.refresh();
  tagFlower(flowers.find((f) => f.id === selected) || null);  // rename or drop the tag now, not after settling
  for (const [id, count] of [['pink-roses', 12], ['full-roses', 18], ['wide-roses', 24], ['jar-roses', 30]]) $(id).setAttribute('aria-pressed', loose && flowers.length === count && flowers.every((f) => f.species === 'rose'));
  const shape = shapeOf(flowers);
  for (const b of $('ready-made').children) b.setAttribute('aria-pressed', String(b.dataset.shape === shape && rounded === (b.dataset.rounded === 'true')));
  const version = ++drawVersion;
  settlingWorker?.terminate(); settlingWorker = null; clearTimeout(settleTimer); bloom(null);
  const ready = () => {
    if (version !== drawVersion) return;
    $('retry-preview').hidden=true;stage.setAttribute('aria-busy','false');layoutReady=true;stageNote.arm?.();
    renderKit({ flag }); select(selected);builderGuide?.refresh();
    if (garden) { garden.setMode(loose); garden.setFlowers(flowers, layout(flowers), { refit, fillers: arranged(flowers).fillers, vase: arranged(flowers).vase, presentation, arrivals:pendingPicks }); pendingPicks.clear(); }
  };
  const previewKey=layoutKey(flowers,rounded);
  if(!previewCache.has(previewKey)&&deviceStore){const saved=loadLayout(deviceStore,previewKey);if(saved)previewCache.set(previewKey,saved);}
  // A shipped layout for these flower shapes (the ready-mades, and the rose sets in the short vase) skips the settle.
  if(!previewCache.has(previewKey)&&!rounded){const shipped=storedLayout(flowers);if(shipped)previewCache.set(previewKey,shipped);}
  // "More" baby's breath is fitted to the settled bouquet once, in the worker, and kept with its layout.
  const solved=previewCache.get(previewKey),more=filler==='more'&&flowers.length>0;
  if(solved&&(!more||solved.more)){rememberLoose(flowers,previewCache.get(previewKey));shownLayout=rounded&&canRound(flowers)?null:previewCache.get(previewKey);return ready();}
  $('download').disabled = true;
  $('clash').textContent=loose?'Settling the loose stems…':'Arranging the stems…';
  stage.setAttribute('aria-busy','true');bloom(solved?.9:0, solved?'fill':'seed');
  const failed=message=>{if(version!==drawVersion)return;for(const ticket of pendingPicks.values())ticket?.cancel();pendingPicks.clear();clearTimeout(settleTimer);settlingWorker?.terminate();settlingWorker=null;bloom(null);stage.setAttribute('aria-busy','false');$('clash').textContent=message;reply(message,'no');$('retry-preview').hidden=false;};
  settleTimer=setTimeout(()=>failed('This arrangement is taking too long. Try fewer flowers or retry the preview.'),flowers.length>20?120000:60000);
  try{settlingWorker=idleWorker||new Worker(new URL('./settle-worker.js',import.meta.url),{type:'module'});idleWorker=null;}
  catch{failed('Your browser could not start the preview worker. Reload the page or try another browser.');return;}
  settlingWorker.onmessage = ({ data }) => {
    if (version !== drawVersion) return;
    if (data.progress !== undefined) return bloom(data.progress, data.phase);
    if (data.error) settlingWorker.terminate(); else idleWorker = settlingWorker;
    settlingWorker = null; clearTimeout(settleTimer); bloom(null);
    if(data.error){failed(`Couldn’t arrange this bouquet: ${data.error}`);return;}
    if(previewCache.size>=8)previewCache.clear();
    previewCache.set(previewKey,data.result);if(deviceStore)saveLayout(deviceStore,previewKey,data.result);
    rememberLoose(flowers,data.result);shownLayout=rounded&&canRound(flowers)?null:data.result;ready();
  };
  settlingWorker.onerror=()=>failed('The preview could not load. Retry it or choose a smaller bouquet.');
  settlingWorker.postMessage({ flowers, rounded, previous: rounded && canRound(flowers) ? null : shownLayout, layout: solved, more });
}

$('earlier-crown').addEventListener('click',()=>{
  const nextEarlier=!earlier;
  apply(pinkRoses(30,{classic:nextEarlier}),nextEarlier?'Earlier 30-rose crown.':'Tighter 30-rose bouquet.',nextEarlier?'Earlier crown':'Tighter bouquet',true,{loose:true,rounded:true,earlier:nextEarlier});
});
for(const [id,count] of [['pink-roses',12],['full-roses',18],['wide-roses',24],['jar-roses',30]])$(id).addEventListener('click',()=>{
  apply(count===30?naturalRoses():pinkRoses(count),`${count} pink roses.`,`${count} roses in three pinks`,true,{loose:true,rounded:true,earlier:false});
  $('bouquet-tools').open=false;
});

// Ready-made bouquets open instantly: their solved layout goes into the preview cache before drawing.
// Each card shows a picture of the bouquet, rendered once in idle time and kept on this device (colour dots
// stand in until then). Bump THUMBS when flowers are drawn differently.
const THUMBS = 'petal:ready-thumbs:v6';   // v6: fuller 30-rose crown and garden mix
const thumbs = (() => { try { return JSON.parse(deviceStore?.getItem(THUMBS)) || {}; } catch { return {}; } })();
const showThumb = (id, url) => document.querySelectorAll(`[data-id="${id}"] .ready-thumb`).forEach((slot) => { const img = document.createElement('img'); img.alt = ''; img.src = url; slot.replaceChildren(img); });
function renderThumbs() {
  const b = [...$('ready-made').children].find((x) => thumbs[x.dataset.id]?.shape !== x.dataset.shape && !x.dataset.tried);
  if (!b || !garden) return;
  b.dataset.tried = 'true';
  const { flowers: sample, layout: solved } = readyMade(b.dataset.id);
  if (solved) {
    thumbs[b.dataset.id] = { shape: b.dataset.shape, url: garden.previewBouquet(sample, solved) }; showThumb(b.dataset.id, thumbs[b.dataset.id].url);
    try { deviceStore?.setItem(THUMBS, JSON.stringify(thumbs)); } catch { /* storage full or blocked: render again next visit */ }
  }
  (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(renderThumbs);
}
function openReadyMade(pick) {
  const { flowers: next, layout: solved } = readyMade(pick.id);
  selected = null;
  const key = layoutKey(next, !!pick.rounded);
  if (solved) previewCache.set(key, solved);
  // Mixed ones also go in the device cache, so a reload reopens them without settling (crowns pose in ms).
  if (solved && !pick.rounded && deviceStore) saveLayout(deviceStore, key, solved);
  apply(next, `${pick.name}: ${pick.note.toLowerCase()}, about ${pick.pieces} printed pieces.`, `${pick.name} (${pick.note.toLowerCase()})`, true, { rounded: !!pick.rounded, earlier: false, presentation: 'vase', vase: {}, filler: 'some' });
  $('ready-tools').open = false;
  // Its layout was cached above, so the bouquet is already drawn: build it piece by piece (skipped for reduced motion).
  garden?.replayAssembly();
}
function readyButton(pick, box, open, ...text) {
  const b = makeEl('button'), thumb = makeEl('span', 'ready-thumb'), dots = makeEl('span', 'ready-dots'), sample = pick.make();
  b.type = 'button'; b.dataset.id = pick.id; b.dataset.shape = shapeOf(sample); b.dataset.rounded = String(!!pick.rounded);
  for (const c of [...new Set(sample.map((f) => f.color))].slice(0, 4)) { const d = makeEl('span'); d.style.background = COLORS[c]; dots.append(d); }
  thumb.append(dots); b.append(thumb, ...text); b.addEventListener('click', open); box.append(b);
  return b;
}
for (const pick of READY_MADE) readyButton(pick, $('ready-made'), () => openReadyMade(pick), makeEl('strong', '', pick.name), makeEl('small', '', pick.note), makeEl('small', '', `about ${pick.pieces} pieces`));
// The occasion picked or typed is remembered, so the card page can offer fitting messages.
function chooseOccasion(id) {
  try { if (id) deviceStore?.setItem('petal:occasion', id); else deviceStore?.removeItem('petal:occasion'); } catch { /* storage blocked: the card page offers no ideas */ }
  for (const b of $('occasions').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.occasion === id));
}
for (const { id, name, pick } of OCCASIONS) {
  const ready = READY_MADE.find((r) => r.id === pick);
  readyButton(ready, $('occasions'), () => { openReadyMade(ready); chooseOccasion(id); }, makeEl('span', '', name)).dataset.occasion = id;
}
if (exportDraft) chooseOccasion(deviceStore?.getItem('petal:occasion'));
for (const [id, { url, shape }] of Object.entries(thumbs)) if ($('ready-made').querySelector(`[data-id="${id}"]`)?.dataset.shape === shape) showThumb(id, url);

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
    $('send').textContent = 'Make it';
    if (result.ok) {
      if (result.occasion) chooseOccasion(result.occasion);
      if (result.pick) openReadyMade(READY_MADE.find((r) => r.id === result.pick));
      else if (result.fresh) {
        // A new bouquet starts in the short vase; a plain rose set of 12, 18, 24 or 30 as its solved crown.
        const next = supportsCrown(result.flowers) && !result.sized ? crownFlowers(result.flowers) : result.flowers;
        apply(next, result.message, text, true, { rounded: canRound(next), earlier: false });
      } else apply(result.flowers, result.message, text, false);
      input.value = '';
    } else {
      reply(result.message, 'no');
    }
  }, THINK_MS);
}

$('form').addEventListener('submit', (e) => { e.preventDefault(); submit(); });
$('target-clear').addEventListener('click', () => select(null));
// The header menus: one open at a time. Escape closes an open menu (back to its button), and otherwise lets go
// of the selected flower; a press anywhere outside a menu closes it.
const menus = [$('bouquet-tools'), $('ready-tools')];
for (const m of menus) m.addEventListener('toggle', () => { if (m.open) for (const o of menus) if (o !== m) o.open = false; });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!help.hidden) { showHelp(false); return; }
  const open = menus.find((m) => m.open);
  if (open) { open.open = false; open.querySelector('summary').focus(); }
  else if (selected !== null) select(null);
});
document.addEventListener('pointerdown', (e) => { for (const m of menus) if (m.open && !m.contains(e.target)) m.open = false; });
// Keyboard shortcuts. Ctrl+Z undoes anywhere but a text box (which keeps its own undo). Delete, the arrows and
// + / - act only when nothing that uses those keys has focus. ? opens the help card that lists them.
const typing = (el) => el?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
const keyed = (el) => typing(el) || el?.closest?.('[role="tablist"], [role="radiogroup"], [role="slider"], [role="menu"]');
document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey) return;
  const k = e.key;
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && k.toLowerCase() === 'z') {
    if (typing(e.target)) return;
    e.preventDefault(); if (!$('undo').disabled) $('undo').click(); return;
  }
  if (e.ctrlKey || e.metaKey || keyed(e.target)) return;
  if (k === '?' || (k === '/' && e.shiftKey)) { e.preventDefault(); showHelp(true); return; }
  if ((k === 'Delete' || k === 'Backspace') && selected !== null) { e.preventDefault(); changeSelected('remove this flower'); return; }
  if (!garden) return;
  if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); garden.turn(k === 'ArrowLeft' ? -15 : 15); }
  else if (k === '+' || k === '=') { e.preventDefault(); garden.zoom(1 / 1.2); }
  else if (k === '-' || k === '_') { e.preventDefault(); garden.zoom(1.2); }
});
// "Drag to turn" is said once: it fades after the first turn or tap on the stage (or nine seconds), for good.
const hint = $('drag');
// A first visit opens the help card in its place; closing the card marks both as seen.
hint.classList.add('faded');   // a class, since draw() sets .hidden
const help = $('help-card');
let helpReturn = null;
function showHelp(on, focus = true) {
  if (focus) help.classList.remove('brief');
  if (on === !help.hidden) { if (on && focus) $('help-done').focus({ preventScroll: true }); return; }
  help.hidden = !on;
  if (on) { if (focus) { helpReturn = document.activeElement; $('help-done').focus({ preventScroll: true }); } return; }
  try { deviceStore?.setItem('petal:hint-seen', '1'); } catch { /* storage blocked: it opens again next visit */ }
  if (helpReturn?.isConnected) helpReturn.focus({ preventScroll: true });
  helpReturn = null;
}
if (/Mac|iPhone|iPad/.test(navigator.platform)) for (const k of help.querySelectorAll('.mod-key')) k.textContent = '⌘';
$('help-done').addEventListener('click', () => showHelp(false));
$('open-help').addEventListener('click', () => { $('bouquet-tools').open = false; helpReturn = $('bouquet-tools').querySelector('summary'); showHelp(true); });
// On a phone the card would cover the flower picker, so there it only opens from Tools.
if (!deviceStore?.getItem('petal:hint-seen') && !matchMedia('(max-width: 780px)').matches) { help.classList.add('brief'); showHelp(true, false); }
$('undo').addEventListener('click', () => {
  stageNote('');
  const last = history.pop();
  if (!last) return;
  if (last === ownState) { untouchedDesign = false; try { sessionStorage.removeItem(KEPT); } catch { /* It was never kept. */ } }
  flowers = last.flowers;
  said = last.said;
  changes = last.changes;presentation=normalizePresentation(last.presentation);vaseStyle=last.vaseStyle||{};filler=last.filler||'some';rounded=last.rounded;earlier=last.earlier;
  if (!flowers.some((f) => f.id === selected)) selected = null;
  $('undo').disabled = history.length === 0;
  draw({ refit: true });
  reply('Undid the last change.');
});
$('retry-preview').addEventListener('click',()=>{$('reply').hidden=true;draw({refit:true,flag:false});});
$('save-bouquet').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([encodeBuilder({flowers,said,changes,loose,rounded,earlier,presentation,vase:vaseStyle,filler})],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='petal-bouquet.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('open-bouquet').addEventListener('click',()=>$('bouquet-file').click());
// The export page's small fit test, without leaving the builder: fit coupon, test peg, a short stem and, with a vase,
// a sleeve of its neck. It uses the joint fit last chosen on the export page (hole 4 until one is chosen).
$('calibration-kit').addEventListener('click',async()=>{
  const button=$('calibration-kit'),status=$('save-state'),rows=kit(flowers).rows;
  if(button.disabled)return;
  if(!rows.length){status.textContent='Add a flower first: the kit matches its stems and vase.';return;}
  let fit={};try{fit=JSON.parse(localStorage.getItem('petal:fit'))||{};}catch{/* Use the standard fit. */}
  button.disabled=true;status.textContent='Checking the small test parts…';
  try{
    const response=await fetch('api/calibration',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(300000),
      body:JSON.stringify({request:[said,...changes].join(', then '),mode:'loose',rows,calibration:{rib:[.1,.2,.3,.4,.5].includes(fit.rib)?fit.rib:.4}})});
    if(!response.ok)throw new Error((await response.json().catch(()=>({}))).error||`The server answered ${response.status}.`);
    const url=URL.createObjectURL(await response.blob()),a=document.createElement('a');
    a.href=url;a.download='petal-calibration.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    status.textContent=`Downloaded the fit coupon, test peg, short stem${rows.some(r=>r.geometry?.piece==='vase')?' and vase-neck sleeve':''}. Print and test them before the full kit, following the steps above.`;
  }catch(error){status.textContent=`Couldn’t make the calibration kit: ${error.name==='TimeoutError'?'it took too long':error.message.replace(/\.$/,'')}.`;}
  finally{button.disabled=false;}
});
$('bouquet-file').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>100000)throw new Error('Choose a bouquet file smaller than 100 KB.');
    const data=decodeBuilder(await file.text());apply(data.flowers,'Bouquet opened.',data.said,true,data);changes=data.changes;draw({flag:false});$('bouquet-tools').open=false;
  }catch(error){reply(error.name==='NotReadableError'?'The file could not be read. Select it again from a folder this browser can access.':error.message,'no');}finally{e.target.value='';}
});
$('start-over').addEventListener('click',()=>{chooseOccasion(null);apply(start(),'Started a new mixed bouquet.',EXAMPLE,true,{presentation:'vase',rounded:false,earlier:false,filler:'some'});$('bouquet-tools').open=false;});
// Export uses the same checked kit, with a return draft to preserve custom edits.
$('download').addEventListener('click', () => {
  try {
    const returnUrl = new URL(location.href); returnUrl.searchParams.set('resume', 'export');
    sessionStorage.setItem('petal:builder', JSON.stringify({ flowers, said, changes, loose, rounded, earlier, presentation, vase: vaseStyle, filler }));
    const bundle = { order: { request: [said, ...changes].join(', then '), mode: 'loose', rows: kit(flowers).rows, builds: builds(flowers), collisions: collisions(flowers) }, flowerCount: flowers.length, returnUrl: returnUrl.pathname + returnUrl.search };
    const placed=arranged(flowers);
    bundle.poses={at:[...placed.at],fillers:placed.fillers||[],vase:placed.vase,handTied:placed.handTied};
    bundle.size=bouquetSize(flowers,placed);
    try { bundle.preview = garden?.snapshot(); } catch { /* Export still works if a snapshot is unavailable. */ }
    try { sessionStorage.setItem('petal:export', JSON.stringify(bundle)); }
    catch { delete bundle.preview; sessionStorage.setItem('petal:export', JSON.stringify(bundle)); }
    location.assign('export.html');
  } catch { reply('This browser couldn’t keep the bouquet for export. Enable site storage, then try again.', 'no'); }
});

// The string ties the selected flower's tag (or, without one, its card dot) to its bloom.
function drawString() {
  const path = $('string'), casing = $('string-case'), tie = $('string-tie');
  const eye = stage.dataset.tagged === 'true' && $('tag-eye');
  const dot = selected !== null && (eye || document.querySelector(`.dot[data-fid="${selected}"]`));
  let to = dot && garden?.screenOf(selected);
  // No target yet, or not a finite position mid-resize: hide the string.
  if (!to || !Number.isFinite(to.x) || !Number.isFinite(to.y)) { path.removeAttribute('d'); casing.removeAttribute('d'); tie.setAttribute('visibility', 'hidden'); return; }
  const a = dot.getBoundingClientRect(), box = stage.getBoundingClientRect();
  const x = a.left + a.width / 2 - box.left, y = a.top + a.height / 2 - box.top;
  // Tie on at the bloom's eye, so there's no doubt which flower it is; arch over or round the others.
  const tx = to.x, ty = to.y;
  // From the tag's eyelet the string rises clear of the tag, then turns to the bloom.
  const sideways = Math.abs(tx - x) > Math.abs(ty - y);
  const cx = eye ? x : sideways ? (x + tx) / 2 : Math.min(x, tx) - 70, cy = eye ? ty : sideways ? Math.min(y, ty) - 90 : (y + ty) / 2;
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

builderGuide=createBuilderGuide({snapshot:()=>({flowers,loose,rounded,earlier,presentation,vaseStyle,filler,baseVase:designedVase(),get fitted(){if(!layoutReady||!flowers.length)return null;const a=arranged(flowers);return {sprigs:a.fillers.filter(p=>p.kind==='sprig').length,extra:a.fillers.length-looseArrangement(flowers).fillers.length,size:bouquetSize(flowers,a)};}}),restored:!!exportDraft,onPick:(added,button)=>added.forEach(f=>pendingPicks.set(f.id,garden?.pickFlower(f,button)||null)),commit:(next,caption,mode)=>{selected=null;apply(next,caption,caption,false,mode);}});
// Drag a bunch from its bucket onto the stage to add one, as a click on the bucket does. Mouse and pen only:
// on touch the buckets scroll the sheet, and a tap still adds.
{
  let drag = null;
  document.addEventListener('dragstart', (e) => { if (e.target.closest?.('.stall-pick')) e.preventDefault(); });
  document.addEventListener('pointerdown', (e) => {
    const pick = e.target.closest?.('.stall-pick');
    if (pick && !pick.disabled && e.button === 0 && e.pointerType !== 'touch') drag = { pick, id: e.pointerId, x: e.clientX, y: e.clientY, ghost: null };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      drag.ghost = drag.pick.querySelector('.stall-bunch').cloneNode(true);
      drag.ghost.className = 'stall-ghost'; drag.ghost.setAttribute('aria-hidden', 'true');
      document.body.append(drag.ghost); document.body.classList.add('dragging-bunch');
    }
    drag.ghost.style.translate = `${e.clientX}px ${e.clientY}px`;
    const r = stage.getBoundingClientRect();
    stage.classList.toggle('drop-ready', e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom);
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { pick, ghost } = drag; drag = null;
    if (!ghost) return;   // a plain click: the bucket's own handler adds the flower
    ghost.remove(); document.body.classList.remove('dragging-bunch');
    const over = e.type === 'pointerup' && stage.classList.contains('drop-ready'); stage.classList.remove('drop-ready');
    if (over) pick.click();
    // The click that ends a drag is not a second pick.
    const swallow = (c) => { c.stopPropagation(); c.preventDefault(); };
    window.addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(() => window.removeEventListener('click', swallow, { capture: true }));
  };
  document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
}
draw({ flag: false });
if(draftError)reply(draftError,'no');
if(designNote)reply(designNote,designNote.startsWith('That')?'no':'');
$('undo').disabled=!history.length;

import('./garden.js').then(({ createGarden, createPlate }) => {
  makePlate = createPlate;
  $('preview-loading').hidden=true;
  garden = createGarden(stage, { onPick: (id) => select(id === selected ? null : id), onFrame: drawString, onAssembly: active => {
    $('assembly').dataset.active = String(active);
    $('assembly').title = active ? 'Skip build' : 'Replay build';
    $('assembly-label').textContent = active ? 'Skip' : 'Replay';
    $('assembly').setAttribute('aria-label', active ? 'Skip to the finished bouquet' : 'Replay the build');
  } });
  builderGuide.setStallRenderer(garden.previewFlower);
  $('zoom-in').addEventListener('click', () => garden.zoom(1 / 1.2));
  $('zoom-out').addEventListener('click', () => garden.zoom(1.2));
  $('zoom-fit').addEventListener('click', () => garden.reset());
  document.querySelector('.zoom-tools').hidden = false;
  (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(renderThumbs);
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
    // In the guided builder the colour cards live in the sheet, so only the awning's scallops cover the stage's top.
    const top = document.body.classList.contains('guided-builder') ? document.querySelector('.awning').offsetHeight + 4 : document.body.classList.contains('rounded') ? 76 : 52;
    garden.setInsets(top,ask.parentElement === stage ? Math.max(0,box.bottom-ask.getBoundingClientRect().top) : 24);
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
