import { createBuilderGuide, supportsCrown, crownFlowers } from './builder-guide.js';
import { readRequest, start, pinkRoses, naturalRoses, EXAMPLE, COLORS, SPECIES, LIMITS, STAGES, STAGE_NAME, vaseFor } from './model.js';
import { looseArrangement, looseKit, rememberLoose, withSprigs, bouquetSize } from './settle.js';
import { handTieArrangement } from './hand-tie.js';
import { loadLayout, saveLayout } from './layout-cache.js';
import { canRound, roundedArrangement, canStandTall, tallVase } from './dome.js';
import { READY_MADE, readyMade, shapeOf, storedLayout } from './ready-made.js';
import { OCCASIONS } from './occasions.js';

import { decodeGift } from './gift-data.js';
import { DRAFT_KEY, HISTORY_KEY, HISTORY_MAX, SHELF_KEY, SHELF_MAX, normalizeBuilder, encodeBuilder, decodeBuilder, normalizePresentation, presentationKit, styledVase, alike, packHistory, resumeHistory,
  readShelf, shelve, shelfName, editFlowers, duplicateFlower, hasPetalWidth } from './builder-state.js';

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
let ownDraft=null, designNote='', sent=false, untouchedDesign=false;
if(params.has('design')) {
  const packet=location.hash;window.history.replaceState(null,'',location.pathname);
  try {
    const design=normalizeBuilder({...await decodeGift(packet),said:'a bouquet you were sent'});
    if(exportDraft?.flowers.length&&!alike(exportDraft,design)){ownDraft=exportDraft;untouchedDesign=true;}
    exportDraft=design;sent=true;draftError='';designNote=`Here’s the bouquet you were sent.${ownDraft?' Undo brings back your own.':' Change anything you like.'}`;
  } catch { designNote='That bouquet link is incomplete, so it couldn’t be opened. Ask for the full link.'; }
}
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
// What the bouquet is for, and what it is called in My bouquets. The occasion also goes to the card page (petal:occasion).
const storedOccasion = (() => { try { return localStorage.getItem('petal:occasion') || ''; } catch { return ''; } })();
if (ownDraft && !ownDraft.occasion) ownDraft.occasion = storedOccasion;
let occasion = sent || !exportDraft ? '' : exportDraft.occasion || storedOccasion, bouquetName = exportDraft?.name || '';
let previousKit = new Map();
// The whole bouquet as it stands: what Undo, the draft, My bouquets and the files keep.
const state = () => ({ flowers, said, changes, loose, rounded, earlier, presentation, vase: vaseStyle, filler, occasion, name: bouquetName });
const { undo: history, redo: undone } = resumeHistory((() => { try { return sessionStorage.getItem(HISTORY_KEY); } catch { return null; } })(), ownDraft || state());
if (ownDraft) { history.push(ownDraft); undone.length = 0; }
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
  $('download').disabled = total === 0;
  const clash = collisions(flowers);
  $('clash').textContent = !flowers.length ? '' : clash.length ? `${clash.length} ${clash.length === 1 ? 'place' : 'places'} where pieces may touch. Try a small print first.` : 'Nothing should touch in this arrangement.';
}

function renderCards() {
  const list = $('cards');
  list.replaceChildren();
  const groups = new Map();
  for (const f of flowers) groups.set(`${f.species}|${f.color}`, [...(groups.get(`${f.species}|${f.color}`) || []), f]);
  [...groups.entries()].forEach(([, members], i) => {
    const f = members[0], s = SPECIES[f.species];
    const li = document.createElement('li');
    li.className = `card ${CARD_COLORS[i % 3]}`;
    li.style.setProperty('--tilt', `${[-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][i % 6]}deg`);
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

const wideStage = matchMedia('(min-width: 781px)');
function select(id) {
  const moved = id !== selected;
  if (moved) tagGroup = null;
  selected = id;
  garden?.select(id);
  document.querySelectorAll('.dot').forEach((d) => d.setAttribute('aria-pressed', Number(d.dataset.fid) === id));
  const f = flowers.find((x) => x.id === id);
  $('say').placeholder = f ? 'Say the change' : 'Try “a dozen red roses”';
  tagFlower(f);
  if (f && moved && wideStage.matches && !matchMedia('(pointer: coarse)').matches) $('say').focus({ preventScroll: true });
}

// A selected bloom gets a paper tag on the stage, tied to it by the string: the request box and its reply move
// onto the tag, and go back to their places in the sheet when the flower is let go. On narrow screens the tag takes
// the place of the sheet's content instead, under the stage, so the flower stays in view while it changes.
const tagMarks = new Map();
let taggedId = null, scrollBack = 0;
function tagFlower(f) {
  const tag = $('flower-tag'), sheet = document.querySelector('aside.sheet'), low = !!f && !wideStage.matches, was = sheet.classList.contains('tagging');
  const focused = document.activeElement, held = tag.contains(focused) || focused?.id === 'tag-done';
  if (low && !was) scrollBack = scrollY;
  const home = low ? sheet : stage;
  if (tag.parentElement !== home) { if (low) sheet.prepend(tag); else stage.insertBefore(tag, $('bloom')); }
  for (const el of [$('reply'), document.querySelector('.ask')]) {
    const on = f && !(low && el.id === 'reply');   // under the stage, the sheet's own bar below the tag says what a change did
    if (on && !tag.contains(el)) { const mark = document.createComment('tagged'); el.replaceWith(mark); tagMarks.set(el, mark); tag.append(el); if (el.id === 'reply') el.hidden = true; }
    else if (!on && tagMarks.has(el)) { tagMarks.get(el).replaceWith(el); tagMarks.delete(el); }
  }
  tag.hidden = !f; stage.dataset.tagged = String(!!f); sheet.classList.toggle('tagging', low); $('tag-done').hidden = !low;
  renderTagControls(f);
  showPlate(f);
  if (low && !was) { scrollTo({ top: Math.min(scrollBack, stage.parentElement.offsetTop), behavior: 'instant' }); $('tag-name').focus({ preventScroll: true }); }
  else if (was && !low) scrollTo({ top: scrollBack, behavior: 'instant' });
  // Letting go of a flower puts the keyboard back where the tag was opened from, or at the top of the sheet.
  if (!f && taggedId !== null && held) { const dot = document.querySelector(`.dot[data-fid="${taggedId}"]`); (dot?.offsetParent ? dot : $('kit-title')).focus({ preventScroll: true }); }
  taggedId = f ? f.id : null;
}

// The tag's direct controls for the selected flower, or for all of its kind: color, size, petal width, bloom, the
// kind of flower, another like it, and remove. `tagGroup` holds the ids while it is set to more than one.
let tagGroup = null, tagKey = '', tagColors = [];
const kin = (f) => flowers.filter((x) => x.species === f.species);
const tagged = (f) => (tagGroup ? kin(f).filter((x) => tagGroup.has(x.id)) : [f]);
const withArticle = (species) => (species === 'lavender' ? species : `${/^[aeiou]/.test(species) ? 'an' : 'a'} ${species}`);
// "All 5 roses"; "these 5 tulips" once some of a kind have been swapped in beside others.
const groupName = (f, n) => `${n < kin(f).length ? 'these' : 'all'} ${n} ${SPECIES[f.species].plural}`;
const capital = (t) => t.replace(/^./, (c) => c.toUpperCase());
// A crown's roses come in set sizes and stages: a tall vase back at 12, 18, 24 or 30 roses stands them as that crown, as the
// Roses count does. Any other mix settles into a dome there; without a vase only a full set of roses stays rounded.
function change(next, done, kinds = false) {
  const crown = kinds && rounded && supportsCrown(next);
  apply(crown ? crownFlowers(next) : next, `${done}.`, done.toLowerCase(), false, kinds && presentation === 'bouquet' ? { rounded: crown } : {});
}
function edit(edits, say) {
  const f = flowers.find((x) => x.id === selected);
  if (!f) return;
  const group = tagged(f), what = group.length > 1 ? groupName(f, group.length) : `one ${f.species}`;
  change(editFlowers(flowers, group.map((x) => x.id), edits), say(what, group.length), !!(edits.remove || edits.species));
}
const removeTagged = () => edit({ remove: true }, (what) => `Removed ${what}`);
// A typed change follows the tag too: one that would touch only the selected flower is made to every flower the tag is set to.
function readForTag(text) {
  const result = readRequest(text, flowers, selected), f = flowers.find((x) => x.id === selected), group = f ? tagged(f) : [];
  const left = new Set(result.flowers?.map((x) => JSON.stringify(x)));
  if (!result.ok || result.fresh || group.length < 2 || result.flowers.length > flowers.length || flowers.some((x) => x.id !== selected && !left.has(JSON.stringify(x)))) return result;
  const next = group.reduce((now, x) => { const r = x.id === selected ? null : readRequest(text, now, x.id); return r?.ok ? r.flowers : now; }, result.flowers);
  return { ...result, flowers: next, message: `Changed ${groupName(f, group.length)}.` };
}
const svgIcon = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
const makeEl = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
let tagMoreOpen = false;
function renderTagControls(f) {
  const box = $('tag-controls'), scope = $('tag-scope'), group = f ? tagged(f) : [], many = group.length > 1;
  // Settling redraws the bouquet twice; the controls (an open list included) stay as they are unless something on them changed.
  const key = f ? JSON.stringify([group, kin(f).length, flowers.length, rounded && canRound(flowers)]) : '';
  if (key === tagKey) return;
  const focused = document.activeElement, at = box.contains(focused) || scope.contains(focused) ? focused.dataset.k : null;
  tagKey = key; box.replaceChildren(); scope.replaceChildren();
  if (!f) return;
  $('flower-tag').classList.toggle('group', many);   // the pieces are one flower's, so they show for one
  $('tag-name').textContent = many ? capital(groupName(f, group.length)) : f.color === f.species ? capital(f.species) : `${capital(f.color)} ${f.species}`;
  const button = (cls, text, k, act) => { const b = makeEl('button', cls, text); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', act); return b; };
  const row = (label, control) => { box.append(makeEl('span', 'tag-label', label), control); };
  const all = kin(f).length;
  scope.hidden = all < 2; $('tag-only').hidden = all > 1;
  if (all > 1) for (const [on, name] of [[false, 'Just this one'], [true, many ? capital(groupName(f, group.length)) : `All ${all} ${SPECIES[f.species].plural}`]]) {
    const b = button('', name, `scope-${on}`, () => { if (on === many) return; tagGroup = on ? new Set(kin(f).map((x) => x.id)) : null; tagFlower(f); });
    b.setAttribute('aria-pressed', String(on === many)); scope.append(b);
  }
  // The bouquet's colors first, in an order that holds while this flower is open.
  if (f.id !== taggedId) { const used = [...new Set(flowers.map((x) => x.color))]; tagColors = [...used, ...Object.keys(COLORS).filter((c) => !used.includes(c))]; }
  const swatches = makeEl('div', 'tag-swatches'), whole = (test) => group.every(test), target = many ? 'these flowers' : 'this flower';
  for (const name of tagColors) {
    const on = whole((x) => x.color === name), b = button('', '', `color-${name}`, () => { if (!on) edit({ color: name }, (what) => `Made ${what} ${name}`); });
    b.style.setProperty('--color', COLORS[name]); b.title = capital(name);
    b.setAttribute('aria-label', `Make ${target} ${name}`); b.setAttribute('aria-pressed', String(on));
    swatches.append(b);
  }
  row('Color', swatches);
  const stepper = (k, value, less, more, lessLabel, moreLabel, atMin, atMax) => {
    const s = makeEl('div', 'stepper'), down = button('', '', `${k}-less`, less), up = button('', '', `${k}-more`, more), out = makeEl('output', '', value);
    down.innerHTML = svgIcon('M10 3 5 8l5 5'); up.innerHTML = svgIcon('M6 3l5 5-5 5');
    down.setAttribute('aria-label', lessLabel); up.setAttribute('aria-label', moreLabel); down.title = lessLabel; up.title = moreLabel;
    down.disabled = atMin; up.disabled = atMax;
    s.append(down, out, up); return s;
  };
  const range = (list, unit) => { const low = Math.min(...list), high = Math.max(...list); return low === high ? `${low}${unit}` : `${low}–${high}${unit}`; };
  if (f.mm) row('Size', stepper('size', range(group.map((x) => x.mm), ' mm'), () => edit({ mm: -10 }, (what) => `Made ${what} smaller`), () => edit({ mm: 10 }, (what) => `Made ${what} bigger`),
    many ? 'Smaller blooms' : 'Smaller bloom', many ? 'Bigger blooms' : 'Bigger bloom', whole((x) => x.mm <= LIMITS.minMm), whole((x) => x.mm >= LIMITS.maxMm)));
  const kinds = makeEl('select', 'tag-kind'); kinds.dataset.k = 'kind'; kinds.setAttribute('aria-label', `Swap ${target} for another kind`);
  for (const species of Object.keys(SPECIES)) kinds.append(new Option(capital(many ? SPECIES[species].plural : species), species, false, species === f.species));
  kinds.addEventListener('change', () => edit({ species: kinds.value }, (what, n) => `Changed ${what} to ${n > 1 ? SPECIES[kinds.value].plural : withArticle(kinds.value)}`));
  row('Flower', kinds);
  // Petal width and bloom stage fold away (open once opened, for every flower) so color and size lead.
  if (f.mm) {
    const more = makeEl('details', 'tag-more'), rows = makeEl('div', 'tag-more-rows'), stageName = (s) => STAGE_NAME[f.species][s], petals = hasPetalWidth(f.species), widths = range(group.map((x) => Math.round(x.width * 100)), '%');
    more.open = tagMoreOpen; more.addEventListener('toggle', () => { tagMoreOpen = more.open; });
    const summary = makeEl('summary', '', petals ? 'Petals and bloom' : 'Bloom'); summary.dataset.k = 'more';
    summary.append(makeEl('span', 'tag-more-now', `${whole((x) => x.stage === f.stage) ? capital(stageName(f.stage)) : 'Mixed'}${petals ? `, ${widths} petals` : ''}`)); more.append(summary, rows);
    const inner = (label, control) => { rows.append(makeEl('span', 'tag-label', label), control); };
    if (petals) inner('Petals', stepper('petals', widths, () => edit({ width: -0.25 }, (what) => `Made the petals narrower on ${what}`), () => edit({ width: 0.25 }, (what) => `Made the petals wider on ${what}`),
      'Narrower petals', 'Wider petals', whole((x) => x.width <= LIMITS.minWidth), whole((x) => x.width >= LIMITS.maxWidth)));
    const stages = makeEl('div', 'tag-stages');
    for (const s of [...STAGES].reverse()) {
      const on = whole((x) => x.stage === s), b = button('', capital(stageName(s)), `stage-${s}`, () => { if (!on) edit({ stage: s }, (what) => `Made ${what} ${stageName(s)}`); });
      b.setAttribute('aria-pressed', String(on)); stages.append(b);
    }
    inner('Bloom', stages);
    box.append(more);
  }
  if (rounded && canRound(flowers)) box.append(makeEl('p', 'tag-note', 'Anything but color takes these roses out of their rounded crown and settles them afresh.'));
  const acts = makeEl('div', 'tag-acts'), remove = button('tag-remove', '', 'remove', removeTagged);
  remove.innerHTML = svgIcon('M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.7 8.5h4.6l.7-8.5'); remove.append(makeEl('span', '', many ? `Remove ${groupName(f, group.length)}` : `Remove this ${f.species}`));
  if (!many) {
    const twin = button('tag-twin', '', 'twin', () => change(duplicateFlower(flowers, f.id), `Added another ${f.color === f.species ? '' : `${f.color} `}${f.species}`, true));
    twin.innerHTML = svgIcon('M8 3v10M3 8h10'); twin.append(makeEl('span', '', 'Add one like it'));
    twin.disabled = flowers.length >= LIMITS.flowers; if (twin.disabled) twin.title = `A bouquet holds up to ${LIMITS.flowers} flowers`;
    acts.append(twin);
  }
  acts.append(remove); box.append(acts);
  // Keep the keyboard on the control just used; at its limit, on the one beside it.
  const again = at && $('flower-tag').querySelector(`[data-k="${at}"]`);
  (again?.disabled ? again.parentElement.querySelector('button:not(:disabled)') : again)?.focus({ preventScroll: true });
}
$('tag-close').addEventListener('click', () => select(null));

// The specimen plate on wide screens: the selected flower's printed pieces laid apart in its tag, numbered from the
// top with hairline leaders to their labels. Clicking a piece or its label picks it. The bouquet slides left so the
// tag, now on the stage's right, doesn't cover it.
let makePlate = null, plate = null, plateKey = '', plateParts = [], labelsPlaced = false, layoutReady = false;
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
wideStage.addEventListener('change', () => tagFlower(flowers.find((x) => x.id === selected) || null));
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

function apply(next, message, text, fresh, mode={}) {
  const refit = fresh || next.length !== flowers.length;
  history.push(state()); if (history.length > HISTORY_MAX) history.shift();
  undone.length = 0; untouchedDesign = false;
  presentation=normalizePresentation(mode.presentation??presentation);vaseStyle=mode.vase??vaseStyle;filler=mode.filler??filler;rounded=mode.rounded??rounded;earlier=mode.earlier??earlier;
  if (mode.occasion !== undefined) chooseOccasion(mode.occasion);
  flowers = next;
  if (fresh) { said = text; changes = mode.changes || []; bouquetName = mode.name || ''; } else changes = [...changes, text];
  if (!flowers.some((f) => f.id === selected)) selected = null;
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

// Keeps the bouquet and its undo steps in this browser. A bouquet someone sent leaves the visitor's own draft alone until it is changed.
function persist() {
  $('undo').disabled = !history.length; $('redo').disabled = !undone.length;
  if (untouchedDesign) $('save-state').textContent = 'Your own bouquet stays saved until you change this one.';
  else try { localStorage.setItem(DRAFT_KEY, encodeBuilder(state())); $('save-state').textContent = 'Your changes are kept in this browser.'; }
  catch { $('save-state').textContent = 'This browser isn’t keeping your changes. Save the bouquet as a file instead.'; }
  try { sessionStorage.setItem(HISTORY_KEY, packHistory(state(), history, undone)); } catch { /* Undo still works until the page is left. */ }
}

function draw({ refit = false, flag = true } = {}) {
  layoutReady = false;  // until ready(): asking for the layout now would solve it on the main thread
  if (!loose || !canStandTall(flowers)) rounded = false;
  earlier=canRound(flowers)&&flowers.length===30&&flowers[0].stage==='bud';
  document.body.classList.toggle('rounded',rounded);
  (builderGuide || rounded ? $('palette') : stage).appendChild($('cards'));
  const url = new URL(location.href);
  if(earlier && flowers.length===30) url.searchParams.set('earlier','');else url.searchParams.delete('earlier');
  if (rounded) url.searchParams.set('dome',''); else url.searchParams.delete('dome');
  url.searchParams.set('loose','');
  if(presentation==='bouquet')url.searchParams.set('presentation','bouquet');else url.searchParams.delete('presentation');
  url.searchParams.delete('roses');url.searchParams.set('resume','draft');
  persist();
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
    $('retry-preview').hidden=true;stage.setAttribute('aria-busy','false');layoutReady=true;
    renderKit({ flag }); select(selected);builderGuide?.refresh();
    if (garden) { garden.setMode(loose); garden.setFlowers(flowers, layout(flowers), { refit, fillers: arranged(flowers).fillers, vase: arranged(flowers).vase, presentation, arrivals:pendingPicks }); pendingPicks.clear(); }
    pictureShelf();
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

for(const [id,count] of [['pink-roses',12],['full-roses',18],['wide-roses',24],['jar-roses',30]])$(id).addEventListener('click',()=>{
  apply(count===30?naturalRoses():pinkRoses(count),`${count} pink roses.`,`${count} roses in three pinks`,true,{loose:true,rounded:true,earlier:false});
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
function openReadyMade(pick, chosen) {
  const { flowers: next, layout: solved } = readyMade(pick.id);
  selected = null;
  const key = layoutKey(next, !!pick.rounded);
  if (solved) previewCache.set(key, solved);
  // Mixed ones also go in the device cache, so a reload reopens them without settling (crowns pose in ms).
  if (solved && !pick.rounded && deviceStore) saveLayout(deviceStore, key, solved);
  apply(next, `${pick.name}: ${pick.note.toLowerCase()}, about ${pick.pieces} printed pieces.`, `${pick.name} (${pick.note.toLowerCase()})`, true, { rounded: !!pick.rounded, earlier: false, presentation: 'vase', vase: {}, filler: 'some', occasion: chosen });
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
  occasion = id || '';
  try { if (id) deviceStore?.setItem('petal:occasion', id); else deviceStore?.removeItem('petal:occasion'); } catch { /* storage blocked: the card page offers no ideas */ }
  for (const b of $('occasions').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.occasion === id));
}
for (const { id, name, pick } of OCCASIONS) {
  const ready = READY_MADE.find((r) => r.id === pick);
  readyButton(ready, $('occasions'), () => openReadyMade(ready, id), makeEl('span', '', name)).dataset.occasion = id;
}
if (exportDraft) chooseOccasion(occasion);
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
    const result = readForTag(text);
    busy = false;
    $('send').disabled = false;
    $('send').textContent = 'Make it';
    if (result.ok) {
      if (result.pick) openReadyMade(READY_MADE.find((r) => r.id === result.pick), result.occasion);
      else if (result.fresh) {
        // A new bouquet starts in the short vase; a plain rose set of 12, 18, 24 or 30 as its solved crown.
        const next = supportsCrown(result.flowers) && !result.sized ? crownFlowers(result.flowers) : result.flowers;
        apply(next, result.message, text, true, { rounded: canRound(next), earlier: false, occasion: result.occasion });
      } else apply(result.flowers, result.message, text, false, { occasion: result.occasion });
      input.value = '';
    } else {
      reply(result.message, 'no');
    }
  }, THINK_MS);
}

$('form').addEventListener('submit', (e) => { e.preventDefault(); submit(); });
// The header menus: one open at a time. Escape closes an open menu (back to its button), and otherwise lets go
// of the selected flower; a press anywhere outside a menu closes it.
const menus = [$('bouquet-tools'), $('ready-tools')];
for (const m of menus) m.addEventListener('toggle', () => { if (m.open) for (const o of menus) if (o !== m) o.open = false; });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || $('shelf').open) return;
  if (!help.hidden) { showHelp(false); return; }
  const open = menus.find((m) => m.open);
  if (open) { open.open = false; open.querySelector('summary').focus(); }
  else if (selected !== null) select(null);
});
document.addEventListener('pointerdown', (e) => { for (const m of menus) if (m.open && !m.contains(e.target)) m.open = false; });
// Keyboard shortcuts. Ctrl+Z undoes, and Ctrl+Shift+Z or Ctrl+Y redoes, anywhere but a text box (which keeps its own undo). Delete, the arrows and
// + / - act only when nothing that uses those keys has focus. ? opens the help card that lists them.
const typing = (el) => el?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
const keyed = (el) => typing(el) || el?.closest?.('[role="tablist"], [role="radiogroup"], [role="slider"], [role="menu"]');
document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey || $('shelf').open) return;
  const k = e.key;
  if ((e.ctrlKey || e.metaKey) && (/^z$/i.test(k) || (k === 'y' && !e.shiftKey))) {
    if (typing(e.target)) return;
    e.preventDefault(); $(e.shiftKey || k === 'y' ? 'redo' : 'undo').click(); return;
  }
  if (e.ctrlKey || e.metaKey || keyed(e.target)) return;
  if (k === '?' || (k === '/' && e.shiftKey)) { e.preventDefault(); showHelp(true); return; }
  if ((k === 'Delete' || k === 'Backspace') && selected !== null) { e.preventDefault(); removeTagged(); return; }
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
// On a phone the card would cover the flower picker, so there it only opens from the Menu.
if (!deviceStore?.getItem('petal:hint-seen') && !matchMedia('(max-width: 780px)').matches) { help.classList.add('brief'); showHelp(true, false); }
// Undo and redo step through whole bouquets: flowers, vase, arrangement, occasion and name.
function step(from, to, message) {
  const next = from.pop();
  if (!next) return;
  to.push(state()); untouchedDesign = false;
  ({ flowers, said, changes, rounded, earlier, filler } = next);
  presentation = normalizePresentation(next.presentation); vaseStyle = next.vase || {}; bouquetName = next.name || ''; chooseOccasion(next.occasion);
  if (!flowers.some((f) => f.id === selected)) selected = null;
  draw({ refit: true });
  reply(message);
}
$('undo').addEventListener('click', () => step(history, undone, 'Undid the last change.'));
// Redo sits beside Undo in the sheet's footer, drawn as its mirror image. Done, for the tag on narrow screens, goes last.
function placeRedo() {
  const undo = $('undo'), redo = makeEl('button', undo.className), done = makeEl('button', 'send', 'Done');
  redo.type = done.type = 'button'; redo.id = 'redo'; done.id = 'tag-done'; done.hidden = true;
  redo.innerHTML = undo.innerHTML; redo.title = 'Redo'; redo.setAttribute('aria-label', 'Redo');
  redo.addEventListener('click', () => step(undone, history, 'Brought that change back.')); done.addEventListener('click', () => select(null));
  undo.after(redo); undo.parentElement.append(done);
}
$('retry-preview').addEventListener('click',()=>{$('reply').hidden=true;draw({refit:true,flag:false});});
$('save-bouquet').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([encodeBuilder(state())],{type:'application/json'}));
  $('bouquet-tools').open=false;const a=document.createElement('a');a.href=url;a.download='petal-bouquet.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('open-bouquet').addEventListener('click',()=>$('bouquet-file').click());
$('bouquet-file').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>100000)throw new Error('Choose a bouquet file smaller than 100 KB.');
    const data=decodeBuilder(await file.text());$('bouquet-tools').open=false;openBouquet(data,`Opened “${data.name || file.name}”. Undo brings back the one before.`);
  }catch(error){reply(error.name==='NotReadableError'?'The file could not be read. Select it again from a folder this browser can access.':error.message,'no');}finally{e.target.value='';}
});
function openBouquet(data, message) {
  selected = null;
  apply(data.flowers, message, data.said, true, data);
}
// A new bouquet: the mixed example, or nothing yet.
function startNew(next, said, message) {
  $('bouquet-tools').open = false; selected = null;
  apply(next, message, said, true, { presentation: 'vase', rounded: false, earlier: false, filler: 'some', vase: {}, occasion: '' });
}
$('start-over').addEventListener('click', () => startNew(start(), EXAMPLE, 'A new mixed bouquet. Undo brings back the one before.'));
$('start-empty').addEventListener('click', () => { startNew([], 'my own bouquet', 'An empty bouquet. Undo brings back the one before.'); builderGuide.go('flowers'); });

// My bouquets: named bouquets with a small picture each, kept in this browser. The list is read afresh for every change, so
// another tab's bouquets stay.
const shelfDialog = $('shelf'), shelfField = $('shelf-name');
let needsPicture = null;
const shelfList = () => { try { return readShelf(localStorage.getItem(SHELF_KEY)); } catch { return []; } };
function keepShelf(list) {
  try { localStorage.setItem(SHELF_KEY, JSON.stringify(list)); return true; }
  catch { shelfNote('This browser has no room left for Petal, or its storage is turned off, so nothing was changed. Save as a file in the Menu still works.', null, true); return false; }
}
function shelfNote(text, undo = null, bad = false) {
  const note = $('shelf-note'), b = $('shelf-undo');
  note.textContent = text; note.classList.toggle('no', bad); b.hidden = !undo;
  b.onclick = () => { if (keepShelf(undo(shelfList()))) { shelfNote('Undone.'); showShelf(); shelfField.focus(); } };
}
const shelfPicture = () => garden.previewBouquet(flowers, { ...arranged(flowers), ...(presentation === 'bouquet' && { vase: false }) }, { width: 144, height: 176 });
// A bouquet saved while it was still settling gets its picture once it has.
function pictureShelf() {
  if (!needsPicture || !garden) return;
  const { id, drawn } = needsPicture, list = shelfList(), entry = list.find((e) => e.id === id);
  needsPicture = null;
  if (!entry || !alike(drawn, state())) return;
  try { entry.picture = shelfPicture(); } catch { return; }
  if (keepShelf(list) && shelfDialog.open) showShelf();
}
function saveToShelf(name) {
  const list = shelfList(), old = list.find((e) => e.name === name);
  if (!old && list.length >= SHELF_MAX) return shelfNote(`My bouquets holds ${SHELF_MAX}. Delete one to make room, or use Save as a file in the Menu.`, null, true);
  const entry = { id: old?.id || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, name, saved: Date.now(), picture: '', bouquet: normalizeBuilder({ ...state(), name }) };
  if (garden && layoutReady) try { entry.picture = shelfPicture(); } catch { /* Saved without a picture. */ }
  if (!keepShelf(shelve(list, entry))) return;
  if (!entry.picture) needsPicture = { id: entry.id, drawn: entry.bouquet };
  bouquetName = name; persist(); showShelf();
  shelfNote(old ? `Saved over the earlier “${name}”.` : `Saved “${name}”.`, old && ((now) => shelve(now, old)));
}
const shelfButton = () => { $('shelf-save').textContent = shelfList().some((e) => e.name === shelfField.value.trim()) ? 'Save over it' : 'Save'; };
function showShelf() {
  const list = shelfList();
  shelfField.value = bouquetName || (flowers.length ? shelfName(state(), list.map((e) => e.name)) : '');
  shelfField.disabled = $('shelf-save').disabled = !flowers.length; shelfButton();
  $('shelf-empty').hidden = list.length > 0;
  $('shelf-list').replaceChildren(...list.map((e) => {
    const li = makeEl('li'), open = makeEl('button', 'shelf-open'), picture = makeEl('span', 'shelf-picture'), words = makeEl('span'), n = e.bouquet.flowers.length;
    open.type = 'button'; open.dataset.id = e.id; open.setAttribute('aria-label', `Open ${e.name}`);
    if (e.picture) picture.append(Object.assign(new Image(), { alt: '', src: e.picture }));
    words.append(makeEl('strong', '', e.name), makeEl('small', '', `${n} ${n === 1 ? 'flower' : 'flowers'}${e.saved ? ` · ${new Date(e.saved).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}` : ''}`));
    open.append(picture, words);
    open.addEventListener('click', () => { shelfDialog.close(); openBouquet({ ...e.bouquet, name: e.name }, `Opened “${e.name}”. Undo brings back the one before.`); });
    const act = (label, run) => { const b = makeEl('button', 'shelf-act', label); b.type = 'button'; b.setAttribute('aria-label', `${label} ${e.name}`); b.addEventListener('click', run); return b; };
    const rename = act('Rename', () => {
      const input = makeEl('input', 'shelf-rename'); input.value = e.name; input.maxLength = 60; input.setAttribute('aria-label', `New name for ${e.name}`);
      let over = false;
      const done = (keep, back) => {
        if (over) return; over = true;
        const name = input.value.trim(), now = shelfList();
        if (keep && name && name !== e.name) {
          if (now.some((x) => x.name === name)) shelfNote(`You already have a bouquet called “${name}”.`, null, true);
          else if (keepShelf(now.map((x) => (x.id === e.id ? { ...x, name } : x)))) { if (bouquetName === e.name) { bouquetName = name; persist(); } shelfNote(`Renamed to “${name}”.`); }
        }
        showShelf();
        if (back) $('shelf-list').querySelector(`[data-id="${CSS.escape(e.id)}"]`)?.focus();
      };
      input.addEventListener('keydown', (k) => { if (k.key === 'Enter' || k.key === 'Escape') { k.preventDefault(); done(k.key === 'Enter', true); } });
      input.addEventListener('blur', () => done(true));
      li.replaceChildren(picture, input); input.focus(); input.select();
    });
    const drop = act('Delete', () => { if (!keepShelf(shelfList().filter((x) => x.id !== e.id))) return; showShelf(); shelfNote(`Deleted “${e.name}”.`, (now) => shelve(now, e)); $('shelf-undo').focus(); });
    li.append(open, rename, drop);
    return li;
  }));
}
$('open-shelf').addEventListener('click', () => { $('bouquet-tools').open = false; shelfNote(flowers.length ? '' : 'Add a flower to this bouquet before saving it.'); showShelf(); shelfDialog.showModal(); if (flowers.length && !matchMedia('(pointer: coarse)').matches) shelfField.select(); });
shelfDialog.addEventListener('close', () => $('bouquet-tools').querySelector('summary').focus({ preventScroll: true }));
$('shelf-form').addEventListener('submit', (e) => { e.preventDefault(); const name = shelfField.value.trim(); if (name) saveToShelf(name); else shelfField.focus(); });
shelfField.addEventListener('input', shelfButton);
$('shelf-close').addEventListener('click', () => shelfDialog.close());
shelfDialog.addEventListener('click', (e) => { if (e.target === shelfDialog) shelfDialog.close(); });   // a press beside the card
// Export uses the same checked kit, with a return draft to preserve custom edits.
$('download').addEventListener('click', () => {
  try {
    const returnUrl = new URL(location.href); returnUrl.searchParams.set('resume', 'export');
    sessionStorage.setItem('petal:builder', JSON.stringify(state()));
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
  const d = wideStage.matches ? `M${x} ${y}Q${cx} ${cy} ${tx} ${ty}` : '';   // with the tag under the stage, the knot alone marks the bloom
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
placeRedo();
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
