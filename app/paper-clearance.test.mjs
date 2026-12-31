import assert from 'node:assert/strict';
import * as THREE from './vendor/three.module.js';
import {paperEnvelope} from './paper-clearance.js';
// A leaf triangle spans empty height bins: testing just its tip would miss it.
const triangles=[2,0,0, 30,20,10, 4,40,0, -12,11,-8, -17,18,-3, -9,24,7];
const envelope=paperEnvelope(triangles,70,3);
for(let k=0;k<triangles.length;k+=9)for(let i=0;i<=30;i++)for(let j=0;j<=30-i;j++){
 const a=i/30,b=j/30,c=1-a-b;
 const x=triangles[k]*a+triangles[k+3]*b+triangles[k+6]*c,y=triangles[k+1]*a+triangles[k+4]*b+triangles[k+7]*c,z=triangles[k+2]*a+triangles[k+5]*b+triangles[k+8]*c;
 assert.ok(envelope(y)>=Math.hypot(x,z)+2.99,'triangle interior clears the wrap through its full height');
}
for(let y=0;y<60;y+=.2)assert.ok(Math.abs(envelope(y+.1)-envelope(y))<=.10001,'soft radial transition');
assert.equal(paperEnvelope([],120)(20),3);
const steep=paperEnvelope(triangles,70,3,2);for(let y=0;y<60;y+=.5)assert.ok(steep(y)<=envelope(y)+1e-9&&steep(y)>=3,'a steeper wrap hugs closer');
console.log('Paper triangle clearance and smoothness pass.');
