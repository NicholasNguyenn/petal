import assert from 'node:assert/strict';
import * as THREE from 'three';
import {placePart} from './plate-viewer.js';
const source=new THREE.BoxGeometry(13,37,8).translate(-17,12,5);
for(const rotated of [false,true]){
 const g=placePart(source,{x:43,y:57,rotated});g.computeBoundingBox();
 assert.deepEqual(g.boundingBox.min.toArray(),[43,57,0]);
 assert.deepEqual(g.boundingBox.getSize(new THREE.Vector3()).toArray(),rotated?[37,13,8]:[13,37,8]);
}
source.computeBoundingBox(); assert.deepEqual(source.boundingBox.min.toArray(),[-23.5,-6.5,1],'cached mesh stays unchanged');
console.log('Plate rendering preserves packed XY rotation, lower-left placement and bed contact.');

