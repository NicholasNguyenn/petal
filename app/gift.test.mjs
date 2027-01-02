import assert from 'node:assert/strict';
import { naturalRoses, start } from './model.js';
import { encodeGift, decodeGift, normalizeGift, shorten } from './gift-data.js';
const data = { v: 1, flowers: naturalRoses(), loose: true, rounded: true, to: 'Zoë 🌷', from: 'Alex', message: 'You make the world lovelier.\nAlways. 💛' };
const encoded = await encodeGift(data);
assert.deepEqual(await decodeGift('#' + encoded), normalizeGift(data));
for(const wrap of ['kraft','cream','newspaper'])assert.equal((await decodeGift(await encodeGift({...data,wrap}))).wrap,wrap);
assert.equal(normalizeGift(data).wrap,'kraft');assert.equal(normalizeGift({...data,wrap:'unknown'}).wrap,'kraft');
assert.ok(encoded.length < 5000, 'the bouquet and note fit a practical self-contained link');
for (const filler of ['none', 'some', 'more', 0, 5]) assert.equal((await decodeGift(await encodeGift({ ...data, filler }))).filler, filler);
assert.equal(normalizeGift(data).filler, 'some', 'older links keep their bouquet'); assert.equal(normalizeGift({ ...data, filler: 'lots' }).filler, 'some'); assert.equal(normalizeGift({ ...data, filler: 99 }).filler, 'some');
const raw = 'g1j.' + btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
assert.deepEqual(await decodeGift(raw), normalizeGift(data), 'uncompressed fallback preserves Unicode');
for (const bad of ['', '#oops', '#g1z.****', 'g2j.abc']) await assert.rejects(decodeGift(bad));
for (const change of [{ v: 2 }, { flowers: [] }, { flowers: [...data.flowers, data.flowers[0]] }, { flowers: [{ ...data.flowers[0], width: 999 }] }, { flowers: [{ ...data.flowers[0], species: '__proto__' }] }, { flowers: [{ ...data.flowers[0], id: -2 }] }]) assert.throws(() => normalizeGift({ ...data, ...change }));
assert.equal(normalizeGift({ ...data, to: 'x'.repeat(200), message: 'x'.repeat(900) }).to.length, 60);
assert.equal(normalizeGift({ ...data, message: 'x'.repeat(900) }).message.length, 400);
assert.equal(normalizeGift({ ...data, flowers: start(), loose: true, rounded: true }).rounded, true);
assert.equal(normalizeGift({ ...data, flowers: start(), loose: false, rounded: true }).rounded, false);
const bomb = new TextEncoder().encode(' '.repeat(65000)), zipped = new Uint8Array(await new Response(new Blob([bomb]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
const b64 = btoa(Array.from(zipped,n=>String.fromCharCode(n)).join('')).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
await assert.rejects(decodeGift('g1z.'+b64), /too large/);
console.log(`Gift data: Unicode/self-contained links (${encoded.length} chars), bounded input, decompression limit pass.`);

// Older links also carry stem positions, which the florist's bunch (posy.js) no longer needs.
assert.deepEqual(normalizeGift({ ...data, stems: { s: [], f: [] } }), normalizeGift(data));
const upTo = n => text => text.length <= n;
assert.equal(shorten('Maya', upTo(10)), 'Maya'); assert.equal(shorten('Grandma Josephine', upTo(9)), 'Grandma…'); assert.equal(shorten('Whitcombe', upTo(0)), '…', 'a name that never fits still ends');
