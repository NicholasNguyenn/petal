import * as THREE from 'three';
import {WRAPS,normalizeWrap} from './wraps.js';

function paperMap(style) {
  const p=WRAPS[style],c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
  g.fillStyle=p.paper;g.fillRect(0,0,1024,1024);
  let seed=73;const random=()=>((seed=seed*16807%2147483647)/2147483647);
  // Pulp: soft cloudy patches, then loose fibres lying every way.
  for(let i=0;i<260;i++){const x=random()*1024,y=random()*1024,r=30+random()*90,b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,i%2?'#fff6e00b':'#4a2c1408');b.addColorStop(1,'#0000');g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r);}
  for(let i=0;i<9000;i++){const x=random()*1024,y=random()*1024,a=random()*6.3,l=3+random()*11,bend=random()-.5;g.strokeStyle=i%3?'#fff4dc2e':'#4a2c1426';g.lineWidth=.6+random()*.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+bend)*l/2,y+Math.sin(a+bend)*l/2,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}
  if(style==='newspaper') {
    const words='the flower market opened early this morning and by noon every stall along the river had sold its first roses while gardeners spoke of a mild winter and long bright evenings still to come'.split(' ');
    g.fillStyle='#4a4a42cc';g.textBaseline='top';
    for(let col=0;col<3;col++){
      const x=22+col*338;let y=20,n=col*11;
      while(y<1000){
        if(random()<.055){g.font='bold 40px Georgia, serif';g.fillText(['Spring in bloom','Market day','Late roses','Garden notes'][n%4],x,y,300);y+=54;continue;}
        if(col===1&&y>380&&y<400){g.fillStyle='#7d7c7166';g.fillRect(x,y,300,190);g.fillStyle='#4a4a42cc';y+=206;continue;}
        g.font='17px Georgia, serif';let line='';while(g.measureText(line+words[n%words.length]).width<296)line+=words[n++%words.length]+' ';
        g.fillText(line,x,y,300);y+=21;
      }
    }
  }
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;return map;
}
// One sheet in three shapes with the same grid: open (the collar round the flowers), and as morph targets the closed
// parcel gathered under its ribbon and the wide flare it passes through while it falls open.
// Paper only bends along straight lines, so its surface is flat facets between creases. Three kinds share one map for
// every sheet, so stacked sheets fold together: pleats fanning out from the tie, short gathers that die away above it,
// and light crumpling. a: angle round the bouquet, k: 0 at the tie to 1 at the top edge.
const hash=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s);};
const pleats=(a,count,seed)=>{
  // Knots alternate in and out at uneven spacing, joined by straight facets.
  const at=(a/(2*Math.PI)%1+1)%1*count,knot=i=>i+.62*(hash((i%count+count)%count,seed)-.5),high=i=>{const n=(i%count+count)%count;return (n%2?1:-1)*(.35+.65*hash(n,seed+9));};
  let i=Math.floor(at);if(at<knot(i))i--;else if(at>=knot(i+1))i++;
  return THREE.MathUtils.lerp(high(i),high(i+1),(at-knot(i))/(knot(i+1)-knot(i)));
};
const crumple=(a,k)=>{
  const x=(a+7)*7,y=k*9+x*.31,i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,h=(p,q)=>hash(p,q)-.5;
  return u+v<1?h(i,j)*(1-u-v)+h(i+1,j)*u+h(i,j+1)*v:h(i+1,j+1)*(u+v-1)+h(i,j+1)*(1-u)+h(i+1,j)*(1-v);
};
const folded=(a,k)=>pleats(a,22,1)*(.115-.06*k)+pleats(a,46,2)*.1*Math.pow(1-k,3)+crumple(a,k)*.045*Math.min(1,k*3);

const parcelBody = radius => Math.max(38,Math.min(60,radius));
const PRINT = 150;   // millimetres of paper that one repeat of the texture covers
const FOOT = .2;   // share of the rows below the tied waist, where the paper flares out again and the bouquet stands
function sheet({radius,height,rim,waist,waistR,closedHeight,reach},{start,end,topLeft,topRight,back=false,lining=false,under,layer=0}) {
  const n=230,rows=80,uv=[],colors=[],indices=[],shapes={open:[],closed:[],flared:[]},body=parcelBody(radius);
  const parcel=new THREE.SplineCurve([[0,waistR],[.18,.58*body],[.38,.86*body],[.56,body],[.7,.86*body],[.79,.4*body],[.84,7],[.92,16],[1,25]].map(p=>new THREE.Vector2(...p)));
  for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
    const u=i/n,v=j/rows,a=start+(end-start)*u,k=Math.max(0,(v-FOOT)/(1-FOOT)),put=(to,r,y)=>to.push(Math.sin(a)*r,y,Math.cos(a)*r);
    if(v<=FOOT){
      // It stands on the tips of its pleats; the paper between them arches just clear of the table.
      const y=waist*v/FOOT+(.5+2.6*(.5-.5*pleats(a,22,1))+1.2*hash(Math.round(a*3.5),4))*Math.pow(1-v/FOOT,2),skirt=Math.pow(1-v/FOOT,1.5),r=waistR*(1+.8*skirt)*(1+.16*pleats(a,22,1)*(.4+skirt)+.08*pleats(a,46,2))+layer;
      for(const to of Object.values(shapes))put(to,r,y);
    }else{
      const upper=THREE.MathUtils.smoothstep(k,.05,.9),fold=.09*Math.sin(2*a+.6)+.035*Math.sin(5*a+1);
      // The sheets are cut straight. Rolled into a cone a straight edge dips in the middle and rises to a point at each corner.
      const point=Math.abs(2*u-1),top=height*(lining?.97+.1*Math.abs((a*7/Math.PI%2+2)%2-1)+.03*Math.sin(a*3):back?.98+.16*point**1.6:THREE.MathUtils.lerp(topLeft,topRight,u)+.1*(point**2-1));
      const y=waist+(top-waist)*k;
      put(shapes.open,(waistR+(rim-waistR)*(y-waist)/(height-waist))*(1+folded(a,k))+layer,y);
      const p=parcel.getPoint(k),pinch=THREE.MathUtils.smoothstep(p.x,.45,.84),ruff=THREE.MathUtils.smoothstep(p.x,.86,1);
      put(shapes.closed,p.y*(1+.05*Math.sin(2*a+.6)*(1-pinch)+(.13*pinch+.12*ruff)*Math.sin(a*11)+folded(a,.15+.7*k)*(1-pinch)*.7)+layer*(1-.5*pinch),waist+(closedHeight-waist)*p.x+3*ruff*Math.sin(a*7));
      // Falling open it is a loose cone, still creased where it was gathered, its lip uneven and lower at the front.
      const lip=closedHeight*(.7-.1*Math.cos(a)+.035*Math.sin(3*a+2)+.02*Math.sin(8*a)),crease=.055*Math.sin(a*11)+.03*Math.sin(a*5+1);
      put(shapes.flared,(waistR+(reach-waistR)*Math.pow(k,.95))*(1+(fold*.6+crease)*upper+.05*Math.pow(k,8)+folded(a,k)*.6)+layer,waist+(lip-waist)*k);
    }
    uv.push(a*(waistR+rim)*.5/PRINT,(v<=FOOT?waist*(v/FOOT-1):k*Math.hypot(height-waist,rim-waistR))/PRINT);
    // Creases hold shade in their valleys, the tie gathers it, a sheet lying on top casts a little, and cut edges catch the light.
    const cut=!lining&&(j===rows||(i===0||i===n)&&!back&&k>0),over=under===undefined?0:Math.exp(-Math.max(0,under-a)/.07)*(a<under?1:0);
    const shade=cut?1.3:(1+folded(a,k)*1.5)*(1-.3*Math.exp(-k/.1)*(v>FOOT?1:.4))*(1-.38*over)*(lining?.9+.1*k:1);colors.push(shade,shade,shade);
    if(j<rows&&i<n){const q=j*(n+1)+i,b=q+n+1;indices.push(q,q+1,b,q+1,b+1,b);}
  }
  const shaped=positions=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();return g;};
  const geometry=shaped(shapes.open),closed=shaped(shapes.closed),flared=shaped(shapes.flared);
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.morphAttributes.position=[closed.attributes.position,flared.attributes.position];
  geometry.morphAttributes.normal=[closed.attributes.normal,flared.attributes.normal];
  return geometry;
}
// Twine: two plies twisted round each other along a path, with stray fibres and, at a cut end, a little fray.
function twine(points,material,{r=1.05,fray=false,closed=false}={}) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),closed),length=path.getLength(),n=Math.max(12,Math.ceil(length/.75)),frames=path.computeFrenetFrames(n,closed),turns=Math.max(1,Math.round(length/(r*5.2)));
  const at=Array.from({length:n+1},(_,i)=>path.getPointAt(i/n)),out=(i,angle,far)=>at[i].clone().addScaledVector(frames.normals[i],Math.cos(angle)*far).addScaledVector(frames.binormals[i],Math.sin(angle)*far);
  const group=new THREE.Group(),hairs=[];
  for(const ply of [0,Math.PI]){
    const strand=new THREE.CatmullRomCurve3(at.map((_,i)=>out(i,ply+i/n*turns*2*Math.PI,r*.5)));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(strand,n,r*.6,6),material));
  }
  for(let i=2;i<n-2;i+=3){const angle=hash(i,n)*6.3,from=out(i,angle,r),to=out(Math.min(n,i+2),angle+.5,r*(1.5+hash(n,i)*1.1));hairs.push(...from.toArray(),...to.toArray());}
  if(fray)for(let i=0;i<9;i++){const end=at[n],dir=frames.tangents[n].clone().multiplyScalar(2.2+hash(i,3)*1.8),angle=i*2.4;hairs.push(...end.toArray(),...end.clone().add(dir).addScaledVector(frames.normals[n],Math.cos(angle)*1.4).addScaledVector(frames.binormals[n],Math.sin(angle)*1.4).toArray());}
  const fuzz=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(hairs,3)),new THREE.LineBasicMaterial({color:material.color,transparent:true,opacity:.65}));
  group.add(fuzz);return group;
}
// Twine wound a few times round a gathered waist, each turn lying a little askew on the last.
function coils(r,y,material,count=4) {
  const points=[];for(let i=0;i<=count*20;i++){const a=i/20*2*Math.PI;points.push([Math.sin(a)*(r+.25*Math.sin(a*1.7)),y+(i/(count*20)-.5)*count*1.95+.45*Math.sin(a+1),Math.cos(a)*(r+.25*Math.sin(a*1.7))]);}
  return twine(points,material);
}
// A tied bow facing +z about its knot: two drooping loops that can be drawn in, and two loose tails. `out` is how far
// the tails must swing forward to hang clear of the paper below.
function bow(material,size=1,out=0) {
  const group=new THREE.Group(),loops=new THREE.Group();
  loops.add(twine([[0,0,2],[-5,5,4],[-13,7.5,4.6],[-19,3,3.8],[-16.5,-4,3.2],[-8,-3.6,3.6],[0,0,2.6]],material),twine([[0,0,2],[6,4,4.4],[13,5.4,5],[17.5,0,4],[14,-6,3.4],[6.5,-4,3.6],[0,0,2.6]],material));
  const tails=[twine([[0,0,2],[-3.5,-5,4+out*.3],[-5,-11,3.6+out*.7],[-9.5,-18,3+out]],material,{fray:true}),twine([[0,0,2],[4.5,-4,4+out*.3],[8.5,-9,3.8+out*.6],[9,-15.5,3+out]],material,{fray:true})];
  const knot=new THREE.Group();knot.add(twine([[-1.6,1.9,2],[.3,2.5,4.4],[2.1,.6,4.8],[.9,-1.9,4.2],[-1.4,-2,2.4]],material),twine([[1.9,1.6,2],[-.6,1.2,4.9],[-2.2,-.7,4],[.4,-2.6,2.2]],material));
  group.add(loops,...tails,knot);group.scale.setScalar(size);group.userData={loops,tails};return group;
}
// The gift's paper. `reach` is how wide the paper falls before it settles round the flowers.
// userData.shape(closed, flared) blends the paper; userData.tie is the parcel's top ribbon, which the scene undoes.
export function createGiftWrap(value,{radius=55,height=120,rim=80,waist=24,waistR=12,closedHeight=230,reach=radius*1.4,tag=null}={}) {
  const style=normalizeWrap(value),p=WRAPS[style],group=new THREE.Group(),map=paperMap(style);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=8;
  const printed=style==='newspaper',paper={roughness:.95,envMapIntensity:.6,vertexColors:true};
  const front=new THREE.MeshStandardMaterial({...paper,map,emissive:'#fff1dc',emissiveMap:map,emissiveIntensity:.13,side:THREE.FrontSide}),back=new THREE.MeshStandardMaterial({...paper,map:printed?map:null,color:printed?'#ffffff':p.inside,side:THREE.BackSide});
  const size={radius,height,rim,waist,waistR,closedHeight,reach},morphs=[];
  const tissue=new THREE.MeshStandardMaterial({...paper,color:p.tissue,roughness:.85,emissive:p.tissue,emissiveIntensity:.24,side:THREE.DoubleSide});
  for(const spec of [
    {start:-Math.PI,end:Math.PI,lining:true,layer:-2.6},
    {start:.43*Math.PI,end:1.57*Math.PI,back:true},
    {start:-.64*Math.PI,end:.15*Math.PI,topLeft:1.17,topRight:.95,under:-.25*Math.PI,layer:1.2},
    {start:-.25*Math.PI,end:.65*Math.PI,topLeft:.95,topRight:1.17,layer:2.6},
  ]){
    const geometry=sheet(size,spec);
    for(const material of spec.lining?[tissue]:[front,back]){const m=new THREE.Mesh(geometry,material);m.castShadow=material!==back;m.receiveShadow=true;m.frustumCulled=false;morphs.push(m);group.add(m);}
  }
  const string=new THREE.MeshStandardMaterial({color:p.ribbon,roughness:.95,envMapIntensity:.6});
  const r=waistR*1.2+3.4,low=bow(string,Math.max(.75,Math.min(1.05,radius/55)),waistR*.55);low.position.set(0,waist,r-.6);group.add(coils(r,waist,string),low);
  const neck=waist+(closedHeight-waist)*.835,tie=new THREE.Group(),loop=coils(10.5,neck,string),top=bow(string,1.2);
  tie.position.set(0,neck,12);tie.add(top);if(tag){tag.add(twine([[-.4,-8.8,-.7],[-1.7,-4.6,1],[0,.6,1.7],[1.7,-4.6,1],[.4,-8.6,-.7]],string,{r:.6}));tie.add(tag);top.userData.tails.forEach((m,i)=>{m.rotation.z=i?.75:-.75;});}
  group.add(loop,tie);
  // The tag hangs over the parcel's shoulder on its own cord and rests against the widest part.
  const drop=new THREE.Vector3(0,waist+(closedHeight-waist)*.66-neck,parcelBody(radius)*1.03-4),cord=twine([[0,0,2],[.8,drop.y*.3,drop.z*.8],[0,drop.y,drop.z]],string,{r:.6});tie.add(cord);
  group.userData={tie,tag,cord,drop,loop,loops:top.userData.loops,tieHome:tie.position.clone(),neck,shape:(closed,flared)=>{for(const m of morphs){m.morphTargetInfluences[0]=closed;m.morphTargetInfluences[1]=flared;}}};
  group.traverse(o=>{if(o.isMesh&&o.material===string)o.castShadow=o.receiveShadow=true;});tie.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  return group;
}
