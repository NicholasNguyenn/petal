import assert from 'node:assert/strict';
import { jpegPdf } from './pdf.js';
// Two stand-in "JPEGs": the writer copies the bytes and never decodes them.
const jpeg = n => Uint8Array.from({ length: n }, (_, i) => (i * 37) & 255);
const pages = [{ jpeg: jpeg(300), width: 1240, height: 1754 }, { jpeg: jpeg(512), width: 1240, height: 1754 }, { jpeg: jpeg(7), width: 10, height: 14 }];
const bytes = jpegPdf(pages), text = Buffer.from(bytes).toString('latin1');
assert.ok(text.startsWith('%PDF-1.4\n%'), 'header');
assert.ok(text.endsWith('%%EOF\n'), 'end marker');
assert.equal(text.match(/\/Type \/Page /g).length, pages.length, 'one page object per image');
assert.ok(text.includes(`/Count ${pages.length}`), 'page count');
assert.equal(text.match(/\/Filter \/DCTDecode/g).length, pages.length);
// The xref offsets point at each object, and startxref at the xref table.
const startxref = +text.match(/startxref\n(\d+)\n%%EOF/)[1];
assert.ok(text.startsWith('xref\n', startxref), 'startxref');
const [, first, count] = text.slice(startxref).match(/^xref\n(\d+) (\d+)\n/);
assert.equal(+first, 0); assert.equal(+count, 2 + pages.length * 3 + 1);
const entries = text.slice(startxref).split('\n').slice(3, 3 + +count - 1);
entries.forEach((e, i) => { assert.match(e, /^\d{10} 00000 n $/); assert.ok(text.startsWith(`${i + 1} 0 obj`, +e.slice(0, 10)), `object ${i + 1}`); });
assert.match(text, /trailer\n<< \/Size \d+ \/Root 1 0 R >>/);
// Each image stream holds exactly its JPEG bytes.
pages.forEach((p, i) => { const at = text.indexOf('stream\n', text.indexOf(`/Length ${p.jpeg.length} >>`)) + 7; assert.deepEqual(bytes.slice(at, at + p.jpeg.length), p.jpeg, `page ${i + 1} image`); });
assert.throws(() => jpegPdf([]));
console.log('PDF writer: header, objects, xref offsets, trailer and page count pass.');
