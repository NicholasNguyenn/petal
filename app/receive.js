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
// Paper being unwrapped: a few soft, uneven crackles of filtered noise.
function rustle() {
  if (!enabledSound || !audio || document.hidden) return;
  const { context, gain, voices } = audio, noise = context.createBuffer(1, context.sampleRate * .5, context.sampleRate), data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (Math.random() < .12 ? 1 : .25);
  for (const [at, length, pitch, level] of [[.1, .16, 5200, .05], [.5, .34, 3100, .13], [.78, .22, 4300, .1], [1.1, .42, 2500, .12], [1.62, .3, 3600, .07], [2.2, .4, 2200, .05]]) {
    const source = context.createBufferSource(), band = context.createBiquadFilter(), envelope = context.createGain(), start = context.currentTime + at;
    source.buffer = noise; source.playbackRate.value = .7 + Math.random() * .5; band.type = 'bandpass'; band.frequency.value = pitch; band.Q.value = .7;
    envelope.gain.setValueAtTime(.0001, start); envelope.gain.exponentialRampToValueAtTime(level * 2, start + length * .25); envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
    source.connect(band); band.connect(envelope); envelope.connect(gain); source.start(start); source.stop(start + length); voices.add(source);
    source.onended = () => { voices.delete(source); source.disconnect(); band.disconnect(); envelope.disconnect(); };
  }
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
  $('skip').hidden = !['loading','arrival','opening'].includes(next);
  if (next === 'arrival' || next === 'waiting') {
    delete document.body.dataset.note; $('personal-note').hidden = true;
    $('gift-status').textContent = next === 'arrival' ? 'A wrapped bouquet is arriving.' : 'Your bouquet is ready to unwrap.';
    if (next === 'waiting' && ready && focusOnArrival) {
      focusOnArrival = false; requestAnimationFrame(() => $('open-card').focus({preventScroll:true}));
    }
  }
  if (next === 'opening') { rustle(); $('gift-status').textContent = 'Unwrapping.'; }
  if (next === 'open') { showNote(); $('gift-status').textContent = gift.message.trim() ? 'Unwrapped. Flowers and a note.' : 'Unwrapped. Your flowers.'; }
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
    // A postcard: the bouquet on its table above, the note on cream paper below.
    const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1600; const c = canvas.getContext('2d'), photo = gift.message.trim() || gift.from ? 1100 : 1440;
    c.fillStyle = '#fff9ec'; c.fillRect(0, 0, 1080, 1600);
    const wall = c.createLinearGradient(0, 0, 0, photo); wall.addColorStop(0, '#eef3e8'); wall.addColorStop(1, '#c6d3bd'); c.fillStyle = wall; c.fillRect(0, 0, 1080, photo);
    const scale = Math.max(1080 / image.width, photo / image.height), sw = 1080 / scale, sh = photo / scale;
    c.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, 0, 0, 1080, photo);
    c.textAlign = 'center'; c.fillStyle = '#17211d';
    let font = 38, lines;
    do { c.font = `500 ${font}px Figtree, sans-serif`; lines = wrapLines(c, gift.message, 860); if (lines.length * font * 1.42 <= 260) break; font -= 2; } while (font > 18);
    const step = font * 1.42, top = photo + 90 + Math.max(0, (260 - lines.length * step) / 2);
    lines.forEach((line, i) => c.fillText(line, 540, top + i * step));
    c.font = '400 44px "Permanent Marker", cursive'; c.fillText(gift.from, 540, 1500, 900);
    c.font = '600 18px Figtree, sans-serif'; c.fillStyle = '#5b675f'; c.fillText('Petal', 540, 1564);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png')); if (!blob) throw new Error('Image unavailable');
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'petal-keepsake.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    $('keep-status').textContent = 'Image saved.';
  } catch { $('keep-status').textContent = 'The image couldn’t be saved. Try again.'; }
  finally { $('keep').disabled = false; }
});

async function init() {
  try {
    gift = portable?.packet ? await decodeGift(portable.packet) : location.hash ? await decodeGift(location.hash) : normalizeGift({ v: 1, flowers: naturalRoses(), loose: true, rounded: true, to: '', from: '', message: '' });
  } catch (error) { fallback(error, true); return; }
  document.body.dataset.hasNote = String(Boolean(gift.message.trim() || gift.from));
  $('gift-note').textContent = gift.message;
  $('gift-signature').textContent = gift.from;
  $('note-heading').textContent = gift.to ? `Dear ${gift.to},` : 'Note';
  $('note-heading').classList.toggle('sr', !gift.to || !gift.message.trim());
  document.title = gift.to ? `Flowers for ${gift.to} · Petal` : 'Flowers for you · Petal';
  try {
    const { createGiftScene } = await import('./gift-scene.js');
    // The tag is drawn once, so its lettering has to be ready first.
    await Promise.race([document.fonts.load('400 60px "Permanent Marker"'), new Promise(resolve => setTimeout(resolve, 1500))]).catch(() => {});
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
