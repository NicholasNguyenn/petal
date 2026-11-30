import assert from 'node:assert/strict';
import { rubberDelta, elasticAxis, releaseAxis, stepAxis, springOffset } from './elastic.js';
const near=(a,b,tolerance=1e-10)=>assert.ok(Math.abs(a-b)<tolerance,`${a} ≈ ${b}`);
assert.equal(rubberDelta(0,.2,-.6,.6,.16),.2);
let angle=.6;
for(let i=0;i<100;i++){const next=rubberDelta(angle,.04,-.6,.6,.16);assert.ok(next>=angle && next<=.76);angle=next;}
assert.ok(angle>.75);
near(rubberDelta(.72,-.04,-.6,.6,.16),.68);
near(rubberDelta(-.72,.04,-.6,.6,.16),-.68);
let split=.55;for(let i=0;i<20;i++)split=rubberDelta(split,.025,-.6,.6,.16);
near(split,rubberDelta(.55,.5,-.6,.6,.16));
function rebound(frame,end=.25){const a=elasticAxis(.75);releaseAxis(a,-.6,.6);let t=0;while(t<end){const dt=Math.min(frame,end-t);stepAxis(a,dt,-.6,.6,.16);t+=dt;}return a;}
near(rebound(1/30).value,rebound(1/144).value);
const settled=rebound(1/60,2);assert.equal(settled.value,.6);assert.equal(settled.velocity,0);
const reduced=elasticAxis(-.74);reduced.velocity=-2;releaseAxis(reduced,-.6,.6,true);assert.equal(reduced.value,-.6);assert.equal(reduced.velocity,0);
const fling=elasticAxis(.59);fling.velocity=2;
for(let i=0;i<180;i++){stepAxis(fling,1/60,-.6,.6,.16);assert.ok(fling.value>=-.76 && fling.value<=.76);}
assert.ok(Math.abs(fling.value-.6)<.001);
assert.equal(springOffset(0,-160),0);assert.ok(springOffset(.1,-160)<0);assert.ok(springOffset(.3,-160)>0);
console.log('Elastic motion: progressive resistance, immediate reversal, frame-independent rebound, bounded fling and reduced motion pass.');
