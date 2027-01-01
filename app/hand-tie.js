// Reframe rigid printed stems through a compact waist; preserve every head mount.
import {bodyOf} from './model.js';
import {add,sub,mul,overlap} from './geometry.js';
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vec=o=>[o.x,o.y,o.z], xyz=a=>({x:a[0],y:a[1],z:a[2]}), norm=a=>mul(a,1/Math.hypot(...a));
const cache=new WeakMap();
export function handTieArrangement(flowers,base){
  if(cache.has(base))return cache.get(base);
  // Extra baby's breath (settle.js withSprigs) is tied in last, so it leaves the rest of the bunch as it was.
  const all=base.fillers||[],kept=all.length-(base.extra||0);
  const items=[...flowers.map(f=>({item:f,p:base.at.get(f.id)})),...all.slice(0,kept).map(p=>({item:p,p}))];
  if(!items.length)return base;
  const height=Math.min(65,...items.map(({p})=>p.z-65)),spacing=8.5,points=[];
  for(let y=-items.length;y<=items.length;y++)for(let x=-items.length;x<=items.length;x++)points.push([(x+(y%2)*.5)*spacing,y*spacing*Math.sqrt(3)/2,height]);
  points.sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1])||a[1]-b[1]||a[0]-b[0]);
  const slots=points.slice(0,items.length);
  items.sort((a,b)=>Math.hypot(b.p.x,b.p.y)-Math.hypot(a.p.x,a.p.y));
  const tie=(p,pick)=>{
    const H=vec(p),B=vec(p.socket),d=vec(p.dir),o=vec(p.out),a=cross(d,o),delta=sub(H,B);
    // A spiral grip keeps the ends from all crossing below a radial pinch.
    const angle=1.15,tx=p.x*Math.cos(angle)-p.y*Math.sin(angle),ty=p.x*Math.sin(angle)+p.y*Math.cos(angle);
    const Q=pick(tx,ty),v=norm(sub(H,Q)),L=Math.hypot(...sub(H,Q)),O=dot(delta,o),D=dot(delta,d);
    let u=sub(o,mul(v,dot(o,v)));if(Math.hypot(...u)<1e-6)u=cross(v,[0,1,0]);u=norm(u);
    const s=Math.max(-.98,Math.min(.98,O/L)),c=Math.sqrt(1-s*s),nd=sub(mul(v,c),mul(u,s)),no=add(mul(v,s),mul(u,c)),na=cross(nd,no);
    const rotate=v=>add(add(mul(no,dot(v,o)),mul(na,dot(v,a))),mul(nd,dot(v,d)));

    const next={...p,dir:xyz(nd),out:xyz(no),socket:xyz(sub(sub(H,mul(nd,D)),mul(no,O))),head:xyz(rotate(vec(p.head))),...(p.top&&{top:xyz(rotate(vec(p.top)))}),tie:xyz(Q)};
    next.lean=Math.acos(nd[2])*180/Math.PI;next.azimuth=Math.atan2(nd[1],nd[0])*180/Math.PI;return next;
  };
  const from=(x,y)=>(a,b)=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(b[0]-x,b[1]-y);
  for(const entry of items)entry.next=tie(entry.p,(x,y)=>{let best=0;for(let i=1;i<slots.length;i++)if(from(x,y)(slots[i],slots[best])<0)best=i;return slots.splice(best,1)[0];});
  // Each extra sprig takes the nearest free place in the grip where it touches nothing; one without such a place is left out.
  const free=points.slice(items.length,items.length+40),bunch=items.map(e=>bodyOf(e.item,e.next));
  for(const p of all.slice(kept)){
    let order;tie(p,(x,y)=>(order=[...free].sort(from(x,y)))[0]);
    for(const Q of order){const next=tie(p,()=>Q),body=bodyOf(p,next);if(bunch.some(b=>overlap(b,body)>0))continue;
      items.push({item:p,p,next});bunch.push(body);free.splice(free.indexOf(Q),1);break;}
  }
  const at=new Map(items.filter(e=>!e.item.kind).map(e=>[e.item.id,e.next]));
  const fillers=items.filter(e=>e.item.kind).map(e=>e.next),bodies=bunch,collisions=[];
  for(let i=0;i<bodies.length;i++)for(let j=0;j<i;j++){const depth=overlap(bodies[i],bodies[j]);if(depth>.05)collisions.push({a:bodies[i].label,b:bodies[j].label,depth});}
  collisions.sort((a,b)=>b.depth-a.depth);
  const result={...base,at,fillers,collisions,handTied:{height,spacing,radius:Math.max(...items.map(e=>Math.hypot(e.next.tie.x,e.next.tie.y)))+4}};
  cache.set(base,result);return result;
}
