import assert from 'node:assert/strict';
import { makePortableGift, inlineFonts } from './portable-gift.js';
const assets = { html:'<!doctype html><head><link href="remote.css"><script type="importmap">{}</script></head><body><script type="module" src="receive.js"></script></body>',css:'body {background:#09080f;color:white}',runtime:'console.log("</script><img src=x>");',worker:'self.onmessage=()=>{postMessage("</script>")}'};
const result=makePortableGift('g1j.YWJj',assets);
assert.ok(result.includes('window.PETAL_GIFT='));assert.ok(result.includes('<style>'));
assert.ok(!result.includes('remote.css'));assert.ok(!result.includes('type="module"'));assert.ok(!result.includes('importmap'));
assert.ok(result.includes('<\\/script>'));assert.ok(result.includes('\\u003c/script>'));
assert.throws(()=>makePortableGift('</script>',assets));assert.throws(()=>makePortableGift('g1j.YWJj',{...assets,worker:''}));
console.log('Portable gifts: inline assets, script boundary escaping and invalid/missing data checks pass.');

const placed={at:[[1,{x:0,y:0,z:100}]],fillers:[]};
const seated=makePortableGift('g1j.YWJj',{...assets,worker:undefined},placed);
assert.ok(seated.includes('"poses":'));assert.ok(!seated.includes('"worker":'));
const dollarRuntime='console.log("$& $$");';
const dollars=makePortableGift('g1j.YWJj',{...assets,runtime:dollarRuntime});
assert.ok(dollars.includes(dollarRuntime),'library replacement tokens must stay literal');
assert.ok(!dollars.includes('src="receive.js"'),'replacement tokens cannot reinsert a network script');
const styled=await inlineFonts('@font-face{src:url(fonts/a-latin.woff2) format("woff2")}',async()=>new Response(new Uint8Array([1,2,3])));
assert.ok(styled.includes('url(data:font/woff2;base64,AQID)')&&!styled.includes('fonts/'),'fonts travel inside the gift file');
