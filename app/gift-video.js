// The card as a video file, made on this device. Where the browser lets a page use its H.264 encoder (WebCodecs), every frame is
// drawn and encoded at its own pace: a slow computer takes longer, but the video never skips. Elsewhere the browser records the
// scene as it plays (MediaRecorder), which can drop frames.
import { createGiftScene } from './gift-scene.js';
import { fitLines } from './gift-note.js';
import { mp4 } from './mp4.js';
import { videoLength, smooth, out, UNWRAP_AT } from './gift-timeline.js';

// Upright and full-screen on a phone, with room for the note under the flowers.
const W = 1080, H = 1920, FPS = 30;
const bits = length => Math.round(Math.min(5e6, 72e6 / length));   // under 10 MB, which every chat app and mailbox takes
const RECORDED = ['video/mp4;codecs=avc1.42E028', 'video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];   // a bare 'video/mp4' last: it may hold a codec chat apps refuse
const page = (k = 1) => Object.assign(document.createElement('canvas'), { width: W * k, height: H * k });

// The gift page's wall, with the sun through its window.
function wall() {
  const canvas = page(), c = canvas.getContext('2d'), paint = c.createLinearGradient(0, 0, 0, H);
  paint.addColorStop(0, '#e9efe2'); paint.addColorStop(.46, '#d3decb'); paint.addColorStop(1, '#bccab3'); c.fillStyle = paint; c.fillRect(0, 0, W, H);
  // Only the blur of four panes drawn off the canvas: a shadow is soft in every browser.
  c.shadowColor = 'rgb(255 253 240 / .62)'; c.shadowBlur = 44; c.shadowOffsetX = 3000; c.fillStyle = '#fff'; c.transform(1, 0, -.34, 1, 0, 0);
  for (const [x, y, h] of [[130, -120, 560], [590, -120, 560], [130, 476, 430], [590, 476, 430]]) c.fillRect(x - 3000, y, 430, h);
  return canvas;
}
// The note as the gift page lays it down: a paper card with the name, the words and who sent them. Null without a note.
function noteCard(gift) {
  const message = gift.message.trim().replace(/\n{3,}/g, '\n\n'), from = gift.from.trim(), to = gift.to.trim(); if (!message && !from) return null;
  const canvas = page(), c = canvas.getContext('2d'), width = 900, pad = 64, inner = width - pad * 2, marker = s => `400 ${s}px "Permanent Marker", "Segoe Print", cursive`;
  const blocks = [];
  if (to) blocks.push({ ...fitLines(c, `Dear ${to},`, { width: inner, height: 110, from: 42, to: 34, face: s => `600 ${s}px Figtree, sans-serif` }), color: '#46544c', after: 18 });
  if (message) blocks.push({ ...fitLines(c, message, { width: inner, height: 560, from: 54, to: 32 }), color: '#17211d', after: 22 });
  if (from) blocks.push({ ...fitLines(c, from, { width: inner, height: 130, from: 62, to: 40, leading: 1.2, face: marker }), color: '#17211d', right: true, after: 0 });
  for (const b of blocks) if (b.lines.length * b.step > 640) b.lines.length = Math.floor(640 / b.step);   // a note of blank lines
  const height = pad * 1.7 + blocks.reduce((sum, b) => sum + b.lines.length * b.step + b.after, 0), left = (W - width) / 2, top = H - 96 - height;
  c.translate(W / 2, top + height / 2); c.rotate(-.018); c.translate(-W / 2, -top - height / 2);
  c.shadowColor = 'rgb(60 44 20 / .5)'; c.shadowBlur = 46; c.shadowOffsetY = 26; c.fillStyle = '#fff9ec'; c.beginPath(); c.roundRect(left, top, width, height, 8); c.fill(); c.shadowColor = 'transparent';
  let y = top + pad * .85; c.textBaseline = 'middle';
  for (const b of blocks) {
    c.font = b.face(b.size); c.fillStyle = b.color; c.textAlign = b.right ? 'right' : 'left';
    for (const line of b.lines) { c.fillText(line, b.right ? left + width - pad : left + pad, y + b.step / 2); y += b.step; }
    y += b.after;
  }
  return { canvas, height };
}

const canRecord = () => window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? RECORDED.find(type => MediaRecorder.isTypeSupported(type)) : '';
async function encoding(length) {
  // The software encoder first: a graphics card's can leave a green line down the right edge, as 1080 is no multiple of 16.
  for (const hardwareAcceleration of ['prefer-software', 'no-preference']) for (const codec of ['avc1.42E028', 'avc1.4D4028', 'avc1.640028']) {
    const config = { codec, width: W, height: H, bitrate: bits(length), framerate: FPS, hardwareAcceleration };
    try { if ((await window.VideoEncoder?.isConfigSupported(config))?.supported) return config; } catch { /* Try the next one. */ }
  }
  return null;
}
// Lets the page breathe between frames. A timer would do, but browsers slow those to a crawl in a tab nobody is looking at.
const turn = () => new Promise(resolve => { const { port1, port2 } = new MessageChannel(); port1.onmessage = () => { port1.close(); resolve(); }; port2.postMessage(0); });
async function encodeVideo(canvas, draw, config, count, { onProgress, stop }) {
  const samples = []; let avcC = null, failed = null;
  const encoder = new VideoEncoder({ error: error => { failed = error; }, output: (chunk, meta) => {
    const bytes = new Uint8Array(chunk.byteLength); chunk.copyTo(bytes); samples.push({ bytes, key: chunk.type === 'key' });
    const about = meta?.decoderConfig?.description; if (about && !avcC) avcC = new Uint8Array(ArrayBuffer.isView(about) ? about.buffer.slice(about.byteOffset, about.byteOffset + about.byteLength) : about.slice(0));
  } });
  try {
    encoder.configure(config);
    for (let i = 0; i < count; i++) {
      draw(i / FPS); const frame = new VideoFrame(canvas, { timestamp: i * 1e6 / FPS, duration: 1e6 / FPS }); encoder.encode(frame, { keyFrame: i % (FPS * 2) === 0 }); frame.close();
      await turn(); while (encoder.encodeQueueSize > 4 && !failed) await Promise.race([new Promise(resolve => encoder.addEventListener('dequeue', resolve, { once: true })), new Promise(resolve => setTimeout(resolve, 100))]);
      stop(); if (failed) throw failed; onProgress((i + 1) / count);
    }
    await encoder.flush();
  } finally { if (encoder.state !== 'closed') encoder.close(); }
  if (samples.length !== count || !avcC) throw new Error('The encoder left out part of the video.');
  return new File(mp4({ width: W, height: H, fps: FPS, samples, avcC }), 'petal-flowers.mp4', { type: 'video/mp4' });
}
async function recordVideo(canvas, draw, type, length, { onProgress, stop }) {
  draw(0); const stream = canvas.captureStream(FPS); let recorder = null;
  const onVisible = () => { if (document.hidden && recorder?.state === 'recording') recorder.pause(); else if (!document.hidden && recorder?.state === 'paused') recorder.resume(); };
  const take = async (long, tell) => {
    const chunks = []; recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: bits(length) });
    const finished = new Promise((resolve, reject) => { recorder.ondataavailable = e => { chunks.push(e.data); }; recorder.onstop = resolve; recorder.onerror = e => reject(e.error); }); finished.catch(() => {});
    recorder.start();
    for (let t = 0, last = performance.now(); t < long && recorder.state !== 'inactive';) {
      const now = await new Promise(requestAnimationFrame); stop(); if (recorder.state === 'recording') t += Math.max(0, now - last) / 1000; last = now;
      draw(t); tell(t);
    }
    await new Promise(resolve => setTimeout(resolve, 3000)); stop();   // stopping at once would throw away pictures still being encoded
    if (recorder.state !== 'inactive') recorder.stop(); await finished; return chunks;
  };
  document.addEventListener('visibilitychange', onVisible);
  try {
    // A browser's first recording can lose seconds while its encoder starts, so a short one is made and thrown away.
    await take(3, t => onProgress(t / (length + 4.5)));
    const chunks = await take(length + 1.5, t => onProgress(Math.min(1, (t + 3) / (length + 4.5))));
    const kind = (recorder.mimeType || type).split(';')[0], file = new File(chunks, `petal-flowers.${kind === 'video/mp4' ? 'mp4' : 'webm'}`, { type: kind });
    // An encoder that can't keep up loses the end, and the note with it. Better no video than that one.
    const check = document.createElement('video'); check.src = URL.createObjectURL(file);
    await new Promise(resolve => { check.onloadedmetadata = check.onerror = resolve; }); URL.revokeObjectURL(check.src);
    if (!(check.duration > length - .5)) throw new Error('This browser couldn’t keep up with the video.');
    return file;
  } finally { document.removeEventListener('visibilitychange', onVisible); if (recorder && recorder.state !== 'inactive') recorder.stop(); stream.getTracks().forEach(track => track.stop()); }
}
// Resolves to a File. `onProgress` is given 0 to 1; aborting `signal` rejects with an AbortError.
export async function makeGiftVideo(gift, { onProgress = () => {}, signal }) {
  const length = videoLength(gift.message.trim().length), config = await encoding(length), type = canRecord(); if (!config && !type) throw new Error('This browser can’t make a video.');
  const stage = document.createElement('div'), stop = () => signal?.throwIfAborted(), nothing = () => {}; stage.inert = true;
  Object.assign(stage.style, { position: 'fixed', left: '-9999px', top: '0', width: `${W / 2}px`, height: `${H / 2}px` }); document.body.append(stage);
  let scene = null;
  try {
    await Promise.all(['400 60px "Permanent Marker"', '500 40px Figtree', '600 40px Figtree'].map(font => document.fonts.load(font).catch(nothing)));
    scene = createGiftScene(stage, gift, { control: document.createElement('button'), onPhase: nothing, onReady: nothing, onNote: nothing });
    await scene.attachBouquet(gift.flowers); scene.stop(); stop();
    const back = wall(), card = noteCard(gift), canvas = page(config ? 1 : 2 / 3), c = canvas.getContext('2d'), rise = card ? 130 + Math.max(0, 570 - (H - 96 - card.height) / 2) : 45;   // the flowers stand higher over a long note
    if (!config) c.scale(2 / 3, 2 / 3);   // live recording has to keep up, so it is smaller
    const draw = t => {
      c.drawImage(back, 0, 0); c.drawImage(scene.film(t, 2, rise), 0, 0, W, H);
      const noted = t - UNWRAP_AT - 4.1; if (card && noted > 0) { c.save(); c.globalAlpha = smooth(noted / .5); c.translate(0, 120 * (1 - out(noted))); c.drawImage(card.canvas, 0, 0); c.restore(); }
    };
    return await (config ? encodeVideo(canvas, draw, config, Math.round(length * FPS), { onProgress, stop }) : recordVideo(canvas, draw, type, length, { onProgress, stop }));
  } finally { scene?.stop(); scene?.dispose(); stage.remove(); }
}
