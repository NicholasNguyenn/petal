import { naturalRoses } from './model.js';
import { decodeGift, normalizeGift } from './gift-data.js';
import { unpackLayout } from './settle.js';
import { tallVase } from './dome.js';
const $ = id => document.getElementById(id);
let controller = null, gift = null, worker = null, ready = false, phase = 'loading', queuedSkip = false, focusOnArrival = false;
const portable=window.PETAL_GIFT;
const preview = !portable && new URLSearchParams(location.search).has('preview');
let workerUrl=null,loadTimer=null;
$('edit-card').hidden = !preview;
let audio = null, enabledSound = false;
async function setSound(on) {
  try {
    if (on && !audio) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error('Sound unavailable');
      const context = new Audio(), gain = context.createGain(); gain.gain.value = .45; gain.connect(context.destination); audio = { context, gain, voices: new Set() };
    }
    if (on) { await audio.context.resume(); audio.gain.gain.setTargetAtTime(.45, audio.context.currentTime, .02); }
    else if (audio) { audio.gain.gain.setTargetAtTime(0, audio.context.currentTime, .015); for (const voice of audio.voices) { try { voice.stop(); } catch {} } audio.voices.clear(); }
    enabledSound = on; $('sound').setAttribute('aria-pressed', String(on)); $('sound').querySelector('span').textContent = on ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-label', on ? 'Mute sound' : 'Turn on sound');
  } catch { $('sound').querySelector('span').textContent = 'Sound unavailable'; $('sound').disabled = true; }
}
function chime() {
  if (!enabledSound || !audio || document.hidden) return;
  const { context, gain, voices } = audio;
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => {
    const oscillator = context.createOscillator(), envelope = context.createGain(), at = context.currentTime + i * .14;
    oscillator.type = 'sine'; oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0, at); envelope.gain.linearRampToValueAtTime(i === 3 ? .022 : .043, at + .016); envelope.gain.exponentialRampToValueAtTime(.0001, at + 1.7);
    oscillator.connect(envelope); envelope.connect(gain); oscillator.start(at); oscillator.stop(at + 1.8); voices.add(oscillator);
    oscillator.onended = () => { voices.delete(oscillator); oscillator.disconnect(); envelope.disconnect(); };
  });
}
$('sound').addEventListener('click', () => setSound(!enabledSound));
document.addEventListener('visibilitychange', () => { if (document.hidden && audio) audio.gain.gain.setTargetAtTime(0, audio.context.currentTime, .03); else if (enabledSound && audio) audio.gain.gain.setTargetAtTime(.45, audio.context.currentTime, .03); });
function showNote() {
  $('personal-note').hidden = false;
  requestAnimationFrame(() => { document.body.dataset.note = 'true'; });
}
function setPhase(next) {
  phase = next; document.body.dataset.phase = next;
  $('open-card').disabled = !ready || next !== 'waiting';
  $('skip').hidden = !['arrival','opening'].includes(next);
  if (next === 'arrival' || next === 'waiting') {
    delete document.body.dataset.note; $('personal-note').hidden = true;
    $('gift-status').textContent = next === 'arrival' ? 'Card arriving.' : 'Card ready to open.';
    if (next === 'waiting' && ready && focusOnArrival) {
      focusOnArrival = false; requestAnimationFrame(() => $('open-card').focus({preventScroll:true}));
    }
  }
  if (next === 'opening') { chime(); $('gift-status').textContent = 'Card opening.'; }
  if (next === 'open') { showNote(); $('gift-status').textContent = gift.message.trim() ? 'Card open. Flowers and note.' : 'Card open. Flowers.'; }
}
function fallback(error, invalid = false) {
  clearTimeout(loadTimer);worker?.terminate(); worker = null;if(workerUrl)URL.revokeObjectURL(workerUrl); controller?.stop(); phase = 'fallback';
  $('open-card').hidden = true; $('skip').hidden = true;
  if (invalid || !gift) {
    document.body.dataset.phase = 'error'; $('gift-error').hidden = false;
    $('gift-error-text').textContent = /newer browser|too large/.test(error.message) ? error.message : (portable?'This gift file is incomplete. Ask the sender for another copy.':'This link is incomplete. Ask the sender for the full link.');
    return;
  }
  document.body.dataset.phase = 'fallback'; showNote(); $('keep').hidden = true;
  $('gift-status').textContent = 'The 3D view could not load. Your note is available.';
  $('keep-status').textContent=gift.message.trim()?'The flowers couldn’t load. Your message is still here.':'The flowers couldn’t load in this browser. Retry or try another browser.';
  $('retry-gift').hidden=false;
}
$('retry-gift').addEventListener('click',()=>location.reload());
$('open-card').addEventListener('click', () => controller?.open());
$('open-card').addEventListener('focus', () => controller?.peek($('open-card').matches(':focus-visible')));
$('open-card').addEventListener('blur', () => controller?.peek(false));
if (new URLSearchParams(location.search).has('embed')) document.body.dataset.embed = 'true';
// A downloaded gift file opens from disk, where links back to Petal lead nowhere: the tag stays as a signature.
if (portable) { document.getElementById('made-with').textContent = 'Made with Petal, a bouquet builder for cards and 3D prints.'; document.getElementById('make-back')?.remove(); document.querySelector('.petal-tag')?.removeAttribute('href'); }
// With reduced motion the card opens straight to the bouquet and note, as the Skip control does.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) queuedSkip = true;
$('skip').addEventListener('click', () => { if (controller && ready) controller.open(true); else queuedSkip = true; });
$('replay').addEventListener('click', e => { $('keep-status').textContent = ''; focusOnArrival = e.detail === 0; controller?.replay(); });

function wrapLines(ctx, value, maxWidth) {
  const lines = []; let line = '';
  for (const paragraph of value.split('\n')) {
    for (const word of paragraph.split(/\s+/)) {
      if (ctx.measureText(word).width > maxWidth) {
        if (line) { lines.push(line); line = ''; }
        for (const char of word) { if (ctx.measureText(line + char).width > maxWidth) { lines.push(line); line = char; } else line += char; }
      } else if (ctx.measureText(line ? line + ' ' + word : word).width > maxWidth) { lines.push(line); line = word; }
      else line = line ? line + ' ' + word : word;
    }
    lines.push(line); line = '';
  }
  return lines;
}
$('keep').addEventListener('click', async () => {
  if (!controller || phase !== 'open') return;
  $('keep').disabled = true;
  try {
    const image = new Image(); image.src = controller.capture(); await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1600; const c = canvas.getContext('2d');
    const background = c.createRadialGradient(540, 610, 70, 540, 690, 1000); background.addColorStop(0, '#251825'); background.addColorStop(1, '#09080f'); c.fillStyle = background; c.fillRect(0, 0, 1080, 1600);
    const portrait = image.width < image.height;
    const sw = portrait ? image.width : Math.min(image.width, image.height * .96), sh = portrait ? Math.min(image.height * .76, image.width * 1.5) : image.height;
    const sx = (image.width - sw) / 2, sy = portrait ? image.height * .13 : 0, scale = Math.min(1080 / sw, 1020 / sh);
    c.drawImage(image, sx, sy, sw, sh, (1080 - sw * scale) / 2, 145 + (1020 - sh * scale) / 2, sw * scale, sh * scale);
    c.textAlign = 'center'; c.fillStyle = '#d9b990'; c.font = '22px Figtree, sans-serif';
    if (gift.to) wrappedHeader(c, `FOR ${gift.to.toUpperCase()}`);
    let font = 40, lines;
    do { c.font = `500 ${font}px "Cormorant Garamond", Georgia, serif`; lines = wrapLines(c, gift.message, 880); if (lines.length * font * 1.3 <= 235) break; font -= 2; } while (font > 20);
    c.fillStyle = '#f4e6de'; const step = font * 1.3, top = 1220 + Math.max(0, (235 - lines.length * step) / 2);
    lines.forEach((line, i) => c.fillText(line, 540, top + i * step));
    c.font = 'italic 30px "Cormorant Garamond", Georgia, serif'; c.fillStyle = '#d9b2bb'; c.fillText(gift.from ? `— ${gift.from}` : '', 540, 1510, 920);
    c.font = '15px Figtree, sans-serif'; c.fillStyle = '#8c7b8e'; c.fillText('Petal', 540, 1560);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png')); if (!blob) throw new Error('Image unavailable');
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'petal-keepsake.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    $('keep-status').textContent = 'Image saved.';
  } catch { $('keep-status').textContent = 'The image couldn’t be saved. Try again.'; }
  finally { $('keep').disabled = false; }
});
function wrappedHeader(c, value) { wrapLines(c, value, 900).slice(0, 2).forEach((line, i) => c.fillText(line, 540, 85 + i * 28)); }

async function init() {
  try {
    gift = portable?.packet ? await decodeGift(portable.packet) : location.hash ? await decodeGift(location.hash) : normalizeGift({ v: 1, flowers: naturalRoses(), loose: true, rounded: true, to: '', from: '', message: '' });
  } catch (error) { fallback(error, true); return; }
  document.body.dataset.hasMessage = String(gift.message.trim().length > 0);
  $('gift-note').textContent = gift.message;
  $('gift-signature').textContent = gift.from ? `— ${gift.from}` : '';
  $('note-heading').textContent = gift.to ? `For ${gift.to}` : 'Note';
  $('note-heading').classList.toggle('sr', !gift.to);
  document.title = gift.to ? `For ${gift.to} · Petal` : 'A card for you · Petal';
  try {
    const { createGiftScene } = await import('./gift-scene.js'); await document.fonts.ready;
    controller = createGiftScene($('gift-stage'), gift, {
      control: $('open-card'), onPhase: setPhase, onNote: showNote,
      onReady: () => { ready = true; $('open-card').disabled = phase !== 'waiting'; if (queuedSkip) controller.open(true); },
    });
    // A gift file, or a link that carries the sender's arrangement, shows exactly that without settling again.
    let posed=portable?.poses||(gift.stems&&unpackLayout(gift.flowers,gift.stems,gift.rounded?tallVase(gift.flowers):undefined));
    if(!posed&&preview){try{
      const saved=JSON.parse(sessionStorage.getItem('petal:export'))?.poses;
      if(Array.isArray(saved?.at)&&saved.at.length===gift.flowers.length&&gift.flowers.every(f=>saved.at.some(([id])=>id===f.id)))posed=saved;
    }catch{/* A normal shared link can always arrange itself. */}}
    if(posed){controller.attachBouquet(gift.flowers,{...posed,at:new Map(posed.at)});return;}
    worker=portable ? new Worker(workerUrl=URL.createObjectURL(new Blob([portable.worker],{type:'text/javascript'}))) : new Worker(new URL('./gift-worker.js',document.baseURI),{type:'module'});
    loadTimer=setTimeout(()=>fallback(new Error('The bouquet took too long to load.')),60000);
    worker.onmessage = ({ data }) => {
      clearTimeout(loadTimer);worker.terminate(); worker = null;if(workerUrl)URL.revokeObjectURL(workerUrl);
      if (data.error) { fallback(new Error(data.error)); return; }
      try { controller.attachBouquet(gift.flowers, data.result); } catch (error) { fallback(error); }
    };
    worker.onerror = () => fallback(new Error('The flowers could not be prepared.'));
    worker.postMessage({ flowers: gift.flowers, loose: gift.loose, rounded: gift.rounded });
  } catch (error) { fallback(error); }
}
init();
