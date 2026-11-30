import assert from 'node:assert/strict';
import { planPlates } from './print-planner.js';
import { printGuide } from './print-guide.js';
const plan=planPlates([{file:'part.stl',name:'Rose <script>alert(1)</script>',color:'pink',qty:2,piece:'head',size_mm:[30,30,20]}],{width:180,depth:180,height:180});
const html=printGuide(plan);assert.ok(html.includes('2 pieces'));assert.ok(html.includes('2 × Rose &lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.ok(html.includes('<svg'));assert.ok(html.includes('@media print'));
assert.throws(()=>printGuide({...plan,blocked:[{}]}));
console.log('Readable plate guide: layout, quantities, print styling and escaped part names pass.');
