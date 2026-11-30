import {bodyOf,headShapes,sprigFlorets} from './model.js';
const norm=v=>{const n=Math.hypot(...v);return v.map(x=>x/n);};
const hull=ps=>{ps.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const half=qs=>{const h=[];for(const p of qs){while(h.length>1&&(h.at(-1)[0]-h.at(-2)[0])*(p[1]-h.at(-2)[1])-(h.at(-1)[1]-h.at(-2)[1])*(p[0]-h.at(-2)[0])<=0)h.pop();h.push(p);}return h.slice(0,-1);};return half(ps).concat(half([...ps].reverse()));};
function sphere(Q){const A=Q.map(([x,y,z])=>[2*x,2*y,2*z,1]),B=Q.map(q=>q.reduce((s,v)=>s+v*v,0));const M=Array.from({length:4},(_,i)=>[...Array.from({length:4},(_,j)=>A.reduce((n,r)=>n+r[i]*r[j],0)),A.reduce((n,r,k)=>n+r[i]*B[k],0)]);for(let i=0;i<4;i++){let k=i;for(let j=i+1;j<4;j++)if(Math.abs(M[j][i])>Math.abs(M[k][i]))k=j;[M[i],M[k]]=[M[k],M[i]];if(Math.abs(M[i][i])<1e-8)return{c:[0,0,150],r:100};const d=M[i][i];for(let j=i;j<5;j++)M[i][j]/=d;for(let k=0;k<4;k++)if(k!==i){const v=M[k][i];for(let j=i;j<5;j++)M[k][j]-=v*M[i][j];}}const c=M.slice(0,3).map(r=>r[4]);return{c,r:Math.sqrt(M[3][4]+c.reduce((a,b)=>a+b*b,0))};}
function ranks(xs){return xs.map(x=>xs.reduce((n,y)=>n+(y<x?1:y===x?.5:0),0));}
const correlation=(a,b)=>{a=ranks(a);b=ranks(b);const am=a.reduce((x,y)=>x+y)/a.length,bm=b.reduce((x,y)=>x+y)/b.length;return a.reduce((s,x,i)=>s+(x-am)*(b[i]-bm),0)/Math.sqrt(a.reduce((s,x)=>s+(x-am)**2,0)*b.reduce((s,x)=>s+(x-bm)**2,0));};
export function domeMetrics(flowers,pose){const ps=flowers.map(f=>pose.at.get(f.id)),Q=flowers.map((f,i)=>['x','y','z'].map(k=>ps[i][k]+.35*f.mm*ps[i].head[k])),caps=flowers.flatMap((f,i)=>bodyOf(f,ps[i]).shapes.slice(-headShapes(f).length));const views=[];for(let a=0;a<Math.PI;a+=Math.PI/8){const cp=Math.cos(a),sp=Math.sin(a),points=caps.flatMap(s=>[s.a,s.b].map(p=>[p[0]*cp+p[1]*sp,p[2],s.r])),extreme=[];for(let t=0;t<2*Math.PI;t+=Math.PI/48){const x=Math.cos(t),z=Math.sin(t);let best=null,v=-Infinity;for(const p of points){const d=p[0]*x+p[1]*z+p[2];if(d>v){v=d;best=p;}}extreme.push([best[0]+best[2]*x,best[1]+best[2]*z]);}const h=hull(extreme),xmin=Math.min(...h.map(p=>p[0])),xmax=Math.max(...h.map(p=>p[0])),zmin=Math.min(...h.map(p=>p[1])),zmax=Math.max(...h.map(p=>p[1])),w=xmax-xmin,H=zmax-zmin;const topAt=x=>{const ys=[];for(let i=0;i<h.length;i++){const p=h[i],q=h[(i+1)%h.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0])ys.push(p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]));}return Math.max(...ys);};const area=h.reduce((v,p,i)=>{const q=h[(i+1)%h.length];return v+(q[0]<p[0]?(p[0]-q[0])*((p[1]+q[1])/2-zmin):0);},0);views.push({fill:area/(w*H),shoulder:((topAt((xmin+xmax)/2-.35*w)+topAt((xmin+xmax)/2+.35*w))/2-zmin)/H,aspect:w/H});}const avg=k=>views.reduce((s,v)=>s+v[k],0)/views.length,ball=sphere(Q),off=Q.map((q,i)=>{const n=norm(q.map((v,k)=>v-ball.c[k])),p=ps[i].head;return Math.acos(Math.max(-1,Math.min(1,n[0]*p.x+n[1]*p.y+n[2]*p.z)))*180/Math.PI;}),tilts=ps.map(p=>Math.acos(p.head.z)*180/Math.PI),heights=Q.map(q=>q[2]),gaps=Q.map((q,i)=>Math.min(...Q.filter((_,j)=>i!==j).map((r,jj)=>{const j=Q.indexOf(r);return Math.hypot(...q.map((v,k)=>v-r[k]))-(flowers[i].mm+flowers[j].mm)/2;})));return{fill:avg('fill'),shoulder:avg('shoulder'),aspect:avg('aspect'),sphere:ball,outlier:Math.max(...Q.map(q=>Math.hypot(...q.map((v,k)=>v-ball.c[k]))-ball.r)),meanAim:off.reduce((a,b)=>a+b)/off.length,maxAim:Math.max(...off),rank:correlation(tilts,heights),topTilt:tilts[heights.indexOf(Math.max(...heights))],gap:gaps.reduce((a,b)=>a+b)/gaps.length,touching:gaps.filter(g=>g<3).length,kinks:ps.filter(p=>p.kink).length,backwards:ps.filter(p=>p.kink&&p.head.z>p.top.z+1e-8).length,lowest:Math.min(...caps.flatMap(s=>[s.a[2]-s.r,s.b[2]-s.r])),height:[Math.min(...heights),Math.max(...heights)]};}


// The primary blooms and vase lip define the crown; fillers close its gaps without enlarging that outline.
// Floral area above the vase: unlike the silhouette measure, this counts the holes inside it.
// Eight views use the preview's30-degree elevation. Including the vase lip also counts a bare stem collar.
export function crownCoverage(flowers, pose, cell = 2.5) {
  const caps = flowers.flatMap(f => bodyOf(f, pose.at.get(f.id)).shapes.slice(-headShapes(f).length)),white=(pose.fillers||[]).filter(p=>p.kind==='sprig').flatMap(sprigFlorets);
  const views = [];
  for (let view = 0; view < 8; view++) {
    const az = (-84.7 + view * 45) * Math.PI / 180, el = Math.PI / 6;
    const project = p => [-p[0]*Math.sin(az)+p[1]*Math.cos(az), p[2]*Math.cos(el)-(p[0]*Math.cos(az)+p[1]*Math.sin(az))*Math.sin(el)];
    const shapes = caps.map(c => ({a:project(c.a), b:project(c.b), r:c.r})),cover=[...shapes,...white.map(c=>({a:project(c.a),b:project(c.b),r:c.r}))], outline = [];
    for (let a = 0; a < 2*Math.PI; a += Math.PI/32) {
      const x=Math.cos(a), y=Math.sin(a); let best=null, value=-Infinity;
      for (const c of shapes) for (const p of [c.a,c.b]) {
        const v=p[0]*x+p[1]*y+c.r;
        if(v>value){value=v;best=[p[0]+x*c.r,p[1]+y*c.r];}
      }
      outline.push(best);
    }
    const [neck,z] = pose.vase.profile.at(-1);
    for(let a=0;a<2*Math.PI;a+=Math.PI/16)outline.push([neck*Math.cos(a),z*Math.cos(el)+neck*Math.sin(a)*Math.sin(el)]);
    const polygon=hull(outline), area=Math.abs(polygon.reduce((n,p,i)=>{const q=polygon[(i+1)%polygon.length];return n+p[0]*q[1]-p[1]*q[0];},0))/2;
    const x0=Math.floor(Math.min(...polygon.map(p=>p[0]))/cell)*cell, y0=Math.floor(Math.min(...polygon.map(p=>p[1]))/cell)*cell;
    const width=Math.ceil((Math.max(...polygon.map(p=>p[0]))-x0)/cell)+1,height=Math.ceil((Math.max(...polygon.map(p=>p[1]))-y0)/cell)+1,cells=new Set();
    for(const c of cover){
      const dx=c.b[0]-c.a[0],dy=c.b[1]-c.a[1],length=dx*dx+dy*dy;
      const left=Math.floor((Math.min(c.a[0],c.b[0])-c.r-x0)/cell),right=Math.ceil((Math.max(c.a[0],c.b[0])+c.r-x0)/cell);
      const bottom=Math.floor((Math.min(c.a[1],c.b[1])-c.r-y0)/cell),top=Math.ceil((Math.max(c.a[1],c.b[1])+c.r-y0)/cell);
      for(let y=Math.max(0,bottom);y<=Math.min(height-1,top);y++)for(let x=Math.max(0,left);x<=Math.min(width-1,right);x++){
        const px=x0+(x+.5)*cell,py=y0+(y+.5)*cell;
        const t=length?Math.max(0,Math.min(1,((px-c.a[0])*dx+(py-c.a[1])*dy)/length)):0;
        if((px-c.a[0]-t*dx)**2+(py-c.a[1]-t*dy)**2<=c.r*c.r)cells.add(y*width+x);
      }
    }
    const inside=(x,y)=>polygon.every((p,i)=>{const q=polygon[(i+1)%polygon.length];return(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0])>=-1e-8;});
    const filled=[...cells].filter(id=>inside(x0+(id%width+.5)*cell,y0+(Math.floor(id/width)+.5)*cell)).length;
    views.push(filled*cell*cell/area);
  }
  return {front:views[0],mean:views.reduce((a,b)=>a+b,0)/views.length,worst:Math.min(...views),views};
}

// Coverage of the crown's base: the bottom third (by height) of each preview view's outline, as in crownCoverage,
// counting green cover too (leaf rings, foliage) without letting it widen the outline. Mean of 8 views.
export function baseCoverage(flowers, pose, green = [], cell = 2.5) {
  const caps = flowers.flatMap(f => bodyOf(f, pose.at.get(f.id)).shapes.slice(-headShapes(f).length)),white=(pose.fillers||[]).filter(p=>p.kind==='sprig').flatMap(sprigFlorets);
  let sum = 0;
  for (let view = 0; view < 8; view++) {
    const az = (-84.7 + view * 45) * Math.PI / 180, el = Math.PI / 6;
    const project = p => [-p[0]*Math.sin(az)+p[1]*Math.cos(az), p[2]*Math.cos(el)-(p[0]*Math.cos(az)+p[1]*Math.sin(az))*Math.sin(el)];
    const shapes = caps.map(c => ({a:project(c.a), b:project(c.b), r:c.r})), cover = shapes.concat([...green,...white].map(c => ({a:project(c.a), b:project(c.b), r:c.r}))), outline = [];
    for (let a = 0; a < 2*Math.PI; a += Math.PI/32) {
      const x = Math.cos(a), y = Math.sin(a); let best = null, value = -Infinity;
      for (const c of shapes) for (const p of [c.a, c.b]) { const v = p[0]*x+p[1]*y+c.r; if (v > value) { value = v; best = [p[0]+x*c.r, p[1]+y*c.r]; } }
      outline.push(best);
    }
    const [neck, z] = pose.vase.profile.at(-1);
    for (let a = 0; a < 2*Math.PI; a += Math.PI/16) outline.push([neck*Math.cos(a), z*Math.cos(el)+neck*Math.sin(a)*Math.sin(el)]);
    const poly = hull(outline), y0 = Math.min(...poly.map(p => p[1])), y1 = Math.max(...poly.map(p => p[1])), x0 = Math.min(...poly.map(p => p[0])), x1 = Math.max(...poly.map(p => p[0]));
    const inside = (x, y) => poly.every((p, i) => { const q = poly[(i+1)%poly.length]; return (q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0]) >= 0; });
    let cells = 0, hit = 0;
    for (let y = y0 + cell/2; y < y0 + (y1 - y0)/3; y += cell) for (let x = x0 + cell/2; x < x1; x += cell) {
      if (!inside(x, y)) continue;
      cells++;
      if (cover.some(c => { const dx=c.b[0]-c.a[0], dy=c.b[1]-c.a[1], L=dx*dx+dy*dy, t=L?Math.max(0,Math.min(1,((x-c.a[0])*dx+(y-c.a[1])*dy)/L)):0; return (x-c.a[0]-t*dx)**2+(y-c.a[1]-t*dy)**2 <= c.r*c.r; })) hit++;
    }
    sum += hit / cells / 8;
  }
  return sum;
}
