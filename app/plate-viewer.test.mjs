import assert from 'node:assert/strict';
import * as THREE from 'three';
import {placePart} from './plate-viewer.js';
const source=new THREE.BoxGeometry(13,37,8).translate(-17,12,5);
const near=(a,b)=>a.forEach((n,i)=>assert.ok(Math.abs(n-b[i])<1e-8,`${a} != ${b}`));
for(const rotated of [false,true]){
 const mesh=placePart(new THREE.Mesh(source),{x:43,y:57,rotated}),box=new THREE.Box3().setFromObject(mesh);
 near(box.min.toArray(),[43,57,0]);near(box.getSize(new THREE.Vector3()).toArray(),rotated?[37,13,8]:[13,37,8]);
 assert.equal(mesh.geometry,source,'copies share the checked mesh instead of allocating duplicate vertex buffers');
}
source.computeBoundingBox();assert.deepEqual(source.boundingBox.min.toArray(),[-23.5,-6.5,1],'cached mesh stays unchanged');
console.log('Plate rendering preserves packed XY rotation, lower-left placement, bed contact and shared geometry.');
