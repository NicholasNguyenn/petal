import assert from 'node:assert/strict';
import { mp4 } from './mp4.js';
const samples = Array.from({ length: 90 }, (_, i) => ({ bytes: new Uint8Array(100 + i).fill(i + 1), key: i % 60 === 0 }));
const file = Buffer.concat(mp4({ width: 1080, height: 1920, fps: 30, samples, avcC: new Uint8Array([1, 66, 224, 40]) }));
const boxes = new Map();
(function walk(from, to) {
  while (from < to) {
    const size = file.readUInt32BE(from), type = file.toString('latin1', from + 4, from + 8); assert.ok(size >= 8 && from + size <= to, `${type} fits its parent`);
    boxes.set(type, from + 8); if (['moov', 'trak', 'mdia', 'minf', 'stbl'].includes(type)) walk(from + 8, from + size); from += size;
  }
  assert.equal(from, to, 'the boxes fill their parent exactly');
})(0, file.length);
assert.deepEqual(['ftyp', 'moov', 'mdat'].map(t => boxes.get(t)).toSorted((a, b) => a - b), ['ftyp', 'moov', 'mdat'].map(t => boxes.get(t)), 'the index comes before the pictures');
assert.equal(file.readUInt32BE(boxes.get('stco') + 8), boxes.get('mdat')); assert.equal(file[boxes.get('mdat')], 1);
assert.equal(file.readUInt32BE(boxes.get('mvhd') + 16), 3000, '90 frames at 30 a second last 3 s');
assert.deepEqual([0, 1, 2].map(i => file.readUInt32BE(boxes.get('stss') + 4 + i * 4)), [2, 1, 61], 'pictures that can be skipped to');
assert.equal(file.readUInt32BE(boxes.get('stsz') + 12 + 89 * 4), 189);
console.log('MP4: nested box sizes, sample table, offsets and duration pass.');
