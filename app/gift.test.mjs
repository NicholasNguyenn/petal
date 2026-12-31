import assert from 'node:assert/strict';
import { naturalRoses, start } from './model.js';
import { encodeGift, decodeGift, normalizeGift, shorten } from './gift-data.js';
const data = { v: 1, flowers: naturalRoses(), loose: true, rounded: true, to: 'Zoë 🌷', from: 'Alex', message: 'You make the world lovelier.\nAlways. 💛' };
const encoded = await encodeGift(data);
assert.deepEqual(await decodeGift('#' + encoded), normalizeGift(data));
for(const wrap of ['kraft','cream','newspaper'])assert.equal((await decodeGift(await encodeGift({...data,wrap}))).wrap,wrap);
assert.equal(normalizeGift(data).wrap,'kraft');assert.equal(normalizeGift({...data,wrap:'unknown'}).wrap,'kraft');
assert.ok(encoded.length < 5000, 'the bouquet and note fit a practical self-contained link');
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

// A link carries the sender's loose arrangement (settle.js packLayout), and the card rebuilds the same placements.
{
  const { settle, packLayout, unpackLayout } = await import('./settle.js');
  const flowers = start('two roses, two daisies, one tulip and one lavender'), placed = settle(flowers), stems = packLayout(flowers, placed);
  const card = { v: 1, flowers, loose: true, rounded: false, to: 'Mai', from: 'Nick', message: 'Hi', stems };
  const link = await encodeGift(card), back = await decodeGift(link);
  assert.deepEqual(back.stems, JSON.parse(JSON.stringify(stems)), 'the arrangement survives the link');
  assert.ok(link.length < 3000, `a link with its arrangement stays short (${link.length} chars)`);
  const rebuilt = unpackLayout(back.flowers, back.stems), d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  for (const f of flowers) assert.ok(d(placed.at.get(f.id), rebuilt.at.get(f.id)) < 0.01 && d(placed.at.get(f.id).head, rebuilt.at.get(f.id).head) < 1e-4, `${f.species} lands where the sender saw it`);
  assert.deepEqual(rebuilt.fillers.map(p => [p.kind, p.bend]), placed.fillers.map(p => [p.kind, p.bend]));
  for (const p of placed.fillers) assert.ok(rebuilt.fillers.some(q => d(p, q) < 0.01), 'fillers land where the sender saw them');
  // Out-of-range or mismatched arrangements are dropped (the card arranges itself), never trusted.
  for (const bad of [{ s: stems.s.slice(1), f: [] }, { s: stems.s.map((q, i) => i ? q : [999, ...q.slice(1)]), f: [] }, { s: stems.s, f: [['tree', ...stems.s[0]]] }, { s: stems.s.map(q => [...q.slice(0, 5), 33]), f: [] }, 'x'])
    assert.equal(normalizeGift({ ...card, stems: bad }).stems, undefined);
  assert.equal(normalizeGift({ ...card, loose: false }).stems, undefined, 'a pegged bouquet arranges the same everywhere');
  console.log(`ok gift link carries the arrangement (${link.length} chars)`);
}
const upTo = n => text => text.length <= n;
assert.equal(shorten('Maya', upTo(10)), 'Maya'); assert.equal(shorten('Grandma Josephine', upTo(9)), 'Grandma…'); assert.equal(shorten('Whitcombe', upTo(0)), '…', 'a name that never fits still ends');
