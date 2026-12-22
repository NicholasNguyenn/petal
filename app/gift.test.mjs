import assert from 'node:assert/strict';
import { naturalRoses, start } from './model.js';
import { encodeGift, decodeGift, normalizeGift } from './gift-data.js';
import { arrival, anticipation, waitingFloat, unfold, flowerRise, tease, ARRIVAL, FLIGHT, OPENING } from './gift-timeline.js';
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
assert.equal(arrival(0).z, -6500); assert.equal(arrival(0).turn, 0); assert.equal(arrival(0).light, 1); assert.equal(arrival(ARRIVAL).x, 0); assert.equal(arrival(ARRIVAL).y, 68);
assert.equal(arrival(ARRIVAL).turn, 1); assert.equal(arrival(ARRIVAL).light, 0);
assert.ok(arrival(0).rx < .05, 'the solid card starts edge-on inside the light');
assert.equal(arrival(ARRIVAL).rx,1.12, 'the card turns to its exact resting pose');
assert.equal(arrival(ARRIVAL).gather,1, 'the travelling glow gathers into the seam');
let previousZ = -6500;
for (let t=0;t<=FLIGHT;t+=.01) { const a=arrival(t); assert.ok(a.z>=previousZ, 'Bezier flight advances from the distance'); previousZ=a.z; assert.ok(a.turn>=0 && a.turn<=1 && a.gather>=0 && a.gather<=1 && a.light>=0 && a.light<=1); }
assert.ok(arrival(FLIGHT*.5).x < -150 && arrival(FLIGHT*.9).x > 0,'the approach follows a visible curved path');
assert.ok(arrival(FLIGHT+.1).y<68 && arrival(FLIGHT+.3).y>68,'landing compresses and rebounds');
assert.ok(arrival(FLIGHT+.1).press>0); assert.equal(arrival(ARRIVAL).press,0);
for(let t=FLIGHT;t<=ARRIVAL;t+=.005){const a=arrival(t);assert.ok(Math.abs(a.y-68)<8);assert.ok(a.press>=0 && a.press<.04);}
assert.ok(anticipation(0,1).cover < anticipation(0,0).cover - .3, 'hover opens the cover further');
assert.ok(anticipation(0,1).light > anticipation(0,0).light);
assert.equal(anticipation(0,1,true).cover, anticipation(10,1,true).cover, 'reduced motion has no breathing');
const hoveredCover=anticipation(1,1).cover;
assert.equal(unfold(0,hoveredCover).cover, hoveredCover, 'opening continues from the peek without a snap');
assert.equal(unfold(OPENING,hoveredCover).cover,-Math.PI);
assert.equal(waitingFloat(0),0); assert.equal(waitingFloat(2,true),0);
assert.ok(waitingFloat(1.35)>3.19 && waitingFloat(4.05)<-3.19);
for(let t=0;t<20;t+=.02)assert.ok(Math.abs(waitingFloat(t))<=3.2);
assert.equal(unfold(0,hoveredCover,71.2).y,71.2,'opening starts at the current floating height');
assert.equal(unfold(OPENING,hoveredCover,71.2).y,-40);
assert.equal(unfold(0).reveal, 0); assert.equal(unfold(OPENING).cover, -Math.PI); assert.equal(unfold(OPENING).rx, 0);
assert.equal(unfold(.8).reveal, 0, 'let the card flatten before the flowers emerge');
for (let t = 0; t <= 12; t += .017) {
  for (const value of Object.values(arrival(t))) assert.ok(Number.isFinite(value));
  for (let i = 0; i < 36; i++) { const p = flowerRise(t,i,36); assert.ok(p.scale >= .001 && p.scale <= 1.0551); assert.ok(p.lift >= -65 && p.lift <= 0); }
  assert.ok(Math.abs(tease(t)) < .025);
}
for (let i=0;i<36;i++) assert.deepEqual(flowerRise(OPENING,i,36),{scale:1,lift:0,visible:true,settled:true});
console.log(`Gift data and reveal: Unicode/self-contained links (${encoded.length} chars), bounded input, decompression limit, exact endpoints and opening order pass.`);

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
