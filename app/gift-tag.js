// A printable gift tag with the card's words: one A4 page at real size, drawn on a canvas (so any language the
// device can show prints too) and saved through pdf.js. The shape is the Petal logo's luggage tag.
import { jpegPdf } from './pdf.js';

export const TAG = { width: 130, height: 72 };  // mm
const INK = '#17211d', SOFT = '#46544c', MARIGOLD = '#ffd83d', LEAD = 1.35;
const INSIDE = { x: 24, y: 8, width: 98, height: 56 }, HOLE = { x: 12, y: 36, r: 3 };  // a standard punch is 6 mm

const graphemes = text => typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map(g => g.segment) : [...text];
// Breaks at spaces; a run without any (Chinese, a long link) breaks between letters.
function wrap(text, width, measure) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (measure(next) <= width) { line = next; continue; }
      if (line) lines.push(line);
      line = '';
      if (measure(word) <= width) { line = word; continue; }
      for (const g of graphemes(word)) { if (line && measure(line + g) > width) { lines.push(line); line = ''; } line += g; }
    }
    lines.push(line);
  }
  return lines;
}
// The largest size (mm) from max down to min whose wrapped lines fit the box. Words that still don't fit lose their
// own line breaks, then go as small as it takes. measure(text, size) → width.
export function fitText(text, { width, height, max, min }, measure) {
  const tidy = text.replace(/\r/g, '').replace(/\n\s*\n\s*/g, '\n\n').trim(), flat = tidy.replace(/\s+/g, ' ');
  for (const [words, floor] of [[tidy, min], [flat, min], [flat, .2]]) for (let size = max; size >= floor - 1e-9; size -= .1) {
    const lines = wrap(words, width, t => measure(t, size));
    if (lines.length * size * LEAD <= height) return { size, lines };
  }
  return { size: .2, lines: wrap(flat, width, t => measure(t, .2)) };
}

// The bundled fonts hold Latin letters only; anything else is set whole in the device's own font, not letter by letter.
const latin = text => /^[\n\r\u0020-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2026]*$/.test(text);
const rightToLeft = text => /^[^A-Za-z\u00c0-\u024f]*[\u0590-\u08ff\ufb1d-\ufefc]/.test(text);

// Draws the tag with its top-left corner at the context's origin, in millimetres.
export function drawTag(ctx, { to = '', message = '', from = '' }) {
  const { width: w, height: h } = TAG, { x, y, width, height } = INSIDE, r = 4;
  [to, message, from] = [to, message, from].map(t => t.trim());
  const shape = new Path2D(); shape.moveTo(16, 0); shape.lineTo(w - r, 0); shape.arcTo(w, 0, w, r, r); shape.lineTo(w, h - r); shape.arcTo(w, h, w - r, h, r); shape.lineTo(16, h); shape.lineTo(0, h * .66); shape.lineTo(0, h * .34); shape.closePath();
  ctx.save();
  ctx.fillStyle = ctx.strokeStyle = MARIGOLD; ctx.lineWidth = 2; ctx.fill(shape); ctx.stroke(shape);  // color runs 1 mm past the cut, so a wobbly cut leaves no white edge
  ctx.strokeStyle = INK; ctx.lineWidth = .2; ctx.setLineDash([2, 1.4]); ctx.stroke(shape); ctx.setLineDash([]);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(HOLE.x, HOLE.y, HOLE.r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.globalAlpha = .28; ctx.beginPath(); ctx.arc(HOLE.x, HOLE.y, HOLE.r + 1.6, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.clip(shape); ctx.fillStyle = INK; ctx.textBaseline = 'middle';
  const face = (kind, text) => !latin(text) ? ['700', 'system-ui, sans-serif'] : kind === 'name' ? ['400', "'Permanent Marker', 'Segoe Print', cursive"] : ['600', 'Figtree, system-ui, sans-serif'];
  // Fonts are set at 100 px and scaled, because browsers round or refuse sizes of a few thousandths of a page.
  const set = (kind, text, top, room, max, min) => {
    const [weight, family] = face(kind, text); ctx.font = `${weight} 100px ${family}`;
    const fit = fitText(text, { width, height: room, max, min }, (t, size) => ctx.measureText(t).width * size / 100);
    return { ...fit, font: ctx.font, top, tall: fit.lines.length * fit.size * LEAD, rtl: rightToLeft(text) };
  };
  const put = ({ size, lines, font, top, rtl }) => {
    ctx.font = font; ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = 'start';
    lines.forEach((line, i) => { ctx.save(); ctx.translate(rtl ? x + width : x, top + (i + .5) * size * LEAD); ctx.scale(size / 100, size / 100); ctx.fillText(line, 0, 0); ctx.restore(); });
  };
  const blank = !to && !message && !from;  // room to write by hand
  const head = to || blank ? set('name', `For ${to}`, y, 14, 8, 3.4) : null, foot = from || blank ? set('words', `From ${from}`, 0, 10, 4.4, 2.8) : null;
  if (head) put(head);
  if (foot) { foot.top = y + height - foot.tall; put(foot); }
  if (message) {
    const top = y + (head ? head.tall + 2 : 0), room = y + height - (foot ? foot.tall + 2 : 0) - top, body = set('words', message, top, room, 6, 2.4);
    body.top += (room - body.tall) / 2; put(body);
  }
  if (blank) { ctx.strokeStyle = SOFT; ctx.beginPath(); for (const line of [30, 39, 48]) { ctx.moveTo(x, line); ctx.lineTo(x + width, line); } ctx.stroke(); }
  ctx.restore();
}
const fontsReady = () => Promise.all([document.fonts.load("400 20px 'Permanent Marker'"), document.fonts.load('600 20px Figtree'), document.fonts.load('500 20px Figtree')]);

export async function previewTag(canvas, words) {
  await fontsReady();
  const scale = 7, pad = 1.5; canvas.width = (TAG.width + 2 * pad) * scale; canvas.height = (TAG.height + 2 * pad) * scale;
  const ctx = canvas.getContext('2d'); ctx.scale(scale, scale); ctx.translate(pad, pad); drawTag(ctx, words);
}

export async function tagPdf(words) {
  await fontsReady();
  const scale = 300 / 25.4, canvas = document.createElement('canvas'); canvas.width = Math.round(210 * scale); canvas.height = Math.round(297 * scale);
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.scale(scale, scale);
  ctx.save(); ctx.translate((210 - TAG.width) / 2, 40); drawTag(ctx, words); ctx.restore();
  ctx.fillStyle = SOFT; ctx.font = '500 4px Figtree, system-ui, sans-serif'; ctx.textAlign = 'center';
  ['Print at 100%, on thick paper if you have it.', 'Cut along the dashed line, punch the circle and thread your twine.'].forEach((line, i) => ctx.fillText(line, 105, 126 + i * 6));
  const blob = await new Promise(done => canvas.toBlob(done, 'image/jpeg', .93));
  if (!blob) throw new Error('This browser couldn’t draw the tag. Try again on another device.');
  return jpegPdf([{ jpeg: new Uint8Array(await blob.arrayBuffer()), width: canvas.width, height: canvas.height }]);
}
