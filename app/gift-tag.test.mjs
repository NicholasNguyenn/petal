import assert from 'node:assert/strict';
import { fitText } from './gift-tag.js';
// A stand-in font: every letter half as wide as it is tall, Chinese letters square.
const measure = (text, size) => [...text].reduce((w, c) => w + (c > '\u2e80' ? 1 : .5), 0) * size;
const box = { width: 98, height: 36, max: 6, min: 2.4 };
const cases = { short: 'Happy birthday!', long: 'With love, always. '.repeat(21).slice(0, 400), unbroken: 'x'.repeat(400), chinese: '花'.repeat(400), 'line breaks': 'a\n'.repeat(200), 'blank lines': 'Hello\n\n\n\n\nthere' };
for (const [name, text] of Object.entries(cases)) {
  const { size, lines } = fitText(text, box, measure);
  assert.ok(lines.length * size * 1.35 <= box.height + 1e-6, `${name} fits the height`);
  assert.ok(lines.every(line => measure(line, size) <= box.width + 1e-6), `${name} fits the width`);
  assert.equal(lines.join('').replace(/\s/g, ''), text.replace(/\s/g, ''), `${name} keeps every letter`);
}
assert.equal(fitText('Happy birthday!', box, measure).size, 6, 'short words stay large');
assert.deepEqual(fitText(cases['blank lines'], box, measure).lines, ['Hello', '', 'there']);
console.log('Gift tag: long, unbroken, non-Latin and many-line messages stay inside the tag.');
