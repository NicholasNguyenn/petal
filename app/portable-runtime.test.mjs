import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { start, naturalRoses } from './model.js';
const worker=readFileSync(new URL('./gift-worker-runtime.js',import.meta.url),'utf8');
for(const data of [{flowers:start().slice(0,3),loose:false},{flowers:start().slice(0,3),loose:true},{flowers:naturalRoses(),loose:true,rounded:true}]) {
  let message;const self={postMessage:value=>message=structuredClone(value)};
  const context=vm.createContext({self,performance,console,structuredClone});vm.runInContext(worker,context);self.onmessage({data});
  assert.ok(message&&!message.error,message?.error);assert.equal(message.result.at.size,data.flowers.length);
  for(const pose of message.result.at.values())assert.ok([pose.x,pose.y,pose.z].every(Number.isFinite));
}
const runtime=readFileSync(new URL('./gift-runtime.js',import.meta.url),'utf8');
assert.ok(!/\bimport\s*\(/.test(runtime),'portable renderer must have no dynamic network imports');
console.log('Bundled gift worker: pegged, loose and rounded arrangements run without network imports.');
