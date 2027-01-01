// The note's words on a picture: shared by the gift page's "Save image" and the saved video.
export function wrapLines(ctx, value, maxWidth) {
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
// Words in the largest size, from `from` down to `to`, that keeps them inside a box. Leaves ctx.font set for drawing them.
export function fitLines(ctx, value, { width, height, from, to, leading = 1.42, face = s => `500 ${s}px Figtree, sans-serif` }) {
  let size = from, lines;
  for (;; size -= 2) { ctx.font = face(size); lines = wrapLines(ctx, value, width); if (lines.length * size * leading <= height || size - 2 < to) return { lines, size, face, step: size * leading }; }
}
