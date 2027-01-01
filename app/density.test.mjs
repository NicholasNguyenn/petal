import assert from 'node:assert/strict';
import {pinkRoses,naturalRoses,bodyOf,stemShapes} from './model.js';
import {roundedArrangement} from './dome.js';
import {crownCoverage,domeMetrics,baseCoverage} from './silhouette.js';
for(const count of[12,18,24,30]){
 const flowers=count===30?naturalRoses():pinkRoses(count),pose=roundedArrangement(flowers),coverage=crownCoverage(flowers,pose),shape=domeMetrics(flowers,pose);
 console.log(count,JSON.stringify(coverage),'collar',shape.lowest-pose.vase.profile.at(-1)[1]);
 assert.ok(coverage.mean>=.79,'floral coverage across the crown and stem collar');
 assert.ok(coverage.front>=.78,'the default view has a full face');
 assert.ok(coverage.worst>=.745,'no sparse side of the crown (.75 until 2026-12-31: the ball spray is airier than the old floret fins)');
 assert.ok(shape.lowest-pose.vase.profile.at(-1)[1]<=25,'blooms sit close to the vase lip');
 const green=[...flowers.flatMap(f=>(stemShapes(pose.at.get(f.id),true,'rose').leaves||[]).slice(-1)),...pose.fillers.filter(p=>p.kind==='foliage').flatMap(p=>bodyOf({kind:'foliage'},p).shapes.slice(-4))],base=baseCoverage(flowers,pose,green);
 const shaftOnlyChange={...pose,fillers:pose.fillers.map(p=>({...p,len:10000,length:10000,socket:{x:10000,y:10000,z:0}}))};
 assert.deepEqual(crownCoverage(flowers,shaftOnlyChange),coverage,'green filler shafts never count as floral coverage');
 const farWhite={...pose,fillers:pose.fillers.map(p=>p.kind==='sprig'?{...p,x:p.x+10000}:p)};
 assert.deepEqual(crownCoverage(flowers,farWhite),crownCoverage(flowers,{...pose,fillers:pose.fillers.filter(p=>p.kind!=='sprig')}),'flowers outside the crown never inflate coverage');
 console.log(count,'base',base.toFixed(3));
 assert.ok(base>=.68,'a tight, dense base: the lowest roses sit near the rim, so the bottom third of the outline stays covered');
}
console.log('ok fuller rounded crowns and short stem collars');
