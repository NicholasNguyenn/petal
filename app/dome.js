import { roundedPresets } from './dome-presets.js';
import { poseStem } from './settle.js';
const shapeKey = flowers => JSON.stringify(flowers.map(({species,mm,width,stage,form}) => [species,mm,width,stage,form]));
const presetFor = flowers => Object.values(roundedPresets).find(s => s.flowers.length===flowers.length && shapeKey(flowers)===JSON.stringify(s.flowers));
export const canRound = flowers => !!presetFor(flowers);
// Reuse verified arrangements for the rose sets so comparison is immediate and deterministic.
// Colours and IDs can change; changing a flower's geometry returns it to the free-stem arranger.
export function roundedArrangement(flowers, {onProgress=()=>{}} = {}) {
  if (!canRound(flowers)) throw new Error('Choose a pink-rose set for the rounded crown.');
  const spec=structuredClone(presetFor(flowers)),at=new Map();
  onProgress(0,'seed');
  flowers.forEach((item,i)=>at.set(item.id,poseStem({...spec.stems[i],item,index:i,vase:spec.vase})));
  onProgress(.85,'fill');
  const fillers=spec.fillers.map((s,i)=>poseStem({...s,item:{kind:s.kind},index:flowers.length+i,vase:spec.vase}));
  onProgress(1,'finish');
  return {at,fillers,vase:spec.vase,dome:spec.dome,layout:'rounded',collisions:[],residual:0,iterations:0};
}
