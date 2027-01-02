import {makePortableGift,onlyMeshesOf} from './portable-gift.js';
import {sources} from './garden-rose.js';
import {encodeGift} from './gift-data.js';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { start } from './model.js';
const runtime=readFileSync(new URL('./gift-runtime.js',import.meta.url),'utf8');
assert.ok(!/\bimport\s*\(/.test(runtime),'portable renderer must have no dynamic network imports');

const flowers=start().slice(0,3);
const html=makePortableGift(await encodeGift({v:1,flowers,message:'$& </script> 🌷'}),{
 html:readFileSync(new URL('./receive.html',import.meta.url),'utf8'),css:readFileSync(new URL('./receive.css',import.meta.url),'utf8'),runtime
});
assert.ok(!/<script[^>]+src=|<link[^>]+href=/i.test(html),'the actual gift must not depend on external scripts/styles');
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(inline.length,2);
for(const script of inline)new vm.Script(script[1]);
// A gift carries its own flowers' meshes and no others.
for(const [name,data] of Object.entries(sources))assert.ok(runtime.includes(data),`${name}: gift-runtime.js is out of date, run node build.mjs`);
const daisies=onlyMeshesOf(start('two daisies'),runtime,sources);new vm.Script(daisies);
assert.deepEqual(Object.keys(sources).filter(name=>daisies.includes(sources[name])).sort(),['daisy-centre','daisy-ring']);
console.log('Actual gift HTML: two valid inline scripts and no external resources, including replacement-token and script-boundary messages.');
