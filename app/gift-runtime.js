(()=>{var ff=Object.defineProperty;var jt=(n,e)=>()=>(n&&(e=n(n=0)),e);var pf=(n,e)=>{for(var t in e)ff(n,t,{get:e[t],enumerable:!0})};function Ba(n,e,t,i,s){let r=e[0]-n[0],o=e[1]-n[1],a=e[2]-n[2],l=i[0]-t[0],c=i[1]-t[1],h=i[2]-t[2],u=n[0]-t[0],d=n[1]-t[1],p=n[2]-t[2],g=r*r+o*o+a*a,x=l*l+c*c+h*h,f=l*u+c*d+h*p,m=0,_=0;if(g>1e-12||x>1e-12)if(g<=1e-12)_=nr(f/x);else{let y=r*u+o*d+a*p;if(x<=1e-12)m=nr(-y/g);else{let v=r*l+o*c+a*h,A=g*x-v*v;m=A>1e-12?nr((v*f-y*x)/A):0,_=(v*m+f)/x,_<0?(_=0,m=nr(-y/g)):_>1&&(_=1,m=nr((v-y)/g))}}s[0]=m,s[1]=_}function jr(n,e,t,i){return Ba(n,e,t,i,rs),[we(n,re(rn(e,n),rs[0])),we(t,re(rn(i,t),rs[1]))]}function th(n,e,t,i){Ba(n,e,t,i,rs);let s=rs[0],r=rs[1];return Math.hypot(n[0]+(e[0]-n[0])*s-(t[0]+(i[0]-t[0])*r),n[1]+(e[1]-n[1])*s-(t[1]+(i[1]-t[1])*r),n[2]+(e[2]-n[2])*s-(t[2]+(i[2]-t[2])*r))}function Qr(n,e=""){let t=n.flatMap(s=>[s.a,s.b]),i=re(t.reduce(we,[0,0,0]),1/t.length);return{label:e,shapes:n,c:i,r:Math.max(...n.map(s=>Math.max(_i(s.a,i),_i(s.b,i))+s.r))}}function ir(n,e,t=0){if(_i(n.c,e.c)>n.r+e.r+t)return-1/0;let i=(a,l)=>{let c=[],h=[],u=[];for(let d of a.shapes){let p=_i(d.b,d.a);_i(d.a,l.c)<=d.r+l.r+t+p&&(c.push(d),h.push(d.r+p))}for(let d=0;d<c.length;d+=eh){let p=Math.min(c.length,d+eh),g=[0,0,0];for(let f=d;f<p;f++)for(let m=0;m<3;m++)g[m]+=c[f].a[m]/(p-d);let x=0;for(let f=d;f<p;f++)x=Math.max(x,_i(c[f].a,g)+h[f]);u.push({from:d,to:p,c:g,R:x})}return{shapes:c,reach:h,runs:u}},s=i(n,e),r=i(e,n),o=-1/0;for(let a of s.runs)for(let l of r.runs)if(!(_i(a.c,l.c)>a.R+l.R+t+1e-6))for(let c=a.from;c<a.to;c++){let h=s.shapes[c],u=s.reach[c];for(let d=l.from;d<l.to;d++){let p=r.shapes[d];_i(h.a,p.a)<=u+r.reach[d]+t&&(o=Math.max(o,mf(h,p,t)))}}return o}var we,rn,re,nr,et,Kr,rs,_i,mf,eh,Ha=jt(()=>{we=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],rn=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],re=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],nr=n=>Math.max(0,Math.min(1,n)),et=(n,e,t)=>({a:n,b:e,r:t}),Kr=(n,e)=>({a:n,b:n,r:e});rs=new Float64Array(2);_i=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),mf=(n,e,t=0)=>n.r+e.r+t-th(n.a,n.b,e.a,e.b);eh=8});function Za(n){let e=n-Se.first,t=Math.ceil(e/120),i=Math.ceil(e/t/15)*15;return[Se.first,...Array.from({length:t},(s,r)=>r<t-1?i:e-i*(t-1))]}function as(n,e=Se.headAngle){let t=e*Math.PI/180,i=Kn(e).x,s=n[0]+i,r=n[2]-Se.mouthZ;return[-Math.cos(t)*s+Math.sin(t)*r,-n[1],Math.sin(t)*s+Math.cos(t)*r]}function Tf(n=12,{classic:e=!0}={}){let t=n===30&&!e,i=[40,55,65,45,60,55,40,65,50,60,45,55,...n>=18?[40,45,40,45,40,40]:[],...n>=24?[45,50,40,50,45,40]:[],...n===30?[40,45,50,40,45,50]:[]],s=rp(`${i.length} pink roses`),r={},o=[...i.keys()].sort((a,l)=>i[l]-i[a]||a-l);return s.map((a,l)=>{let c=t?o.indexOf(l)<12?"open":o.indexOf(l)<24?"half":"bud":i[l]>=60?"open":i[l]>=50?"half":"bud";return r[c]=(r[c]??-1)+1,{...a,mm:t&&c==="half"?Math.max(45,i[l]):i[l],width:t&&i[l]<=45?1.25:i[l]<=45?.75:1,stage:c,form:r[c]%Ya.length,color:t?wf[l]:["blush","pink","berry","pink"][l%4]}})}function dh(n,e=0,t=!1){let i=new Set([0,n]);t&&i.add(1),e&&(i.add(1),i.add(2)),io(n,t)>1&&i.add(2);let s=[...i].sort((o,a)=>o-a),r=[];for(let o=0;o+1<s.length;o++){let a=s[o+1]-s[o],l=Math.ceil(a/4);for(let c=0,h=s[o];c<l;c++){let u=Math.floor(a/l)+(c<a%l?1:0);r.push({start:h,units:u,bent:!!e&&h===1}),h+=u}}return r}function Pf(n,e,t){let i=ot.segment,s=dt(e),r=(n-2)*i+(io(n,t)>1?rt:0),o=0,a=ot.boss+i+(t?rt:0)+10;return e?(o=20/s*(1-Math.cos(s)),a+=20/s*Math.sin(s)):a+=20,{x:o+Math.sin(s)*r,z:a+Math.cos(s)*r}}function fh(n,e,t=ot.maxLean){let i=e===1?0:sh*Math.sqrt((n+.5)/e),s=Math.atan(i*Math.tan(dt(t))/sh),r=s*180/Math.PI,o=n*137.508%360,a=dt(o);return{i:n,lean:r,azimuth:o,a,dir:{x:Math.sin(s)*Math.cos(a),y:Math.sin(s)*Math.sin(a),z:Math.cos(s)},socket:{x:i*Math.cos(a),y:i*Math.sin(a),z:ot.soil},side:{x:Math.cos(s)*Math.cos(a),y:Math.cos(s)*Math.sin(a),z:-Math.sin(s)}}}function ph(n,e,t,i){let s=dt(n.lean+t),r=o=>n.socket[o]+n.side[o]*e.x+n.dir[o]*e.z;return{x:r("x"),y:r("y"),z:r("z"),socket:n.socket,dir:n.dir,out:n.side,lean:n.lean,bend:t,azimuth:n.azimuth,peg:n.i,head:{x:Math.sin(s)*Math.cos(n.a),y:Math.sin(s)*Math.sin(n.a),z:Math.cos(s)},...i}}function rh(n,e,t,i,s,r){let o=fh(e,t,r),a=Cf(o.lean,i);return ph(o,Pf(i,a,n),a,{segments:i,ring:s})}function oh(n,e,t,i,s){let r=fh(n,e,s),o=If(r.lean),a=Lf(t),l=dt(o),c=o?{x:a/l*(1-Math.cos(l)),z:jn.foot+a/l*Math.sin(l)}:{x:0,z:jn.foot+a};return ph(r,c,o,{len:a,segments:0,thin:!0,ring:i})}function mh(n){let e=Df(n);return sr.has(e)||(sr.size>16&&sr.clear(),sr.set(e,Uf(n))),sr.get(e)}function Uf(n){let e=null;for(let t of[25,30,35,40]){let i=kf(n,t),s=Ff(n,i).length;if((!e||s<e.n)&&(e={a:i,n:s}),!s)break}return e.a}function Nf(n){let e=n.length,t=Math.min(40-e,Math.round(.8*e)),i=e+t,s=new Set(Array.from({length:t},(_,y)=>Math.floor((y+.5)*i/t))),r=Array.from({length:i},(_,y)=>y).filter(_=>!s.has(_)),o=Math.max(1,Math.round(.25*e)),a=Math.round(.4*e),l=n.filter(_=>_.species==="lavender"),c=n.filter(_=>_.species!=="lavender").sort((_,y)=>_.mm-y.mm||_.id-y.id),h=[...l,...c].slice(0,o),u=[...c.filter(_=>!h.includes(_)),...l.filter(_=>!h.includes(_))],d=c.filter(_=>!h.includes(_)).slice(-a),p=_=>_*137.508%360,g=(_,y)=>{let v=Math.abs(p(_)-p(y))%360;return Math.min(v,360-v)},x=(_,y,v)=>{let A=[...v],S=new Map;return[..._].sort((w,U)=>w.species.localeCompare(U.species)||w.id-U.id).map(w=>{let U=`${w.species}|${w.color}`,M=S.get(U)||[],E=z=>M.length?Math.min(...M.map(G=>g(z,G))):-z,D=A.reduce((z,G)=>E(G)>E(z)?G:z);return A.splice(A.indexOf(D),1),S.set(U,[...M,D]),[w,y,D]})},f=u.filter(_=>!d.includes(_)),m=[...x(h,"top",r.slice(0,o)),...x(d,"focal",r.slice(o,o+d.length)),...x(f,"collar",r.slice(o+d.length))];return{N:i,fillerPegs:s,pegs:m}}function kf(n,e,t=!1){let i=n.length,s=new Map,r=[];if(!i)return{at:s,fillers:r};let{N:o,fillerPegs:a,pegs:l}=Nf(n),c=(v,A,S,w)=>v.species==="lavender"?oh(S,o,w,A,e):rh($t[v.species].leaves,S,o,w,A,e),h=nh-ot.rim,u=l.map(([v,A,S],w)=>{let U=ot.rim+Rf[A]*h-(v.species==="lavender"?0:.3*v.mm)+eo[w%eo.length],M=2;for(let E=3;E<=8;E++)Math.abs(c(v,A,S,E).z-U)<Math.abs(c(v,A,S,M).z-U)&&(M=E);return{f:v,ring:A,i:S,want:U,k:M}}),d=new Map,p=(v,A)=>{let S=`${v.f.id}|${v.i}|${A}`;if(!d.has(S)){let w=c(v.f,v.ring,v.i,A);d.set(S,{p:w,B:Oi(v.f,w,!1)})}return d.get(S)},g=new Map,x=(v,A,S)=>{let w=`${v.f.id}|${v.i}|${A}`,U=`${S.f.id}|${S.i}|${S.k}`,M=v.f.id<S.f.id?`${w}|${U}`:`${U}|${w}`;return g.has(M)||g.set(M,Math.max(0,ir(p(v,A).B,p(S,S.k).B,zi))),g.get(M)},f=(v,A)=>u.reduce((S,w)=>w===v?S:S+x(v,A,w),Math.max(0,lr(p(v,A).B))),m=(v,A)=>1e3*f(v,A)+((p(v,A).p.z-v.want)/25)**2+.15*A;for(let v of n)v.species!=="lavender"&&Ka(v);let _=t?1/0:Date.now()+1500;for(let v=0;v<80&&Date.now()<_;v++){let A=null,S=1e-6;for(let w of u.filter(U=>f(U,U.k)>0)){let U=m(w,w.k);for(let M of[-2,-1,1,2]){let E=w.k+M;E>=2&&E<=8&&U-m(w,E)>S&&(S=U-m(w,E),A=[w,E])}}if(!A)break;A[0].k=A[1]}let y=u.map(v=>(s.set(v.f.id,{...p(v,v.k).p}),Oi(v.f,s.get(v.f.id))));if(u.forEach((v,A)=>{let S=s.get(v.f.id),w=io(S.segments,!!$t[v.f.species].leaves);for(let U=0;U<w;U++){let M=null;for(let E of[0,30,-30,60,-60,90,-90,120,-120,150,-150,180]){S.leafTurn=U?[S.leafTurn[0],E]:[E,0];let D=Qr(no(S,!0,v.f.species).leaves),z=Math.max(lr(D),...y.map((G,P)=>P===A?-1/0:ir(D,G,zi)));if((!M||z<M.worst)&&(M={worst:z,turn:[...S.leafTurn]}),z<=0)break}S.leafTurn=M.turn,y[A]=Oi(v.f,S)}}),t)return{at:s,fillers:r};for(let[v,A]of[...a].entries()){let S=A<o/2?"sprig":"foliage",w=S==="sprig"?0:hr.foliage.reach,U=ot.rim+(S==="sprig"?.65:.2)*h-w+eo[v%eo.length],M=D=>S==="sprig"?oh(A,o,D,"filler",e):rh(!1,A,o,D,"filler",e),E=[2,3,4,5,6,7].map(M).filter(D=>D.z<=nh-w).sort((D,z)=>Math.abs(D.z-U)-Math.abs(z.z-U)).map(D=>({p:D,B:Oi({kind:S},D)})).find(({B:D})=>lr(D)<=0&&y.every(z=>ir(D,z,zi)<=0));E&&(y.push(E.B),r.push({...E.p,kind:S}))}return{at:s,fillers:r}}function Ff(n,{at:e,fillers:t}){let i=[],s=[...n.map(r=>Oi(r,e.get(r.id))),...t.map(r=>Oi(r,r))];return s.forEach((r,o)=>{lr(r)>0&&i.push({a:r.label,b:"bucket",depth:lr(r)});for(let a of s.slice(o+1)){let l=ir(r,a,zi);l>0&&i.push({a:r.label,b:a.label,depth:l})}}),i.sort((r,o)=>o.depth-r.depth)}function Ja(n){let e=Math.min(pn.span,n-25),t=[];for(let i=0;i<pn.nodes;i++){let s=i/(pn.nodes-1),r=n-e-3+e*(1-Math.pow(1-s,1.5)),o=1-.42*s,a=i%2?4:-4,l=pn.reach*(1-.5*s);for(let[c,h,u,d]of zf)for(let p of c?[-1,1]:[1])t.push({s:r+h*o,x:p*c*l,rx:pn.rx*o*d,ry:pn.ry*o*d,angle:-p*u*(1-.3*s)+a})}return t.push({s:n-2.6,x:0,rx:1.15,ry:2.1,angle:0},{s:n-.9,x:0,rx:.95,ry:1.7,angle:0}),t}function Ka(n){let e=JSON.stringify([n.species,n.width,n.mm,n.stage,n.form||0]);if(rr.has(e))return rr.get(e);let t=Hf(n);return rr.size>96&&rr.clear(),rr.set(e,t),t}function Hf(n){let e=[];for(let t of ao(n)){if(t.piece==="center"){let s=oo(t);e.push(Kr([0,0,t.z+5],Math.max(10,Math.hypot(s.d/2+s.ring,5)+.5)));continue}if(!t.tiers)continue;let i=t.scale;t.core&&e.push(...Gf(t.core,i,t.z)),t.tiers.some(s=>!s.flat)&&e.push(et([0,0,t.z],[0,0,t.z+10*i],6*i));for(let s of t.tiers)for(let r=0;r<s.n;r++)e.push(...qf(s,dt(r*360/s.n+s.phase),i,t.z))}return e}function Gf(n,e,t){let i=n.at(-1)[1]*e,s=[[0,0],...n.map(([x,f])=>[x*e,f*e]),[0,i]],r=s.slice(1).map((x,f)=>[s[f],x]),o=([x,f],[[m,_],[y,v]])=>{let A=y-m,S=v-_,w=Math.max(0,Math.min(1,((x-m)*A+(f-_)*S)/(A*A+S*S||1)));return Math.hypot(x-m-w*A,f-_-w*S)},a={c:0,r:0};for(let x=0;x<=i;x+=.25){let f=Math.min(...r.map(m=>o([0,x],m)));f>a.r&&(a={c:x,r:f})}let l=[[6*e,0],...s.slice(1,-1).map(([x,f])=>[Math.max(0,x-Vf*e),f])],c=Array.from({length:os},(x,f)=>{let m=2*Math.PI*f/os,_=([y,v])=>[y*Math.cos(m),y*Math.sin(m),t+v];return l.slice(1).map((y,v)=>({a:_(l[v]),b:_(y),r:0,k:f}))}),h=(x,f)=>{if(Math.hypot(x[0],x[1],x[2]-t-a.c)<=a.r||Math.hypot(x[0],x[1])<=6*e&&x[2]-t<=10*e)return;let m=Math.round(f*os/(2*Math.PI)),_=null,y=1/0;for(let v of[-1,0,1])for(let A of c[((m+v)%os+os)%os]){let[,S]=jr(x,x,A.a,A.b),w=Math.hypot(...rn(x,S));w<y&&(y=w,_=A)}_.r=Math.max(_.r,y)},u=[];for(let[[x,f],[m,_]]of r){let y=Math.max(1,Math.ceil(Math.hypot(m-x,_-f)/Va));for(let v=0;v<=y;v++)u.push([x+(m-x)*v/y,f+(_-f)*v/y])}let d=Math.max(...s.map(x=>x[0])),p=Math.ceil(2*Math.PI*d/Va);for(let x=0;x<p;x++){let f=2*Math.PI*x/p;for(let[m,_]of u)h([m*Math.cos(f),m*Math.sin(f),t+_],f)}let g=Va*Math.SQRT1_2+gh;return[Kr([0,0,t+a.c],a.r),...c.flat().filter(x=>x.r>0).map(x=>({...et(x.a,x.b,x.r+g),core:!0}))]}function Wf(n,e,t,i,s){let[r,o,a]=Bi(n,e,t);return s!==void 0?[r,o,i?s:s+n.thick+n.cup*t*t*Bi(n,e,1)[1]+n.curl*n.len*e*e]:[r,o,i?a-n.thick*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)*Math.sqrt(1+(2*n.cup*t)**2):a]}function qf(n,e,t,i){let s=Math.cos(dt(n.tilt)),r=Math.sin(dt(n.tilt)),o=Math.cos(e),a=Math.sin(e),l=n.flat?-n.h:void 0,c=([f,m,_])=>{let y=f*s-_*r+n.r,v=f*r+_*s+n.h;return[t*(y*o-m*a),t*(y*a+m*o),t*v+i]},h=(f,m,_)=>c(Wf(n.petal,f,m,_,l)),u=(f,m)=>re(we(h(f,m,!1),h(f,m,!0)),.5),d=Math.max(2,Math.ceil(t*n.petal.len/Xf)),p=Array.from({length:d},(f,m)=>{let _=(m+.5)/d,y=Math.min(4,Math.max(1,Math.ceil(Math.sqrt(t*n.petal.cup*Bi(n.petal,_,1)[1]/.75)))),v=Array.from({length:y+1},(A,S)=>u(_,-1+2*S/y));return v.slice(1).map((A,S)=>({a:v[S],b:A,r:0}))}).flat(),g=[!1,!0].map(f=>Array.from({length:Ga+1},(m,_)=>Array.from({length:Wa+1},(y,v)=>h(_/Ga,v/Wa*2-1,f)))),x=(f,m)=>{let[,_]=jr(f,f,m.a,m.b);return Math.hypot(...rn(f,_))};for(let f=0;f<Ga;f++)for(let m=0;m<Wa;m++){let _=[0,1].flatMap(A=>[g[A][f][m],g[A][f+1][m],g[A][f][m+1],g[A][f+1][m+1]]),y=re(_.reduce((A,S)=>we(A,S),[0,0,0]),1/8),v=p.reduce((A,S)=>x(y,S)<x(y,A)?S:A);v.r=Math.max(v.r,..._.map(A=>x(A,v)))}return p.filter(f=>f.r>0).map(f=>et(f.a,f.b,f.r+gh))}function so(n){let e=Gn(n.out),t=Gn(n.dir),i=ar(t,e),s=Gn(n.socket),r=dt(n.kink||0),o=(n.bendAt??Se.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?rt:0)+ct.straight;return(n.kink||0)>30?(a,l,c)=>{let h=s,u=t,d=e,p=0,g=f=>{h=we(h,re(u,f)),p+=f},x=(n.bendAt??Se.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?rt:0);if(c<=x)return we(we(we(s,re(e,a)),re(i,l)),re(t,c));g(x);for(let f of ja(n.kink)){if(c<=p+ct.straight)return we(we(we(h,re(d,a)),re(i,l)),re(u,c-p));g(ct.straight);let m=ct.arc/dt(f),_=Math.min(ct.arc,c-p)/m;h=we(we(h,re(u,m*Math.sin(_))),re(d,m*(1-Math.cos(_))));let y=we(re(u,Math.cos(_)),re(d,Math.sin(_)));if(d=rn(re(d,Math.cos(_)),re(u,Math.sin(_))),u=y,c<=p+ct.arc)return we(we(h,re(d,a)),re(i,l));p+=ct.arc}return we(we(we(h,re(d,a)),re(i,l)),re(u,c-p))}:(a,l,c)=>{if(!r||c<=o)return we(we(we(s,re(e,a)),re(i,l)),re(t,c));let h=ct.arc/r,u=Math.min(c-o,ct.arc)/h,d=Math.max(0,c-o-ct.arc),p=we(re(t,Math.cos(u)),re(e,Math.sin(u))),g=rn(re(e,Math.cos(u)),re(t,Math.sin(u))),x=we(we(s,re(t,o+h*Math.sin(u))),re(e,h*(1-Math.cos(u))));return we(we(we(x,re(g,a)),re(i,l)),re(p,d))}}function Xa(n){if(n<1e-6)return[];let e=[],t=Number(n.toFixed(3));for(;t>120+1e-6;){let i=Math.ceil(t/120),s=Math.min(120,t-30*(i-1));e.push(Number(s.toFixed(3))),t=Number((t-s).toFixed(3))}if(t<30-1e-6)throw new RangeError("stem run is too short for its socket");return e.push(Number(t.toFixed(3))),e}function ro(n){let e=(h,u)=>u>1e-6&&u<h-1e-6?[...Xa(u),...Xa(h-u)]:Xa(h),t=n.kink?n.bendAt:n.length,i=n.collarLeaf===void 0?-1:n.collarLeafZ,s=n.domeRoute?e(t,i<=t?i:-1):Za(n.length),r=n.domeRoute&&n.kink?e(n.length-n.bendAt,i-n.bendAt-ur(n.kink)):[],o=[],a=0,l=h=>{let u={piece:"stem",length:h,start:a,end:a+h};o.push(u),a+=h,Math.abs(a-(n.collarLeafZ??-1))<1e-6&&(o.push({piece:"leaf",start:a,end:a+rt}),a+=rt)},c=()=>{for(let h of ja(n.kink))o.push({piece:"bend",angle:h,start:a,end:a+30}),a+=30;Math.abs(a-(n.collarLeafZ??-1))<1e-6&&(o.push({piece:"leaf",start:a,end:a+rt}),a+=rt)};return n.domeRoute?(s.forEach(l),n.kink&&c(),r.forEach(l)):s.forEach((h,u)=>{l(h),u===0&&n.kink&&c()}),o}function Yf(n,e){let t=so(n),i=[],s=[],r=Se.collarD/2,o=(h,u,d)=>et(t(0,0,h),t(0,0,u),d),a=(h,u)=>o(h-u*.5,h-u*2.5,3);for(let h of ro(n)){if(h.piece==="stem"&&i.push(o(h.start+4,h.end,Se.shaftD/2),o(h.start+4,h.start+Se.socketH,r),a(h.start+Se.socketH+Se.shoulder,1),o(h.end-Se.topH,h.end,r),a(h.end-Se.topH-Se.shoulder,-1)),h.piece==="bend"){i.push(o(h.start,h.start+ct.straight,r));let u=ct.arc/dt(h.angle)*(1-Math.cos(dt(h.angle)/8));for(let d=0;d<4;d++)i.push(o(h.start+ct.straight+ct.arc*d/4,h.start+ct.straight+ct.arc*(d+1)/4,r+u))}if(h.piece==="leaf"&&e){let u=dt(n.collarLeaf),d=p=>t(p*Math.cos(u),p*Math.sin(u),h.start+rt/2);for(let p=0;p<32;p++){let g=dt(p*360/32);s.push(et(t(0,0,h.start+rt/2),t(4.5*Math.cos(g),4.5*Math.sin(g),h.start+rt/2),1.6))}s.push(et(d(6),d(42),6.5)),i.push(...s)}}let l=n.length+ur(n.kink)+(n.collarLeaf===void 0?0:rt);if(n.bend){let h=Kn(n.bend).x;for(let u=0;u<=4;u++){let d=-h*(1-u/4),p=Se.inputTop+(Se.printTop-Se.inputTop)*u/4,g=as([d,0,0],n.bend),x=as([d,0,p],n.bend);i.push(et(t(g[0],g[1],l+g[2]),t(x[0],x[1],l+x[2]),r+.5))}}let c=n.bend?Kn(n.bend):{x:0,z:0};return{shapes:i,leaves:s,end:t(c.x,0,l+c.z)}}function no(n,e,t,i=!0){if(n.domeRoute&&n.slim&&!n.thin)return Yf(n,i);let s=Gn(n.out),r=Gn(n.dir),o=ar(r,s),a=Gn(n.socket),l=[],c=(w,U,M)=>we(we(we(a,re(s,w)),re(o,U)),re(r,M)),h=dt(n.bend);if(n.loose&&!n.thin){if(!n.slim)return{shapes:[et(c(0,0,4),c(0,0,n.length-4),4)],leaves:[],end:c(0,0,n.length)};let w=n.collarLeaf===void 0?0:rt,U=[],M=ur(n.kink),E=so(n);if(M?l.push(et(c(0,0,4),c(0,0,Se.first),Se.shaftD/2),et(E(0,0,Se.first+M),E(0,0,n.length+M+w),Se.shaftD/2)):l.push(et(c(0,0,4),c(0,0,n.length+w),Se.shaftD/2)),w&&i){let Y=dt(n.collarLeaf),W=H=>E(H*Math.cos(Y),H*Math.sin(Y),(n.collarLeafZ??Se.first)+rt/2);for(let H=0;H<32;H++){let Q=dt(H*360/32);U.push(et(E(0,0,n.collarLeafZ+rt/2),E(4.5*Math.cos(Q),4.5*Math.sin(Q),n.collarLeafZ+rt/2),1.6))}U.push(et(W(6),W(42),6.5)),l.push(...U)}let D=Se.collarD/2,z=(Y,W)=>et(c(0,0,Y-W*.5),c(0,0,Y-W*2.5),3),G=Za(n.length);l.push(et(c(0,0,D),c(0,0,Se.socketH),D),z(Se.socketH+Se.shoulder,1));let P=(Y,W)=>et(E(0,0,Y-W*.5),E(0,0,Y-W*2.5),3),N=0;if(G.forEach((Y,W)=>{let H=N+Y,Q=M&&W===0,j=H+(H===n.collarLeafZ?w:0)+(Q?M:0);if(l.push((N?P:z)(H-Se.topH-Se.shoulder,-1)),Q){l.push(et(c(0,0,H-Se.topH),c(0,0,H+ct.straight),D));for(let le=0;le<4;le++)l.push(et(E(0,0,H+ct.straight+ct.arc*le/4),E(0,0,H+ct.straight+ct.arc*(le+1)/4),D+ct.arc/dt(n.kink)*(1-Math.cos(dt(n.kink)/8))));l.push(et(E(0,0,j),E(0,0,j+Se.socketH),D),P(j+Se.socketH+Se.shoulder,1))}else W<G.length-1?l.push(et(E(0,0,H-Se.topH),E(0,0,j+Se.socketH),D),P(j+Se.socketH+Se.shoulder,1)):l.push(et(E(0,0,H-Se.topH),E(0,0,H),D));N=j}),n.bend){let Y=Kn(n.bend).x;for(let W=0;W<=4;W++){let H=-Y*(1-W/4),Q=Se.inputTop+(Se.printTop-Se.inputTop)*W/4,j=as([H,0,0],n.bend),le=as([H,0,Q],n.bend);l.push(et(E(j[0],j[1],n.length+M+w+j[2]),E(le[0],le[1],n.length+M+w+le[2]),Se.collarD/2+.5))}}let O=n.bend?Kn(n.bend):{x:0,z:0};return{shapes:l,leaves:U,end:E(O.x,0,n.length+M+w+O.z)}}if(n.thin){let w=h?n.len/h:0,U=G=>h*G/n.len,M=n.loose?0:jn.foot,E=G=>h?c(w-w*Math.cos(U(G)),0,M+w*Math.sin(U(G))):c(0,0,M+G),D=G=>we(re(s,Math.sin(U(G))),re(r,Math.cos(U(G)))),z=G=>we(re(s,Math.cos(U(G))),re(r,-Math.sin(U(G))));n.loose||l.push(et(c(0,0,0),c(0,0,jn.foot),5));for(let G=0;G<6;G++)l.push(et(E(n.len*G/6),E(n.len*(G+1)/6),2.3));if(t==="lavender"){let G=ar(r,s);for(let P of Ja(n.len)){let N=dt(P.angle),O=we(re(D(P.s),Math.cos(N)),re(z(P.s),-Math.sin(N))),Y=rn(we(E(P.s),re(z(P.s),P.x)),re(G,pn.thick/2)),W=Math.max(0,P.ry-P.rx);l.push(et(rn(Y,re(O,W)),we(Y,re(O,W)),Math.hypot(P.rx,pn.thick/2)))}}else{let G=D(n.len),P=z(n.len),N=we(E(n.len),re(G,Et.hubH-Et.socket));l.push(et(we(E(n.len),re(G,3-Et.socket)),we(N,re(G,-3)),Et.hubD/2+.6));for(let O=0;O<Et.fins;O++){let Y=2*Math.PI*O/Et.fins,W=we(re(P,Math.cos(Y)),re(ar(G,P),Math.sin(Y))),H=we(N,re(W,Et.root));for(let[Q,j]of Et.twigs){let le=dt(Q),q=we(H,re(we(re(G,Math.cos(le)),re(W,Math.sin(le))),j));l.push(et(H,q,1.6),Kr(q,5.8))}}}return{shapes:l,end:E(n.len)}}let u=ot.stemD/2,d=ot.segment,p=(w,U,M)=>{let E=dt((n.leafTurn||[0,0])[w]);return we(re(U,Math.cos(E)),re(M,Math.sin(E)))},g=[],x=(w,U)=>{let M=et(we(w,re(U,6)),we(w,re(U,42)),6.5);g.push(M),i&&l.push(M)},f=ot.boss+d;l.push(et(c(0,0,0),c(0,0,f),u)),e&&(x(c(0,0,f+1),p(0,s,o)),f+=rt),l.push(et(c(0,0,f),c(0,0,f+10),u));let m=h?20/h:0,_=w=>h?c(m-m*Math.cos(h*w/3),0,f+10+m*Math.sin(h*w/3)):c(0,0,f+10+20*w/3);for(let w=0;w<3;w++)l.push(et(_(w),_(w+1),u));let y=we(re(s,Math.sin(h)),re(r,Math.cos(h))),v=_(3),A=we(re(s,Math.cos(h)),re(r,-Math.sin(h)));io(n.segments,e)>1&&(x(we(v,re(y,1)),p(1,o,re(A,-1))),v=we(v,re(y,rt)));let S=(n.segments-2)*d;return S&&l.push(et(v,we(v,re(y,S)),u)),{shapes:l,leaves:g,end:we(v,re(y,S))}}function ah(n,e){let t=Gn(n.out),i=Gn(n.dir),s=dt(n.bend+(n.kink||0)),r=Gn(n),o=we(re(t,Math.cos(s)),re(i,-Math.sin(s))),a=ar(i,t),l=Gn(n.head),c=h=>we(we(we(r,re(o,h[0])),re(a,h[1])),re(l,h[2]));return e.map(h=>et(c(h.a),c(h.b),h.r))}function Oi(n,e,t=!0){if(n.kind){let{shapes:s}=no(e,!1,n.kind);return Qr(n.kind==="sprig"?s:[...s,...ah(e,$f(e.foliageLeaves||(e.slim?Se.foliageLeaves:hr.foliage.leaves),e.slim?Se.foliageHubH:10))],n.kind==="sprig"?"baby's breath":"foliage spray")}let{shapes:i}=no(e,!!$t[n.species].leaves,n.species,t);return Qr(n.species==="lavender"?i:[...i,...ah(e,Ka(n))],`${n.species}${n.mm?` ${n.mm} mm`:""}`)}function lr(n){let e=-1/0;for(let t of n.shapes)for(let i of[t.a,t.b]){if(i[2]-t.r>=ot.rim+zi)continue;let s=Math.hypot(i[0],i[1]);e=Math.max(e,Math.min(s+t.r+zi-ot.rimInner,Zf+t.r+zi-s))}return e}function to(n,e,t){if(/\b(this|that|selected)\b/.test(n)){let l=e.find(c=>c.id===t);return l?[l]:Yt("Select a flower first: click a bloom or a dot on its card.")}let s=hh.find(([l])=>new RegExp(`\\b${l}\\b`).test(n)),r=s?e.filter(l=>l.species===s[1]):e;if(s&&!r.length)return Yt(`There aren't any ${$t[s[1]].plural} in the bouquet yet. Try adding one.`);let o=/\bleft\b/.test(n)&&"left"||/\bright\b/.test(n)&&"right";if(o){let l=Of(e),c=[...r].sort((h,u)=>l.get(h.id).x-l.get(u.id).x);return[o==="left"?c[0]:c[c.length-1]]}if(s)return s[0]===s[1]&&s[1]!=="lavender"&&$t[s[1]].plural!==s[0]&&r.length>1&&!/\b(all|every)\b/.test(n)?Yt(`Which ${s[1]}? Say "left" or "right", or select one in the bouquet.`):r;let a=e.find(l=>l.id===t);return a?[a]:e}function Jf(n){let e=[];for(let t of n.split(/,|\band\b|&|\+/)){let i=t.trim();if(!i)continue;let s=i.match(new RegExp(`^(${xf})\\s+(?:([a-z]+)\\s+)?([a-z]+)$`));if(!s)return/^-\s*\d/.test(i)?Yt("A flower count has to be 1 or more."):null;let r=/\d/.test(s[1])?parseInt(s[1],10):ch[s[1]],o=vf(s[3]);if(!o)return Yt(`Petal doesn't have a design for ${s[3]} yet. It can make roses, dahlias, tulips, daisies, ranunculus, anemones, cosmos and lavender.`);if(s[2]&&!mn[s[2]])return Yt(`"${s[2]}" isn't an available color. Try ${Object.keys(mn).slice(0,5).join(", ")} or another from the list.`);if(r<1)return Yt(`A bouquet can't have zero ${$t[o].plural}. Use a count of 1 or more.`);e.push({species:o,color:s[2],count:r})}return e.length?e:null}function Kf(n,e,t){return n.length>Ft.flowers?Yt(`That's ${n.length} flowers, and this demo can arrange up to ${Ft.flowers}. Try fewer.`):{ok:!0,fresh:t,flowers:n,message:e}}function Qf(n,e,t=null){qa=Math.max(qa,1+Math.max(0,...e.map(p=>p.id)));let i=n.toLowerCase().trim().replace(/[.!?]+$/,"").replace(/^(please\s+|can you\s+|i want\s+|make me\s+|give me\s+)+/,"");if(!i)return Yt(`Type what you'd like, such as "two daisies and one tulip".`);if(/^(start over|clear|reset|empty( the)? (bucket|bouquet))$/.test(i))return{ok:!0,fresh:!0,flowers:[],message:"Emptied the bucket."};let s=e.map(p=>({...p})),r=p=>s.find(g=>g.id===p.id),o=i.match(/\b(wider|broader|fuller|narrower|slimmer|thinner)\b/);if(o&&/petal/.test(i)){let p=to(i,e,t);if(p.ok===!1)return p;let g=p.filter(f=>f.species!=="lavender");if(!g.length)return Yt("Lavender has no petals to change. Pick a different flower.");let x=/wider|broader|fuller/.test(o[1])?.25:-.25;for(let f of g){let m=f.width+x;if(f.species==="tulip"&&m>1)return Yt("Tulip petals are already as wide as they can print without supports. Try narrower, or another flower.");if(m>Ft.maxWidth||m<Ft.minWidth)return Yt(`Those petals are already as ${x>0?"wide":"narrow"} as this demo allows. Try the opposite, or another flower.`);r(f).width=m}return{ok:!0,flowers:s,message:`Made petals ${x>0?"wider":"narrower"} on ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let a=i.match(/(-?\d+)\s*(mm|millimet)/),l=/\b(bigger|larger|smaller)\b/.test(i);if(a||l){let p=to(i,e,t);if(p.ok===!1)return p;let g=p.filter(x=>x.species!=="lavender");if(!g.length)return Yt("Lavender has no bloom size to change. Pick a different flower.");for(let x of g){let f=a?parseInt(a[1],10):x.mm+(/smaller/.test(i)?-10:10);if(f<Ft.minMm||f>Ft.maxMm)return Yt(`${f} mm is outside the ${Ft.minMm} to ${Ft.maxMm} mm range for a bloom. Try a size in that range.`);r(x).mm=f}return{ok:!0,flowers:s,message:`Resized ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let c=i.match(/^(remove|take out|take away|without|no)\s+(.+)$/);if(c&&!/^\d/.test(c[2])){let p=/^(a|an|one)\s/.test(c[2]),g=to(p?c[2].replace(/^(a|an|one)\s/,"all "):c[2],e,t);if(g.ok===!1)return g;let x=new Set((p?g.slice(-1):g).map(f=>f.id));return{ok:!0,flowers:s.filter(f=>!x.has(f.id)),message:`Removed ${x.size} ${x.size===1?"flower":"flowers"}.`}}let h=i.match(/^(?:make|turn|change|color)\s+(.+?)\s+(?:to\s+|into\s+)?([a-z]+)$/);if(h){if(!mn[h[2]])return Yt(`"${h[2]}" isn't an available color. Choose from ${Object.keys(mn).join(", ")}.`);let p=to(h[1],e,t);return p.ok===!1?p:(p.forEach(g=>{r(g).color=h[2]}),{ok:!0,flowers:s,message:`Changed ${p.length===1?`one ${p[0].species}`:`${p.length} flowers`} to ${h[2]}.`})}let u=i.match(/^(?:add|plus|also)\s+(.+)$/),d=Jf(u?u[1]:i);if(d&&d.ok===!1)return d;if(d){let p=d.flatMap(g=>Array.from({length:Math.min(g.count,Ft.flowers+1)},(x,f)=>_f(g.species,g.color,f+(u?s.filter(m=>m.species===g.species).length:0))));return d.some(g=>g.count>Ft.flowers)?Yt(`That's too many, and this demo can arrange up to ${Ft.flowers} flowers. Try fewer.`):Kf(u?[...s,...p]:p,`${u?"Added":"Arranged"} ${jf(d)}.`,!u)}return Yt(`This demo didn't understand that. Try "add a tulip", "wider petals on the left daisy", or "make the roses peach".`)}function tp(n,e=0){let t=xh[e],i=n.filter(r=>!r.flat),s=Math.min(...i.map(r=>r.tilt));return n.map((r,o)=>{let a=o>=n.length*.4,l=r.tilt+(a?t.heart:t.outer);return{...r,...!r.flat&&{tilt:Math.min(88,Math.max(48,a?s+2:48,l))},petal:{...r.petal,...r.flat?{width:r.petal.width*t.width}:{width:r.petal.width*Math.min(1,t.width),curl:Math.min(r.petal.maxCurl??1/0,r.petal.curl+t.curl)}}}})}function np(n,e=!1,t=e?1:0,i=0,s=0){s&&(n*=1-s);let r=Math.pow(Math.sin(Math.PI*Math.pow(n,.86)),.78),o=Math.pow(Math.sin(Math.PI*Math.pow(n,1.55)),.58),a=t===1?r:t===0?o:o+(r-o)*t;return i?a+i*(1-n)*(1-n)*(1-a):a}function Bi(n,e,t,i=!1){let{len:s,width:r,curl:o=0,tip:a=0,pointed:l=!1,wave:c=0,thick:h=2.4}=n,u=Qa(n,e),d=np(e,l,n.point??(l?1:0),n.root||0,n.trunc||0),p=Math.max(r/2*d,.05),g=n.notch?1-n.notch*(1-Math.cos(3*Math.PI*t))/2*Math.pow(e,8):1,x=u*t*t*p+o*s*e*e-a*s*Math.pow(e,5)+c*Math.sin(t*7.5)*e*e;return i&&(x-=h*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)*Math.sqrt(1+(2*u*t)**2)),[s*e*(1-.25*Math.abs(o)*e)*g,t*p,x]}function ip(n){let e=0;for(let t of n){let i=Math.cos(t.tilt*Math.PI/180),s=Math.sin(t.tilt*Math.PI/180);for(let r=0;r<=20;r++)for(let o=0;o<=8;o++){let[a,l,c]=Bi(t.petal,r/20,o/4-1);e=Math.max(e,Math.hypot(t.r+a*i-c*s,l))}}return 2*e}function ao(n){if(n.species==="lavender")return[{piece:"lavender",color:n.color,z:0}];let e=$t[n.species],t=n.form||0,i=lh[n.species](n.width,n.stage||"open",0,n.mm),s=t?tp(lh[n.species](n.width,n.stage||"open",xh[t].extra,n.mm),t):i,r=n.mm/ip(i),o=[],a=0;return e.sepals&&(o.push({piece:"head",role:"sepals",color:"green",tiers:ep,scale:r,z:a}),a+=rt),o.push({piece:"head",role:"bloom",color:n.color,tiers:s,scale:r,z:a,...s.some(l=>!l.flat)&&{core:sp[n.species]||[[14,0],[19,9],[7,14],[2,22]]}}),e.center&&o.push(e.center===!0?{piece:"center",color:"yellow",z:a+rt}:{piece:"center",color:e.center.color,z:a+rt,dims:{d:e.center.d,h:e.center.h,ring:e.center.ring}}),o}function rp(n=gf){return Qf(n,[]).flowers}var mn,$t,Ft,gf,ch,xf,hh,qa,or,yf,Ya,_f,vf,Yt,Mf,ot,Wn,bf,Ef,Sf,$a,Se,Kn,wf,uh,dt,Af,nh,Rf,eo,ih,hr,Cf,io,sh,jn,Lf,If,sr,Df,Of,zi,cr,pn,zf,Et,Bf,Gn,ar,rr,os,Vf,Va,gh,Xf,Ga,Wa,ct,ja,ur,$f,Zf,jf,rt,on,ep,lh,xh,Qa,sp,oo,b2,dr=jt(()=>{Ha();mn={red:"#b81d3a",pink:"#e768a1",blush:"#efacc9",berry:"#c94a87",peach:"#f5a97a",coral:"#ef7f5f",white:"#fbf8f0",cream:"#f7e6bd",yellow:"#f7c21c",lavender:"#a896dc",purple:"#7d5bbf",ink:"#2b2638"},$t={rose:{plural:"roses",color:"red",bloomMm:55,sepals:!0,leaves:1,center:!1,shape:"round",order:1},dahlia:{plural:"dahlias",color:"peach",bloomMm:70,sepals:!0,leaves:1,center:!1,shape:"pointed",order:0},tulip:{plural:"tulips",color:"pink",bloomMm:45,sepals:!1,leaves:1,center:!1,shape:"pointed",order:2},daisy:{plural:"daisies",color:"white",bloomMm:55,sepals:!1,leaves:1,center:!0,shape:"round",order:3},lavender:{plural:"lavender",color:"lavender",bloomMm:null,sepals:!1,leaves:0,center:!1,shape:null,order:4},ranunculus:{plural:"ranunculus",color:"coral",bloomMm:50,sepals:!0,leaves:1,center:!1,shape:"round",order:5},anemone:{plural:"anemones",color:"white",bloomMm:60,sepals:!1,leaves:1,center:{d:13,h:8.5,ring:2.6,color:"ink"},shape:"round",order:6},cosmos:{plural:"cosmos",color:"berry",bloomMm:60,sepals:!1,leaves:1,center:{d:14,h:8.5,ring:0,color:"yellow"},shape:"round",order:7}},Ft={flowers:40,minMm:40,maxMm:110,minWidth:.75,maxWidth:1.5},gf="three roses, four daisies, two tulips, one dahlia and three lavender",ch={a:1,an:1,zero:0,no:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12},xf=`\\d+|${Object.keys(ch).join("|")}`,hh=Object.entries($t).flatMap(([n,e])=>[[n,n],[e.plural,n]]),qa=1,or=["open","half","bud"],yf={open:1.1,half:.95,bud:.8},Ya=["classic","relaxed","tight"],_f=(n,e,t=0)=>{let i=or[t%or.length],s=$t[n].bloomMm,r=s&&Math.min(Ft.maxMm,Math.max(Ft.minMm,Math.round(s*yf[i]*ih[t%ih.length]/5)*5));return{id:qa++,species:n,color:e||$t[n].color,width:1,mm:r,stage:i,form:Math.floor(t/or.length)%Ya.length}},vf=n=>(hh.find(([e])=>e===n)||[])[1],Yt=n=>({ok:!1,message:n}),Mf=(n,e)=>e===1?n:$t[n].plural,ot={soil:-10,rim:3,rimInner:54.4,focal:80,maxLean:25,maxBend:30,boss:4,segment:30,stemD:8},Wn={profile:[[45,0],[49,8],[49,25],[18,92],[18,105]],wall:.8,floor:4,flutes:24,fluteDepth:.03},bf={...Wn,profile:[[45,0],[49,8],[49,25],[24,92],[24,105]]},Ef={...Wn,profile:[[45,0],[49,8],[49,25],[30,92],[30,105]]},Sf={...Wn,profile:[[45,0],[49,8],[49,25],[36,92],[36,105]]},$a=n=>!n.every(e=>e.species==="rose")||n.length<=12?Wn:n.length>24?Sf:n.length>18?Ef:bf,Se={shaftD:4.8,collarD:8,socketH:10,shoulder:4,topH:4,first:120,headAngle:70,connectorRise:15,printTop:20,mouthZ:5,inputTop:12,foliageHubH:12,foliageLeaves:[[38,10,20,0],[34,9,28,120],[30,8,34,240]]},Kn=(n=Se.headAngle)=>({x:Se.connectorRise*Math.tan(n*Math.PI/360),z:Se.connectorRise});wf=["pink","blush","pink","pink","berry","blush","blush","blush","pink","berry","pink","pink","blush","berry","pink","pink","pink","pink","pink","pink","pink","blush","blush","pink","blush","pink","pink","pink","pink","pink"];uh=(n=30)=>Tf(n,{classic:!1}),dt=n=>n*Math.PI/180,Af=95,nh=ot.rim+2.2*Af,Rf={top:1,focal:.55,collar:.3},eo=[0,28,-28,14,-14,40,-40],ih=[1,.85,1.12,.92,1.2],hr={sprig:{name:"Baby's breath",color:"white"},foliage:{name:"Foliage sprays",color:"green",reach:26,r:16,leaves:[[58,16,14,0],[50,14,30,120],[46,13,34,240]]}},Cf=(n,e=2)=>{let t=Math.min(ot.maxBend,Math.round(1.2*n/15)*15);return e>=5?0:e>=3?Math.min(15,t):t};io=(n,e)=>e?n>=4?2:1:0;sh=ot.focal*Math.tan(dt(ot.maxLean));jn={foot:16.5,maxBend:35},Lf=n=>40+25*n,If=n=>Math.min(jn.maxBend,Math.round(.5*n/5)*5);sr=new Map,Df=n=>JSON.stringify(n.map(e=>[e.id,e.species,e.color,e.width,e.mm,e.stage,e.form]));Of=n=>mh(n).at,zi=1,cr={diameter:17,height:8.5,foot:1.2,roofD:1.6},pn={span:70,nodes:11,reach:4.6,rx:1.6,ry:3.2,thick:4,sink:.6},zf=[[1,.3,34,1],[.5,1.5,12,.95],[0,2.6,0,.92]];Et={fins:6,root:6,hubD:12,hubH:12,socket:6,slot:2.6,floret:2.1,twigs:[[26,7],[46,8],[66,7],[86,6]],florets:[[0,0],[-2,-2.2],[2,-2]]},Bf=["hub onto the stem tip",`${Et.fins} floret fins down into the hub slots`],Gn=n=>[n.x,n.y,n.z],ar=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],rr=new Map;os=16,Vf=3,Va=1;gh=.25,Xf=6,Ga=26,Wa=12;ct={straight:10,arc:20},ja=n=>n?n<=30?[n]:[30,n-30]:[],ur=n=>ja(n).length*(ct.straight+ct.arc);$f=(n=hr.foliage.leaves,e=10)=>[et([0,0,0],[0,0,e],4.5),...n.map(([t,i,s,r])=>{let o=[Math.sin(dt(s))*Math.cos(dt(r)),Math.sin(dt(s))*Math.sin(dt(r)),Math.cos(dt(s))];return et(we([0,0,6],re(o,5)),we([0,0,6],re(o,.95*t)),.45*i)})];Zf=56;jf=n=>n.map(e=>`${e.count} ${Mf(e.species,e.count)}`).join(", ");rt=2,on=(n,e,t,i={})=>({len:n,width:e,cup:t,curl:0,tip:0,pointed:!1,wave:0,thick:2.4,...i}),ep=[{n:5,r:2,h:0,tilt:0,phase:0,flat:!0,petal:on(17,8,0,{pointed:!0,thick:rt})}],lh={rose:(n,e,t=0)=>{let[i,s]={open:[52,22],half:[62,18],bud:[74,12]}[e],r=s+t;return Array.from({length:r},(o,a)=>{let l=a/(r-1);return{n:1,r:8-6*l,h:6*l,tilt:i+(78-i)*Math.pow(l,.75),phase:a*137.5,flat:!1,petal:on(30-16*l,(31-14*l)*n,.25*(.38+.8*l))}})},dahlia:(n,e)=>({open:[[13,8,0,0,22,10],[13,7,2,48,28,11.5],[11,6,4,56,24,11],[9,5,6,64,20,10],[7,3.5,7,72,15,8.5]],half:[[13,7,0,50,28,11.5],[11,6,2,58,24,11],[9,5,4,66,20,10],[7,3.5,5,74,15,8.5]],bud:[[11,6,0,66,22,10],[9,5,2,74,18,9],[7,3.5,3,80,13,8]]})[e].map(([t,i,s,r,o,a],l)=>({n:t,r:i,h:s,tilt:r,phase:l*14,flat:r===0,petal:on(o,a*1.2*n,r?.72:.3,{pointed:!0,curl:r?.04:0,thick:r?2.4:1.6})})),tulip:(n,e,t=0,i=45)=>{let s=Math.min(n,1),[r,o,a,l,c,h]={open:[50,56,.24,.26,.05,48],half:[55,60,.32,.3,.02,45],bud:[60,66,.4,.3,0,41]}[e];return[{n:3,r:4.5,h:0,tilt:r,phase:0,flat:!1,petal:on(52,34*s,.55,{curl:a,tip:c,point:.35,root:.5,maxCurl:a+.04})},{n:3,r:3.6,h:0,tilt:o,phase:60,flat:!1,petal:on(h,27*s,.58,{curl:l,tip:c,point:.35,root:.5,maxCurl:l+.04})}]},ranunculus:(n,e,t=0)=>{let[i,s]={open:[50,7],half:[57,6],bud:[68,4]}[e],r=s+Math.round(t/2);return Array.from({length:r},(o,a)=>{let l=a/(r-1);return{n:Math.round(11-3*l),r:9-6.5*l,h:5*l,tilt:i+(86-i)*Math.pow(l,.8),phase:a*17,flat:!1,petal:on(22-10*l,(14-5*l)*n,.3+.2*l,{maxCurl:0})}})},anemone:(n,e)=>{let[t,i,s]={open:[27,.07,.32],half:[25,.11,.4],bud:[21,.16,.48]}[e];return[{n:3,r:5,h:0,tilt:0,phase:0,flat:!0,petal:on(t,25*n,s,{thick:1.8,curl:i})},{n:3,r:5,h:0,tilt:0,phase:60,flat:!0,petal:on(t-2,23*n,s+.04,{thick:2.3,curl:i-.01})}]},cosmos:(n,e)=>{let[t,i,s]={open:[29,.05,.16],half:[27,.09,.22],bud:[21,.15,.3]}[e];return[{n:8,r:5,h:0,tilt:0,phase:0,flat:!0,petal:on(t,16.5*n,s,{thick:1.8,curl:i,trunc:.22,notch:.07})}]},daisy:(n,e)=>({open:[{n:9,r:6,h:0,tilt:0,phase:0,flat:!0,petal:on(29,10.5*n,.55,{thick:1.9,curl:.075})},{n:9,r:6,h:0,tilt:0,phase:20,flat:!0,petal:on(25.5,10*n,.55,{thick:2.2,curl:.065})},{n:9,r:5.8,h:0,tilt:0,phase:10,flat:!0,petal:on(18.5,9*n,.58,{thick:2.8,curl:.055})}],half:[{n:9,r:6,h:0,tilt:0,phase:0,flat:!0,petal:on(28,9*n,.5,{thick:1.9,curl:.075})},{n:9,r:6,h:0,tilt:0,phase:20,flat:!0,petal:on(24.5,8.6*n,.5,{thick:2.2,curl:.065})}],bud:[{n:12,r:6.3,h:0,tilt:0,phase:0,flat:!0,petal:on(18,10*n,.48,{thick:1.9,curl:.075})}]})[e]},xh=[{extra:0,heart:0,outer:0,width:1,curl:0},{extra:0,heart:-8,outer:0,width:1.08,curl:0},{extra:-2,heart:6,outer:3,width:.86,curl:.06}];Qa=(n,e)=>n.root?(n.cup??.4)*Math.sin(Math.PI/2*Math.min(1,e/.3)):n.cup??.4;sp={tulip:[[6,0],[6.6,3],[6.2,8],[4,11],[1.5,13]],ranunculus:[[10,0],[12.5,3],[11,8],[6,13],[2,16]]},oo=n=>({d:cr.diameter,h:cr.height,ring:0,...n.dims});b2=Object.fromEntries(Object.keys($t).map(n=>[n,n==="daisy"?{open:"double",half:"single",bud:"young"}:{open:"open",half:"half-open",bud:"bud"}]))});var co,ho,el=jt(()=>{co=Object.freeze({kraft:{label:"Kraft",paper:"#b88b5d",inside:"#d4b48b",edge:"#87603e",ribbon:"#f4e5c4"},cream:{label:"Cream",paper:"#eee3cc",inside:"#faf1dc",edge:"#c7b79c",ribbon:"#c5a08c"},newspaper:{label:"Newspaper",paper:"#e6dfcb",inside:"#f3ecdc",edge:"#a29c8b",ribbon:"#d4bc95"}}),ho=n=>Object.hasOwn(co,n)?n:"kraft"});function Yn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function Pc(n,e){return(n%e+e)%e}function l0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function c0(n,e,t){return n!==e?(t-n)/(e-n):0}function br(n,e,t){return(1-t)*n+t*e}function h0(n,e,t,i){return br(n,e,1-Math.exp(-t*i))}function u0(n,e=1){return e-Math.abs(Pc(n,e*2)-e)}function d0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function f0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function p0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function m0(n,e){return n+Math.random()*(e-n)}function g0(n){return n*(.5-Math.random())}function x0(n){n!==void 0&&(ou=n);let e=ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(n){return n*Mr}function _0(n){return n*Pr}function Yl(n){return(n&n-1)===0&&n!==0}function v0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function gd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b0(){let n=Qo("canvas");return n.style.display="block",n}function Er(n){n in au||(au[n]=!0,console.warn(n))}function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ea.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function gl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vi.fromArray(n,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),h=i.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function k0(n,e,t,i,s,r,o,a){let l;if(e.side===Ot?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===$n,a),l===null)return null;Co.copy(a),Co.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:n}}function Po(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ys),n.getVertexPosition(l,_s),n.getVertexPosition(c,vs);let h=k0(n,e,t,i,ys,_s,vs,Ro);if(h){s&&(wo.fromBufferAttribute(s,a),To.fromBufferAttribute(s,l),Ao.fromBufferAttribute(s,c),h.uv=ai.getInterpolation(Ro,ys,_s,vs,wo,To,Ao,new oe)),r&&(wo.fromBufferAttribute(r,a),To.fromBufferAttribute(r,l),Ao.fromBufferAttribute(r,c),h.uv1=ai.getInterpolation(Ro,ys,_s,vs,wo,To,Ao,new oe),h.uv2=h.uv1),o&&(vu.fromBufferAttribute(o,a),Mu.fromBufferAttribute(o,l),bu.fromBufferAttribute(o,c),h.normal=ai.getInterpolation(Ro,ys,_s,vs,vu,Mu,bu,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};ai.getNormal(ys,_s,vs,u.normal),h.face=u}return h}function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function F0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){return n.getRenderTarget()===null?n.outputColorSpace:gt.workingColorSpace}function _d(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function G0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,f=g.length;x<f;x++){let m=g[x];t?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}function E1(n,e,t,i,s,r,o){let a=new $e(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(f,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ba)?(h===void 0&&(h=new Te(new ui(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Os(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=gt.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Te(new di(2,2),new Nn({name:"BackgroundMaterial",uniforms:Os(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=gt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function x(f,m){f.getRGB(Io,yd(n)),i.buffers.color.setClear(Io.r,Io.g,Io.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(f,m=1){a.set(f),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,x(a,l)},render:g}}function S1(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=f(null),c=l,h=!1;function u(P,N,O,Y,W){let H=!1;if(o){let Q=x(Y,O,N);c!==Q&&(c=Q,p(c.object)),H=m(P,Y,O,W),H&&_(P,Y,O,W)}else{let Q=N.wireframe===!0;(c.geometry!==Y.id||c.program!==O.id||c.wireframe!==Q)&&(c.geometry=Y.id,c.program=O.id,c.wireframe=Q,H=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,U(P,N,O,Y),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,N,O){let Y=O.wireframe===!0,W=a[P.id];W===void 0&&(W={},a[P.id]=W);let H=W[N.id];H===void 0&&(H={},W[N.id]=H);let Q=H[Y];return Q===void 0&&(Q=f(d()),H[Y]=Q),Q}function f(P){let N=[],O=[],Y=[];for(let W=0;W<s;W++)N[W]=0,O[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:Y,object:P,attributes:{},index:null}}function m(P,N,O,Y){let W=c.attributes,H=N.attributes,Q=0,j=O.getAttributes();for(let le in j)if(j[le].location>=0){let J=W[le],xe=H[le];if(xe===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),J===void 0||J.attribute!==xe||xe&&J.data!==xe.data)return!0;Q++}return c.attributesNum!==Q||c.index!==Y}function _(P,N,O,Y){let W={},H=N.attributes,Q=0,j=O.getAttributes();for(let le in j)if(j[le].location>=0){let J=H[le];J===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let xe={};xe.attribute=J,J&&J.data&&(xe.data=J.data),W[le]=xe,Q++}c.attributes=W,c.attributesNum=Q,c.index=Y}function y(){let P=c.newAttributes;for(let N=0,O=P.length;N<O;N++)P[N]=0}function v(P){A(P,0)}function A(P,N){let O=c.newAttributes,Y=c.enabledAttributes,W=c.attributeDivisors;O[P]=1,Y[P]===0&&(n.enableVertexAttribArray(P),Y[P]=1),W[P]!==N&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,N),W[P]=N)}function S(){let P=c.newAttributes,N=c.enabledAttributes;for(let O=0,Y=N.length;O<Y;O++)N[O]!==P[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function w(P,N,O,Y,W,H,Q){Q===!0?n.vertexAttribIPointer(P,N,O,W,H):n.vertexAttribPointer(P,N,O,Y,W,H)}function U(P,N,O,Y){if(i.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let W=Y.attributes,H=O.getAttributes(),Q=N.defaultAttributeValues;for(let j in H){let le=H[j];if(le.location>=0){let q=W[j];if(q===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let J=q.normalized,xe=q.itemSize,Ae=t.get(q);if(Ae===void 0)continue;let Me=Ae.buffer,ze=Ae.type,He=Ae.bytesPerElement,ye=i.isWebGL2===!0&&(ze===n.INT||ze===n.UNSIGNED_INT||q.gpuType===od);if(q.isInterleavedBufferAttribute){let Ve=q.data,L=Ve.stride,ce=q.offset;if(Ve.isInstancedInterleavedBuffer){for(let K=0;K<le.locationSize;K++)A(le.location+K,Ve.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let K=0;K<le.locationSize;K++)v(le.location+K);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let K=0;K<le.locationSize;K++)w(le.location+K,xe/le.locationSize,ze,J,L*He,(ce+xe/le.locationSize*K)*He,ye)}else{if(q.isInstancedBufferAttribute){for(let Ve=0;Ve<le.locationSize;Ve++)A(le.location+Ve,q.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ve=0;Ve<le.locationSize;Ve++)v(le.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let Ve=0;Ve<le.locationSize;Ve++)w(le.location+Ve,xe/le.locationSize,ze,J,xe*He,xe/le.locationSize*Ve*He,ye)}}else if(Q!==void 0){let J=Q[j];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(le.location,J);break;case 3:n.vertexAttrib3fv(le.location,J);break;case 4:n.vertexAttrib4fv(le.location,J);break;default:n.vertexAttrib1fv(le.location,J)}}}}S()}function M(){z();for(let P in a){let N=a[P];for(let O in N){let Y=N[O];for(let W in Y)g(Y[W].object),delete Y[W];delete N[O]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;let N=a[P.id];for(let O in N){let Y=N[O];for(let W in Y)g(Y[W].object),delete Y[W];delete N[O]}delete a[P.id]}function D(P){for(let N in a){let O=a[N];if(O[P.id]===void 0)continue;let Y=O[P.id];for(let W in Y)g(Y[W].object),delete Y[W];delete O[P.id]}}function z(){G(),h=!0,c!==l&&(c=l,p(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:G,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:v,disableUnusedAttributes:S}}function w1(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function T1(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=o||e.has("OES_texture_float"),A=y&&v,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:A,maxSamples:S}}function A1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(g,d,y,p);for(let A=0;A!==y;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function R1(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=Us:a===Gl&&(o.mapping=Ns),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kl(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function C1(n){let e=[],t=[],i=[],s=n,r=n-Rs+1+Eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Rs?l=Eu[o-n+Rs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,f=2,m=1,_=new Float32Array(x*g*p),y=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,U=S>2?0:-1,M=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];_.set(M,x*g*S),y.set(d,f*g*S);let E=[S,S,S,S,S,S];v.set(E,m*g*S)}let A=new xt;A.setAttribute("position",new zt(_,x)),A.setAttribute("uv",new zt(y,f)),A.setAttribute("faceIndex",new zt(v,m)),e.push(A),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tu(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Do(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function P1(n,e,t){let i=new Float32Array(Yi),s=new C(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Au(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ru(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Lc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function L1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vl||l===Gl,h=l===Us||l===Ns;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new ji(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new ji(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function I1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)e.remove(x[f])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let f=0,m=x.length;f<m;f++)e.update(x[f],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],S=_[y+1],w=_[y+2];d.push(A,S,S,w,w,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,S=y+1,w=y+2;d.push(A,S,S,w,w,A)}}else return;let f=new(gd(d)?oa:ra)(d,1);f.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function U1(n,e,t,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){n.drawElements(r,g,a,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let f,m;if(s)f=n,m="drawElementsInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,g,a,p*l,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<x;m++)this.render(p[m]/l,g[m]);else{f.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let m=0;for(let _=0;_<x;_++)m+=g[_];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function N1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function k1(n,e){return n[0]-e[0]}function F1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function O1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new wt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let P=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],U=0;_===!0&&(U=1),y===!0&&(U=2),v===!0&&(U=3);let M=h.attributes.position.count*U,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*E*4*g),z=new na(D,M,E,g);z.type=Ti,z.needsUpdate=!0;let G=U*4;for(let N=0;N<g;N++){let O=A[N],Y=S[N],W=w[N],H=M*E*4*N;for(let Q=0;Q<O.count;Q++){let j=Q*G;_===!0&&(o.fromBufferAttribute(O,Q),D[H+j+0]=o.x,D[H+j+1]=o.y,D[H+j+2]=o.z,D[H+j+3]=0),y===!0&&(o.fromBufferAttribute(Y,Q),D[H+j+4]=o.x,D[H+j+5]=o.y,D[H+j+6]=o.z,D[H+j+7]=0),v===!0&&(o.fromBufferAttribute(W,Q),D[H+j+8]=o.x,D[H+j+9]=o.y,D[H+j+10]=o.z,D[H+j+11]=W.itemSize===4?o.w:1)}}x={count:g,texture:z,size:new oe(M,E)},r.set(h,x),h.addEventListener("dispose",P)}let f=0;for(let _=0;_<d.length;_++)f+=d[_];let m=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<p;y++){let v=g[y];v[0]=y,v[1]=d[y]}g.sort(F1);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(k1);let x=h.morphAttributes.position,f=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=a[y],A=v[0],S=v[1];A!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),f&&h.getAttribute("morphNormal"+y)!==f[A]&&h.setAttribute("morphNormal"+y,f[A]),s[y]=S,m+=S):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),f&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function z1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sa(n,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function B1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function W1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),Ht(t,i)}}function X1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Ht(t,i)}}function q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Lu.set(i),n.uniformMatrix4fv(this.addr,!1,Lu),Ht(t,i)}}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function K1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Md:vd;t.setTexture2D(e||r,s)}function nx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ed,s)}function ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Sd,s)}function sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bd,s)}function rx(n){switch(n){case 5126:return B1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return j1;case 36295:return Q1;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(n,e){n.uniform1fv(this.addr,e)}function ax(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function hx(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ux(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dx(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function yx(n,e){n.uniform2uiv(this.addr,e)}function _x(n,e){n.uniform3uiv(this.addr,e)}function vx(n,e){n.uniform4uiv(this.addr,e)}function Mx(n,e,t){let i=this.cache,s=e.length,r=Sa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vd,r[o])}function bx(n,e,t){let i=this.cache,s=e.length,r=Sa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ed,r[o])}function Ex(n,e,t){let i=this.cache,s=e.length,r=Sa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sd,r[o])}function Sx(n,e,t){let i=this.cache,s=e.length,r=Sa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bd,r[o])}function wx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return yx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Sx}}function Uu(n,e){n.seq.push(e),n.map[e.id]=e}function Tx(n,e,t){let i=n.name,s=i.length;for(Dl.lastIndex=0;;){let r=Dl.exec(i),o=Dl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uu(t,c===void 0?new jl(a,n,e):new Ql(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new ec(a),Uu(t,u)),t=u}}}function Nu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Cx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Px(n){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n),i;switch(e===t?i="":e===Jo&&t===Zo?i="LinearDisplayP3ToLinearSRGB":e===Zo&&t===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case li:case Ea:return[i,"LinearTransferOETF"];case Ct:case Cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ku(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cx(n.getShaderSource(e),o)}else return s}function Lx(n,e){let t=Px(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ix(n,e){let t;switch(e){case Op:t="Linear";break;case zp:t="Reinhard";break;case Bp:t="OptimizedCineon";break;case Ma:t="ACESFilmic";break;case Vp:t="AgX";break;case Hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Dx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function Nx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Cs(n){return n!==""}function Fu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function tc(n){return n.replace(Fx,zx)}function zx(n,e){let t=Je[e];if(t===void 0){let i=Ox.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}function zu(n){return n.replace(Bx,Hx)}function Hx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Gx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function Xx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sd:e="ENVMAP_BLENDING_MULTIPLY";break;case kp:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function qx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Vx(t),c=Gx(t),h=Wx(t),u=Xx(t),d=qx(t),p=t.isWebGL2?"":Dx(t),g=Ux(t),x=Nx(r),f=s.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),m.length>0&&(m+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),_.length>0&&(_+=`
`)):(m=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),_=[p,Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),o=tc(o),o=Fu(o,t),o=Ou(o,t),a=tc(a),a=Fu(a,t),a=Ou(a,t),o=zu(o),a=zu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=y+m+o,A=y+_+a,S=Nu(s,s.VERTEX_SHADER,v),w=Nu(s,s.FRAGMENT_SHADER,A);s.attachShader(f,S),s.attachShader(f,w),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function U(z){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(f).trim(),P=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(w).trim(),O=!0,Y=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,S,w);else{let W=ku(s,S,"vertex"),H=ku(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+W+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||N==="")&&(Y=!1);Y&&(z.diagnostics={runnable:O,programLog:G,vertexShader:{log:P,prefix:m},fragmentShader:{log:N,prefix:_}})}s.deleteShader(S),s.deleteShader(w),M=new Ds(s,f),E=kx(s,f)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(f,Ax)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=w,this}function Zx(n,e,t,i,s,r,o){let a=new sa,l=new nc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function f(M,E,D,z,G){let P=z.fog,N=G.geometry,O=M.isMeshStandardMaterial?z.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),W=Y&&Y.mapping===ba?Y.image.height:null,H=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Q!==void 0?Q.length:0,le=0;N.morphAttributes.position!==void 0&&(le=1),N.morphAttributes.normal!==void 0&&(le=2),N.morphAttributes.color!==void 0&&(le=3);let q,J,xe,Ae;if(H){let Lt=Xn[H];q=Lt.vertexShader,J=Lt.fragmentShader}else q=M.vertexShader,J=M.fragmentShader,l.update(M),xe=l.getVertexShaderID(M),Ae=l.getFragmentShaderID(M);let Me=n.getRenderTarget(),ze=G.isInstancedMesh===!0,He=G.isBatchedMesh===!0,ye=!!M.map,Ve=!!M.matcap,L=!!Y,ce=!!M.aoMap,K=!!M.lightMap,ae=!!M.bumpMap,Z=!!M.normalMap,Ue=!!M.displacementMap,de=!!M.emissiveMap,T=!!M.metalnessMap,b=!!M.roughnessMap,k=M.anisotropy>0,te=M.clearcoat>0,ee=M.iridescence>0,ne=M.sheen>0,Re=M.transmission>0,ue=k&&!!M.anisotropyMap,be=te&&!!M.clearcoatMap,Oe=te&&!!M.clearcoatNormalMap,Xe=te&&!!M.clearcoatRoughnessMap,ie=ee&&!!M.iridescenceMap,it=ee&&!!M.iridescenceThicknessMap,Ze=ne&&!!M.sheenColorMap,ge=ne&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,Ee=!!M.specularColorMap,We=!!M.specularIntensityMap,tt=Re&&!!M.transmissionMap,ht=Re&&!!M.thicknessMap,qe=!!M.gradientMap,he=!!M.alphaMap,I=M.alphaTest>0,pe=!!M.alphaHash,me=!!M.extensions,Be=!!N.attributes.uv1,ke=!!N.attributes.uv2,at=!!N.attributes.uv3,ut=Ri;return M.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ut=n.toneMapping),{isWebGL2:h,shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:J,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,instancing:ze,instancingColor:ze&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:li,map:ye,matcap:Ve,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:K,bumpMap:ae,normalMap:Z,displacementMap:d&&Ue,emissiveMap:de,normalMapObjectSpace:Z&&M.normalMapType===e0,normalMapTangentSpace:Z&&M.normalMapType===pd,metalnessMap:T,roughnessMap:b,anisotropy:k,anisotropyMap:ue,clearcoat:te,clearcoatMap:be,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Xe,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:it,sheen:ne,sheenColorMap:Ze,sheenRoughnessMap:ge,specularMap:Ne,specularColorMap:Ee,specularIntensityMap:We,transmission:Re,transmissionMap:tt,thicknessMap:ht,gradientMap:qe,opaque:M.transparent===!1&&M.blending===Ls,alphaMap:he,alphaTest:I,alphaHash:pe,combine:M.combine,mapUv:ye&&x(M.map.channel),aoMapUv:ce&&x(M.aoMap.channel),lightMapUv:K&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:Z&&x(M.normalMap.channel),displacementMapUv:Ue&&x(M.displacementMap.channel),emissiveMapUv:de&&x(M.emissiveMap.channel),metalnessMapUv:T&&x(M.metalnessMap.channel),roughnessMapUv:b&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:be&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(M.sheenRoughnessMap.channel),specularMapUv:Ne&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:We&&x(M.specularIntensityMap.channel),transmissionMapUv:tt&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:he&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Z||k),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:ke,vertexUv3s:at,pointsUvs:G.isPoints===!0&&!!N.attributes.uv&&(ye||he),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(_(E,M),y(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let E=g[M.type],D;if(E){let z=Xn[E];D=O0.clone(z.uniforms)}else D=M.uniforms;return D}function A(M,E){let D;for(let z=0,G=c.length;z<G;z++){let P=c[z];if(P.cacheKey===E){D=P,++D.usedTimes;break}}return D===void 0&&(D=new Yx(n,E,M,r),c.push(D)),D}function S(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function U(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:U}}function Jx(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,x,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),e++,m}function a(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,x,f){let m=o(u,d,p,g,x,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Kx),i.length>1&&i.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function jx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vu,n.set(i,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new $e};break;case"SpotLight":t={position:new C,direction:new C,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function ey(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ny(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iy(n,e){let t=new Qx,i=ey(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,o=new _t,a=new _t;function l(h,u){let d=0,p=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,f=0,m=0,_=0,y=0,v=0,A=0,S=0,w=0,U=0,M=0;h.sort(ny);let E=u===!0?Math.PI:1;for(let z=0,G=h.length;z<G;z++){let P=h[z],N=P.color,O=P.intensity,Y=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*O*E,p+=N.g*O*E,g+=N.b*O*E;else if(P.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(P.sh.coefficients[H],O);M++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let Q=P.shadow,j=i.get(P);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,s.directionalShadow[x]=j,s.directionalShadowMap[x]=W,s.directionalShadowMatrix[x]=P.shadow.matrix,v++}s.directional[x]=H,x++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(O*E),H.distance=Y,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,s.spot[m]=H;let Q=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,Q.updateMatrices(P),P.castShadow&&U++),s.spotLightMatrix[m]=Q.matrix,P.castShadow){let j=i.get(P);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,s.spotShadow[m]=j,s.spotShadowMap[m]=W,S++}m++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(N).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),s.rectArea[_]=H,_++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*E),H.distance=P.distance,H.decay=P.decay,P.castShadow){let Q=P.shadow,j=i.get(P);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,s.pointShadow[f]=j,s.pointShadowMap[f]=W,s.pointShadowMatrix[f]=P.shadow.matrix,A++}s.point[f]=H,f++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(O*E),H.groundColor.copy(P.groundColor).multiplyScalar(O*E),s.hemi[y]=H,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==f||D.spotLength!==m||D.rectAreaLength!==_||D.hemiLength!==y||D.numDirectionalShadows!==v||D.numPointShadows!==A||D.numSpotShadows!==S||D.numSpotMaps!==w||D.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=_,s.point.length=f,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+w-U,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=M,D.directionalLength=x,D.pointLength=f,D.spotLength=m,D.rectAreaLength=_,D.hemiLength=y,D.numDirectionalShadows=v,D.numPointShadows=A,D.numSpotShadows=S,D.numSpotMaps=w,D.numLightProbes=M,s.version=ty++)}function c(h,u){let d=0,p=0,g=0,x=0,f=0,m=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let v=h[_];if(v.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(v.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let A=s.point[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let A=s.hemi[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:l,setupView:c,state:s}}function Gu(n,e){let t=new iy(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sy(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Gu(n,e),t.set(r,[l])):o>=a.length?(l=new Gu(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}function ay(n,e,t){let i=new Lr,s=new oe,r=new oe,o=new wt,a=new sc({depthPacking:Qp}),l=new rc,c={},h=t.maxTextureSize,u={[$n]:Ot,[Ot]:$n,[tn]:tn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let m=this.type;this.render=function(S,w,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),E=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ai),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=m!==ri&&this.type===ri,P=m===ri&&this.type!==ri;for(let N=0,O=S.length;N<O;N++){let Y=S[N],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let H=W.getFrameExtents();if(s.multiply(H),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,W.mapSize.y=r.y)),W.map===null||G===!0||P===!0){let j=this.type!==ri?{minFilter:cn,magFilter:cn}:{};W.map!==null&&W.map.dispose(),W.map=new ci(s.x,s.y,j),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let Q=W.getViewportCount();for(let j=0;j<Q;j++){let le=W.getViewport(j);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),z.viewport(o),W.updateMatrices(Y,j),i=W.getFrustum(),v(w,U,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ri&&_(W,U),W.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(M,E,D)};function _(S,w){let U=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,U,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,U,p,x,null)}function y(S,w,U,M){let E=null,D=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=U.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=E.uuid,G=w.uuid,P=c[z];P===void 0&&(P={},c[z]=P);let N=P[G];N===void 0&&(N=E.clone(),P[G]=N,w.addEventListener("dispose",A)),E=N}if(E.visible=w.visible,E.wireframe=w.wireframe,M===ri?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=n.properties.get(E);z.light=U}return E}function v(S,w,U,M,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===ri)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let G=e.update(S),P=S.material;if(Array.isArray(P)){let N=G.groups;for(let O=0,Y=N.length;O<Y;O++){let W=N[O],H=P[W.materialIndex];if(H&&H.visible){let Q=y(S,H,M,E);S.onBeforeShadow(n,S,w,U,G,Q,W),n.renderBufferDirect(U,null,G,Q,S,W),S.onAfterShadow(n,S,w,U,G,Q,W)}}}else if(P.visible){let N=y(S,P,M,E);S.onBeforeShadow(n,S,w,U,G,N,null),n.renderBufferDirect(U,null,G,N,S,null),S.onAfterShadow(n,S,w,U,G,N,null)}}let z=S.children;for(let G=0,P=z.length;G<P;G++)v(z[G],w,U,M,E)}function A(S){S.target.removeEventListener("dispose",A);for(let U in c){let M=c[U],E=S.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function ly(n,e,t){let i=t.isWebGL2;function s(){let I=!1,pe=new wt,me=null,Be=new wt(0,0,0,0);return{setMask:function(ke){me!==ke&&!I&&(n.colorMask(ke,ke,ke,ke),me=ke)},setLocked:function(ke){I=ke},setClear:function(ke,at,ut,Pt,Lt){Lt===!0&&(ke*=Pt,at*=Pt,ut*=Pt),pe.set(ke,at,ut,Pt),Be.equals(pe)===!1&&(n.clearColor(ke,at,ut,Pt),Be.copy(pe))},reset:function(){I=!1,me=null,Be.set(-1,0,0,0)}}}function r(){let I=!1,pe=null,me=null,Be=null;return{setTest:function(ke){ke?He(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ke){pe!==ke&&!I&&(n.depthMask(ke),pe=ke)},setFunc:function(ke){if(me!==ke){switch(ke){case Cp:n.depthFunc(n.NEVER);break;case Pp:n.depthFunc(n.ALWAYS);break;case Lp:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case Ip:n.depthFunc(n.EQUAL);break;case Dp:n.depthFunc(n.GEQUAL);break;case Up:n.depthFunc(n.GREATER);break;case Np:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ke}},setLocked:function(ke){I=ke},setClear:function(ke){Be!==ke&&(n.clearDepth(ke),Be=ke)},reset:function(){I=!1,pe=null,me=null,Be=null}}}function o(){let I=!1,pe=null,me=null,Be=null,ke=null,at=null,ut=null,Pt=null,Lt=null;return{setTest:function(lt){I||(lt?He(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!I&&(n.stencilMask(lt),pe=lt)},setFunc:function(lt,It,fn){(me!==lt||Be!==It||ke!==fn)&&(n.stencilFunc(lt,It,fn),me=lt,Be=It,ke=fn)},setOp:function(lt,It,fn){(at!==lt||ut!==It||Pt!==fn)&&(n.stencilOp(lt,It,fn),at=lt,ut=It,Pt=fn)},setLocked:function(lt){I=lt},setClear:function(lt){Lt!==lt&&(n.clearStencil(lt),Lt=lt)},reset:function(){I=!1,pe=null,me=null,Be=null,ke=null,at=null,ut=null,Pt=null,Lt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,A=null,S=null,w=null,U=null,M=new $e(0,0,0),E=0,D=!1,z=null,G=null,P=null,N=null,O=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,H=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=H>=1):Q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=H>=2);let j=null,le={},q=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),xe=new wt().fromArray(q),Ae=new wt().fromArray(J);function Me(I,pe,me,Be){let ke=new Uint8Array(4),at=n.createTexture();n.bindTexture(I,at),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<me;ut++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(pe,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,ke):n.texImage2D(pe+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ke);return at}let ze={};ze[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ze[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(n.DEPTH_TEST),l.setFunc(Wo),de(!1),T(Sh),He(n.CULL_FACE),Z(Ai);function He(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function ye(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ve(I,pe){return p[I]!==pe?(n.bindFramebuffer(I,pe),p[I]=pe,i&&(I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=pe),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=pe)),!0):!1}function L(I,pe){let me=x,Be=!1;if(I)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),I.isWebGLMultipleRenderTargets){let ke=I.texture;if(me.length!==ke.length||me[0]!==n.COLOR_ATTACHMENT0){for(let at=0,ut=ke.length;at<ut;at++)me[at]=n.COLOR_ATTACHMENT0+at;me.length=ke.length,Be=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,Be=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function ce(I){return f!==I?(n.useProgram(I),f=I,!0):!1}let K={[qi]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};if(i)K[Ah]=n.MIN,K[Rh]=n.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(K[Ah]=I.MIN_EXT,K[Rh]=I.MAX_EXT)}let ae={[gp]:n.ZERO,[xp]:n.ONE,[yp]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Sp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[Ep]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[wp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(I,pe,me,Be,ke,at,ut,Pt,Lt,lt){if(I===Ai){m===!0&&(ye(n.BLEND),m=!1);return}if(m===!1&&(He(n.BLEND),m=!0),I!==fp){if(I!==_||lt!==D){if((y!==qi||S!==qi)&&(n.blendEquation(n.FUNC_ADD),y=qi,S=qi),lt)switch(I){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,A=null,w=null,U=null,M.set(0,0,0),E=0,_=I,D=lt}return}ke=ke||pe,at=at||me,ut=ut||Be,(pe!==y||ke!==S)&&(n.blendEquationSeparate(K[pe],K[ke]),y=pe,S=ke),(me!==v||Be!==A||at!==w||ut!==U)&&(n.blendFuncSeparate(ae[me],ae[Be],ae[at],ae[ut]),v=me,A=Be,w=at,U=ut),(Pt.equals(M)===!1||Lt!==E)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Lt),M.copy(Pt),E=Lt),_=I,D=!1}function Ue(I,pe){I.side===tn?ye(n.CULL_FACE):He(n.CULL_FACE);let me=I.side===Ot;pe&&(me=!me),de(me),I.blending===Ls&&I.transparent===!1?Z(Ai):Z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Be=I.stencilWrite;c.setTest(Be),Be&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),k(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){z!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),z=I)}function T(I){I!==up?(He(n.CULL_FACE),I!==G&&(I===Sh?n.cullFace(n.BACK):I===dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),G=I}function b(I){I!==P&&(W&&n.lineWidth(I),P=I)}function k(I,pe,me){I?(He(n.POLYGON_OFFSET_FILL),(N!==pe||O!==me)&&(n.polygonOffset(pe,me),N=pe,O=me)):ye(n.POLYGON_OFFSET_FILL)}function te(I){I?He(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function ee(I){I===void 0&&(I=n.TEXTURE0+Y-1),j!==I&&(n.activeTexture(I),j=I)}function ne(I,pe,me){me===void 0&&(j===null?me=n.TEXTURE0+Y-1:me=j);let Be=le[me];Be===void 0&&(Be={type:void 0,texture:void 0},le[me]=Be),(Be.type!==I||Be.texture!==pe)&&(j!==me&&(n.activeTexture(me),j=me),n.bindTexture(I,pe||ze[I]),Be.type=I,Be.texture=pe)}function Re(){let I=le[j];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ne(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(I){xe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),xe.copy(I))}function tt(I){Ae.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ae.copy(I))}function ht(I,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let Be=me.get(I);Be===void 0&&(Be=n.getUniformBlockIndex(pe,I.name),me.set(I,Be))}function qe(I,pe){let Be=u.get(pe).get(I);h.get(pe)!==Be&&(n.uniformBlockBinding(pe,Be,I.__bindingPointIndex),h.set(pe,Be))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,le={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,A=null,S=null,w=null,U=null,M=new $e(0,0,0),E=0,D=!1,z=null,G=null,P=null,N=null,O=null,xe.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:He,disable:ye,bindFramebuffer:Ve,drawBuffers:L,useProgram:ce,setBlending:Z,setMaterial:Ue,setFlipSided:de,setCullFace:T,setLineWidth:b,setPolygonOffset:k,setScissorTest:te,activeTexture:ee,bindTexture:ne,unbindTexture:Re,compressedTexImage2D:ue,compressedTexImage3D:be,texImage2D:Ne,texImage3D:Ee,updateUBOMapping:ht,uniformBlockBinding:qe,texStorage2D:Ze,texStorage3D:ge,texSubImage2D:Oe,texSubImage3D:Xe,compressedTexSubImage2D:ie,compressedTexSubImage3D:it,scissor:We,viewport:tt,reset:he}}function cy(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):Qo("canvas")}function x(T,b,k,te){let ee=1;if((T.width>te||T.height>te)&&(ee=te/Math.max(T.width,T.height)),ee<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ne=b?jo:Math.floor,Re=ne(ee*T.width),ue=ne(ee*T.height);u===void 0&&(u=g(Re,ue));let be=k?g(Re,ue):u;return be.width=Re,be.height=ue,be.getContext("2d").drawImage(T,0,0,Re,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Re+"x"+ue+")."),be}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function f(T){return Yl(T.width)&&Yl(T.height)}function m(T){return a?!1:T.wrapS!==In||T.wrapT!==In||T.minFilter!==cn&&T.minFilter!==Mn}function _(T,b){return T.generateMipmaps&&b&&T.minFilter!==cn&&T.minFilter!==Mn}function y(T){n.generateMipmap(T)}function v(T,b,k,te,ee=!1){if(a===!1)return b;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=b;if(b===n.RED&&(k===n.FLOAT&&(ne=n.R32F),k===n.HALF_FLOAT&&(ne=n.R16F),k===n.UNSIGNED_BYTE&&(ne=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ne=n.R8UI),k===n.UNSIGNED_SHORT&&(ne=n.R16UI),k===n.UNSIGNED_INT&&(ne=n.R32UI),k===n.BYTE&&(ne=n.R8I),k===n.SHORT&&(ne=n.R16I),k===n.INT&&(ne=n.R32I)),b===n.RG&&(k===n.FLOAT&&(ne=n.RG32F),k===n.HALF_FLOAT&&(ne=n.RG16F),k===n.UNSIGNED_BYTE&&(ne=n.RG8)),b===n.RGBA){let Re=ee?$o:gt.getTransfer(te);k===n.FLOAT&&(ne=n.RGBA32F),k===n.HALF_FLOAT&&(ne=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ne=Re===bt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function A(T,b,k){return _(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function S(T){return T===cn||T===Ch||T===rl?n.NEAREST:n.LINEAR}function w(T){let b=T.target;b.removeEventListener("dispose",w),M(b),b.isVideoTexture&&h.delete(b)}function U(T){let b=T.target;b.removeEventListener("dispose",U),D(b)}function M(T){let b=i.get(T);if(b.__webglInit===void 0)return;let k=T.source,te=d.get(k);if(te){let ee=te[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(T),Object.keys(te).length===0&&d.delete(k)}i.remove(T)}function E(T){let b=i.get(T);n.deleteTexture(b.__webglTexture);let k=T.source,te=d.get(k);delete te[b.__cacheKey],o.memory.textures--}function D(T){let b=T.texture,k=i.get(T),te=i.get(b);if(te.__webglTexture!==void 0&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(k.__webglFramebuffer[ee]))for(let ne=0;ne<k.__webglFramebuffer[ee].length;ne++)n.deleteFramebuffer(k.__webglFramebuffer[ee][ne]);else n.deleteFramebuffer(k.__webglFramebuffer[ee]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[ee])}else{if(Array.isArray(k.__webglFramebuffer))for(let ee=0;ee<k.__webglFramebuffer.length;ee++)n.deleteFramebuffer(k.__webglFramebuffer[ee]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ee=0;ee<k.__webglColorRenderbuffer.length;ee++)k.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[ee]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ee=0,ne=b.length;ee<ne;ee++){let Re=i.get(b[ee]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(b[ee])}i.remove(b),i.remove(T)}let z=0;function G(){z=0}function P(){let T=z;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),z+=1,T}function N(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function O(T,b){let k=i.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){let te=T.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(k,T,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function Y(T,b){let k=i.get(T);if(T.version>0&&k.__version!==T.version){xe(k,T,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function W(T,b){let k=i.get(T);if(T.version>0&&k.__version!==T.version){xe(k,T,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function H(T,b){let k=i.get(T);if(T.version>0&&k.__version!==T.version){Ae(k,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let Q={[Xo]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},j={[cn]:n.NEAREST,[Ch]:n.NEAREST_MIPMAP_NEAREST,[rl]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Gp]:n.LINEAR_MIPMAP_NEAREST,[Rr]:n.LINEAR_MIPMAP_LINEAR},le={[t0]:n.NEVER,[a0]:n.ALWAYS,[n0]:n.LESS,[md]:n.LEQUAL,[i0]:n.EQUAL,[o0]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function q(T,b,k){if(k?(n.texParameteri(T,n.TEXTURE_WRAP_S,Q[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Q[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Q[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,j[b.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==In||b.wrapT!==In)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,S(b.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==cn&&b.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===cn||b.minFilter!==rl&&b.minFilter!==Rr||b.type===Ti&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===Cr&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(T,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function J(T,b){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",w));let te=b.source,ee=d.get(te);ee===void 0&&(ee={},d.set(te,ee));let ne=N(b);if(ne!==T.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[ne].usedTimes++;let Re=ee[T.__cacheKey];Re!==void 0&&(ee[T.__cacheKey].usedTimes--,Re.usedTimes===0&&E(b)),T.__cacheKey=ne,T.__webglTexture=ee[ne].texture}return k}function xe(T,b,k){let te=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=n.TEXTURE_3D);let ee=J(T,b),ne=b.source;t.bindTexture(te,T.__webglTexture,n.TEXTURE0+k);let Re=i.get(ne);if(ne.version!==Re.__version||ee===!0){t.activeTexture(n.TEXTURE0+k);let ue=gt.getPrimaries(gt.workingColorSpace),be=b.colorSpace===bn?null:gt.getPrimaries(b.colorSpace),Oe=b.colorSpace===bn||ue===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Xe=m(b)&&f(b.image)===!1,ie=x(b.image,Xe,!1,s.maxTextureSize);ie=de(b,ie);let it=f(ie)||a,Ze=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Ne=v(b.internalFormat,Ze,ge,b.colorSpace,b.isVideoTexture);q(te,b,it);let Ee,We=b.mipmaps,tt=a&&b.isVideoTexture!==!0&&Ne!==dd,ht=Re.__version===void 0||ee===!0,qe=A(b,ie,it);if(b.isDepthTexture)Ne=n.DEPTH_COMPONENT,a?b.type===Ti?Ne=n.DEPTH_COMPONENT32F:b.type===wi?Ne=n.DEPTH_COMPONENT24:b.type===$i?Ne=n.DEPTH24_STENCIL8:Ne=n.DEPTH_COMPONENT16:b.type===Ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Zi&&Ne===n.DEPTH_COMPONENT&&b.type!==Rc&&b.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=wi,ge=r.convert(b.type)),b.format===ks&&Ne===n.DEPTH_COMPONENT&&(Ne=n.DEPTH_STENCIL,b.type!==$i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=$i,ge=r.convert(b.type))),ht&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Ne,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ne,ie.width,ie.height,0,Ze,ge,null));else if(b.isDataTexture)if(We.length>0&&it){tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Ne,We[0].width,We[0].height);for(let he=0,I=We.length;he<I;he++)Ee=We[he],tt?t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ze,ge,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Ze,ge,Ee.data);b.generateMipmaps=!1}else tt?(ht&&t.texStorage2D(n.TEXTURE_2D,qe,Ne,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,Ze,ge,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ne,ie.width,ie.height,0,Ze,ge,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ne,We[0].width,We[0].height,ie.depth);for(let he=0,I=We.length;he<I;he++)Ee=We[he],b.format!==Dn?Ze!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ie.depth,Ze,Ee.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ne,Ee.width,Ee.height,ie.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ie.depth,Ze,ge,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ne,Ee.width,Ee.height,ie.depth,0,Ze,ge,Ee.data)}else{tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Ne,We[0].width,We[0].height);for(let he=0,I=We.length;he<I;he++)Ee=We[he],b.format!==Dn?Ze!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ze,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ze,ge,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Ze,ge,Ee.data)}else if(b.isDataArrayTexture)tt?(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ne,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ze,ge,ie.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,ie.width,ie.height,ie.depth,0,Ze,ge,ie.data);else if(b.isData3DTexture)tt?(ht&&t.texStorage3D(n.TEXTURE_3D,qe,Ne,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ze,ge,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,ie.width,ie.height,ie.depth,0,Ze,ge,ie.data);else if(b.isFramebufferTexture){if(ht)if(tt)t.texStorage2D(n.TEXTURE_2D,qe,Ne,ie.width,ie.height);else{let he=ie.width,I=ie.height;for(let pe=0;pe<qe;pe++)t.texImage2D(n.TEXTURE_2D,pe,Ne,he,I,0,Ze,ge,null),he>>=1,I>>=1}}else if(We.length>0&&it){tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Ne,We[0].width,We[0].height);for(let he=0,I=We.length;he<I;he++)Ee=We[he],tt?t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ze,ge,Ee):t.texImage2D(n.TEXTURE_2D,he,Ne,Ze,ge,Ee);b.generateMipmaps=!1}else tt?(ht&&t.texStorage2D(n.TEXTURE_2D,qe,Ne,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,ge,ie)):t.texImage2D(n.TEXTURE_2D,0,Ne,Ze,ge,ie);_(b,it)&&y(te),Re.__version=ne.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ae(T,b,k){if(b.image.length!==6)return;let te=J(T,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);let ne=i.get(ee);if(ee.version!==ne.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let Re=gt.getPrimaries(gt.workingColorSpace),ue=b.colorSpace===bn?null:gt.getPrimaries(b.colorSpace),be=b.colorSpace===bn||Re===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,Xe=b.image[0]&&b.image[0].isDataTexture,ie=[];for(let he=0;he<6;he++)!Oe&&!Xe?ie[he]=x(b.image[he],!1,!0,s.maxCubemapSize):ie[he]=Xe?b.image[he].image:b.image[he],ie[he]=de(b,ie[he]);let it=ie[0],Ze=f(it)||a,ge=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),Ee=v(b.internalFormat,ge,Ne,b.colorSpace),We=a&&b.isVideoTexture!==!0,tt=ne.__version===void 0||te===!0,ht=A(b,it,Ze);q(n.TEXTURE_CUBE_MAP,b,Ze);let qe;if(Oe){We&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ee,it.width,it.height);for(let he=0;he<6;he++){qe=ie[he].mipmaps;for(let I=0;I<qe.length;I++){let pe=qe[I];b.format!==Dn?ge!==null?We?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I,Ee,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I,0,0,pe.width,pe.height,ge,Ne,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I,Ee,pe.width,pe.height,0,ge,Ne,pe.data)}}}else{qe=b.mipmaps,We&&tt&&(qe.length>0&&ht++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ee,ie[0].width,ie[0].height));for(let he=0;he<6;he++)if(Xe){We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ie[he].width,ie[he].height,ge,Ne,ie[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,ie[he].width,ie[he].height,0,ge,Ne,ie[he].data);for(let I=0;I<qe.length;I++){let me=qe[I].image[he].image;We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I+1,0,0,me.width,me.height,ge,Ne,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I+1,Ee,me.width,me.height,0,ge,Ne,me.data)}}else{We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ge,Ne,ie[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,ge,Ne,ie[he]);for(let I=0;I<qe.length;I++){let pe=qe[I];We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I+1,0,0,ge,Ne,pe.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,I+1,Ee,ge,Ne,pe.image[he])}}}_(b,Ze)&&y(n.TEXTURE_CUBE_MAP),ne.__version=ee.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Me(T,b,k,te,ee,ne){let Re=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),be=v(k.internalFormat,Re,ue,k.colorSpace);if(!i.get(b).__hasExternalTextures){let Xe=Math.max(1,b.width>>ne),ie=Math.max(1,b.height>>ne);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ne,be,Xe,ie,b.depth,0,Re,ue,null):t.texImage2D(ee,ne,be,Xe,ie,0,Re,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Z(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ee,i.get(k).__webglTexture,0,ae(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ee,i.get(k).__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(T,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let te=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||Z(b)){let ee=b.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Ti?te=n.DEPTH_COMPONENT32F:ee.type===wi&&(te=n.DEPTH_COMPONENT24));let ne=ae(b);Z(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,te,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,te,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){let te=ae(b);k&&Z(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,b.width,b.height):Z(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let te=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ee=0;ee<te.length;ee++){let ne=te[ee],Re=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),be=v(ne.internalFormat,Re,ue,ne.colorSpace),Oe=ae(b);k&&Z(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,be,b.width,b.height):Z(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,be,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,be,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let te=i.get(b.depthTexture).__webglTexture,ee=ae(b);if(b.depthTexture.format===Zi)Z(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(b.depthTexture.format===ks)Z(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ye(T){let b=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");He(b.__webglFramebuffer,T)}else if(k){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]=n.createRenderbuffer(),ze(b.__webglDepthbuffer[te],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),ze(b.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(T,b,k){let te=i.get(T);b!==void 0&&Me(te.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ye(T)}function L(T){let b=T.texture,k=i.get(T),te=i.get(b);T.addEventListener("dispose",U),T.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=b.version,o.memory.textures++);let ee=T.isWebGLCubeRenderTarget===!0,ne=T.isWebGLMultipleRenderTargets===!0,Re=f(T)||a;if(ee){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(a&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let be=0;be<b.mipmaps.length;be++)k.__webglFramebuffer[ue][be]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ne)if(s.drawBuffers){let ue=T.texture;for(let be=0,Oe=ue.length;be<Oe;be++){let Xe=i.get(ue[be]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&Z(T)===!1){let ue=ne?b:[b];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){let Oe=ue[be];k.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[be]);let Xe=r.convert(Oe.format,Oe.colorSpace),ie=r.convert(Oe.type),it=v(Oe.internalFormat,Xe,ie,Oe.colorSpace,T.isXRRenderTarget===!0),Ze=ae(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,it,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,k.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),q(n.TEXTURE_CUBE_MAP,b,Re);for(let ue=0;ue<6;ue++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)Me(k.__webglFramebuffer[ue][be],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else Me(k.__webglFramebuffer[ue],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(b,Re)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let ue=T.texture;for(let be=0,Oe=ue.length;be<Oe;be++){let Xe=ue[be],ie=i.get(Xe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),q(n.TEXTURE_2D,Xe,Re),Me(k.__webglFramebuffer,T,Xe,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),_(Xe,Re)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,te.__webglTexture),q(ue,b,Re),a&&b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)Me(k.__webglFramebuffer[be],T,b,n.COLOR_ATTACHMENT0,ue,be);else Me(k.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,ue,0);_(b,Re)&&y(ue),t.unbindTexture()}T.depthBuffer&&ye(T)}function ce(T){let b=f(T)||a,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let te=0,ee=k.length;te<ee;te++){let ne=k[te];if(_(ne,b)){let Re=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ne).__webglTexture;t.bindTexture(Re,ue),y(Re),t.unbindTexture()}}}function K(T){if(a&&T.samples>0&&Z(T)===!1){let b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,te=T.height,ee=n.COLOR_BUFFER_BIT,ne=[],Re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),be=T.isWebGLMultipleRenderTargets===!0;if(be)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){ne.push(n.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&ne.push(Re);let Xe=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Xe===!1&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),be&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Oe]),Xe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Re]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Re])),be){let ie=i.get(b[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,ee,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Oe]);let Xe=i.get(b[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function ae(T){return Math.min(s.maxSamples,T.samples)}function Z(T){let b=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function de(T,b){let k=T.colorSpace,te=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ql||k!==li&&k!==bn&&(gt.getTransfer(k)===bt?a===!1?e.has("EXT_sRGB")===!0&&te===Dn?(T.format=ql,T.minFilter=Mn,T.generateMipmaps=!1):b=ea.sRGBToLinear(b):(te!==Dn||ee!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=O,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Z}function hy(n,e,t){let i=t.isWebGL2;function s(r,o=bn){let a,l=gt.getTransfer(o);if(r===Ci)return n.UNSIGNED_BYTE;if(r===ad)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Wp)return n.BYTE;if(r===Xp)return n.SHORT;if(r===Rc)return n.UNSIGNED_SHORT;if(r===od)return n.INT;if(r===wi)return n.UNSIGNED_INT;if(r===Ti)return n.FLOAT;if(r===Cr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qp)return n.ALPHA;if(r===Dn)return n.RGBA;if(r===Yp)return n.LUMINANCE;if(r===$p)return n.LUMINANCE_ALPHA;if(r===Zi)return n.DEPTH_COMPONENT;if(r===ks)return n.DEPTH_STENCIL;if(r===ql)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Zp)return n.RED;if(r===cd)return n.RED_INTEGER;if(r===Jp)return n.RG;if(r===hd)return n.RG_INTEGER;if(r===ud)return n.RGBA_INTEGER;if(r===ol||r===al||r===ll||r===cl)if(l===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ol)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ol)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===al)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ll)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===cl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ph||r===Lh||r===Ih||r===Dh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ph)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ih)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Uh||r===Nh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Uh)return l===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Nh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===kh||r===Fh||r===Oh||r===zh||r===Bh||r===Hh||r===Vh||r===Gh||r===Wh||r===Xh||r===qh||r===Yh||r===$h||r===Zh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===kh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$h)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hl||r===Jh||r===Kh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===hl)return l===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Kp||r===jh||r===Qh||r===eu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===hl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===jh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===eu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$i?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function dy(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,yd(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,_,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ot&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ot&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(f.envMap.value=_,f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),e.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ot&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fy(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",f));let A=y.program;i.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),A=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,w=v.length;S<w;S++){let U=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,E=U.length;M<E;M++){let D=U[M];if(p(D,S,M,A)===!0){let z=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],P=0;for(let N=0;N<G.length;N++){let O=G[N],Y=x(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,z+P,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,v,A){let S=_.value,w=y+"_"+v;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let U=A[w];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return A[w]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,A=16;for(let w=0,U=y.length;w<U;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,D=M.length;E<D;E++){let z=M[E],G=Array.isArray(z.value)?z.value:[z.value];for(let P=0,N=G.length;P<N;P++){let O=G[P],Y=x(O),W=v%A;W!==0&&A-W<Y.boundary&&(v+=A-W),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Y.storage}}}let S=v%A;return S>0&&(v+=A-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}function ko(n,e,t,i,s,r){As.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(yr.x=r*As.x-s*As.y,yr.y=s*As.x+r*As.y):yr.copy(As),n.copy(e),n.x+=yr.x,n.y+=yr.y,n.applyMatrix4(wd)}function Yu(n,e,t,i,s,r,o){let a=cc.distanceSqToPoint(n);if(a<t){let l=new C;cc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}function Ic(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function $u(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function py(n,e){let t=1-n;return t*t*e}function my(n,e){return 2*(1-n)*n*e}function gy(n,e){return n*n*e}function wr(n,e,t,i){return py(n,e)+my(n,t)+gy(n,i)}function xy(n,e){let t=1-n;return t*t*t*e}function yy(n,e){let t=1-n;return 3*t*t*n*e}function _y(n,e){return 3*(1-n)*n*n*e}function vy(n,e){return n*n*n*e}function Tr(n,e,t,i,s){return xy(n,e)+yy(n,t)+_y(n,i)+vy(n,s)}function Td(n,e,t,i,s){let r,o;if(s===Fy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Zu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Zu(r,n[r],n[r+1],o);return o&&wa(o,o.next)&&(zr(o),o=o.next),o}function ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wa(t,t.next)||At(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Ly(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Ey(n,i,s,r):by(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Sy(ts(n),e,t),Fr(n,e,t,i,s,r,2)):o===2&&wy(n,e,t,i,s,r):Fr(ts(n),e,t,i,s,r,1);break}}}function by(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ps(s,a,r,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ey(n,e,t,i){let s=n.prev,r=n,o=n.next;if(At(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=pc(p,g,e,t,i),_=pc(x,f,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!wa(s,r)&&Ad(s,i,i.next,r)&&Or(s,r)&&Or(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),zr(i),zr(i.next),i=n=r),i=i.next}while(i!==n);return ts(i)}function wy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uy(o,a)){let l=Rd(o,a);o=ts(o,o.next),l=ts(l,l.next),Fr(o,e,t,i,s,r,0),Fr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ty(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Td(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Dy(c));for(s.sort(Ay),r=0;r<s.length;r++)t=Ry(s[r],t);return t}function Ay(n,e){return n.x-e.x}function Ry(n,e){let t=Cy(n,e);if(!t)return e;let i=Rd(t,n);return ts(i,i.next),ts(t,t.next)}function Cy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ps(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Or(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Py(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Py(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function Ly(n,e,t,i){let s=n;do s.z===0&&(s.z=pc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Iy(s)}function Iy(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function pc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ps(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Uy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ny(n,e)&&(Or(n,e)&&Or(e,n)&&ky(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||wa(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wa(n,e){return n.x===e.x&&n.y===e.y}function Ad(n,e,t,i){let s=Ho(At(n,e,t)),r=Ho(At(n,e,i)),o=Ho(At(t,i,n)),a=Ho(At(t,i,e));return!!(s!==r&&o!==a||s===0&&Bo(n,t,e)||r===0&&Bo(n,i,e)||o===0&&Bo(t,n,i)||a===0&&Bo(t,e,i))}function Bo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ho(n){return n>0?1:n<0?-1:0}function Ny(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Or(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function ky(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rd(n,e){let t=new mc(n.i,n.x,n.y),i=new mc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Zu(n,e,t,i){let s=new mc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Ju(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ku(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function zy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Vo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function By(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var up,Sh,dp,nd,id,ri,$n,Ot,tn,Ai,Ls,Zn,wh,Th,fp,qi,pp,mp,Ah,Rh,gp,xp,yp,_p,Bl,Hl,vp,Mp,bp,Ep,Sp,wp,Tp,Ap,Rp,Cp,Pp,Lp,Wo,Ip,Dp,Up,Np,sd,kp,Fp,Ri,Op,zp,Bp,Ma,Hp,Vp,rd,Us,Ns,Vl,Gl,ba,Xo,In,Wl,cn,Ch,rl,Mn,Gp,Rr,Ci,Wp,Xp,Rc,od,wi,Ti,Cr,ad,ld,$i,qp,Dn,Yp,$p,Zi,ks,Zp,cd,Jp,hd,ud,ol,al,ll,cl,Ph,Lh,Ih,Dh,dd,Uh,Nh,kh,Fh,Oh,zh,Bh,Hh,Vh,Gh,Wh,Xh,qh,Yh,$h,Zh,hl,Jh,Kh,Kp,jh,Qh,eu,qo,Yo,ul,tu,nu,iu,fd,Ji,jp,Qp,pd,e0,bn,Ct,li,Cc,Ea,$o,bt,Zo,Jo,ls,su,t0,n0,i0,md,s0,r0,o0,a0,Xl,ru,ql,oi,Ko,Pi,Qt,ou,Mr,Pr,Xr,oe,Ke,dl,au,lu,cu,uo,E0,gt,cs,ea,S0,ta,w0,En,wt,$l,ci,na,Zl,hn,C,ml,hu,Un,ei,Cn,fo,hs,us,ds,vi,Mi,Hi,fr,po,mo,Vi,T0,pr,xl,Fs,ti,yl,go,bi,_l,xo,vl,ia,_t,fs,Pn,A0,R0,Ei,yo,gn,uu,du,Ki,sa,C0,fu,ps,ni,_o,mr,P0,L0,pu,mu,gu,I0,D0,Jt,Ln,ii,Ml,si,ms,gs,xu,bl,El,Sl,vo,ai,xd,Si,Mo,$e,en,U0,hi,Sn,Dt,bo,zt,ra,oa,je,N0,vn,Tl,xs,xn,gr,Wt,xt,yu,Gi,Eo,_u,ys,_s,vs,Al,So,wo,To,Ao,vu,Mu,bu,Ro,Co,Te,ui,O0,z0,B0,Nn,aa,Zt,Ms,bs,Jl,la,Kl,Rl,H0,V0,yn,Wi,Lo,Lr,di,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,em,tm,nm,im,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,bm,Em,Sm,wm,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,km,Fm,Om,zm,Bm,Hm,Vm,Gm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,jm,Qm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Mg,bg,Eg,Sg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ug,Ng,kg,Fg,Og,zg,Bg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,d1,f1,p1,m1,g1,x1,y1,_1,v1,M1,b1,Je,fe,Xn,Io,Ir,Rs,Eu,Yi,Cl,Su,Pl,Ll,Il,Xi,Es,wu,ji,ca,vd,Md,bd,Ed,Sd,Cu,Pu,Lu,Iu,Du,jl,Ql,ec,Dl,Ds,Ax,Rx,Fx,Ox,Bx,$x,nc,ic,ty,sc,rc,ry,oy,oc,nt,uy,Sr,ac,zs,lc,Qi,ha,an,Dr,Bs,Ss,xr,ws,Ts,As,yr,wd,Uo,_r,No,Wu,Ul,Xu,Hs,Ur,qu,cc,Fo,Oo,Vs,es,wn,Nr,hc,zo,Nl,kl,Fl,fi,ua,uc,da,dc,fa,pa,ma,ga,fc,Gs,kr,Xt,xa,Ws,My,Ar,Br,Oy,Li,Hr,Xs,dn,ya,qs,gc,xc,yc,kn,ns,_c,vc,Mc,Vr,is,bc,Ec,Hy,Sc,Gr,Wr,Ol,ju,Qu,_a,ed,vr,zl,wc,Ys,Tc,$s,Dc,Vy,Uc,Gy,Wy,Xy,qy,Yy,$y,Zy,Ac,St,V2,td,Go,va,Ii=jt(()=>{/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */up=0,Sh=1,dp=2,nd=1,id=2,ri=3,$n=0,Ot=1,tn=2,Ai=0,Ls=1,Zn=2,wh=3,Th=4,fp=5,qi=100,pp=101,mp=102,Ah=103,Rh=104,gp=200,xp=201,yp=202,_p=203,Bl=204,Hl=205,vp=206,Mp=207,bp=208,Ep=209,Sp=210,wp=211,Tp=212,Ap=213,Rp=214,Cp=0,Pp=1,Lp=2,Wo=3,Ip=4,Dp=5,Up=6,Np=7,sd=0,kp=1,Fp=2,Ri=0,Op=1,zp=2,Bp=3,Ma=4,Hp=5,Vp=6,rd=300,Us=301,Ns=302,Vl=303,Gl=304,ba=306,Xo=1e3,In=1001,Wl=1002,cn=1003,Ch=1004,rl=1005,Mn=1006,Gp=1007,Rr=1008,Ci=1009,Wp=1010,Xp=1011,Rc=1012,od=1013,wi=1014,Ti=1015,Cr=1016,ad=1017,ld=1018,$i=1020,qp=1021,Dn=1023,Yp=1024,$p=1025,Zi=1026,ks=1027,Zp=1028,cd=1029,Jp=1030,hd=1031,ud=1033,ol=33776,al=33777,ll=33778,cl=33779,Ph=35840,Lh=35841,Ih=35842,Dh=35843,dd=36196,Uh=37492,Nh=37496,kh=37808,Fh=37809,Oh=37810,zh=37811,Bh=37812,Hh=37813,Vh=37814,Gh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,$h=37820,Zh=37821,hl=36492,Jh=36494,Kh=36495,Kp=36283,jh=36284,Qh=36285,eu=36286,qo=2300,Yo=2301,ul=2302,tu=2400,nu=2401,iu=2402,fd=3e3,Ji=3001,jp=3200,Qp=3201,pd=0,e0=1,bn="",Ct="srgb",li="srgb-linear",Cc="display-p3",Ea="display-p3-linear",$o="linear",bt="srgb",Zo="rec709",Jo="p3",ls=7680,su=519,t0=512,n0=513,i0=514,md=515,s0=516,r0=517,o0=518,a0=519,Xl=35044,ru="300 es",ql=1035,oi=2e3,Ko=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,Mr=Math.PI/180,Pr=180/Math.PI;Xr={DEG2RAD:Mr,RAD2DEG:Pr,generateUUID:Yn,clamp:Ut,euclideanModulo:Pc,mapLinear:l0,inverseLerp:c0,lerp:br,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:y0,radToDeg:_0,isPowerOfTwo:Yl,ceilPowerOfTwo:v0,floorPowerOfTwo:jo,setQuaternionFromProperEuler:M0,normalize:mt,denormalize:qn},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],_=s[1],y=s[4],v=s[7],A=s[2],S=s[5],w=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*f+a*y+l*S,r[6]=o*m+a*v+l*w,r[1]=c*x+h*_+u*A,r[4]=c*f+h*y+u*S,r[7]=c*m+h*v+u*w,r[2]=d*x+p*_+g*A,r[5]=d*f+p*y+g*S,r[8]=d*m+p*v+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dl.makeScale(e,t)),this}rotate(e){return this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dl=new Ke;au={};lu=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cu=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),uo={[li]:{transfer:$o,primaries:Zo,toReference:n=>n,fromReference:n=>n},[Ct]:{transfer:bt,primaries:Zo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ea]:{transfer:$o,primaries:Jo,toReference:n=>n.applyMatrix3(cu),fromReference:n=>n.applyMatrix3(lu)},[Cc]:{transfer:bt,primaries:Jo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(cu),fromReference:n=>n.applyMatrix3(lu).convertLinearToSRGB()}},E0=new Set([li,Ea]),gt={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!E0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=uo[e].toReference,s=uo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return uo[n].primaries},getTransfer:function(n){return n===bn?$o:uo[n].transfer}};ea=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=Qo("canvas")),cs.width=e.width,cs.height=e.height;let i=cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Yn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};w0=0,En=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=In,s=In,r=Mn,o=Rr,a=Dn,l=Ci,c=n.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Yn(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ji?Ct:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ct?Ji:fd}set encoding(e){Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?Ct:bn}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=rd;En.DEFAULT_ANISOTROPY=1;wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,A=(m+1)/2,S=(h+d)/4,w=(u+x)/4,U=(g+f)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=w/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=U/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=U/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ji?Ct:bn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new En(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends $l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zl=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,m*_);f=Math.sin(f*S)/A,a=Math.sin(a*S)/A}let v=a*_;if(l=l*f+d*v,c=c*f+p*v,h=h*f+g*v,u=u*f+x*v,f===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new C,hu=new hn,Un=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),po.subVectors(this.max,fr),hs.subVectors(e.a,fr),us.subVectors(e.b,fr),ds.subVectors(e.c,fr),vi.subVectors(us,hs),Mi.subVectors(ds,us),Hi.subVectors(hs,ds);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Hi.y,Hi.x,0];return!gl(t,hs,us,ds,po)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,hs,us,ds,po))?!1:(mo.crossVectors(vi,Mi),t=[mo.x,mo.y,mo.z],gl(t,hs,us,ds,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,fo=new Un,hs=new C,us=new C,ds=new C,vi=new C,Mi=new C,Hi=new C,fr=new C,po=new C,mo=new C,Vi=new C;T0=new Un,pr=new C,xl=new C,Fs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(xl)),this.expandByPoint(pr.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new C,yl=new C,go=new C,bi=new C,_l=new C,xo=new C,vl=new C,ia=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(yl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=bi.dot(this.direction),l=-bi.dot(go),c=bi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yl).addScaledVector(go,d),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){_l.subVectors(t,e),xo.subVectors(i,e),vl.crossVectors(_l,xo);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(bi,xo));if(l<0)return null;let c=a*this.direction.dot(_l.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(vl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,f)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,t,i){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ei.crossVectors(i,gn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ei.crossVectors(i,gn)),Ei.normalize(),yo.crossVectors(gn,Ei),s[0]=Ei.x,s[4]=yo.x,s[8]=gn.x,s[1]=Ei.y,s[5]=yo.y,s[9]=gn.y,s[2]=Ei.z,s[6]=yo.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],_=i[3],y=i[7],v=i[11],A=i[15],S=s[0],w=s[4],U=s[8],M=s[12],E=s[1],D=s[5],z=s[9],G=s[13],P=s[2],N=s[6],O=s[10],Y=s[14],W=s[3],H=s[7],Q=s[11],j=s[15];return r[0]=o*S+a*E+l*P+c*W,r[4]=o*w+a*D+l*N+c*H,r[8]=o*U+a*z+l*O+c*Q,r[12]=o*M+a*G+l*Y+c*j,r[1]=h*S+u*E+d*P+p*W,r[5]=h*w+u*D+d*N+p*H,r[9]=h*U+u*z+d*O+p*Q,r[13]=h*M+u*G+d*Y+p*j,r[2]=g*S+x*E+f*P+m*W,r[6]=g*w+x*D+f*N+m*H,r[10]=g*U+x*z+f*O+m*Q,r[14]=g*M+x*G+f*Y+m*j,r[3]=_*S+y*E+v*P+A*W,r[7]=_*w+y*D+v*N+A*H,r[11]=_*U+y*z+v*O+A*Q,r[15]=_*M+y*G+v*Y+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+f*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],_=u*f*c-x*d*c+x*l*p-a*f*p-u*l*m+a*d*m,y=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*m+o*u*m,A=g*u*l-h*x*l-g*a*d+o*x*d+h*a*f-o*u*f,S=t*_+i*y+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=_*w,e[1]=(x*d*r-u*f*r-x*s*p+i*f*p+u*s*m-i*d*m)*w,e[2]=(a*f*r-x*l*r+x*s*c-i*f*c-a*s*m+i*l*m)*w,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*w,e[4]=y*w,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*w,e[6]=(g*l*r-o*f*r-g*s*c+t*f*c+o*s*m-t*l*m)*w,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*w,e[8]=v*w,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*m-t*u*m)*w,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*m+t*a*m)*w,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*w,e[12]=A*w,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*f+t*u*f)*w,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*f-t*a*f)*w,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,f=o*u,m=a*u,_=l*c,y=l*h,v=l*u,A=i.x,S=i.y,w=i.z;return s[0]=(1-(x+m))*A,s[1]=(p+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+m))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(g+y)*w,s[9]=(f-_)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=oi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(a===oi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,p=(i+s)*h,g,x;if(a===oi)g=(o+r)*u,x=-2*u;else if(a===Ko)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fs=new C,Pn=new _t,A0=new C(0,0,0),R0=new C(1,1,1),Ei=new C,yo=new C,gn=new C,uu=new _t,du=new hn,Ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,fu=new C,ps=new hn,ni=new _t,_o=new C,mr=new C,P0=new C,L0=new hn,pu=new C(1,0,0),mu=new C(0,1,0),gu=new C(0,0,1),I0={type:"added"},D0={type:"removed"},Jt=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Ki,i=new hn,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ke}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_o.copy(e):_o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(mr,_o,this.up):ni.lookAt(_o,mr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ni),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(I0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new C(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ln=new C,ii=new C,Ml=new C,si=new C,ms=new C,gs=new C,xu=new C,bl=new C,El=new C,Sl=new C,vo=!1,ai=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ln.subVectors(s,t),ii.subVectors(i,t),Ml.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(ii),l=Ln.dot(Ml),c=ii.dot(ii),h=ii.dot(Ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getUV(e,t,i,s,r,o,a,l){return vo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vo=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),ii.subVectors(e,t),Ln.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Ln.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return vo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,i),gs.subVectors(r,i),bl.subVectors(e,i);let l=ms.dot(bl),c=gs.dot(bl);if(l<=0&&c<=0)return t.copy(i);El.subVectors(e,s);let h=ms.dot(El),u=gs.dot(El);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ms,o);Sl.subVectors(e,r);let p=ms.dot(Sl),g=gs.dot(Sl);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(gs,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return xu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(xu,a);let m=1/(f+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Mo={h:0,s:0,l:0};$e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Pc(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wl(o,r,e+1/3),this.g=wl(o,r,e),this.b=wl(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=xd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=fl(e.r),this.g=fl(e.g),this.b=fl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return gt.fromWorkingColorSpace(en.copy(this),e),Math.round(Ut(en.r*255,0,255))*65536+Math.round(Ut(en.g*255,0,255))*256+Math.round(Ut(en.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ct){gt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Mo);let i=br(Si.h,Mo.h,t),s=br(Si.s,Mo.s,t),r=br(Si.l,Mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new $e;$e.NAMES=xd;U0=0,hi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Ls,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Hl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dt=new C,bo=new oe,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}},ra=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},oa=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},je=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},N0=0,vn=new _t,Tl=new Jt,xs=new C,xn=new Un,gr=new Un,Wt=new C,xt=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?oa:ra)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(xn.min,gr.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,gr.max),xn.expandByPoint(Wt)):(xn.expandByPoint(gr.min),xn.expandByPoint(gr.max))}xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),Wt.add(xs)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new C,h[E]=new C;let u=new C,d=new C,p=new C,g=new oe,x=new oe,f=new oe,m=new C,_=new C;function y(E,D,z){u.fromArray(s,E*3),d.fromArray(s,D*3),p.fromArray(s,z*3),g.fromArray(o,E*2),x.fromArray(o,D*2),f.fromArray(o,z*2),d.sub(u),p.sub(u),x.sub(g),f.sub(g);let G=1/(x.x*f.y-f.x*x.y);isFinite(G)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(G),_.copy(p).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(G),c[E].add(m),c[D].add(m),c[z].add(m),h[E].add(_),h[D].add(_),h[z].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let E=0,D=v.length;E<D;++E){let z=v[E],G=z.start,P=z.count;for(let N=G,O=G+P;N<O;N+=3)y(i[N+0],i[N+1],i[N+2])}let A=new C,S=new C,w=new C,U=new C;function M(E){w.fromArray(r,E*3),U.copy(w);let D=c[E];A.copy(D),A.sub(w.multiplyScalar(w.dot(D))).normalize(),S.crossVectors(U,D);let G=S.dot(h[E])<0?-1:1;l[E*4]=A.x,l[E*4+1]=A.y,l[E*4+2]=A.z,l[E*4+3]=G}for(let E=0,D=v.length;E<D;++E){let z=v[E],G=z.start,P=z.count;for(let N=G,O=G+P;N<O;N+=3)M(i[N+0]),M(i[N+1]),M(i[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new _t,Gi=new ia,Eo=new Fs,_u=new C,ys=new C,_s=new C,vs=new C,Al=new C,So=new C,wo=new oe,To=new oe,Ao=new oe,vu=new C,Mu=new C,bu=new C,Ro=new C,Co=new C,Te=class extends Jt{constructor(e=new xt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Al.fromBufferAttribute(u,e),o?So.addScaledVector(Al,h):So.addScaledVector(Al.sub(t),h))}t.add(So)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Eo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Eo,_u)===null||Gi.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(yu.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(yu),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,A=y;v<A;v+=3){let S=a.getX(v),w=a.getX(v+1),U=a.getX(v+2);s=Po(this,m,e,i,c,h,u,S,w,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=a.getX(f),y=a.getX(f+1),v=a.getX(f+2);s=Po(this,o,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=o[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,A=y;v<A;v+=3){let S=v,w=v+1,U=v+2;s=Po(this,m,e,i,c,h,u,S,w,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=f,y=f+1,v=f+2;s=Po(this,o,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};ui=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,f,m,_,y,v,A,S,w,U,M){let E=v/w,D=A/U,z=v/2,G=A/2,P=S/2,N=w+1,O=U+1,Y=0,W=0,H=new C;for(let Q=0;Q<O;Q++){let j=Q*D-G;for(let le=0;le<N;le++){let q=le*E-z;H[x]=q*_,H[f]=j*y,H[m]=P,c.push(H.x,H.y,H.z),H[x]=0,H[f]=0,H[m]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(le/w),u.push(1-Q/U),Y+=1}}for(let Q=0;Q<U;Q++)for(let j=0;j<w;j++){let le=d+j+N*Q,q=d+j+N*(Q+1),J=d+(j+1)+N*(Q+1),xe=d+(j+1)+N*Q;l.push(le,q,xe),l.push(q,J,xe),W+=6}a.addGroup(p,W,M),p+=W,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};O0={clone:Os,merge:ln},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},aa=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zt=class extends aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,bs=1,Jl=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ms,bs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ms,bs,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Ms,bs,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Ms,bs,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Ms,bs,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ms,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},la=class extends En{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Us,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kl=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?Ct:bn),this.texture=new la(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ui(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Ai});r.uniforms.tEquirect.value=t;let o=new Te(s,r),a=t.minFilter;return t.minFilter===Rr&&(t.minFilter=Mn),new Jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Rl=new C,H0=new C,V0=new Ke,yn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rl.subVectors(i,t).cross(H0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Fs,Lo=new C,Lr=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],f=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,f-p,v-m).normalize(),i[1].setComponents(l+r,d+c,f+p,v+m).normalize(),i[2].setComponents(l+o,d+h,f+g,v+_).normalize(),i[3].setComponents(l-o,d-h,f-g,v-_).normalize(),i[4].setComponents(l-a,d-u,f-x,v-y).normalize(),t===oi)i[5].setComponents(l+a,d+u,f+x,v+y).normalize();else if(t===Ko)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};di=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let _=m*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),f.push(y/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),A=_+1+c*(m+1),S=_+1+c*m;p.push(y,v,S),p.push(v,A,S)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,im=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Im=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,rg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Kg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,h1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,M1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:$0,alphatest_pars_fragment:Z0,aomap_fragment:J0,aomap_pars_fragment:K0,batching_pars_vertex:j0,batching_vertex:Q0,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:dm,common:fm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:ym,emissivemap_pars_fragment:_m,colorspace_fragment:vm,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Sm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Lm,lightmap_fragment:Im,lightmap_pars_fragment:Dm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Nm,lights_pars_begin:km,lights_toon_fragment:Om,lights_toon_pars_fragment:zm,lights_phong_fragment:Bm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:Km,map_pars_fragment:jm,map_particle_fragment:Qm,map_particle_pars_fragment:eg,metalnessmap_fragment:tg,metalnessmap_pars_fragment:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:og,normal_fragment_begin:ag,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:yg,premultiplied_alpha_fragment:_g,project_vertex:vg,dithering_fragment:Mg,dithering_pars_fragment:bg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Ig,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Ng,tonemapping_pars_fragment:kg,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:zg,uv_pars_vertex:Bg,uv_vertex:Hg,worldpos_vertex:Vg,background_vert:Gg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:$g,depth_vert:Zg,depth_frag:Jg,distanceRGBA_vert:Kg,distanceRGBA_frag:jg,equirect_vert:Qg,equirect_frag:e1,linedashed_vert:t1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:s1,meshlambert_vert:r1,meshlambert_frag:o1,meshmatcap_vert:a1,meshmatcap_frag:l1,meshnormal_vert:c1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:d1,meshphysical_vert:f1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:x1,points_frag:y1,shadow_vert:_1,shadow_frag:v1,sprite_vert:M1,sprite_frag:b1},fe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Xn={basic:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:ln([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:ln([fe.lights,fe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Xn.physical={uniforms:ln([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Io={r:0,b:0,g:0};Ir=class extends aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,Eu=[.125,.215,.35,.446,.526,.582],Yi=20,Cl=new Ir,Su=new $e,Pl=null,Ll=0,Il=0,Xi=(1+Math.sqrt(5))/2,Es=1/Xi,wu=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Xi,Es),new C(0,Xi,-Es),new C(Es,0,Xi),new C(-Es,0,Xi),new C(Xi,Es,0),new C(-Xi,Es,0)],ji=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pl,Ll,Il),e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Cr,format:Dn,colorSpace:li,depthBuffer:!1},s=Tu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C1(r)),this._blurMaterial=P1(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Cl)}_sceneToCubeUV(e,t,i,s){let a=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Su),h.toneMapping=Ri,h.autoClear=!1;let p=new Sn({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new Te(new ui,p),x=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,x=!0):(p.color.copy(Su),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Do(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Do(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Cl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wu[(s-1)%wu.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):Yi;f>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Yi}`);let m=[],_=0;for(let w=0;w<Yi;++w){let U=w/x,M=Math.exp(-U*U/2);m.push(M),w===0?_+=M:w<f&&(_+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-Rs?s-y+Rs:0),S=4*(this._cubeSize-v);Do(t,A,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Cl)}};ca=class extends En{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Zi,h!==Zi&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Zi&&(i=wi),i===void 0&&h===ks&&(i=$i),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vd=new En,Md=new ca(1,1);Md.compareFunction=md;bd=new na,Ed=new Zl,Sd=new la,Cu=[],Pu=[],Lu=new Float32Array(16),Iu=new Float32Array(9),Du=new Float32Array(4);jl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Dl=/(\w+)(\])?(\[|\.)?/g;Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Tx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};Ax=37297,Rx=0;Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;Ox=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;$x=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ic(e),t.set(e,i)),i}},ic=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};ty=0;sc=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;oc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uy={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ac=class extends Pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=t.getContextAttributes(),f=null,m=null,_=[],y=[],v=new oe,A=null,S=new Zt;S.layers.enable(1),S.viewport=new wt;let w=new Zt;w.layers.enable(2),w.viewport=new wt;let U=[S,w],M=new oc;M.layers.enable(1),M.layers.enable(2);let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=_[q];return J===void 0&&(J=new Sr,_[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=_[q];return J===void 0&&(J=new Sr,_[q]=J),J.getGripSpace()},this.getHand=function(q){let J=_[q];return J===void 0&&(J=new Sr,_[q]=J),J.getHandSpace()};function z(q){let J=y.indexOf(q.inputSource);if(J===-1)return;let xe=_[J];xe!==void 0&&(xe.update(q.inputSource,q.frame,c||o),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",P);for(let q=0;q<_.length;q++){let J=y[q];J!==null&&(y[q]=null,_[q].disconnect(J))}E=null,D=null,e.setRenderTarget(f),p=null,d=null,u=null,s=null,m=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new ci(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let J=null,xe=null,Ae=null;x.depth&&(Ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?ks:Zi,xe=x.stencil?$i:wi);let Me={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new ci(d.textureWidth,d.textureHeight,{format:Dn,type:Ci,depthTexture:new ca(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let ze=e.properties.get(m);ze.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(q){for(let J=0;J<q.removed.length;J++){let xe=q.removed[J],Ae=y.indexOf(xe);Ae>=0&&(y[Ae]=null,_[Ae].disconnect(xe))}for(let J=0;J<q.added.length;J++){let xe=q.added[J],Ae=y.indexOf(xe);if(Ae===-1){for(let ze=0;ze<_.length;ze++)if(ze>=y.length){y.push(xe),Ae=ze;break}else if(y[ze]===null){y[ze]=xe,Ae=ze;break}if(Ae===-1)break}let Me=_[Ae];Me&&Me.connect(xe)}}let N=new C,O=new C;function Y(q,J,xe){N.setFromMatrixPosition(J.matrixWorld),O.setFromMatrixPosition(xe.matrixWorld);let Ae=N.distanceTo(O),Me=J.projectionMatrix.elements,ze=xe.projectionMatrix.elements,He=Me[14]/(Me[10]-1),ye=Me[14]/(Me[10]+1),Ve=(Me[9]+1)/Me[5],L=(Me[9]-1)/Me[5],ce=(Me[8]-1)/Me[0],K=(ze[8]+1)/ze[0],ae=He*ce,Z=He*K,Ue=Ae/(-ce+K),de=Ue*-ce;J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(de),q.translateZ(Ue),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let T=He+Ue,b=ye+Ue,k=ae-de,te=Z+(Ae-de),ee=Ve*ye/b*T,ne=L*ye/b*T;q.projectionMatrix.makePerspective(k,te,ee,ne,T,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function W(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;M.near=w.near=S.near=q.near,M.far=w.far=S.far=q.far,(E!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,D=M.far);let J=q.parent,xe=M.cameras;W(M,J);for(let Ae=0;Ae<xe.length;Ae++)W(xe[Ae],J);xe.length===2?Y(M,S,w):M.projectionMatrix.copy(S.projectionMatrix),H(q,M,J)};function H(q,J,xe){xe===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Pr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let Q=null;function j(q,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let Ae=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,Ae=!0);for(let Me=0;Me<xe.length;Me++){let ze=xe[Me],He=null;if(p!==null)He=p.getViewport(ze);else{let Ve=u.getViewSubImage(d,ze);He=Ve.viewport,Me===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let ye=U[Me];ye===void 0&&(ye=new Zt,ye.layers.enable(Me),ye.viewport=new wt,U[Me]=ye),ye.matrix.fromArray(ze.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ze.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(He.x,He.y,He.width,He.height),Me===0&&(M.matrix.copy(ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ae===!0&&M.cameras.push(ye)}}for(let xe=0;xe<_.length;xe++){let Ae=y[xe],Me=_[xe];Ae!==null&&Me!==void 0&&Me.update(Ae,J,c||o)}Q&&Q(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let le=new _d;le.setAnimationLoop(j),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}};zs=class{constructor(e={}){let{canvas:t=b0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this._useLegacyLights=!1,this.toneMapping=Ri,this.toneMappingExposure=1;let y=this,v=!1,A=0,S=0,w=null,U=-1,M=null,E=new wt,D=new wt,z=null,G=new $e(0),P=0,N=t.width,O=t.height,Y=1,W=null,H=null,Q=new wt(0,0,N,O),j=new wt(0,0,N,O),le=!1,q=new Lr,J=!1,xe=!1,Ae=null,Me=new _t,ze=new oe,He=new C,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return w===null?Y:1}let L=i;function ce(R,F){for(let V=0;V<R.length;V++){let X=R[V],B=t.getContext(X,F);if(B!==null)return B}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let F=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&F.shift(),L=ce(F,R),L===null)throw ce(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,ae,Z,Ue,de,T,b,k,te,ee,ne,Re,ue,be,Oe,Xe,ie,it,Ze,ge,Ne,Ee,We,tt;function ht(){K=new I1(L),ae=new T1(L,K,e),K.init(ae),Ee=new hy(L,K,ae),Z=new ly(L,K,ae),Ue=new N1(L),de=new Jx,T=new cy(L,K,Z,de,ae,Ee,Ue),b=new R1(y),k=new L1(y),te=new G0(L,ae),We=new S1(L,K,te,ae),ee=new D1(L,te,Ue,We),ne=new z1(L,ee,te,Ue),Ze=new O1(L,ae,T),Xe=new A1(de),Re=new Zx(y,b,k,K,ae,We,Xe),ue=new dy(y,de),be=new jx,Oe=new sy(K,ae),it=new E1(y,b,k,Z,ne,d,l),ie=new ay(y,ne,ae),tt=new fy(L,Ue,ae,Z),ge=new w1(L,K,Ue,ae),Ne=new U1(L,K,Ue,ae),Ue.programs=Re.programs,y.capabilities=ae,y.extensions=K,y.properties=de,y.renderLists=be,y.shadowMap=ie,y.state=Z,y.info=Ue}ht();let qe=new ac(y,L);this.xr=qe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(N,O,!1))},this.getSize=function(R){return R.set(N,O)},this.setSize=function(R,F,V=!0){if(qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,O=F,t.width=Math.floor(R*Y),t.height=Math.floor(F*Y),V===!0&&(t.style.width=R+"px",t.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(N*Y,O*Y).floor()},this.setDrawingBufferSize=function(R,F,V){N=R,O=F,Y=V,t.width=Math.floor(R*V),t.height=Math.floor(F*V),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,F,V,X){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,F,V,X),Z.viewport(E.copy(Q).multiplyScalar(Y).floor())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,F,V,X){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,F,V,X),Z.scissor(D.copy(j).multiplyScalar(Y).floor())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){Z.setScissorTest(le=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(R=!0,F=!0,V=!0){let X=0;if(R){let B=!1;if(w!==null){let _e=w.texture.format;B=_e===ud||_e===hd||_e===cd}if(B){let _e=w.texture.type,Ie=_e===Ci||_e===wi||_e===Rc||_e===$i||_e===ad||_e===ld,$=it.getClearColor(),se=it.getClearAlpha(),ve=$.r,Ce=$.g,Pe=$.b;Ie?(p[0]=ve,p[1]=Ce,p[2]=Pe,p[3]=se,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=ve,g[1]=Ce,g[2]=Pe,g[3]=se,L.clearBufferiv(L.COLOR,0,g))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),V&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),be.dispose(),Oe.dispose(),de.dispose(),b.dispose(),k.dispose(),ne.dispose(),We.dispose(),tt.dispose(),Re.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Lt),qe.removeEventListener("sessionend",lt),Ae&&(Ae.dispose(),Ae=null),It.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=Ue.autoReset,F=ie.enabled,V=ie.autoUpdate,X=ie.needsUpdate,B=ie.type;ht(),Ue.autoReset=R,ie.enabled=F,ie.autoUpdate=V,ie.needsUpdate=X,ie.type=B}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let F=R.target;F.removeEventListener("dispose",me),Be(F)}function Be(R){ke(R),de.remove(R)}function ke(R){let F=de.get(R).programs;F!==void 0&&(F.forEach(function(V){Re.releaseProgram(V)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,V,X,B,_e){F===null&&(F=ye);let Ie=B.isMesh&&B.matrixWorld.determinant()<0,$=Zr(R,F,V,X,B);Z.setMaterial(X,Ie);let se=V.index,ve=1;if(X.wireframe===!0){if(se=ee.getWireframeAttribute(V),se===void 0)return;ve=2}let Ce=V.drawRange,Pe=V.attributes.position,Fe=Ce.start*ve,yt=(Ce.start+Ce.count)*ve;_e!==null&&(Fe=Math.max(Fe,_e.start*ve),yt=Math.min(yt,(_e.start+_e.count)*ve)),se!==null?(Fe=Math.max(Fe,0),yt=Math.min(yt,se.count)):Pe!=null&&(Fe=Math.max(Fe,0),yt=Math.min(yt,Pe.count));let st=yt-Fe;if(st<0||st===1/0)return;We.setup(B,X,$,V,se);let vt,Qe=ge;if(se!==null&&(vt=te.get(se),Qe=Ne,Qe.setIndex(vt)),B.isMesh)X.wireframe===!0?(Z.setLineWidth(X.wireframeLinewidth*Ve()),Qe.setMode(L.LINES)):Qe.setMode(L.TRIANGLES);else if(B.isLine){let Ge=X.linewidth;Ge===void 0&&(Ge=1),Z.setLineWidth(Ge*Ve()),B.isLineSegments?Qe.setMode(L.LINES):B.isLineLoop?Qe.setMode(L.LINE_LOOP):Qe.setMode(L.LINE_STRIP)}else B.isPoints?Qe.setMode(L.POINTS):B.isSprite&&Qe.setMode(L.TRIANGLES);if(B.isBatchedMesh)Qe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Qe.renderInstances(Fe,st,B.count);else if(V.isInstancedBufferGeometry){let Ge=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Hn=Math.min(V.instanceCount,Ge);Qe.renderInstances(Fe,st,Hn)}else Qe.render(Fe,st)};function at(R,F,V){R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=Ot,R.needsUpdate=!0,Bn(R,F,V),R.side=$n,R.needsUpdate=!0,Bn(R,F,V),R.side=tn):Bn(R,F,V)}this.compile=function(R,F,V=null){V===null&&(V=R),f=Oe.get(V),f.init(),_.push(f),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),R!==V&&R.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights(y._useLegacyLights);let X=new Set;return R.traverse(function(B){let _e=B.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let $=_e[Ie];at($,V,B),X.add($)}else at(_e,V,B),X.add(_e)}),_.pop(),f=null,X},this.compileAsync=function(R,F,V=null){let X=this.compile(R,F,V);return new Promise(B=>{function _e(){if(X.forEach(function(Ie){de.get(Ie).currentProgram.isReady()&&X.delete(Ie)}),X.size===0){B(R);return}setTimeout(_e,10)}K.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ut=null;function Pt(R){ut&&ut(R)}function Lt(){It.stop()}function lt(){It.start()}let It=new _d;It.setAnimationLoop(Pt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(R){ut=R,qe.setAnimationLoop(R),R===null?It.stop():It.start()},qe.addEventListener("sessionstart",Lt),qe.addEventListener("sessionend",lt),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(F),F=qe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,F,w),f=Oe.get(R,_.length),f.init(),_.push(f),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Me),xe=this.localClippingEnabled,J=Xe.init(this.clippingPlanes,xe),x=be.get(R,m.length),x.init(),m.push(x),fn(R,F,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(W,H),this.info.render.frame++,J===!0&&Xe.beginShadows();let V=f.state.shadowsArray;if(ie.render(V,R,F),J===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(x,R),f.setupLights(y._useLegacyLights),F.isArrayCamera){let X=F.cameras;for(let B=0,_e=X.length;B<_e;B++){let Ie=X[B];Ni(x,R,Ie,Ie.viewport)}}else Ni(x,R,F);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,F),We.resetDefaultState(),U=-1,M=null,_.pop(),_.length>0?f=_[_.length-1]:f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function fn(R,F,V,X){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){X&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let Ie=ne.update(R),$=R.material;$.visible&&x.push(R,Ie,$,V,He.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let Ie=ne.update(R),$=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),He.copy(Ie.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray($)){let se=Ie.groups;for(let ve=0,Ce=se.length;ve<Ce;ve++){let Pe=se[ve],Fe=$[Pe.materialIndex];Fe&&Fe.visible&&x.push(R,Ie,Fe,V,He.z,Pe)}}else $.visible&&x.push(R,Ie,$,V,He.z,null)}}let _e=R.children;for(let Ie=0,$=_e.length;Ie<$;Ie++)fn(_e[Ie],F,V,X)}function Ni(R,F,V,X){let B=R.opaque,_e=R.transmissive,Ie=R.transparent;f.setupLightsView(V),J===!0&&Xe.setGlobalState(y.clippingPlanes,V),_e.length>0&&On(B,_e,F,V),X&&Z.viewport(E.copy(X)),B.length>0&&Rn(B,F,V),_e.length>0&&Rn(_e,F,V),Ie.length>0&&Rn(Ie,F,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function On(R,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let _e=ae.isWebGL2;Ae===null&&(Ae=new ci(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?Cr:Ci,minFilter:Rr,samples:_e?4:0})),y.getDrawingBufferSize(ze),_e?Ae.setSize(ze.x,ze.y):Ae.setSize(jo(ze.x),jo(ze.y));let Ie=y.getRenderTarget();y.setRenderTarget(Ae),y.getClearColor(G),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let $=y.toneMapping;y.toneMapping=Ri,Rn(R,V,X),T.updateMultisampleRenderTarget(Ae),T.updateRenderTargetMipmap(Ae);let se=!1;for(let ve=0,Ce=F.length;ve<Ce;ve++){let Pe=F[ve],Fe=Pe.object,yt=Pe.geometry,st=Pe.material,vt=Pe.group;if(st.side===tn&&Fe.layers.test(X.layers)){let Qe=st.side;st.side=Ot,st.needsUpdate=!0,zn(Fe,V,X,yt,st,vt),st.side=Qe,st.needsUpdate=!0,se=!0}}se===!0&&(T.updateMultisampleRenderTarget(Ae),T.updateRenderTargetMipmap(Ae)),y.setRenderTarget(Ie),y.setClearColor(G,P),y.toneMapping=$}function Rn(R,F,V){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,_e=R.length;B<_e;B++){let Ie=R[B],$=Ie.object,se=Ie.geometry,ve=X===null?Ie.material:X,Ce=Ie.group;$.layers.test(V.layers)&&zn($,F,V,se,ve,Ce)}}function zn(R,F,V,X,B,_e){R.onBeforeRender(y,F,V,X,B,_e),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(y,F,V,X,R,_e),B.transparent===!0&&B.side===tn&&B.forceSinglePass===!1?(B.side=Ot,B.needsUpdate=!0,y.renderBufferDirect(V,F,X,B,R,_e),B.side=$n,B.needsUpdate=!0,y.renderBufferDirect(V,F,X,B,R,_e),B.side=tn):y.renderBufferDirect(V,F,X,B,R,_e),R.onAfterRender(y,F,V,X,B,_e)}function Bn(R,F,V){F.isScene!==!0&&(F=ye);let X=de.get(R),B=f.state.lights,_e=f.state.shadowsArray,Ie=B.state.version,$=Re.getParameters(R,B.state,_e,F,V),se=Re.getProgramCacheKey($),ve=X.programs;X.environment=R.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(R.isMeshStandardMaterial?k:b).get(R.envMap||X.environment),ve===void 0&&(R.addEventListener("dispose",me),ve=new Map,X.programs=ve);let Ce=ve.get(se);if(Ce!==void 0){if(X.currentProgram===Ce&&X.lightsStateVersion===Ie)return ki(R,$),Ce}else $.uniforms=Re.getUniforms(R),R.onBuild(V,$,y),R.onBeforeCompile($,y),Ce=Re.acquireProgram($,se),ve.set(se,Ce),X.uniforms=$.uniforms;let Pe=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pe.clippingPlanes=Xe.uniform),ki(R,$),X.needsLights=xi(R),X.lightsStateVersion=Ie,X.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ce,X.uniformsList=null,Ce}function gi(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Ds.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function ki(R,F){let V=de.get(R);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Zr(R,F,V,X,B){F.isScene!==!0&&(F=ye),T.resetTextureUnits();let _e=F.fog,Ie=X.isMeshStandardMaterial?F.environment:null,$=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:li,se=(X.isMeshStandardMaterial?k:b).get(X.envMap||Ie),ve=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ce=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!V.morphAttributes.position,Fe=!!V.morphAttributes.normal,yt=!!V.morphAttributes.color,st=Ri;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(st=y.toneMapping);let vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qe=vt!==void 0?vt.length:0,Ge=de.get(X),Hn=f.state.lights;if(J===!0&&(xe===!0||R!==M)){let Gt=R===M&&X.id===U;Xe.setState(X,R,Gt)}let pt=!1;X.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Hn.state.version||Ge.outputColorSpace!==$||B.isBatchedMesh&&Ge.batching===!1||!B.isBatchedMesh&&Ge.batching===!0||B.isInstancedMesh&&Ge.instancing===!1||!B.isInstancedMesh&&Ge.instancing===!0||B.isSkinnedMesh&&Ge.skinning===!1||!B.isSkinnedMesh&&Ge.skinning===!0||B.isInstancedMesh&&Ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ge.instancingColor===!1&&B.instanceColor!==null||Ge.envMap!==se||X.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Xe.numPlanes||Ge.numIntersection!==Xe.numIntersection)||Ge.vertexAlphas!==ve||Ge.vertexTangents!==Ce||Ge.morphTargets!==Pe||Ge.morphNormals!==Fe||Ge.morphColors!==yt||Ge.toneMapping!==st||ae.isWebGL2===!0&&Ge.morphTargetsCount!==Qe)&&(pt=!0):(pt=!0,Ge.__version=X.version);let sn=Ge.currentProgram;pt===!0&&(sn=Bn(X,F,B));let Tt=!1,Le=!1,De=!1,Mt=sn.getUniforms(),kt=Ge.uniforms;if(Z.useProgram(sn.program)&&(Tt=!0,Le=!0,De=!0),X.id!==U&&(U=X.id,Le=!0),Tt||M!==R){Mt.setValue(L,"projectionMatrix",R.projectionMatrix),Mt.setValue(L,"viewMatrix",R.matrixWorldInverse);let Gt=Mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(L,He.setFromMatrixPosition(R.matrixWorld)),ae.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Le=!0,De=!0)}if(B.isSkinnedMesh){Mt.setOptional(L,B,"bindMatrix"),Mt.setOptional(L,B,"bindMatrixInverse");let Gt=B.skeleton;Gt&&(ae.floatVertexTextures?(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Gt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Mt.setOptional(L,B,"batchingTexture"),Mt.setValue(L,"batchingTexture",B._matricesTexture,T));let yi=V.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0&&ae.isWebGL2===!0)&&Ze.update(B,V,sn),(Le||Ge.receiveShadow!==B.receiveShadow)&&(Ge.receiveShadow=B.receiveShadow,Mt.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(kt.envMap.value=se,kt.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),Le&&(Mt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Jr(kt,De),_e&&X.fog===!0&&ue.refreshFogUniforms(kt,_e),ue.refreshMaterialUniforms(kt,X,Y,O,Ae),Ds.upload(L,gi(Ge),kt,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ds.upload(L,gi(Ge),kt,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Mt.setValue(L,"center",B.center),Mt.setValue(L,"modelViewMatrix",B.modelViewMatrix),Mt.setValue(L,"normalMatrix",B.normalMatrix),Mt.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Gt=X.uniformsGroups;for(let Fi=0,Kt=Gt.length;Fi<Kt;Fi++)if(ae.isWebGL2){let Vn=Gt[Fi];tt.update(Vn,sn),tt.bind(Vn,sn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return sn}function Jr(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function xi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,F,V){de.get(R.texture).__webglTexture=F,de.get(R.depthTexture).__webglTexture=V;let X=de.get(R);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,F){let V=de.get(R);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,V=0){w=R,A=F,S=V;let X=!0,B=null,_e=!1,Ie=!1;if(R){let se=de.get(R);se.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(L.FRAMEBUFFER,null),X=!1):se.__webglFramebuffer===void 0?T.setupRenderTarget(R):se.__hasExternalTextures&&T.rebindTextures(R,de.get(R.texture).__webglTexture,de.get(R.depthTexture).__webglTexture);let ve=R.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Ie=!0);let Ce=de.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?B=Ce[F][V]:B=Ce[F],_e=!0):ae.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?B=de.get(R).__webglMultisampledFramebuffer:Array.isArray(Ce)?B=Ce[V]:B=Ce,E.copy(R.viewport),D.copy(R.scissor),z=R.scissorTest}else E.copy(Q).multiplyScalar(Y).floor(),D.copy(j).multiplyScalar(Y).floor(),z=le;if(Z.bindFramebuffer(L.FRAMEBUFFER,B)&&ae.drawBuffers&&X&&Z.drawBuffers(R,B),Z.viewport(E),Z.scissor(D),Z.setScissorTest(z),_e){let se=de.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,se.__webglTexture,V)}else if(Ie){let se=de.get(R.texture),ve=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.__webglTexture,V||0,ve)}U=-1},this.readRenderTargetPixels=function(R,F,V,X,B,_e,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&($=$[Ie]),$){Z.bindFramebuffer(L.FRAMEBUFFER,$);try{let se=R.texture,ve=se.format,Ce=se.type;if(ve!==Dn&&Ee.convert(ve)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Pe=Ce===Cr&&(K.has("EXT_color_buffer_half_float")||ae.isWebGL2&&K.has("EXT_color_buffer_float"));if(Ce!==Ci&&Ee.convert(Ce)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ce===Ti&&(ae.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Pe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-X&&V>=0&&V<=R.height-B&&L.readPixels(F,V,X,B,Ee.convert(ve),Ee.convert(Ce),_e)}finally{let se=w!==null?de.get(w).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,se)}}},this.copyFramebufferToTexture=function(R,F,V=0){let X=Math.pow(2,-V),B=Math.floor(F.image.width*X),_e=Math.floor(F.image.height*X);T.setTexture2D(F,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,R.x,R.y,B,_e),Z.unbindTexture()},this.copyTextureToTexture=function(R,F,V,X=0){let B=F.image.width,_e=F.image.height,Ie=Ee.convert(V.format),$=Ee.convert(V.type);T.setTexture2D(V,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,X,R.x,R.y,B,_e,Ie,$,F.image.data):F.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,X,R.x,R.y,F.mipmaps[0].width,F.mipmaps[0].height,Ie,F.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,X,R.x,R.y,Ie,$,F.image),X===0&&V.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(R,F,V,X,B=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let _e=R.max.x-R.min.x+1,Ie=R.max.y-R.min.y+1,$=R.max.z-R.min.z+1,se=Ee.convert(X.format),ve=Ee.convert(X.type),Ce;if(X.isData3DTexture)T.setTexture3D(X,0),Ce=L.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)T.setTexture2DArray(X,0),Ce=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let Pe=L.getParameter(L.UNPACK_ROW_LENGTH),Fe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),yt=L.getParameter(L.UNPACK_SKIP_PIXELS),st=L.getParameter(L.UNPACK_SKIP_ROWS),vt=L.getParameter(L.UNPACK_SKIP_IMAGES),Qe=V.isCompressedTexture?V.mipmaps[B]:V.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?L.texSubImage3D(Ce,B,F.x,F.y,F.z,_e,Ie,$,se,ve,Qe.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Ce,B,F.x,F.y,F.z,_e,Ie,$,se,Qe.data)):L.texSubImage3D(Ce,B,F.x,F.y,F.z,_e,Ie,$,se,ve,Qe),L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Fe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,yt),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vt),B===0&&X.generateMipmaps&&L.generateMipmap(Ce),Z.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){A=0,S=0,w=null,Z.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Cc?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===Ea?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ct?Ji:fd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?Ct:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},lc=class extends zs{};lc.prototype.isWebGL1Renderer=!0;Qi=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ha=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new C,Dr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bs=class extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr=new C,ws=new C,Ts=new C,As=new oe,yr=new oe,wd=new _t,Uo=new C,_r=new C,No=new C,Wu=new oe,Ul=new oe,Xu=new oe,Hs=class extends Jt{constructor(e=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ha(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Dr(i,3,0,!1)),Ss.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ko(Uo.set(-.5,-.5,0),Ts,o,ws,s,r),ko(_r.set(.5,-.5,0),Ts,o,ws,s,r),ko(No.set(.5,.5,0),Ts,o,ws,s,r),Wu.set(0,0),Ul.set(1,0),Xu.set(1,1);let a=e.ray.intersectTriangle(Uo,_r,No,!1,xr);if(a===null&&(ko(_r.set(-.5,.5,0),Ts,o,ws,s,r),Ul.set(0,1),a=e.ray.intersectTriangle(Uo,No,_r,!1,xr),a===null))return;let l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:ai.getInterpolation(xr,Uo,_r,No,Wu,Ul,Xu,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ur=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qu=new _t,cc=new ia,Fo=new Fs,Oo=new C,Vs=class extends Jt{constructor(e=new xt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;qu.copy(s).invert(),cc.copy(e.ray).applyMatrix4(qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let f=c.getX(g);Oo.fromBufferAttribute(u,f),Yu(Oo,f,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Oo.fromBufferAttribute(u,g),Yu(Oo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};es=class extends En{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],o=[],a=new C,l=new _t;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends wn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Nr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};zo=new C,Nl=new Ic,kl=new Ic,Fl=new Ic,fi=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),c=zo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Nl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,f),kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,f),Fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Nl.calc(l),kl.calc(l),Fl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ua=class extends wn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(e,s.x,r.x,o.x,a.x),Tr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends wn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(e,s.x,r.x,o.x,a.x),Tr(e,s.y,r.y,o.y,a.y),Tr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends wn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends wn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends wn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends wn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y),wr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($u(a,l.x,c.x,h.x,u.x),$u(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:fi,CubicBezierCurve:ua,CubicBezierCurve3:uc,EllipseCurve:Nr,LineCurve:da,LineCurve3:dc,QuadraticBezierCurve:fa,QuadraticBezierCurve3:pa,SplineCurve:ma}),fc=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ga[s.type]().fromJSON(s))}return this}},Gs=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new da(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new fa(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ua(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ma(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Nr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kr=class n extends xt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new oe,p=new C,g=new C,x=new C,f=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),A=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);let w=l[3*S+0]*v,U=l[3*S+1],M=l[3*S+0]*A;c.push(w,U,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,A=v,S=v+e.length,w=v+e.length+1,U=v+1;r.push(A,S,U),r.push(w,U,S)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Xt=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],f=i/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function _(){let v=new C,A=new C,S=0,w=(t-e)/i;for(let U=0;U<=r;U++){let M=[],E=U/r,D=E*(t-e)+e;for(let z=0;z<=s;z++){let G=z/s,P=G*l+a,N=Math.sin(P),O=Math.cos(P);A.x=D*N,A.y=-E*i+f,A.z=D*O,u.push(A.x,A.y,A.z),v.set(N,w,O).normalize(),d.push(v.x,v.y,v.z),p.push(G,1-E),M.push(g++)}x.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let E=x[M][U],D=x[M+1][U],z=x[M+1][U+1],G=x[M][U+1];h.push(E,D,G),h.push(D,z,G),S+=6}c.addGroup(m,S,0),m+=S}function y(v){let A=g,S=new oe,w=new C,U=0,M=v===!0?e:t,E=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,f*E,0),d.push(0,E,0),p.push(.5,.5),g++;let D=g;for(let z=0;z<=s;z++){let P=z/s*l+a,N=Math.cos(P),O=Math.sin(P);w.x=M*O,w.y=f*E,w.z=M*N,u.push(w.x,w.y,w.z),d.push(0,E,0),S.x=N*.5+.5,S.y=O*.5*E+.5,p.push(S.x,S.y),g++}for(let z=0;z<s;z++){let G=A+z,P=D+z;v===!0?h.push(P,P+1,G):h.push(P+1,P,G),U+=3}c.addGroup(m,U,v===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xa=class n extends Xt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ws=class extends Gs{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Gs().fromJSON(s))}return this}},My={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Td(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(i&&(r=Ty(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Fr(r,o,t,a,l,p,0),o}};Ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ju(e),Ku(i,e);let o=e.length;t.forEach(Ju);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ku(i,t[l]);let a=My.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Br=class n extends xt{constructor(e=new Ws([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Oy,y,v=!1,A,S,w,U;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,A=m.computeFrenetFrames(h,!1),S=new C,w=new C,U=new C),d||(f=0,p=0,g=0,x=0);let M=a.extractPoints(c),E=M.shape,D=M.holes;if(!Ar.isClockWise(E)){E=E.reverse();for(let L=0,ce=D.length;L<ce;L++){let K=D[L];Ar.isClockWise(K)&&(D[L]=K.reverse())}}let G=Ar.triangulateShape(E,D),P=E;for(let L=0,ce=D.length;L<ce;L++){let K=D[L];E=E.concat(K)}function N(L,ce,K){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ce,K)}let O=E.length,Y=G.length;function W(L,ce,K){let ae,Z,Ue,de=L.x-ce.x,T=L.y-ce.y,b=K.x-L.x,k=K.y-L.y,te=de*de+T*T,ee=de*k-T*b;if(Math.abs(ee)>Number.EPSILON){let ne=Math.sqrt(te),Re=Math.sqrt(b*b+k*k),ue=ce.x-T/ne,be=ce.y+de/ne,Oe=K.x-k/Re,Xe=K.y+b/Re,ie=((Oe-ue)*k-(Xe-be)*b)/(de*k-T*b);ae=ue+de*ie-L.x,Z=be+T*ie-L.y;let it=ae*ae+Z*Z;if(it<=2)return new oe(ae,Z);Ue=Math.sqrt(it/2)}else{let ne=!1;de>Number.EPSILON?b>Number.EPSILON&&(ne=!0):de<-Number.EPSILON?b<-Number.EPSILON&&(ne=!0):Math.sign(T)===Math.sign(k)&&(ne=!0),ne?(ae=-T,Z=de,Ue=Math.sqrt(te)):(ae=de,Z=T,Ue=Math.sqrt(te/2))}return new oe(ae/Ue,Z/Ue)}let H=[];for(let L=0,ce=P.length,K=ce-1,ae=L+1;L<ce;L++,K++,ae++)K===ce&&(K=0),ae===ce&&(ae=0),H[L]=W(P[L],P[K],P[ae]);let Q=[],j,le=H.concat();for(let L=0,ce=D.length;L<ce;L++){let K=D[L];j=[];for(let ae=0,Z=K.length,Ue=Z-1,de=ae+1;ae<Z;ae++,Ue++,de++)Ue===Z&&(Ue=0),de===Z&&(de=0),j[ae]=W(K[ae],K[Ue],K[de]);Q.push(j),le=le.concat(j)}for(let L=0;L<f;L++){let ce=L/f,K=p*Math.cos(ce*Math.PI/2),ae=g*Math.sin(ce*Math.PI/2)+x;for(let Z=0,Ue=P.length;Z<Ue;Z++){let de=N(P[Z],H[Z],ae);Me(de.x,de.y,-K)}for(let Z=0,Ue=D.length;Z<Ue;Z++){let de=D[Z];j=Q[Z];for(let T=0,b=de.length;T<b;T++){let k=N(de[T],j[T],ae);Me(k.x,k.y,-K)}}}let q=g+x;for(let L=0;L<O;L++){let ce=d?N(E[L],le[L],q):E[L];v?(w.copy(A.normals[0]).multiplyScalar(ce.x),S.copy(A.binormals[0]).multiplyScalar(ce.y),U.copy(y[0]).add(w).add(S),Me(U.x,U.y,U.z)):Me(ce.x,ce.y,0)}for(let L=1;L<=h;L++)for(let ce=0;ce<O;ce++){let K=d?N(E[ce],le[ce],q):E[ce];v?(w.copy(A.normals[L]).multiplyScalar(K.x),S.copy(A.binormals[L]).multiplyScalar(K.y),U.copy(y[L]).add(w).add(S),Me(U.x,U.y,U.z)):Me(K.x,K.y,u/h*L)}for(let L=f-1;L>=0;L--){let ce=L/f,K=p*Math.cos(ce*Math.PI/2),ae=g*Math.sin(ce*Math.PI/2)+x;for(let Z=0,Ue=P.length;Z<Ue;Z++){let de=N(P[Z],H[Z],ae);Me(de.x,de.y,u+K)}for(let Z=0,Ue=D.length;Z<Ue;Z++){let de=D[Z];j=Q[Z];for(let T=0,b=de.length;T<b;T++){let k=N(de[T],j[T],ae);v?Me(k.x,k.y+y[h-1].y,y[h-1].x+K):Me(k.x,k.y,u+K)}}}J(),xe();function J(){let L=s.length/3;if(d){let ce=0,K=O*ce;for(let ae=0;ae<Y;ae++){let Z=G[ae];ze(Z[2]+K,Z[1]+K,Z[0]+K)}ce=h+f*2,K=O*ce;for(let ae=0;ae<Y;ae++){let Z=G[ae];ze(Z[0]+K,Z[1]+K,Z[2]+K)}}else{for(let ce=0;ce<Y;ce++){let K=G[ce];ze(K[2],K[1],K[0])}for(let ce=0;ce<Y;ce++){let K=G[ce];ze(K[0]+O*h,K[1]+O*h,K[2]+O*h)}}i.addGroup(L,s.length/3-L,0)}function xe(){let L=s.length/3,ce=0;Ae(P,ce),ce+=P.length;for(let K=0,ae=D.length;K<ae;K++){let Z=D[K];Ae(Z,ce),ce+=Z.length}i.addGroup(L,s.length/3-L,1)}function Ae(L,ce){let K=L.length;for(;--K>=0;){let ae=K,Z=K-1;Z<0&&(Z=L.length-1);for(let Ue=0,de=h+f*2;Ue<de;Ue++){let T=O*Ue,b=O*(Ue+1),k=ce+ae+T,te=ce+Z+T,ee=ce+Z+b,ne=ce+ae+b;He(k,te,ee,ne)}}}function Me(L,ce,K){l.push(L),l.push(ce),l.push(K)}function ze(L,ce,K){ye(L),ye(ce),ye(K);let ae=s.length/3,Z=_.generateTopUV(i,s,ae-3,ae-2,ae-1);Ve(Z[0]),Ve(Z[1]),Ve(Z[2])}function He(L,ce,K,ae){ye(L),ye(ce),ye(ae),ye(ce),ye(K),ye(ae);let Z=s.length/3,Ue=_.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);Ve(Ue[0]),Ve(Ue[1]),Ve(Ue[3]),Ve(Ue[1]),Ve(Ue[2]),Ve(Ue[3])}function ye(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Ve(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return zy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ga[s.type]().fromJSON(s)),new n(i,e.options)}},Oy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-u),new oe(d,1-g),new oe(x,1-m)]:[new oe(a,1-l),new oe(h,1-u),new oe(p,1-g),new oe(f,1-m)]}};Li=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(S+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],A=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&p.push(y,v,S),(m!==i-1||l<Math.PI)&&p.push(v,A,S)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hr=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,f,_),o.push(f,m,_)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Xs=class n extends xt{constructor(e=new pa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new oe,h=new C,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),_(),m()}function f(y){h=e.getPointAt(y/t,h);let v=o.normals[y],A=o.binormals[y];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,U=Math.sin(w),M=-Math.cos(w);l.x=M*v.x+U*A.x,l.y=M*v.y+U*A.y,l.z=M*v.z+U*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let A=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),w=(s+1)*y+v,U=(s+1)*(y-1)+v;g.push(A,S,U),g.push(S,w,U)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dn=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-i;break;case iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*i-t;break;case iu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,v=p*f-p*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[c+A]+y*o[l+A]+v*o[u+A];return r}},xc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},yc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&By(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ul,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Yo;ns=class extends kn{};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=qo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;_c=class extends kn{};_c.prototype.ValueTypeName="color";vc=class extends kn{};vc.prototype.ValueTypeName="number";Mc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vr=class extends kn{InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.DefaultInterpolation=Yo;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;is=class extends kn{};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=qo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;bc=class extends kn{};bc.prototype.ValueTypeName="vector";Ec=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Hy=new Ec,Sc=class{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";Gr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Wr=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new _t,ju=new C,Qu=new C,_a=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ed=new _t,vr=new C,zl=new C,wc=class extends _a{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),i.position.copy(vr),zl.copy(i.position),zl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zl),i.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),ed.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed)}},Ys=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tc=class extends _a{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dc="\\[\\]\\.:\\/",Vy=new RegExp("["+Dc+"]","g"),Uc="[^"+Dc+"]",Gy="[^"+Dc.replace("\\.","")+"]",Wy=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Xy=/(WCOD+)?/.source.replace("WCOD",Gy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),$y=new RegExp("^"+Wy+Xy+qy+Yy+"$"),Zy=["material","materials","bones","map"],Ac=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let t=$y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ac;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];V2=new Float32Array(1),td=new C,Go=new C,va=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){td.subVectors(e,this.start),Go.subVectors(this.end,this.start);let i=Go.dot(Go),r=Go.dot(td)/i;return t&&(r=Ut(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Ta(n,e,t,i,s){let r=n+e;if(e>0&&r>i){let o=Math.max(0,n-i),a=e-Math.max(0,i-n);return i+s-(s-Math.min(s,o))*Math.exp(-a/s)}return e<0&&r<t?-Ta(-n,-e,-i,-t,s):r}function qr(n,e,t,i=!1){let s=ss(n.value,e,t);i?(n.value=s,n.velocity=0,n.target=null):s!==n.value&&(n.target=s,n.velocity=0)}function Pd(n,e,t,i,s,r=!1){if(r){qr(n,t,i,!0);return}if(e=ss(e,0,.05),n.target!==null){let l=Math.sqrt(120),c=n.value-n.target,h=n.velocity,u=Math.cos(l*e),d=Math.sin(l*e),p=Math.exp(-10*e);n.value=n.target+p*(c*u+(h+10*c)/l*d),n.velocity=p*(h*u-(10*h+220*c)/l*d),Math.abs(n.value-n.target)<5e-5&&Math.abs(n.velocity)<5e-4&&(n.value=n.target,n.velocity=0,n.target=null)}else if(Math.abs(n.velocity)>1e-4){let o=Math.exp(-9*e),a=n.velocity*(1-o)/9;n.value=Ta(n.value,a,t,i,s),n.velocity*=o,(n.value<t||n.value>i)&&(n.target=ss(n.value,t,i),n.velocity*=.35)}}function Id(n,e,{reduced:t=()=>!1}={}){let i=n.position.clone().set(0,0,0),s=n.position.clone(),r=Cd(0),o=Cd(1.3),a=!1,l=1,c=null;function h(){s.copy(n.position).sub(i),l=Math.max(1,s.length()),r.value=Math.atan2(s.x,s.z),o.value=Math.acos(ss(s.y/l,-1,1)),r.velocity=o.velocity=0,r.target=o.target=null}function u(){let y=Math.sin(o.value);n.position.set(l*y*Math.sin(r.value),l*Math.cos(o.value),l*y*Math.cos(r.value)).add(i),n.lookAt(i)}function d(y=!1,v=null){if(!c||v&&v.pointerId!==c.id)return;let A=c.id;(y||v&&v.timeStamp-c.at>80)&&(r.velocity=o.velocity=0),c=null,qr(r,_.minAzimuthAngle,_.maxAzimuthAngle,t()),qr(o,_.minPolarAngle,_.maxPolarAngle,t()),e.hasPointerCapture(A)&&e.releasePointerCapture(A),e.style.cursor=a?"grab":"default"}function p(y){!a||c||y.isPrimary===!1||y.pointerType==="mouse"&&y.button!==0||(h(),c={id:y.pointerId,x:y.clientX,y:y.clientY,at:y.timeStamp},e.setPointerCapture(y.pointerId),e.style.cursor="grabbing",y.preventDefault())}function g(y){if(!c||y.pointerId!==c.id)return;let v=ss((y.timeStamp-c.at)/1e3,.008,.06),A=2*Math.PI/Math.max(1,e.clientHeight)*_.rotateSpeed,S=r.value,w=o.value;r.value=Ta(S,-(y.clientX-c.x)*A,_.minAzimuthAngle,_.maxAzimuthAngle,.16),o.value=Ta(w,-(y.clientY-c.y)*A,_.minPolarAngle,_.maxPolarAngle,.075),r.velocity=ss(r.velocity*.5+(r.value-S)/v*.5,-2,2),o.velocity=ss(o.velocity*.5+(o.value-w)/v*.5,-2,2),c.x=y.clientX,c.y=y.clientY,c.at=y.timeStamp,u(),y.preventDefault()}let x=y=>d(!1,y),f=y=>d(!0,y),m=()=>{e.ownerDocument.hidden&&(d(!0),qr(r,_.minAzimuthAngle,_.maxAzimuthAngle,!0),qr(o,_.minPolarAngle,_.maxPolarAngle,!0))},_={target:i,minAzimuthAngle:-.6,maxAzimuthAngle:.6,minPolarAngle:.85,maxPolarAngle:1.48,rotateSpeed:.72,get enabled(){return a},set enabled(y){a=!!y,a||d(!0),h()},get dragging(){return c!==null},sync:h,update(y=1/60){if(!a){h();return}c||(Pd(r,y,_.minAzimuthAngle,_.maxAzimuthAngle,.16,t()),Pd(o,y,_.minPolarAngle,_.maxPolarAngle,.075,t())),u()},dispose(){d(!0),e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",g),e.removeEventListener("pointerup",x),e.removeEventListener("pointercancel",f),e.removeEventListener("lostpointercapture",f),e.ownerDocument.removeEventListener("visibilitychange",m)}};return e.addEventListener("pointerdown",p),e.addEventListener("pointermove",g),e.addEventListener("pointerup",x),e.addEventListener("pointercancel",f),e.addEventListener("lostpointercapture",f),e.ownerDocument.addEventListener("visibilitychange",m),h(),_}var ss,Cd,Ld,kc=jt(()=>{ss=(n,e,t)=>Math.max(e,Math.min(t,n));Cd=n=>({value:n,velocity:0,target:null});Ld=(n,e,t=15,i=7)=>n<=0?0:e/t*Math.exp(-i*n)*Math.sin(t*n)});function Jy(n){let e=co[n],t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.fillStyle=e.paper,i.fillRect(0,0,1024,1024);let s=73,r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<11e3;a++)i.fillStyle=a%2?"#fff8e813":"#442a160a",i.fillRect(r()*1024,r()*1024,1+r()*3,1);if(n==="newspaper"){i.fillStyle="#57584d99";for(let a=0;a<3;a++)for(let l=0;l<40;l++){let c=30+a*330,h=24+l*24,u=c;for(;u<c+285;){let d=8+r()*30;i.fillRect(u,h,Math.min(d,c+285-u),7.5),u+=d+4}l%19===0&&i.fillRect(c,h-9,275,5)}}let o=new es(t);return o.colorSpace=Ct,o}function Ky(n,e,{start:t,end:i,topLeft:s,topRight:r,back:o=!1,phase:a=0},l=()=>0){let u=[],d=[],p=[],g=[];for(let f=0;f<=36;f++)for(let m=0;m<=72;m++){let _=m/72,y=f/36,v=t+(i-t)*_,A=Xr.smoothstep(y,.18,.9),S=.13*Math.sin(2*v+.6)-.13*Math.exp(-Math.pow((v-.35)/.45,2)),w=Math.pow(y,10),U=Math.pow(Math.abs(2*_-1),6),M=e*(o?.86+.15*Math.sin(Math.PI*_):Xr.lerp(s,r,_)+.045*Math.sin(Math.PI*_)),E=y<=.16?e*y:e*.16+(M-e*.16)*(y-.16)/.84,D=E/e,z=n*(.12+.88*Math.pow(D,.94))*(1+S*Xr.smoothstep(D,.16,.9)+(.1*w+.06*U*Math.pow(y,5))*A),G=E-e*.045*w*(.65+.35*Math.sin(v+a)),P=Math.max(z,l(G)+n*.06*A*(1+Math.sin(v*2+.6)));u.push(Math.sin(v)*P,G,Math.cos(v)*P),d.push(_,y);let N=1-.12*A*Math.exp(-Math.pow((v-.35)/.3,2));if(p.push(N,N,N),f<36&&m<72){let O=f*73+m,Y=O+72+1;g.push(O,O+1,Y,O+1,Y+1,Y)}}let x=new xt;return x.setAttribute("position",new je(u,3)),x.setAttribute("uv",new je(d,2)),x.setAttribute("color",new je(p,3)),x.setIndex(g),x.computeVertexNormals(),x}function Aa(n,e,t){let i=new fi(n.map(a=>new C(...a))),s=[],r=[];for(let a=0;a<=36;a++){let l=a/36,c=i.getPoint(l),h=i.getTangent(l),u=new C(-h.y,h.x,0).normalize().multiplyScalar(e/2);if(s.push(c.x+u.x,c.y+u.y,c.z,c.x-u.x,c.y-u.y,c.z),a<36){let d=a*2;r.push(d,d+1,d+2,d+1,d+3,d+2)}}let o=new xt;return o.setAttribute("position",new je(s,3)),o.setIndex(r),o.computeVertexNormals(),new Te(o,t)}function Dd(n,{radius:e=55,height:t=120,clearance:i=()=>0}={}){let s=ho(n),r=co[s],o=new nt,a=Jy(s),l=new dn({map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:.18,roughness:.98,envMapIntensity:.7,side:$n,flatShading:!1,vertexColors:!0}),c=new dn({map:s==="newspaper"?a:null,color:s==="newspaper"?"#ffffff":r.inside,emissiveMap:s==="newspaper"?a:null,emissive:s==="newspaper"?"#ffffff":r.inside,emissiveIntensity:.16,roughness:1,envMapIntensity:.6,side:Ot,flatShading:!1,vertexColors:!0}),h=[{start:.43*Math.PI,end:1.57*Math.PI,back:!0,scale:1},{start:-.64*Math.PI,end:.15*Math.PI,topLeft:1.02,topRight:.25,scale:1.035,phase:.4},{start:-.25*Math.PI,end:.65*Math.PI,topLeft:.25,topRight:1.02,scale:1.13,phase:1.4}];for(let _ of h){let y=Ky(e*_.scale,t,_,i);o.add(new Te(y,l),new Te(y,c))}let u=new dn({color:r.ribbon,roughness:.7,envMapIntensity:.45,side:tn}),d=t*.16,p=Math.max(e*.3,i(d)+1),g=new Te(new Xt(p,p,3.4,64,1,!0),u);g.position.y=d,o.add(g);let x=new nt;x.position.set(0,d,p+1.8);let f=Math.max(.65,Math.min(1.1,e/55));x.scale.setScalar(f),x.add(Aa([[0,0,0],[-8,10,3],[-17,10,2],[-15,1,1],[-7,-1,2],[0,0,0]],2.6,u)),x.add(Aa([[0,0,0],[9,9,2],[18,7,3],[14,-1,1],[6,-1,2],[0,0,0]],2.6,u)),x.add(Aa([[0,-1,0],[-3,-9,3],[-8,-20,2]],3.1,u),Aa([[1,-1,0],[6,-9,4],[8,-17,2]],3.1,u));let m=new Te(new Li(2.5,12,8),u);return m.scale.set(1.15,.8,.7),x.add(m),o.add(x),o}var Ud=jt(()=>{Ii();el()});function Nd(n,e,t=3){let s=new Float64Array(Math.ceil(e/2)+3);for(let r=0;r<n.length;r+=9){let o=1/0,a=-1/0,l=0;for(let c=0;c<9;c+=3)o=Math.min(o,n[r+c+1]),a=Math.max(a,n[r+c+1]),l=Math.max(l,Math.hypot(n[r+c],n[r+c+2]));if(!(o>e+4||a<0))for(let c=Math.max(0,Math.floor((o-4)/2));c<=Math.min(s.length-1,Math.ceil((a+4)/2));c++)s[c]=Math.max(s[c],l)}for(let r=1;r<s.length;r++)s[r]=Math.max(s[r],s[r-1]-2);for(let r=s.length-2;r>=0;r--)s[r]=Math.max(s[r],s[r+1]-2);return r=>{let o=Math.max(0,Math.min(s.length-1.001,r/2)),a=Math.floor(o);return s[a]*(1-(o-a))+s[a+1]*(o-a)+t}}var kd=jt(()=>{});function Js(n){let e=new Sn;return e.color.setScalar(n),e}var Ra,Fd=jt(()=>{Ii();Ra=class extends Qi{constructor(e=null){super();let t=new ui;t.deleteAttribute("uv");let i=new dn({side:Ot}),s=new dn,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new Ys(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Te(t,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Te(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Te(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Te(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Te(t,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Te(t,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new Te(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new Te(t,Js(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Te(t,Js(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let f=new Te(t,Js(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Te(t,Js(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Te(t,Js(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new Te(t,Js(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function zd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Od(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=Od(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Od(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;let l=new zt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var Bd=jt(()=>{Ii()});var Hd=jt(()=>{});var Pa,jy,Qy,Vd,Fc,Gd,Ca,La,Fn,Yr,Oc,Ia,Wd=jt(()=>{Ii();Pa=0,jy=1,Qy=new C,Vd=new va,Fc=new yn,Gd=new C,Ca=new ai,La=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Ia,this.unassigned=new Ia,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.vertices.push(new Oc(e[t]));this.compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(i){let s=i.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){let l=new C;l.fromBufferAttribute(r,o).applyMatrix4(i.matrixWorld),t.push(l)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let i=0,s=t.length;i<s;i++)if(t[i].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let i=this.faces,s=-1/0,r=1/0;for(let o=0,a=i.length;o<a;o++){let l=i[o],c=l.distanceToPoint(e.origin),h=l.normal.dot(e.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?e.at(s,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Qy)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,i=e.outside;for(;i.next!==null&&i.next.face===e;)i=i.next;return this.assigned.removeSubList(t,i),t.prev=i.next=null,e.outside=null,t}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i!==void 0)if(t===void 0)this.unassigned.appendChain(i);else{let s=i;do{let r=s.next;t.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,t):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let i=t.next,s=this.tolerance,r=null;for(let o=0;o<e.length;o++){let a=e[o];if(a.mark===Pa){let l=a.distanceToPoint(t.point);if(l>s&&(s=l,r=a),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(t,r),t=i}while(t!==null)}return this}computeExtremes(){let e=new C,t=new C,i=[],s=[];for(let r=0;r<3;r++)i[r]=s[r]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let a=this.vertices[r],l=a.point;for(let c=0;c<3;c++)l.getComponent(c)<e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),i[c]=a);for(let c=0;c<3;c++)l.getComponent(c)>t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),s[c]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:i,max:s}}computeInitialHull(){let e=this.vertices,t=this.computeExtremes(),i=t.min,s=t.max,r=0,o=0;for(let d=0;d<3;d++){let p=s[d].point.getComponent(d)-i[d].point.getComponent(d);p>r&&(r=p,o=d)}let a=i[o],l=s[o],c,h;r=0,Vd.set(a.point,l.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==a&&g!==l){Vd.closestPointToPoint(g.point,!0,Gd);let x=Gd.distanceToSquared(g.point);x>r&&(r=x,c=g)}}r=-1,Fc.setFromCoplanarPoints(a.point,l.point,c.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==a&&g!==l&&g!==c){let x=Math.abs(Fc.distanceToPoint(g.point));x>r&&(r=x,h=g)}}let u=[];if(Fc.distanceToPoint(h.point)<0){u.push(Fn.create(a,l,c),Fn.create(h,l,a),Fn.create(h,c,l),Fn.create(h,a,c));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge(p)),u[d+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(Fn.create(a,c,l),Fn.create(h,a,l),Fn.create(h,l,c),Fn.create(h,c,a));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge((3-d)%3)),u[d+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let d=0;d<4;d++)this.faces.push(u[d]);for(let d=0,p=e.length;d<p;d++){let g=e[d];if(g!==a&&g!==l&&g!==c&&g!==h){r=this.tolerance;let x=null;for(let f=0;f<4;f++){let m=this.faces[f].distanceToPoint(g.point);m>r&&(r=m,x=this.faces[f])}x!==null&&this.addVertexToFace(g,x)}}return this}reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let i=this.faces[t];i.mark===Pa&&e.push(i)}return this.faces=e,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,i=this.assigned.first().face,s=i.outside;do{let r=i.distanceToPoint(s.point);r>t&&(t=r,e=s),s=s.next}while(s!==null&&s.face===i);return e}}computeHorizon(e,t,i,s){this.deleteFaceVertices(i),i.mark=jy;let r;t===null?r=t=i.getEdge(0):r=t.next;do{let o=r.twin,a=o.face;a.mark===Pa&&(a.distanceToPoint(e)>this.tolerance?this.computeHorizon(e,o,a,s):s.push(r)),r=r.next}while(r!==t);return this}addAdjoiningFace(e,t){let i=Fn.create(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setTwin(t.twin),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i=null,s=null;for(let r=0;r<t.length;r++){let o=t[r],a=this.addAdjoiningFace(e,o);i===null?i=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return i.next.setTwin(s),this}addVertexToHull(e){let t=[];return this.unassigned.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let e;for(this.computeInitialHull();(e=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(e);return this.reindexFaces(),this.cleanup(),this}},Fn=class n{constructor(){this.normal=new C,this.midpoint=new C,this.area=0,this.constant=0,this.outside=null,this.mark=Pa,this.edge=null}static create(e,t,i){let s=new n,r=new Yr(e,s),o=new Yr(t,s),a=new Yr(i,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),i=this.edge.next.head();return Ca.set(e.point,t.point,i.point),Ca.getNormal(this.normal),Ca.getMidpoint(this.midpoint),this.area=Ca.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Yr=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},Oc=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Ia=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}}});var Da,Xd=jt(()=>{Ii();Wd();Da=class extends xt{constructor(e=[]){super();let t=[],i=[],r=new La().setFromPoints(e).faces;for(let o=0;o<r.length;o++){let a=r[o],l=a.edge;do{let c=l.head().point;t.push(c.x,c.y,c.z),i.push(a.normal.x,a.normal.y,a.normal.z),l=l.next}while(l!==a.edge)}this.setAttribute("position",new je(t,3)),this.setAttribute("normal",new je(i,3))}}});var qd=jt(()=>{});function Nt(n,e=.52){let t=n+e;return zc.has(t)||zc.set(t,new ya({color:n,roughness:e,clearcoat:.16,clearcoatRoughness:.5,envMapIntensity:.72,emissive:n,emissiveIntensity:.08,side:tn})),zc.get(t)}function Bc(n,e){let t=JSON.stringify([n,e]);if(nn.has(t))return nn.get(t);let i=26,s=12,r=[],o=[];for(let u of[!1,!0])for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=d/i,x=p/s*2-1,f=Bi(n,g,x,u);e!==void 0&&(f[2]=u?e:e+n.thick+Qa(n,g)*x*x*Bi(n,g,1)[1]+n.curl*n.len*g*g),r.push(...f)}let a=(i+1)*(s+1),l=(u,d,p)=>u*(s+1)+d+(p?a:0),c=(u,d,p,g)=>o.push(u,d,p,u,p,g);for(let u=0;u<i;u++)for(let d=0;d<s;d++)c(l(u,d),l(u+1,d),l(u+1,d+1),l(u,d+1)),c(l(u,d,1),l(u,d+1,1),l(u+1,d+1,1),l(u+1,d,1));for(let u=0;u<i;u++)c(l(u,0),l(u,0,1),l(u+1,0,1),l(u+1,0)),c(l(u,s),l(u+1,s),l(u+1,s,1),l(u,s,1));for(let u=0;u<s;u++)c(l(0,u),l(0,u+1),l(0,u+1,1),l(0,u,1)),c(l(i,u),l(i,u,1),l(i,u+1,1),l(i,u+1));let h=new xt;return h.setAttribute("position",new je(r,3)),h.setIndex(o),h.computeVertexNormals(),nn.set(t,h),h}function n2({d:n,h:e,ring:t}=oo({}),i=mn.yellow){let s=new nt,r=Nt(i),o=cr.foot,a=n/cr.diameter,l=nn.get("daisy-dome")||new Li(1,32,16,0,pi,0,Math.PI/2).rotateX(Math.PI/2);nn.set("daisy-dome",l);let c=Rt(new Te(l,r));c.scale.set(n/2,n/2,e),c.position.z=o,s.add(c);let h=nn.get("daisy-foot")||new Xt(1,1,1,48).rotateX(Math.PI/2);nn.set("daisy-foot",h);let u=Rt(new Te(h,r));u.scale.set(n/2+t,n/2+t,o),u.position.z=o/2,s.add(u);let d=nn.get("daisy-nub")||new Xt(.65,.95,1,10).rotateX(Math.PI/2);nn.set("daisy-nub",d);for(let[g,x]of[[0,1],[2.6,6],[5.1,11],[7.2,15]]){let f=g*a,m=Math.max(1,Math.round(x*a));for(let _=0;_<m;_++){let y=un(_*360/m+f*9),v=Rt(new Te(d,r)),A=e*Math.sqrt(Math.max(0,1-(f/(n/2))**2))+.6;v.scale.z=A,v.position.set(f*Math.cos(y),f*Math.sin(y),o+A/2),s.add(v)}}let p=nn.get("stamen")||new Xt(.45,.75,2.2,10).rotateX(Math.PI/2);if(nn.set("stamen",p),t)for(let g=0;g<18;g++){let x=un(g*20),f=Rt(new Te(p,r));f.position.set((n/2+t/2)*Math.cos(x),(n/2+t/2)*Math.sin(x),o+1.1),s.add(f)}return s}function i2(n){let e=new nt;for(let t of ao(n)){if(t.piece==="center"){let s=oo(t),r=n2(s,mn[t.color]);r.position.z=t.z,e.add(Tn(r,{name:`${Yd(n.species)} center`,detail:`${s.d} mm across, ${t.color}`}))}if(!t.tiers)continue;let i=new nt;if(i.position.z=t.z,i.scale.setScalar(t.scale),t.core){let s=[[0,0],...t.core,[0,t.core.at(-1)[1]]],r=Rt(new Te(new kr(s.map(([o,a])=>new oe(o,a)),48).rotateX(Math.PI/2),Nt(mn[t.color]||Ks)));r.userData.disposable=!0,i.add(r)}for(let s of t.tiers)for(let r=0;r<s.n;r++){let o=new nt;o.rotation.z=r/s.n*pi+un(s.phase);let a=Rt(new Te(Bc(s.petal,s.flat?-s.h:void 0),Nt(mn[t.color]||Ks)));a.position.set(s.r,0,s.h),a.rotation.y=-un(s.tilt),a.userData.petal=t.role==="bloom",o.add(a),i.add(o)}e.add(Tn(i,t.role==="sepals"?{name:"Sepal star",detail:`${t.tiers.reduce((s,r)=>s+r.n,0)} points, ${t.color}`}:{name:`${Yd(n.species)} head`,detail:`${n.mm} mm ${n.stage==="bud"?"bud":n.stage==="half"?"half-open bloom":"open bloom"}, ${n.color}`}))}return e}function o2(){let n=[];for(let[s,r,o]of[[4,2,2],[22,15,6.3],[46,.6,.6]])for(let a=0;a<48;a++)n.push([s+r*Math.cos(a*pi/48),o*Math.sin(a*pi/48)]);n.sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let e=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),t=s=>{let r=[];for(let o of s){for(;r.length>1&&e(r.at(-2),r.at(-1),o)<=0;)r.pop();r.push(o)}return r.slice(0,-1)},i=new Ws(t(n).concat(t([...n].reverse())).map(([s,r])=>new oe(s,r)));return new Br(i,{depth:rt,bevelEnabled:!1})}function c2(n){let e=`connector|${n}`;if(nn.has(e))return nn.get(e);let t=Kn(n).x,i=un(n),s=Se.collarD/2,r=[];for(let[c,h]of[[-t,Se.inputTop],[0,Se.printTop]])for(let u of[0,h])for(let d=0;d<24;d++)r.push([c+s*Math.cos(d*pi/24),s*Math.sin(d*pi/24),u]);let o=c=>(c[0]+t)*Math.sin(i)+(c[2]-Se.mouthZ)*Math.cos(i)-.01,a=r.filter(c=>o(c)>=0);for(let c=0;c<r.length;c++)for(let h=c+1;h<r.length;h++){let u=r[c],d=r[h],p=o(u),g=o(d);p*g<0&&a.push(u.map((x,f)=>x+(d[f]-x)*p/(p-g)))}let l=new Da(a.map(c=>new C(...as(c,n))));return nn.set(e,l),l}function Jd(n,e,t){let i=new C(n.dir.x,n.dir.y,n.dir.z),s=new C(n.out.x,n.out.y,n.out.z),r=new hn().setFromRotationMatrix(new _t().makeBasis(s,i.clone().cross(s),i)),o=un(n.bend+(n.kink||0)),a=r.clone().multiply(new hn().setFromAxisAngle(new C(0,1,0),o)),l=new nt;if(l.position.set(n.socket.x,n.socket.y,n.socket.z),l.quaternion.copy(r),n.loose){if(n.slim){let f=0,m=l,_=0,y=0,v=Se.collarD/2;for(let A of ro(n)){if(A.piece==="stem"){let S=A.length,w=Se.shaftD/2,U=[[0,0],[v,0],[v,Se.socketH],[w,Se.socketH+Se.shoulder],[w,S-Se.topH-Se.shoulder],[v,S-Se.topH],[v,S],[0,S]],M=new kr(U.map(([D,z])=>new oe(D,z)),24).rotateX(Math.PI/2),E=Rt(new Te(M,Nt(Jn,.5)));E.position.z=A.start-_,E.userData.disposable=!0,m.add(Tn(E,{name:y++?"Stem extension":"Bottom stem",detail:`${Math.round(S)} mm, green`}))}else if(A.piece==="leaf"){let S=new nt;S.position.z=A.start-_,S.rotation.z=un(n.collarLeaf);for(let w of[a2,l2])S.add(Rt(new Te(w,Nt(Ks))));m.add(Tn(S,{name:"Leaf ring",detail:"clips round the stem, green"}))}else if(A.piece==="bend"){let S=un(A.angle),w=ct.arc/S,U=new fi(Array.from({length:13},(z,G)=>{let P=S*G/12;return new C(w*(1-Math.cos(P)),0,A.start-_+ct.straight+w*Math.sin(P))})),M=new Xt(v,v,ct.straight,20).rotateX(Math.PI/2).translate(0,0,A.start-_+ct.straight/2),E=Tn(new nt,{name:"Bent stem piece",detail:`${A.angle}\xB0 bend, green`});for(let z of[M,new Xs(U,16,v,16)]){let G=Rt(new Te(z,Nt(Jn,.5)));G.userData.disposable=!0,E.add(G)}m.add(E);let D=new nt;D.position.set(w*(1-Math.cos(S)),0,A.start-_+ct.straight+w*Math.sin(S)),D.rotation.y=S,m.add(D),m=D,_=A.end}f=A.end}if(n.bend){let A=Rt(new Te(c2(n.bend),Nt(Jn,.5)));A.position.z=f-_,m.add(Tn(A,{name:"Angled connector",detail:`${n.bend}\xB0 turn, green`}))}}else{let f=new Xt(ot.stemD/2,ot.stemD/2,n.length,20).rotateX(Math.PI/2).translate(0,0,n.length/2),m=Rt(new Te(f,Nt(Jn,.5)));m.userData.disposable=!0,l.add(Tn(m,{name:"Stem",detail:`${Math.round(n.length)} mm, green`}))}return{stem:l,turn:a}}l.add(Rt(new Te(r2,Nt(e2,.8))));let c=(f,m,_=1)=>{let y=Rt(new Te(s2,Nt(Jn,.5)));y.position.z=m,y.scale.z=_,f.add(y)},h=ot.boss;if(c(l,h),h+=ot.segment,e){let f=Rt(new Te($d,Nt(t%2?Ks:"#327f53")));f.position.z=h+rt,f.rotation.z=un((n.leafTurn||[0,0])[0]),l.add(f),h+=rt}let u=o?20/o:0,d=[];for(let f=0;f<=8;f++)d.push(o?new C(u-u*Math.cos(o*f/8),0,h+10+u*Math.sin(o*f/8)):new C(0,0,h+10+20*f/8));d.unshift(new C(0,0,h));let p=Rt(new Te(new Xs(new fi(d),16,ot.stemD/2,20),Nt(Jn,.5)));p.userData.disposable=!0,l.add(p);let g=new nt;g.position.copy(d[d.length-1]),g.rotation.y=o;let x=0;if(e&&n.segments>=4){let f=Rt(new Te($d,Nt(t%2?"#327f53":Ks)));f.position.z=rt,f.rotation.z=Math.PI/2+un((n.leafTurn||[0,0])[1]),g.add(f),x=rt}for(let f of dh(n.segments,n.bend,e)){let m=Math.max(f.start,2),_=f.start+f.units;_>m&&c(g,x+(m-2)*ot.segment,_-m)}return l.add(g),{stem:l,turn:a}}function Kd(n,e,t,i){let s=new nt,r=new C(n.out.x,n.out.y,n.out.z),o=new C(n.dir.x,n.dir.y,n.dir.z);s.position.set(n.socket.x,n.socket.y,n.socket.z),s.quaternion.setFromRotationMatrix(new _t().makeBasis(r,o.clone().cross(r),o)),n.loose||s.add(Rt(new Te(h2,Nt(Jn,.5))));let a=un(n.bend),l=a?n.len/a:0,c=n.loose?0:jn.foot,h=f=>a?new C(l-l*Math.cos(a*f/n.len),0,c+l*Math.sin(a*f/n.len)):new C(0,0,c+f),u=f=>new C(Math.cos(a*f/n.len),0,-Math.sin(a*f/n.len)),d=f=>new C(Math.sin(a*f/n.len),0,Math.cos(a*f/n.len)),p=e==="lavender"?s:Tn(new nt);p!==s?s.add(p):Tn(s,{name:"Lavender stem",detail:`${Math.round(n.len)} mm, prints flat`});let g=(f,m)=>{let _=Rt(new Te(new Xs(new fi(f),24,m,8),Nt(Jn,.5)));_.userData.disposable=!0,p.add(_)};g(Array.from({length:13},(f,m)=>h(n.len*m/12)),1.9);let x=(f,m,_,y,v)=>{let A=Rt(new Te(t2,Nt(v)));A.position.copy(f),A.scale.set(m,_,y),p.add(A)};if(e==="lavender"){let f=pn.thick+pn.sink,m=nn.get("lavender-dome")||new Li(1,20,8,0,pi,0,Math.acos(pn.sink/f)).rotateX(Math.PI);nn.set("lavender-dome",m);for(let _ of Ja(n.len)){let y=Rt(new Te(m,Nt(t,.6)));y.scale.set(_.rx,f,_.ry),y.position.copy(h(_.s)).addScaledVector(u(_.s),_.x),y.position.y=pn.sink,y.rotation.y=a*_.s/n.len-un(_.angle),p.add(y)}}else{let f=d(n.len),m=u(n.len),_=h(n.len).addScaledVector(f,Et.hubH-Et.socket),y=Rt(new Te(u2,Nt(Jn,.5)));y.position.copy(_).addScaledVector(f,-Et.hubH/2),y.quaternion.setFromUnitVectors(new C(0,1,0),f),s.add(Tn(y));for(let v=0;v<Et.fins;v++){p=Tn(new nt),s.add(p);let A=m.clone().applyAxisAngle(f,2*Math.PI*v/Et.fins),S=_.clone().addScaledVector(A,Et.root);for(let[w,U]of Et.twigs){let M=un(w),E=f.clone().multiplyScalar(Math.cos(M)).addScaledVector(A,Math.sin(M)),D=A.clone().multiplyScalar(Math.cos(M)).addScaledVector(f,-Math.sin(M)),z=S.clone().addScaledVector(E,U);g([S,z],1.1);for(let[G,P]of Et.florets)x(z.clone().addScaledVector(D,G).addScaledVector(E,P),Et.floret,Et.floret,Et.floret,t)}}}return s}function jd(n,e){if(n.thin)return Kd(n,"sprig",mn.white,e);let t=new nt,{stem:i,turn:s}=Jd(n,!1,e);t.add(i);let r=new nt;if(r.position.set(n.x,n.y,n.z),r.quaternion.copy(s),n.slim){let o=Rt(new Te(new Xt(4,4,Se.foliageHubH,20).rotateX(Math.PI/2).translate(0,0,Se.foliageHubH/2),Nt(Jn)));o.userData.disposable=!0,r.add(o)}for(let[o,a,l,c]of n.foliageLeaves||(n.slim?Se.foliageLeaves:hr.foliage.leaves)){let h=new nt;h.position.z=6,h.rotation.set(0,0,un(c));let u=Rt(new Te(Bc({len:o,width:a,cup:.15,pointed:!0,thick:1.8}),Nt(e%2?Ks:"#327f53")));u.rotation.y=-un(90-l),h.add(u),r.add(h)}return t.add(Tn(r)),t}function Qd(n,e,t){let i=new nt;i.userData.fid=n.id;let s=new C(e.x,e.y,e.z);if(e.thin)i.add(Kd(e,"lavender",mn[n.color],t));else{let{stem:r,turn:o}=Jd(e,$t[n.species].leaves,t);i.add(r);let a=i2(n);a.position.copy(s),a.quaternion.copy(o),a.userData.rest=a.quaternion.clone(),a.userData.base=s.clone(),i.add(a),i.userData.head=a}if(i.userData.anchor=s,e.thin){i.updateMatrixWorld(!0);let r=new Un().setFromObject(i),o=r.getCenter(new C);i.userData.anchor=new C(o.x,o.y,r.min.z+.85*(r.max.z-r.min.z))}return i}var Tn,Yd,pi,un,w_,Jn,Ks,e2,zc,nn,t2,Rt,s2,r2,$d,a2,Zd,l2,h2,u2,ef=jt(()=>{Hd();Ii();Xd();dr();qd();Tn=(n,e)=>(n.userData.printed=!0,e&&(n.userData.part=e),n),Yd=n=>n[0].toUpperCase()+n.slice(1),pi=Math.PI*2,un=n=>n*Math.PI/180,w_=matchMedia("(prefers-reduced-motion: reduce)").matches,Jn="#245b3d",Ks="#246c46",e2="#17352a",zc=new Map;nn=new Map;t2=new Li(1,28,20),Rt=n=>(n.castShadow=!0,n.receiveShadow=!0,n);s2=new Xt(ot.stemD/2,ot.stemD/2,ot.segment-.6,20).rotateX(Math.PI/2).translate(0,0,ot.segment/2),r2=new Xt(ot.stemD/2,ot.stemD/2,ot.boss,20).rotateX(Math.PI/2).translate(0,0,ot.boss/2),$d=Bc({len:44,width:15,cup:.12,pointed:!0,thick:rt});a2=o2(),Zd=new Ws().absarc(0,0,5.5,0,pi,!1);Zd.holes.push(new Gs().absarc(0,0,2.7,0,pi,!0));l2=new Br(Zd,{depth:rt,bevelEnabled:!1});h2=new Xt(5,5,jn.foot,20).rotateX(Math.PI/2).translate(0,0,jn.foot/2),u2=new Xt(Et.hubD/2,Et.hubD/2,Et.hubH,24)});function er(n){if(n>=mi)return{x:0,y:68,z:0,rx:1.12,ry:-.08,rz:-.025,turn:1,light:0,gather:1,press:0};let e=js(n/Hc),t=1-e,i=Vt((e-.17)/.67),s=u=>t*t*t*An[0][u]+3*t*t*e*An[1][u]+3*t*e*e*An[2][u]+e*e*e*An[3][u],r=u=>3*t*t*(An[1][u]-An[0][u])+6*t*e*(An[2][u]-An[1][u])+3*e*e*(An[3][u]-An[2][u]),o=Math.max(0,n-Hc),a=1-Vt((o-.5)/.25),l=u=>Ld(o,3*(An[3][u]-An[2][u])/Hc)*a,c=Math.sin(o*15)*Math.exp(-o*7)*a,h=Math.atan2(r(0),Math.abs(r(2))+400)*.65*Math.sin(Math.PI*e);return{x:s(0)+l(0),y:s(1)+l(1),z:s(2)+l(2),rx:1.12-1.085*(1-i)-.08*c,ry:-.08+Math.sin(e*Math.PI*2)*.25*(1-e),rz:-.025+h+.035*c,turn:i,light:1-Vt((e-.48)/.42),gather:Vt((e-.46)/.43),press:.065*Math.max(0,c)}}function Vc(n,e=0,t=!1){let i=Vt(e);return{cover:Qs-.38*i-(t?0:.012*(1+Math.sin(n*1.5))),light:1+.7*i}}function Gc(n,e=Qs,t=68){let i=Vt(n/1.05),s=Vt((n-.08)/1.22);return{flat:i,hinge:s,y:t+(-40-t)*i,rx:1.12*(1-i),cover:e+(-Math.PI-e)*s,reveal:Vt((n-.95)/1.9),note:Vt((n-2.25)/.9)}}function Wc(n,e,t){let i=.96+(t<2?0:e*.61803398875%1*.55),s=js((n-i)/1.45),r=s<.8?1.055*tf(s/.8):1+.055*(1-Vt((s-.8)/.2));return{scale:Math.max(.001,r),lift:s===1?0:-65*(1-tf(s)),visible:s>0,settled:s===1}}function sf(n){let e=(n+.2)%5.8;return e<1.1?Math.sin(e*25)*Math.sin(Math.PI*e/1.1)*Math.exp(-e*2)*.024:0}var js,Vt,tf,mi,Hc,Ua,Qs,An,nf,rf=jt(()=>{kc();js=n=>Math.max(0,Math.min(1,n)),Vt=n=>(n=js(n),n*n*(3-2*n)),tf=n=>1-(1-js(n))**3,mi=3.2,Hc=2.45,Ua=3.8,Qs=-.14,An=[[180,210,-6500],[-850,300,-3500],[170,205,-140],[0,68,0]];nf=(n,e=!1)=>e?0:3.2*Math.sin(n*Math.PI*2/5.4)*Vt(n/.6)});var lf={};pf(lf,{createGiftScene:()=>f2});function Yc(n,e=1024,t=720){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let s=new es(i);return s.colorSpace=Ct,s}function d2(n,e,t,i,s,r,o=12){let a=[],l="";for(let c of e.split(`
`)){for(let h of c.split(/\s+/)){let u=l?`${l} ${h}`:h;n.measureText(u).width>s&&l?(a.push(l),l=h):l=u}a.push(l),l=""}a.slice(0,o).forEach((c,h)=>n.fillText(c,t,i+h*r))}function Xc(n,e=!1,t=!1){return Yc((i,s,r)=>{i.fillStyle=e?"#f4e6d4":"#ecddc8",i.fillRect(0,0,s,r);let o=41;for(let a=0;a<12e3;a++){o=o*16807%2147483647;let l=o%s;o=o*16807%2147483647,i.fillStyle=a%2?"#6c48290a":"#ffffff22",i.fillRect(l,o%r,1,1)}if(i.strokeStyle="#b694623e",i.lineWidth=1.6,i.strokeRect(37,36,s-74,r-72),i.textAlign="center",i.fillStyle="#806540",t){for(let a=0;a<3;a++)i.beginPath(),i.ellipse(s/2,r/2,178+a*8,178+a*8,0,0,qc),i.strokeStyle=a===1?"#ba925755":"#ba925725",i.stroke();return}if(e){i.fillStyle="#876658",i.font="17px Figtree, sans-serif",i.fillText(n.to?`FOR ${n.to.toUpperCase()}`:"",s/2,125),i.font='36px "Cormorant Garamond", Georgia, serif',d2(i,n.message,s/2,230,s-190,46,7),i.font='italic 29px "Cormorant Garamond", Georgia, serif',i.fillText(n.from?`\u2014 ${n.from}`:"",s/2,r-103);return}i.strokeStyle="#a58451",i.lineWidth=2.4,i.beginPath(),i.moveTo(509,302),i.bezierCurveTo(492,270,515,243,506,203),i.moveTo(509,274),i.bezierCurveTo(475,279,466,250,470,241),i.bezierCurveTo(491,237,506,251,509,274),i.stroke();for(let a=0;a<5;a++)i.save(),i.translate(510,209),i.rotate(a*1.24),i.beginPath(),i.ellipse(0,-13,13,24,0,0,qc),i.stroke(),i.restore();i.font='italic 98px "Cormorant Garamond", Georgia, serif',i.fillText("for you",s/2,436),i.font="23px Figtree, sans-serif",i.fillStyle="#947b5d",i.fillText(n.to,s/2,511)})}function of(n=!1){return Yc((e,t,i)=>{let s=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);s.addColorStop(0,"#fff8e8"),s.addColorStop(.07,"#fff3d6ce"),s.addColorStop(.23,"#ffcb8e50"),s.addColorStop(.55,"#efb5b414"),s.addColorStop(1,"#efb5b400"),e.fillStyle=s,e.fillRect(0,0,t,i),n&&(e.strokeStyle="#fff6dcaa",e.lineWidth=1,e.beginPath(),e.moveTo(t/2,19),e.lineTo(t/2,i-19),e.moveTo(19,i/2),e.lineTo(t-19,i/2),e.stroke())},128,128)}function af(n,e,t,i,s,r){n.updateMatrixWorld(!0);let o=new Map;n.traverse(l=>{if(!l.isMesh)return;let c=l.material;if(!e.has(c.uuid)){let h=c.clone();h.clippingPlanes=[t],h.clipShadows=!1,h.envMapIntensity=.8,h.emissiveIntensity=.13,h.onBeforeCompile=u=>{u.uniforms.giftFloor=i,u.uniforms.giftSwayTime=s.time,u.uniforms.giftSwayAmount=s.amount,u.vertexShader=`varying float vGiftY; attribute float giftPhase; uniform float giftFloor, giftSwayTime, giftSwayAmount;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGiftY=(modelMatrix*vec4(transformed,1.0)).y;
if(giftSwayAmount>0.0){
  float flex=pow(clamp((vGiftY-giftFloor)/230.0,0.0,1.0),2.0);
  float breeze=.65*sin(giftSwayTime*.73)+.35*sin(giftSwayTime*.41+1.7);
  float own=sin(giftSwayTime*(.76+.12*sin(giftPhase))+giftPhase);
  transformed.x+=giftSwayAmount*flex*(.55*breeze+.65*own);
  transformed.y+=giftSwayAmount*flex*(.3*sin(giftSwayTime*.52+giftPhase*.83)+.2*breeze);
}`),u.fragmentShader=`varying float vGiftY; uniform float giftFloor;
`+u.fragmentShader.replace("#include <opaque_fragment>",`float giftFade=smoothstep(giftFloor+.1,giftFloor+20.0,vGiftY); float giftNoise=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); if(giftNoise>giftFade) discard; outgoingLight+=(1.0-giftFade)*vec3(.42,.22,.12);
#include <opaque_fragment>`)},h.customProgramCacheKey=()=>"petal-gift-light-sway-v2",e.set(c.uuid,h)}o.has(c.uuid)||o.set(c.uuid,[]);for(let h=0;h<(l.isInstancedMesh?l.count:1);h++){let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let p of Object.keys(u.attributes))["position","normal"].includes(p)||u.deleteAttribute(p);u.setAttribute("giftPhase",new zt(new Float32Array(u.attributes.position.count).fill(r*2.3999632297),1));let d=l.matrixWorld;if(l.isInstancedMesh){let p=new _t;l.getMatrixAt(h,p),d=d.clone().multiply(p)}u.applyMatrix4(d),o.get(c.uuid).push(u)}});let a=new nt;for(let[l,c]of o){let h=zd(c);if(!h)throw new Error("The flowers could not be prepared.");a.add(new Te(h,e.get(l))),c.forEach(u=>u.dispose())}return n.traverse(l=>{l.userData.disposable&&l.geometry.dispose()}),a}function f2(n,e,{control:t,onPhase:i,onReady:s,onNote:r}){let o=new zs({antialias:!0,alpha:!0});o.setPixelRatio(Math.min(devicePixelRatio,1.7)),o.setClearColor(0,0),o.toneMapping=Ma,o.toneMappingExposure=.88,o.localClippingEnabled=!0,n.append(o.domElement),o.domElement.setAttribute("role","img"),o.domElement.setAttribute("aria-label","A glowing card unfolds, and your bouquet rises in three dimensions.");let a=new Qi,l=e.message.trim().length>0,c=new ji(o),h=c.fromScene(new Ra(o),.04);a.environment=h.texture,c.dispose(),a.add(new Wr("#f4e5f9","#2d132b",.75));let u=new $s("#ffead1",1.65);u.position.set(-180,280,300),a.add(u);let d=new $s("#dfafd9",.85);d.position.set(180,140,-140),a.add(d);let p=new Zt(36,1,5,1e4),g=matchMedia("(prefers-reduced-motion: reduce)"),x=Id(p,o.domElement,{reduced:()=>g.matches}),f=new nt;a.add(f);let m=new dn({color:"#dfccb5",roughness:.88,envMapIntensity:.35}),_=new Te(new ui(170,2.2,120),m);_.position.z=60,f.add(_);let y=($,se=!1)=>{let ve=new Te(new di(170,120),new dn({map:$,roughness:.9,envMapIntensity:.35}));return ve.rotation.x=se?Math.PI/2:-Math.PI/2,ve.position.set(0,se?-1.13:1.13,60),ve};f.add(y(Xc(e,!0,!0)));let v=new nt;v.position.y=2.8,f.add(v);let A=_.clone();v.add(A),v.add(y(Xc(e))),v.add(y(Xc(e,!0),!0));let S=new Te(new Xt(1.6,1.6,170,12),m);S.rotation.z=Math.PI/2,S.position.y=1.2,f.add(S);let w=of(),U=of(!0),M=new nt;a.add(M);for(let[$,se]of[[130,.38],[44,.8],[12,1.2]]){let ve=new Hs(new Bs({map:w,color:"#ffe6bb",transparent:!0,opacity:se,blending:Zn,depthWrite:!1,depthTest:!1}));ve.scale.set($,$,1),ve.userData.glow=se,ve.userData.size=$,M.add(ve)}let E=new Bs({map:w,color:"#ffd2aa",transparent:!0,blending:Zn,depthWrite:!1,depthTest:!1,opacity:.58}),D=new Hs(E);D.position.set(0,5,118),D.scale.set(250,106,1),f.add(D);let z=new Hs(E.clone());z.scale.set(360,205,1),z.position.copy(D.position),f.add(z);let G=Yc(($,se,ve)=>{let Ce=$.createLinearGradient(0,0,0,ve);Ce.addColorStop(0,"#ffe9bd00"),Ce.addColorStop(.5,"#ffe9bddd"),Ce.addColorStop(1,"#ffe9bd00"),$.fillStyle=Ce,$.fillRect(0,0,se,ve),$.globalCompositeOperation="destination-in";let Pe=$.createLinearGradient(0,0,se,0);Pe.addColorStop(0,"#fff0"),Pe.addColorStop(.13,"#fff"),Pe.addColorStop(.87,"#fff"),Pe.addColorStop(1,"#fff0"),$.fillStyle=Pe,$.fillRect(0,0,se,ve)},512,32),P=new Te(new di(158,16),new Sn({map:G,transparent:!0,blending:Zn,depthWrite:!1,side:tn,opacity:.7}));P.position.set(0,6,120.2),f.add(P);let N=new Ys("#ffd6a1",2200,300,2);N.position.set(0,9,75),f.add(N);let O=new nt;O.position.set(0,3,60),f.add(O);let Y=new Te(new di(185,185),new Sn({map:w,color:"#f5c2bc",transparent:!0,opacity:.62,blending:Zn,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.position.y=.5,O.add(Y);let W=new Te(new Hr(34,.36,8,100),new Sn({color:"#f8d6a9",transparent:!0,opacity:.3}));W.rotation.x=Math.PI/2,W.position.y=.7,O.add(W);let H=new xa(88,240,48,1,!0);H.rotateX(Math.PI),H.translate(0,120,0);let Q=new Nn({transparent:!0,depthWrite:!1,blending:Zn,side:tn,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform float opacity; varying vec2 vUv; void main(){float a=sin(vUv.y*3.14159)*pow(vUv.y,.7);float side=pow(sin(vUv.x*3.14159),2.0);gl_FragColor=vec4(.95,.68,.62,a*side*opacity);}"}),j=new Te(H,Q);O.add(j);let le=new Te(new di(650,650),new Sn({map:w,color:"#b96a9d",transparent:!0,opacity:.1,depthWrite:!1,blending:Zn}));le.rotation.x=-Math.PI/2,le.position.y=-45,a.add(le);let q=new yn(new C(0,1,0),0),J=new nt;J.rotation.x=-Math.PI/2,O.add(J),J.visible=!1;let xe=new Map,Ae=[],Me={value:0},ze={time:{value:0},amount:{value:0}},He=new nt;for(let $ of[...f.children])$!==O&&He.add($);f.add(He);let ye=null,Ve=89,L=()=>(Ve=Ve*16807%2147483647)/2147483647,ce=540,K=390,ae=new Float32Array(ce*3),Z=new Float32Array(ce*4),Ue=Array.from({length:ce},($,se)=>({a:L()*qc,r:L(),b:L(),c:L(),color:new $e(se%6===0?"#f5c9e3":se%11===0?"#d9daff":"#fff4d6")})),de=new xt;de.setAttribute("position",new zt(ae,3)),de.setAttribute("color",new zt(Z,4));let T=new Vs(de,new Ur({map:U,size:6,sizeAttenuation:!1,toneMapped:!1,vertexColors:!0,transparent:!0,blending:Zn,depthWrite:!1}));T.frustumCulled=!1,de.setDrawRange(90,ce-90),a.add(T);let b=new xt;b.setAttribute("position",de.attributes.position),b.setAttribute("color",de.attributes.color),b.setDrawRange(0,90);let k=new Vs(b,T.material.clone());k.material.size=1,k.frustumCulled=!1,a.add(k);let te=new xt;te.setAttribute("position",de.attributes.position),te.setAttribute("color",de.attributes.color),te.setIndex(Array.from({length:34},($,se)=>90+se*9));let ee=new Vs(te,T.material.clone());ee.material.size=13,ee.frustumCulled=!1,a.add(ee);let ne=new C,Re=new Ki,ue=new C,be=new C,Oe=new C,Xe=new hn,ie=new hn,it=new hn,Ze=new Ki,ge="arrival",Ne=performance.now(),Ee=null,We=0,tt=!1,ht=!1,qe=!1,he=0,I=!1,pe=!1,me=0,Be=0,ke=0,at=0,ut=Qs,Pt=68,Lt=null,lt=null,It=0,fn=0,Ni=0,On=1,Rn=1,zn=!1,Bn=0,gi=$=>{ge!==$&&(ge=$,i($))};function ki($=Bn,se=!1){let ve=zn?850:610;se&&(p.position.set(0,zn?230:180,ve),x.target.set(0,zn?75:65,20),p.lookAt(x.target),x.sync(),x.update()),p.setViewOffset(On,Rn,zn||!l?0:On*.12*$,zn?60+(l?40:-20)*$:40*(1-$),On,Rn),p.updateProjectionMatrix()}let Zr=()=>{On=n.clientWidth,Rn=n.clientHeight,zn=On<=900,o.setSize(On,Rn),p.aspect=On/Math.max(1,Rn),ki(Bn,!0)};new ResizeObserver(Zr).observe(n),Zr();function Jr($=!1){if(!tt){$&&(qe=!0);return}if(!(!$&&ge!=="waiting")){if(ge==="opening"||ge==="open"){$&&xi();return}ut=v.rotation.x,Pt=f.position.y,ie.copy(f.quaternion),I=pe=!1,o.domElement.style.cursor="default",Ee=performance.now(),ht=!1,gi("opening"),x.enabled=!1,($||g.matches)&&xi()}}function xi(){if(!tt){qe=!0;return}Ee=performance.now()-Ua*1e3,Bn=1,M.visible=!1,f.scale.setScalar(1),f.position.set(0,-40,0),f.rotation.set(0,0,0),v.rotation.x=-Math.PI,J.visible=!0,ye&&(ye.visible=!0,ye.scale.setScalar(1),ye.position.y=.4);for(let $ of Ae)$.visible=!0,$.scale.setScalar(1),$.position.z=0;ki(1),x.enabled=!0,ht||(ht=!0,r()),gi("open")}function R(){if(Ne=performance.now(),Ee=null,We=0,ht=!1,qe=!1,Bn=0,he=Ni=It=me=Be=ke=at=0,I=pe=!1,o.domElement.style.cursor="default",J.visible=!1,ye&&(ye.visible=!1),f.scale.setScalar(1),x.enabled=!1,ki(0,!0),gi(g.matches?"waiting":"arrival"),g.matches){let $=er(mi);f.position.set($.x,$.y,$.z),f.rotation.set($.rx,$.ry,$.rz),v.rotation.x=Qs}}function F($,se){for(let[Tt,Le]of $.entries()){let De=af(Qd(Le,se.at.get(Le.id),Tt),xe,q,Me,ze,Tt);Ae.push(De),J.add(De)}for(let[Tt,Le]of(se.fillers||[]).entries()){let De=af(jd(Le,Tt),xe,q,Me,ze,$.length+Tt);Ae.push(De),J.add(De)}J.updateMatrixWorld(!0);let ve=f.rotation.clone(),Ce=f.position.clone();f.rotation.set(0,0,0),f.position.set(0,0,0),f.updateMatrixWorld(!0);let Pe=new Un().setFromObject(J),Fe=Pe.getSize(new C),yt=Pe.min.y-O.position.y,st=Math.min(...$.map(Tt=>se.at.get(Tt.id).z)),vt=Math.max(0,Math.min((se.vase?.profile.at(-1)[1]??st*.7)-50,st-yt-48,Fe.y*.55)),Qe=Math.min(1.1,208/(Fe.y-vt),205/Fe.x);J.scale.setScalar(Qe),J.position.y=-(yt+vt)*Qe;let Ge=Math.max(30,Math.min(94,(Fe.y-vt)*Qe*.42)),Hn=Math.min(Ge*1.65+30,Math.max(65,(st-yt-vt)*Qe+22));se.handTied||J.traverse(Tt=>{if(!Tt.isMesh)return;let Le=Tt.geometry.attributes.position;for(let De=0;De<Le.count;De++){let Mt=(Le.getZ(De)-yt-vt)*Qe;if(Mt>=Ge*1.15)continue;let kt=.12+.88*Vt(Math.max(0,Mt)/(Ge*1.15));Le.setXY(De,Le.getX(De)*kt,Le.getY(De)*kt)}Le.needsUpdate=!0,Tt.geometry.computeVertexNormals(),Tt.geometry.computeBoundingSphere()}),J.position.y+=30;let pt=[];J.traverse(Tt=>{if(!Tt.isMesh)return;let Le=Tt.geometry.attributes.position;for(let De=0;De<Le.count;De++)pt.push(Le.getX(De)*Qe,Le.getZ(De)*Qe+J.position.y,-Le.getY(De)*Qe)});let sn=Nd(pt,Hn,3);ye=Dd(e.wrap,{radius:Math.max(9,Math.min(63,Fe.x*Qe*.3)),height:Hn,clearance:sn}),ye.traverse(Tt=>{Tt.isMesh&&(Tt.material.clippingPlanes=[q])}),ye.visible=!1,O.add(ye),f.rotation.copy(ve),f.position.copy(Ce),f.updateMatrixWorld(!0),tt=!0,s(),qe&&Jr(!0)}function V(){if(t.hidden=ge!=="waiting"||!tt,t.hidden)return;let $=1/0,se=1/0,ve=-1/0,Ce=-1/0;for(let Pe of[f,v]){Pe.updateWorldMatrix(!0,!1);for(let Fe of[-85,85])for(let yt of[0,120]){Oe.set(Fe,3,yt).applyMatrix4(Pe.matrixWorld).project(p);let st=(Oe.x+1)*On/2,vt=(1-Oe.y)*Rn/2;$=Math.min($,st),ve=Math.max(ve,st),se=Math.min(se,vt),Ce=Math.max(Ce,vt)}}lt={left:$,top:se,right:ve,bottom:Ce},Object.assign(t.style,{left:`${$-6}px`,top:`${se-6}px`,width:`${Math.max(44,ve-$+12)}px`,height:`${Math.max(44,Ce-se+12)}px`})}function X($){It=0;let se=I;if(I=!1,ke=at=0,Lt&&lt&&ge==="waiting"){let ve=n.getBoundingClientRect(),Ce=Lt.x-ve.left,Pe=Lt.y-ve.top,Fe=lt,yt=Math.max(Fe.left-Ce,0,Ce-Fe.right),st=Math.max(Fe.top-Pe,0,Pe-Fe.bottom);It=1-Vt(Math.hypot(yt,st)/200),I=yt===0&&st===0;let vt=.25+.75*It;ke=Math.max(-1,Math.min(1,(Ce-(Fe.left+Fe.right)/2)/Math.max(160,(Fe.right-Fe.left)*.6)))*vt,at=Math.max(-1,Math.min(1,(Pe-(Fe.top+Fe.bottom)/2)/Math.max(160,(Fe.bottom-Fe.top)*.7)))*vt}I&&!se&&(fn=$),o.domElement.style.cursor=ge==="open"?x.dragging?"grabbing":"grab":"default"}let B=$=>{Lt=$.pointerType==="touch"?null:{x:$.clientX,y:$.clientY}},_e=$=>{$.relatedTarget||(Lt=null)};window.addEventListener("pointermove",B),window.addEventListener("pointerout",_e),g.addEventListener("change",()=>{g.matches&&(ge==="opening"?xi():ge==="arrival"&&(Ne=performance.now()-mi*1e3,gi("waiting")))}),document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="opening"&&xi()}),i(g.matches?"waiting":"arrival"),g.matches&&(ge="waiting",Ne-=mi*1e3);let Ie=performance.now();return o.setAnimationLoop(()=>{let $=performance.now(),se=($-Ne)/1e3,ve=Math.min(.05,($-Ie)/1e3);Ie=$,X(se);let Ce=ge==="waiting"&&!g.matches?pe?1:It*.75+(I?.25:0):0;he+=(Ce-he)*(g.matches?1:1-Math.exp(-ve*5)),Ni+=((I?1:0)-Ni)*(1-Math.exp(-ve*9));let Pe=g.matches?1:1-Math.exp(-ve*4);if(me+=((g.matches?0:ke)-me)*Pe,Be+=((g.matches?0:at)-Be)*Pe,ge==="arrival"){let Le=er(se);f.position.set(Le.x,Le.y,Le.z),f.rotation.set(Le.rx,Le.ry,Le.rz),v.rotation.x=Qs,f.scale.set(1+Le.press*.5,1-Le.press,1-Le.press*.6),se>=mi&&(We=se,gi("waiting"))}if(ge==="waiting"){let Le=er(mi),De=se-We;f.scale.setScalar(1),f.position.set(0,Le.y+nf(De,g.matches),0),f.rotation.set(Le.rx,Le.ry,Le.rz+(g.matches?0:sf(se-fn)*Ni*1.35)),Ze.set(Be*.022,me*.028,0,"YXZ"),f.quaternion.premultiply(Xe.setFromEuler(Ze)),v.rotation.x=Vc(De,he,g.matches).cover}let Fe=Ee===null?-1:($-Ee)/1e3;if(ze.time.value=Math.max(0,Fe-Ua),ze.amount.value=ge==="open"&&!g.matches?.85*Vt(ze.time.value/1.8):0,ge==="opening"){let Le=Gc(Fe,ut,Pt);if(Bn=Le.flat,f.position.set(0,Le.y,0),f.quaternion.slerpQuaternions(ie,it,Le.flat),v.rotation.x=Le.cover,ki(Le.flat),J.visible=Le.reveal>0,ye){let De=Wc(Fe,0,1);ye.visible=De.visible,ye.scale.setScalar(De.scale),ye.position.y=.4+J.position.y*(1-De.scale)+De.lift*J.scale.x}Ae.forEach((De,Mt)=>{let kt=Wc(Fe,0,1);De.visible=kt.visible,De.position.z=kt.lift,De.scale.setScalar(kt.scale)}),Le.note>.1&&!ht&&(ht=!0,r()),Fe>=Ua&&xi()}let yt=ge==="open"?1:ge==="opening"?Vt((Fe-2.1)/1.7):0;He.scale.set(1-.16*yt,1,1-.16*yt),He.position.y=-4*yt,V(),O.getWorldPosition(ue);let st=er(se);M.visible=ge==="arrival"&&!g.matches,q.constant=-ue.y+.15,Me.value=ue.y;let vt=ge==="waiting"||ge==="arrival",Qe=g.matches?0:.07*Math.sin(se*1.4),Ge=Vc(se,he,g.matches).light,Hn=Math.sin(Math.max(0,-v.rotation.x))*120;P.position.y=2.8+Hn*.5,P.scale.y=Math.max(.6,Hn/16),P.material.opacity=vt?.95:ge==="opening"?.95*(1-Vt(Fe/.6)):0;let pt=ge==="arrival"?.12+.88*st.gather:1;E.opacity=vt?(.92+Qe)*Ge*pt:.15,D.position.y=3+Hn*.35,z.position.copy(D.position),z.material.opacity=vt?(.36+Qe)*Ge*pt:.06,N.intensity=vt?2200*Ge:850,D.getWorldPosition(be),M.position.copy(ue).lerp(be,st.gather),M.children.forEach(Le=>{Le.scale.setScalar(Le.userData.size*(1-.7*st.gather)),Le.material.opacity=Le.userData.glow*st.light*(1+.06*Math.sin(se*7))}),Y.material.opacity=Fe>.9?.4+.3*Math.exp(-Math.max(0,Fe-1.3)*1.3):.28,W.material.opacity=ge==="open"?.18:ge==="opening"?.5:.17,W.scale.setScalar(1+(g.matches?0:.018*Math.sin(se*.8))),Q.uniforms.opacity.value=ge==="opening"?.19*Gc(Fe).reveal:ge==="open"?.008:0,T.visible=k.visible=ee.visible=!g.matches;let sn=Math.max(0,se-mi),Tt=Math.min(se,mi);for(let Le=0;Le<ce;Le++){let De=Ue[Le],Mt,kt,yi,Gt;if(Le<90)Mt=Math.cos(De.a)*(110+De.r*450),kt=-140+De.b*550+Math.sin(se*.13+De.a)*6,yi=-120-De.c*420,Gt=.16+.12*(1+Math.sin(se*.6+De.a))/2;else if(Le<K){let Kt=(Le-90)*.006,Vn=er(Math.max(0,Tt-Kt)),Oa=1-Vn.z/(zn?850:610),jc=(5+Kt*16+sn*4)*Math.sqrt(De.r)*Oa,Qc=De.a+sn*.12,za=ne.set(0,5,60).applyEuler(Re.set(Vn.rx,Vn.ry,Vn.rz));Mt=Vn.x+za.x+Math.cos(Qc)*jc+Math.sin(se*.8+De.a)*sn*3*Oa,kt=Vn.y+za.y+Math.sin(Qc)*jc-(Kt*Kt*3+sn*(5+De.b*6))*Oa,yi=Vn.z+za.z+De.c*Kt*22;let df=.45+.55*(.5+.5*Math.sin(se*(5+De.b*3)+De.a*5))**2;Gt=se<Kt||ge==="open"?0:1.45*df*(1-Kt/3)*(1-Vt((sn-.5)/3.5))}else{let Kt=Fe-1.02-De.c*.25;Mt=ue.x+Math.cos(De.a)*De.r*80*Math.max(0,Kt),yi=ue.z+Math.sin(De.a)*De.r*75*Math.max(0,Kt),kt=ue.y+Math.max(0,Kt)*(145+De.b*80)-50*Math.max(0,Kt)**2,Gt=Kt<0?0:.75*(1-Vt(Kt/(1.8+De.b*.9)))}let Fi=Math.max(1,Gt);ae.set([Mt,kt,yi],Le*3),Z.set([De.color.r*Fi,De.color.g*Fi,De.color.b*Fi,js(Gt)],Le*4)}de.attributes.position.needsUpdate=!0,de.attributes.color.needsUpdate=!0,ge==="open"&&x.update(ve),o.render(a,p)}),{open:Jr,replay:R,attachBouquet:F,finishOpen:xi,peek:$=>{pe=$},stop:()=>{o.setAnimationLoop(null),x.enabled=!1,x.dispose(),t.hidden=!0,window.removeEventListener("pointermove",B),window.removeEventListener("pointerout",_e)},capture:()=>{let $={...p.view};p.clearViewOffset(),o.render(a,p);let se=o.domElement.toDataURL("image/png");return $.enabled&&p.setViewOffset($.fullWidth,$.fullHeight,$.offsetX,$.offsetY,$.width,$.height),se}}}var qc,cf=jt(()=>{Ii();kc();Ud();kd();Fd();Bd();ef();rf();qc=Math.PI*2});dr();dr();var yh={12:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0]],vase:{profile:[[50.82,0],[50.35,6],[48.17,12.64],[47.02,19.28],[46.22,25.92],[45.83,32.56],[46.22,39.19],[47.01,45.83],[48.12,52.47],[49.4,59.11],[50.71,65.75],[51.9,72.39],[52.96,79.03],[54.01,85.67],[55.04,92.31],[56.05,98.94],[57,105.58],[57.88,112.22],[58.72,118.86],[59.52,125.5],[60.26,132.14],[60.94,138.78],[61.53,145.42],[62.15,152.06],[62.73,158.69],[63.17,165.33],[63.41,171.97],[63.36,178.61],[62.9,185.25],[61.88,191.89],[59.81,198.53],[55.99,205.17],[51.59,211.81],[45.39,218.44],[42.03,225.08],[42.59,231.72],[45.67,238.36],[48.8,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,258],r:105.60145689572413,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:338.4,x:3.692699517396758,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8168434185078598,-.34266584249581566,.4640548997985325],az:.1263958558390621,kink:15,angle:45,length:256.2,bendAt:256.2,x:9.333837865680664,y:-20.397474385951575,sx:.10426578438305169,sy:.013249395373738383},{thin:!1,r:2.4,domeRoute:!0,aim:[.39121737786653826,-.880590881749583,.2674110361124275],az:-1.4145196567109244,kink:30,angle:45,length:239.39999999999998,bendAt:239.39999999999998,x:10.068753428010748,y:13.612307736227251,sx:.027443767185589045,sy:-.1741781954448559},{thin:!1,r:2.4,domeRoute:!0,aim:[.06056168241008959,-.6900038808417707,.7212675835270534],az:-1.4832506115148612,kink:0,angle:45,length:294.6,x:5.840538169819613,y:-35.48152169567159,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8998959671121721,.328674165208144,.2866366018148726],az:.6119822489192912,kink:30,angle:50,length:247.2,bendAt:247.2,x:8.599622873234594,y:-7.494230069829108,sx:.11503419699824534,sy:.080739455904866},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3692363173402382,.8514531495062905,.3724138506458073],az:2.765372509840099,kink:30,angle:45,length:249.6,bendAt:249.6,x:2.3916867926742924,y:29.2380613554633,sx:-.0650361324111562,sy:.025691642796474286},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44260499505174206,.40545907938184605,.79981482438254],az:3.1853655112298096,kink:30,angle:0,length:295.2,bendAt:295.2,x:-11.984429303396148,y:21.591824735996116,sx:-.03488731963493314,sy:-.0015280937751943637},{thin:!1,r:2.4,domeRoute:!0,aim:[.2975261025476868,.9319917051574909,.20704994523161774],az:.9999864038661663,kink:0,angle:70,length:274.2,x:-31.83749823080451,y:-25.22156433420998,sx:.1755585784060942,sy:.27340810987992903},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8317216912558228,-.14713398537253006,.5353415906157019],az:-2.9665012230297223,kink:15,angle:45,length:264,bendAt:264,x:-21.73013460140514,y:-3.8441239902721724,sx:-.06885767406272562,sy:-.012181122741952521},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8861375913900862,.365746277626092,.28458712115630586],az:3.0119495967516534,kink:30,angle:50,length:246.6,bendAt:246.6,x:-1.429849637417277,y:11.375779248773517,sx:-.1393614304325459,sy:.018169147658588323},{thin:!1,r:2.4,domeRoute:!0,aim:[.4748268261241484,.6193433582171597,.6252625767029071],az:1.4403155119158007,kink:30,angle:0,length:277.2,bendAt:277.2,x:19.18533296321904,y:-.8646770358259559,sx:.013675205102220122,sy:.104210791361523},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44100749684240476,-.8491929457421029,.29048877539527534],az:-2.31158387451137,kink:30,angle:45,length:238.2,bendAt:238.2,x:-3.700676822681956,y:-30.77731612339391,sx:-.023566954622885463,sy:-.025769338208397937}],fillers:[{thin:!0,r:2.3,angle:0,az:2.356194490192345,length:291,x:41.912393155380734,y:-13.198537733693989,sx:-.04944572291201267,sy:.04944572291201268,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.049163864626845,length:276,x:17.418003481776566,y:36.23451745470985,sx:-.043051244205961466,sy:-.05510307977692118,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.076941809873252,length:300,x:-17.720363918950987,y:-33.93601654009623,sx:-.033901191143370306,sy:.061159367783224686,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.7699111843077517,length:225,x:22.54441688337363,y:28.554847688441562,sx:-.17196187065695445,sy:-.12493761222763454,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5714624341758798,-.8206095492729147,.005536602557711888],length:320,x:-4.059253794274422,y:-.9190560725202488,sx:-.07027041735119578,sy:-.12171193312134058,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.8247344779639629,-.5654674091561676,.007723343817334059],length:320,x:36.657990315186176,y:-8.461041713856552,sx:-.06483501103535086,sy:-.026195044810593544,kind:"foliage"}]},18:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0]],vase:{profile:[[62.72,0],[62.26,6],[60.1,12.64],[58.96,19.28],[58.17,25.92],[57.79,32.56],[58.17,39.19],[58.95,45.83],[60.05,52.47],[61.31,59.11],[62.61,65.75],[63.79,72.39],[64.84,79.03],[65.88,85.67],[66.9,92.31],[67.89,98.94],[68.83,105.58],[69.71,112.22],[70.54,118.86],[71.33,125.5],[72.06,132.14],[72.73,138.78],[73.31,145.42],[73.92,152.06],[74.5,158.69],[74.94,165.33],[75.17,171.97],[75.12,178.61],[74.67,185.25],[73.66,191.89],[71.62,198.53],[67.84,205.17],[63.49,211.81],[57.35,218.44],[54.03,225.08],[54.59,231.72],[57.63,238.36],[60.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,264],r:113.58660366119983,stretch:1.25},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06536960665585384,0,.9978611198587001],az:0,kink:0,angle:0,length:359.4,x:4.173935333793122,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.2754929870347211,.9239540566463347,.26535356658893505],az:1.0192222675830325,kink:0,angle:65,length:280.2,x:-9.408072565655644,y:14.177266704174649,sx:.09240036407995286,sy:.1501778174154077},{thin:!1,r:2.4,domeRoute:!0,aim:[.7925596599424305,.6063769946187078,.06446802175592703],az:.9148863836395931,kink:0,angle:60,length:271.2,x:-8.737012035708773,y:-38.17473490897942,sx:.22197839198039304,sy:.28844397190025167},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2331071791657247,.7948687190010276,.5602184953882404],az:.8088652801233989,kink:0,angle:55,length:302.4,x:-20.55717285601117,y:36.59712872566015,sx:.024106500424936075,sy:.025265327608371434},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5776055366944485,.8092870089186658,.10689425230290592],az:1.9288727229031124,kink:0,angle:60,length:279.59999999999997,x:-.6522834857731681,y:-56.83192966163514,sx:-.14160039975072303,sy:.3783999444411121},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8358412904831415,-.49782350548261517,.231389486607489],az:-2.0808191031903567,kink:15,angle:55,length:247.79999999999998,bendAt:247.79999999999998,x:-28.830974937122775,y:5.900350600306858,sx:-.06861163140890712,sy:-.12265467889262598},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4720552763634564,.33055690298140505,.817249013427831],az:2.5306986454904887,kink:30,angle:0,length:317.4,bendAt:317.4,x:-7.569323700061496,y:5.300422059109881,sx:-.057279537016540975,sy:.04011001954317378},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9979526834584393,.06241381935904548,-.013962690683264207],az:2.8173327564435318,kink:0,angle:70,length:270.59999999999997,x:38.0381003883907,y:-31.151095083005753,sx:-.38297112155464175,sy:.1287257208866229},{thin:!1,r:2.4,domeRoute:!0,aim:[.40150877045229966,-.8519182325422474,.3361934447784133],az:-1.130371465231048,kink:15,angle:50,length:259.8,bendAt:259.8,x:11.043609354004982,y:-23.432245704502442,sx:.04480843916265547,sy:-.09507420286591557},{thin:!1,r:2.4,domeRoute:!0,aim:[-.11264300471225382,-.9830783744362657,.1444592094853925],az:-2.208479483590472,kink:30,angle:45,length:249.6,bendAt:249.6,x:34.16457770716291,y:-1.3874296901442023,sx:-.1484338137593574,sy:-.20032936862732215},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3839219025468373,-.7637545651958283,.518924789239585],az:-1.7747839051529277,kink:0,angle:55,length:297,x:-16.05653733973782,y:-24.213373510460304,sx:-.014165482193641318,sy:-.068476989878386},{thin:!1,r:2.4,domeRoute:!0,aim:[.9576790608883152,-.22014207174222825,.18544078457856605],az:.2976534767809615,kink:30,angle:45,length:235.79999999999995,bendAt:235.79999999999995,x:40.1290530357383,y:-11.677327678406787,sx:.02379169812416766,sy:.02556198822987786},{thin:!1,r:2.4,domeRoute:!0,aim:[.07274812704032838,-.5833729790165078,.8089398478042291],az:-1.446734167932972,kink:30,angle:0,length:313.8,bendAt:313.8,x:4.145971128647023,y:-33.24687007947922,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8362950611179261,.2873868562293661,.4669254390332208],az:.3310002874471393,kink:0,angle:60,length:293.4,x:36.883217589719024,y:12.674655684996727,sx:.03302519099731218,sy:.01134887225616843},{thin:!1,r:2.4,domeRoute:!0,aim:[.36806594710691204,.4854262059226212,.7930251302347615],az:.922047176398402,kink:30,angle:0,length:313.8,bendAt:313.8,x:6.820564729152029,y:8.995346852231915,sx:.042249091098368816,sy:.055720492908308016},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8378377643330028,.35426105281720116,.4153636805431165],az:3.2651621388292207,kink:0,angle:60,length:289.2,x:-7.788787025096923,y:23.880946999127186,sx:-.13946921098002074,sy:-.01732239612338628},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7397812084548779,-.14765420426916095,.6564464940714371],az:-2.159191537486168,kink:0,angle:55,length:319.2,x:-24.839889939854388,y:19.639990344378305,sx:-.05833566971561001,sy:-.0874291136270632},{thin:!1,r:2.4,domeRoute:!0,aim:[.6715285582926578,-.427152078581919,.605467172653093],az:.4806636759992393,kink:0,angle:50,length:310.8,x:20.501856777878512,y:-35.95907617776821,sx:.06200328290889206,sy:.03233190277578733}],fillers:[{thin:!0,r:2.3,angle:0,az:.7853981633974483,length:276,x:-39.15112809513977,y:-31.151128095139768,sx:.04944572291201268,sy:.04944572291201267,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.0019663134302466,length:180,x:40.5871950925665,y:35.12998501430257,sx:-.06924628901655502,sy:.009731931258429706,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.12413936106985,length:270,x:49.74374435068886,y:-.8808680606985173,sx:-.0699161617513533,sy:.0012203911429016297,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.340707511102648,length:255,x:-8.201188085214891,y:50.62520889422424,sx:.04110194880022458,sy:-.05657197922476098,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[.7236952938918826,-.6900695337116038,.008316263691785215],length:260,x:17.404337349397604,y:33.56768590352281,sx:-3904600693304393e-32,sy:-.2125565616700221,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9098970276222531,.4147880146570517,.006188862662065018],length:320,x:32.65572492005252,y:-46.64286148669147,sx:-.034976071914910874,sy:.2846500646828918,kind:"foliage"}]},24:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1]],vase:{profile:[[60.68,0],[60.22,6],[58.07,12.64],[56.94,19.28],[56.15,25.92],[55.77,32.56],[56.15,39.19],[56.93,45.83],[58.02,52.47],[59.28,59.11],[60.57,65.75],[61.74,72.39],[62.78,79.03],[63.82,85.67],[64.84,92.31],[65.82,98.94],[66.76,105.58],[67.63,112.22],[68.45,118.86],[69.24,125.5],[69.97,132.14],[70.64,138.78],[71.22,145.42],[71.83,152.06],[72.4,158.69],[72.83,165.33],[73.07,171.97],[73.02,178.61],[72.57,185.25],[71.57,191.89],[69.53,198.53],[65.77,205.17],[61.44,211.81],[55.33,218.44],[52.03,225.08],[52.58,231.72],[55.61,238.36],[58.7,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,270],r:135.06294952980085,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:386.4,x:5.254714036668908,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9699925125393438,.031850363943585175,.24103958167544212],az:2.846969378902059,kink:30,angle:45,length:282.6,bendAt:252.6,x:27.095269325415956,y:-22.232605949012417,sx:-.27438998687799343,sy:.08326494673667996},{thin:!1,r:2.4,domeRoute:!0,aim:[-.812532879290335,.5441710950514964,.20896923070780785],az:2.289678455640168,kink:30,angle:45,length:278.4,bendAt:278.4,x:11.92213109996041,y:-40.63269215551926,sx:-.23969035506880468,sy:.2739030213757865},{thin:!1,r:2.4,domeRoute:!0,aim:[.7094118539806704,.2591025600926985,.6554393067135336],az:-.9588140778756054,kink:15,angle:45,length:306,bendAt:276,x:35.25218827468662,y:24.709571681336755,sx:.02006167057790343,sy:-.028583028452553148},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6147413504483785,-.7619218988675366,.20388254480212714],az:-2.511487362166148,kink:30,angle:45,length:283.2,bendAt:283.2,x:49.3303906441761,y:13.192919872790384,sx:-.32643924023423476,sy:-.23806430559388086},{thin:!1,r:2.4,domeRoute:!0,aim:[.6869755295954081,-.6712134495894571,.27845489190770195],az:-1.2973922413530805,kink:30,angle:45,length:270,bendAt:240,x:37.20227018193597,y:2.233843838048969,sx:.001630897287374326,sy:-.14053137156123852},{thin:!1,r:2.4,domeRoute:!0,aim:[-.34955796053304156,.3202210785076062,.8804928694245092],az:2.3999673478323618,kink:30,angle:0,length:354.59999999999997,bendAt:294.59999999999997,x:-4.418477980814359,y:4.0476543066589485,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.23272811783567943,-.9564315203456438,.17628491160046084],az:-1.5939048426900582,kink:30,angle:45,length:278.4,bendAt:278.4,x:19.144410970678262,y:46.986215650883295,sx:-.009335615534767997,sy:-.4039183549248389},{thin:!1,r:2.4,domeRoute:!0,aim:[-.497658380157246,.7451457573623388,.4439526291668655],az:1.897830192324428,kink:15,angle:45,length:294,bendAt:249,x:-14.886926640285374,y:-3.4105028332556486,sx:-.056642489028831795,sy:.16698153359692816},{thin:!1,r:2.4,domeRoute:!0,aim:[.9590904849241809,.1455752556150575,.2428029791425755],az:-.11116447697141821,kink:30,angle:45,length:280.2,bendAt:250.2,x:-15.990512997166661,y:16.443058872803064,sx:.247789048129515,sy:-.027659367831496504},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7635136962247351,.3278094743824657,.5564061324089936],az:1.6888514173123343,kink:15,angle:45,length:297,bendAt:252,x:-42.05268972477603,y:-3.0325584920969533,sx:-.008236053974390848,sy:.06944009247915782},{thin:!1,r:2.4,domeRoute:!0,aim:[-.054987742987539216,.9836225602790176,.1716479158955529],az:1.364842107870796,kink:30,angle:45,length:277.8,bendAt:277.8,x:-27.295591912285513,y:-43.187563126252826,sx:.08262389068191012,sy:.39548765322217694},{thin:!1,r:2.4,domeRoute:!0,aim:[.044036134189065414,-.5017215882804132,.8639075568248389],az:-2.00684938711316,kink:15,angle:0,length:343.2,bendAt:313.2,x:7.973176997965537,y:-20.416004752353423,sx:-.014749316267534448,sy:-.03165308533991628},{thin:!1,r:2.4,domeRoute:!0,aim:[.3329477325139947,-.7390054092812264,.5856763717846883],az:-2.1946952127393664,kink:15,angle:45,length:299.4,bendAt:269.4,x:33.88850588484398,y:-27.371766854563568,sx:-.040851520135023106,sy:-.056753082129879714},{thin:!1,r:2.4,domeRoute:!0,aim:[.2860343717562892,.5060585229519206,.8136885826418515],az:.5327443008787495,kink:30,angle:0,length:338.4,bendAt:338.4,x:11.286572022592743,y:32.73010424461084,sx:.030081326602833348,sy:.01773623217341975},{thin:!1,r:2.4,domeRoute:!0,aim:[.27492159506992697,.8341145593970717,.47819558589141775],az:.46701413612206366,kink:15,angle:45,length:282.6,bendAt:237.60000000000002,x:-15.424050020219298,y:37.29674694716834,sx:.09384931310431227,sy:.04732025676844457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6336174544130181,-.11208876989684027,.7654835263584582],az:-3.490099998628021,kink:30,angle:0,length:334.2,bendAt:334.2,x:-26.732884520869213,y:-17.353296262825022,sx:-.06572305635480549,sy:.023879675290215563},{thin:!1,r:2.4,domeRoute:!0,aim:[.5289926261605818,-.3364865083228898,.779065870889234],az:-1.090132650795657,kink:30,angle:0,length:349.8,bendAt:319.8,x:-8.06911254943789,y:46.8413842970544,sx:.09827929938837422,sy:-.18847140690489952},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7848397234153667,-.43001556188298856,.44622104957940795],az:-2.902160704292948,kink:15,angle:45,length:287.4,bendAt:257.4,x:-8.268806255091881,y:-17.479345892702263,sx:-.13653160456529156,sy:-.03332937403660287},{thin:!1,r:2.4,domeRoute:!0,aim:[-.13706545667548636,-.903288704502714,.4065495995621549],az:-1.7213880138598627,kink:30,angle:45,length:288.6,bendAt:243.6,x:-6.897671757996889,y:-45.457032993494465,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.19173001843296933,.7131558248851825,.6742761818899049],az:1.3098346970367052,kink:30,angle:0,length:326.4,bendAt:326.4,x:-28.059683508660953,y:10.675890435779905,sx:.03626090453641193,sy:.13578244739673143},{thin:!1,r:2.4,domeRoute:!0,aim:[.7328073230096553,.6176933737320924,.2853915264875398],az:.4385663344411342,kink:30,angle:65,length:269.4,bendAt:239.4,x:19.00465122595505,y:12.203061530004753,sx:.08036338476236536,sy:.06773940256836332},{thin:!1,r:2.4,domeRoute:!0,aim:[.852299963485936,-.20855055794293484,.4796784725454781],az:-1.0253743861423565,kink:15,angle:45,length:289.2,bendAt:244.2,x:33.91958341627462,y:15.651204935027202,sx:.05452585506987251,sy:-.08985450127668577},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3583625573010198,-.6871943207227568,.6319337331485496],az:-3.0986825574491146,kink:30,angle:0,length:327,bendAt:282,x:27.139507323531458,y:-32.53608988186129,sx:-.1404114672966847,sy:-.006028770225921993}],fillers:[{thin:!0,r:2.3,angle:0,az:6.021385919380437,length:297,x:-44.35825212087561,y:19.656401134169577,sx:.06754411360629559,sy:-.018098390694282904,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.88175957922089,length:300,x:-25.806616000671966,y:35.260133997682104,sx:.12936852045180844,sy:-.05491367894209003,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.8151424220741028,length:282,x:-16.627414939781712,y:-47.44196699898469,sx:-.033999905140362115,sy:.13636617127899167,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.817108735504349,length:300,x:29.234411376915606,y:36.82915375543803,sx:.022218210748823523,sy:-.21139215458503366,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5636036481189575,.8259967031831317,.008965163556787673],length:290,x:-49.4898220174083,y:-24.103594214783545,sx:.2027896775405011,sy:.20277376094930727,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.42790700170978946,-.9037246669188844,.01331631668628674],length:320,x:52.93745409930676,y:5.2183283451115265,sx:-.19707901216267415,sy:-.0796250894754062,kind:"foliage"}]},30:{flowers:[["rose",45,1.25,"half",0],["rose",55,1,"open",0],["rose",65,1,"open",1],["rose",45,1.25,"half",1],["rose",60,1,"open",2],["rose",55,1,"open",0],["rose",45,1.25,"half",2],["rose",65,1,"open",1],["rose",50,1,"open",2],["rose",60,1,"open",0],["rose",45,1.25,"half",0],["rose",55,1,"open",1],["rose",45,1.25,"half",1],["rose",45,1.25,"half",2],["rose",45,1.25,"half",0],["rose",45,1.25,"half",1],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",2],["rose",50,1,"open",2],["rose",40,1.25,"bud",2],["rose",50,1,"open",0],["rose",45,1.25,"half",0],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",1],["rose",50,1,"open",1],["rose",40,1.25,"bud",2],["rose",45,1.25,"half",2],["rose",50,1,"open",2]],vase:{profile:[[51.8,0],[51.5,6],[52,12.64],[52,19.28],[52,25.92],[52,32.56],[52,39.19],[52,45.83],[52,52.47],[52,59.11],[52,65.75],[52.88,72.39],[53.93,79.03],[54.98,85.67],[56.01,92.31],[57.01,98.94],[57.96,105.58],[58.84,112.22],[59.68,118.86],[60.48,125.5],[61.22,132.14],[61.89,138.78],[62.48,145.42],[63.1,152.06],[63.67,158.69],[64.12,165.33],[64.36,171.97],[64.31,178.61],[63.85,185.25],[63.85,190],[43,215],[43,220],[50,245]],wall:.8,floor:4,flutes:0,fluteDepth:.03,color:"slate"},dome:{c:[0,0,276],r:149.216,stretch:1.18},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.6283789697122536,-.692103016133025,.35515248201714206],az:-1.8808164765365036,kink:60,angle:0,length:268.2,bendAt:223.2,x:39.304593140497474,y:18.204310429923055,sx:-.05379345187917942,sy:-.1679210191151953,clock:[.7216477360601982,-.6879972613531604,-.07670927851141307]},{thin:!1,r:2.4,domeRoute:!0,aim:[.36641766052641966,-.7264413040074548,.5813958461206049],az:-1.8890323482528315,kink:45,angle:0,length:297,bendAt:297,x:31.092815832849258,y:7.169702624478248,sx:-.05517123837640439,sy:-.16747339663892097,clock:[.5444392176440408,-.8316561361624386,-.10924289210062224]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.029874019886621597,.763850901211292,.6447009722766912],az:1.6098861574240668,kink:30,angle:0,length:334.635,bendAt:334.635,x:-2.743127033874497,y:-36.220954104791986,sx:.015396560823456635,sy:.2709266211766165,clock:[-.037342640795777954,.9646721984870232,-.26079316832426913],collarLeafZ:270,collarLeaf:345},{thin:!1,r:2.4,domeRoute:!0,aim:[-.07179922320170767,.9863190312791572,.1483901616825598],az:.5962657303515877,kink:60,angle:0,length:271.79999999999995,bendAt:226.79999999999998,x:-44.55024590003746,y:4.861440536256904,sx:.14082096850567002,sy:.10154633069442777,clock:[-.10850043765823679,.9904303831571503,-.0852954345035628]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5712903538005745,.24415390601103062,.7835918592187973],az:-.11972014023068484,kink:30,angle:0,length:350.906,bendAt:320.906,x:-24.473191624916414,y:25.485771395584507,sx:.2113576984530235,sy:-.025530340966249798,clock:[.815778594990652,.556354690693978,-.1580339903245059]},{thin:!1,r:2.4,domeRoute:!0,aim:[.32830597530618133,.8883502710414142,.3210124335892661],az:.43139813736182386,kink:15,angle:50,length:283.2,bendAt:223.2,x:-33.72827940629496,y:16.52048792499987,sx:.1930659886339201,sy:.08888072385250113,clock:[.2722785534387287,.9523840467896041,-.13721886443915346]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3967777391929629,-.9107240394036961,.11466974201216354],az:-2.767070296731085,kink:60,angle:0,length:273.6,bendAt:228.6,x:37.55563564611661,y:-12.539740849127746,sx:-.19217504722500706,sy:-.08300415836623828,clock:[-.35857753109966634,-.9221885778075212,-.14488057548135763]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5990166200994986,-.48629645604976246,.6361563060113563],az:-3.245081197568842,kink:60,angle:0,length:308.381,bendAt:308.381,x:27.46123997538046,y:-33.71011995300028,sx:-.18839312347930798,sy:.026957138177099847,clock:[-.6845102528183712,-.720774614324011,-.10922302473655832]},{thin:!1,r:2.4,domeRoute:!0,aim:[.695839298302589,-.3682253964807454,.616617975998396],az:-1.5339170371714006,kink:45,angle:0,length:311.4,bendAt:281.4,x:31.27255206436662,y:29.358322694263286,sx:.006501339830222039,sy:-.17620708472185603,clock:[.9379443824447956,-.34043091718084917,-.06608423463774657]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6550731688908592,.5726782571231914,.49286789022782934],az:1.3760068778615107,kink:45,angle:0,length:294.474,bendAt:249.474,x:-17.50916544832216,y:-20.126421209149694,sx:-.01518746151701359,sy:.10941624554702944,clock:[-.7884926154923614,.609967159804224,-.07886354845163594]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9233483558412499,-.18396040177120923,.3370257918104129],az:-.7202556213587746,kink:60,angle:0,length:304.2,bendAt:259.2,x:-3.1072276490973394,y:38.95394861713655,sx:.1597654086046525,sy:-.14019738272296792,clock:[.9755828526710488,-.1333017779691001,-.1745529534682687]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8834231090025125,-.3067909513085454,.3541792239467648],az:-3.854544868895207,kink:60,angle:0,length:274.2,bendAt:229.2,x:2.182841233822259,y:-42.943655633515505,sx:-.13337976218290393,sy:.11533014855533381,clock:[-.9159425849966458,-.39390389010336024,-.0767392099979026]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2792221735718284,-.5724902951284406,.7709019650834824],az:-3.33357887130917,kink:45,angle:0,length:294.486,bendAt:264.486,x:14.948436340426277,y:11.357224388402244,sx:-.04369670325623852,sy:-.004264921915406845,clock:[-.4001191145837723,-.916214037648272,-.021366594509867696]},{thin:!1,r:2.4,domeRoute:!0,aim:[.6297136244721991,-.7375047373050952,.24402359231563772],az:-1.3876739174521133,kink:30,angle:45,length:273.6,bendAt:228.6,x:7.262658085895843,y:-5.763177850457453,sx:.006359095118168715,sy:-.03433689052861167,clock:[.6528093712931411,-.7569223252993731,-.03014163590855173]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9359923036548509,.30412233497987234,.1772794767176265],az:.3141592653589793,kink:30,angle:45,length:255.493,bendAt:225.493,x:-30.20066668372493,y:-11.755228829085778,sx:.17035574882227653,sy:.060582601292293384,clock:[.9358045231558262,.30422955892553205,-.17808500755839315]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.265210915273253,.6908980552157864,.6725496618978911],az:.890117918517108,kink:30,angle:0,length:315.877,bendAt:285.877,x:-39.35417770896122,y:-23.912527940130996,sx:.10406081307772612,sy:.10252038455659647,clock:[-.46968669590981055,.8818442375422122,-.04177497335629882]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10269084405179964,0,.9947133207854055],az:-1.0471975511965976,kink:15,angle:0,length:370.79999999999995,bendAt:250.79999999999998,x:-30.150209725304467,y:1.6830310486680333,sx:.017051988686610422,sy:-.03433519251969918,clock:[.9430245193299547,.3326784330083665,-.005460416980936935]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4227019230022359,.3844043814100944,.820704792140837],az:3.4508069076731758,kink:45,angle:0,length:328.538,bendAt:328.538,x:26.32588654569653,y:37.77921314426236,sx:-.14551059879495984,sy:-.07436073199296357,clock:[-.5952370070947217,.803122815316917,-.026203986382754382]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8755211336312237,.4585981358363607,.1521528651472306],az:3.444484846486615,kink:30,angle:50,length:254.4,bendAt:224.4,x:-1.922911393261714,y:20.598621818380366,sx:-.10031965854157641,sy:-.031350699846800556,clock:[-.875456490077842,.4777753262444839,-.07284690530531808]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6793812773200949,.7258173617170646,.10784357865443764],az:2.8467593651524137,kink:60,angle:0,length:284.4,bendAt:224.4,x:45.88844471806141,y:-2.4546599095733703,sx:-.24268366768551916,sy:.05070274959323563,clock:[-.6457751008474895,.7384593159606377,-.19404215468903105]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10654030341605822,-.34812989884180656,.9313725018919167],az:-.7502123256772427,kink:15,angle:0,length:366.76,bendAt:306.76,x:-24.713222067240327,y:17.455349627759873,sx:.08877791499819067,sy:-.1176001132440656,clock:[.11349435325461173,-.9855086773619269,-.12606220140733243]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.09258250984140948,-.9687021605495155,.23031413985720853],az:-2.975077611217875,kink:30,angle:50,length:303.59999999999997,bendAt:258.59999999999997,x:33.53745623353435,y:-27.62183698624488,sx:-.13830024587199108,sy:-.023503201289287765,clock:[-.05853165119161271,-.9977930175084991,-.03135506370695287]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8092059648684546,-.5622734691564253,.17039440220885108],az:-3.31973234393057,kink:30,angle:45,length:263.371,bendAt:263.371,x:14.615797668132153,y:-36.2520674859696,sx:-.17370467582434237,sy:.031232580644576926,clock:[-.7936684914627756,-.5965800852794114,-.11909041736097849]},{thin:!1,r:2.4,domeRoute:!0,aim:[.30616400996373316,.3993469527490264,.8641675823201159],az:1.4403155119158007,kink:15,angle:0,length:351.83,bendAt:351.83,x:12.78153742993512,y:-20.385551288467365,sx:.0492174597787219,sy:.1303130266294394,clock:[.7227128946791552,.6796132431243392,-.1257454239107497]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2977918722103731,-.0990456872524808,.9494787794796283],az:-3.3441006856553885,kink:15,angle:0,length:365.4,bendAt:365.4,x:24.847556704848927,y:-20.503510097034148,sx:-.1564919361088063,sy:.017808999003889322,clock:[-.7864003141448793,-.6074161834527164,-.11233933412910807]},{thin:!1,r:2.4,domeRoute:!0,aim:[.12486575804509528,-.9915561216934843,.034999999999999996],az:-2.7545235818147837,kink:30,angle:55,length:237.6,bendAt:237.6,x:40.39395283886032,y:-22.13424188355384,sx:-.1299726648019193,sy:-.053007182243794346,clock:[.13430763166019202,-.9903193426374429,-.035057947401027724]},{thin:!1,r:2.4,domeRoute:!0,aim:[.7207084731607649,.5241723948327461,.45367675409875546],az:-.41838240869470644,kink:60,angle:0,length:306.59999999999997,bendAt:261.59999999999997,x:-14.744642869023124,y:41.19597132284708,sx:.12841881319517023,sy:-.057099340069644296,clock:[.7629473453429516,.6435543512566215,-.06123026386364647]},{thin:!1,r:2.4,domeRoute:!0,aim:[.4362405500876872,-.35174693156229564,.8282320197841315],az:-1.9875761361606892,kink:30,angle:0,length:357.878,bendAt:297.878,x:18.721483645732096,y:31.391282114372896,sx:-.010546215645679164,sy:-.15429962275333745,clock:[.8685525625532304,-.4910749304886463,-.06679714610511667]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5607971633712673,-.02256407600422272,.8276456995773106],az:1.2687829135578452,kink:30,angle:0,length:364.2,bendAt:244.2,x:-25.937264794611153,y:-34.39365873973468,sx:.03173631852012214,sy:.10152810074500043,clock:[.98077427218425,-.1948290895066733,-.011110936209670144]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9153060480218792,.09717749362242985,.390859787120435],az:3.2976188771088464,kink:60,angle:0,length:281.4,bendAt:236.39999999999998,x:-24.272090104271612,y:8.060025513568696,sx:-.03449657230989995,sy:-.005426475906481397,clock:[-.99339506554575,.1096920245632116,-.03367348358247124]}],fillers:[{thin:!0,r:2.3,angle:0,az:-1.9198621771937625,length:300,x:-4.823979990990994,y:-9.2893037423997,sx:-.020978466914626293,sy:-.07183762296740948,clock:[-.3410774626128422,-.9371113344212649,-.07408448823324236],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:-.17453292519943295,length:300,x:-2.413962842956325,y:-3.334092779187382,sx:.11958634659941429,sy:-.0006653756453744405,clock:[.9778482290837915,-.17329258528274832,-.11739898110168606],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.3962634015954636,length:290.602,x:.8993685011695001,y:5.773244090820219,sx:.023554387601910722,sy:.06773430450912667,clock:[.17326161113141444,.9823407439885297,-.07061923823016197],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.9670597283903604,length:297.085,x:-12.423399587225063,y:.40928219111647013,sx:-.07594171720992626,sy:-.0009608738711588394,clock:[-.9821316045937097,.17316047289688738,-.07370862828944302],kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5455373829306704,.8380719216036383,.004941461801908246],length:270,x:-35.08621616335677,y:30.790216804550816,sx:.06992701884050655,sy:-18218916477618336e-23,foliageLeaves:[[56,20,20,105],[52,18,28,225],[48,17,34,345]],kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9971674390495042,-.07505561369189831,.004873741148824558],length:258,x:10.603023496432314,y:37.15198667624717,sx:.12791973208256405,sy:-.169755218043237,foliageLeaves:[[56,20,20,30],[52,18,28,150],[48,17,34,270]],kind:"foliage"}]},"30-earlier":{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1],["rose",40,.75,"bud",2],["rose",45,.75,"bud",0],["rose",50,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",50,1,"half",1]],vase:{profile:[[68.72,0],[68.26,6],[66.1,12.64],[64.96,19.28],[64.17,25.92],[63.79,32.56],[64.17,39.19],[64.95,45.83],[66.05,52.47],[67.31,59.11],[68.61,65.75],[69.79,72.39],[70.84,79.03],[71.88,85.67],[72.9,92.31],[73.89,98.94],[74.83,105.58],[75.71,112.22],[76.54,118.86],[77.33,125.5],[78.06,132.14],[78.73,138.78],[79.31,145.42],[79.92,152.06],[80.5,158.69],[80.94,165.33],[81.17,171.97],[81.12,178.61],[80.67,185.25],[79.66,191.89],[77.62,198.53],[73.84,205.17],[69.49,211.81],[63.35,218.44],[60.03,225.08],[60.59,231.72],[63.63,238.36],[66.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,276],r:144.2997201463557,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:401.232,x:4.581402624308867,y:-3.132655628166681,sx:.003032214419412666,sy:.009628387610218479},{thin:!1,r:2.4,domeRoute:!0,aim:[.23718435029067356,-.9459773835050544,.2210664467397126],az:-.8015325033934216,kink:30,angle:50,length:267.825,bendAt:237.825,x:-4.456870087404614,y:-34.00142604599549,sx:.051076746368531746,sy:-.0918589475837136},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3054675024109672,-.9403047101941041,.15005551291967775],az:-1.8849017053682127,kink:30,angle:45,length:283.463,bendAt:283.463,x:12.112954213449617,y:37.28667636123393,sx:-.12483026368194243,sy:-.38425850209422546},{thin:!1,r:2.4,domeRoute:!0,aim:[.3089796319956862,-.7158523241501342,.6261685372331175],az:-1.686926579492873,kink:0,angle:45,length:344.937,x:32.046390266743074,y:-11.424009824683418,sx:-.01718732891527292,sy:-.14010202427169877},{thin:!1,r:2.4,domeRoute:!0,aim:[.8983589755158773,-.38430311621697805,.21274930311515228],az:-.14242651605400297,kink:30,angle:45,length:281.525,bendAt:251.525,x:-1.0792422311855878,y:-17.208136195980753,sx:.21040431547595245,sy:-.030171442426204786},{thin:!1,r:2.4,domeRoute:!0,aim:[.4664252491519362,.8626291147826958,.1957511105531119],az:.5515209698374696,kink:30,angle:50,length:268.477,bendAt:238.477,x:-9.899853888244705,y:27.55732051259097,sx:.15018272268129118,sy:.09239239110336751},{thin:!1,r:2.4,domeRoute:!0,aim:[-.33879721097141996,.2869890654218437,.8960210523008284],az:2.4387950002510657,kink:30,angle:0,length:367.188,bendAt:337.188,x:-16.27674352132736,y:13.787738682686035,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8516956607615233,.5034676862820593,.1453780943257354],az:.7956755030087759,kink:30,angle:45,length:287.077,bendAt:257.077,x:-19.075387476525222,y:-42.617187074387935,sx:.2547072395711121,sy:.25999721833484746},{thin:!1,r:2.4,domeRoute:!0,aim:[.6417739002348128,-.6670948523767204,.3782997738697157],az:-1.851938978743104,kink:30,angle:45,length:296.161,bendAt:251.161,x:40.83074748755107,y:-28.851435976371178,sx:-.009688893901048826,sy:-.0335497463011272},{thin:!1,r:2.4,domeRoute:!0,aim:[-.42186114613485526,.8897231487719649,.1744301921144569],az:2.2753493033644605,kink:30,angle:45,length:282.811,bendAt:252.811,x:25.88244806358614,y:-3.3886355435333244,sx:-.1855090100575854,sy:.21866087366326525},{thin:!1,r:2.4,domeRoute:!0,aim:[.2820026758823784,.7462712044103246,.6029542107516471],az:.42410294665494175,kink:15,angle:45,length:316.591,bendAt:316.591,x:-32.10553589967916,y:31.363666460480786,sx:.15572290597386476,sy:.07509748721851749},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9310171812910628,-.32278645186636956,.17034058421986287],az:-3.331456815711162,kink:30,angle:45,length:282.625,bendAt:252.625,x:32.89525472096739,y:-38.31909300642,sx:-.319080850382113,sy:.061320632086694415,collarLeafZ:120,collarLeaf:315},{thin:!1,r:2.4,domeRoute:!0,aim:[-.023163907952466565,-.4443679587633218,.8955448344962349],az:-.8374787882769592,kink:15,angle:0,length:361.968,bendAt:331.968,x:-19.248372172655635,y:-8.413391960968367,sx:.04908141301241789,sy:-.05732048078060686},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7286910610585813,-.39024067668631557,.5627801984724814],az:-2.388122223411402,kink:15,angle:45,length:313.233,bendAt:253.233,x:-17.590308674894732,y:.7168012562793449,sx:-.07665450395806013,sy:-.07190957720447541},{thin:!1,r:2.4,domeRoute:!0,aim:[.3144132513517518,.40039947790722663,.8607116622110104],az:.905114898124328,kink:30,angle:0,length:359.869,bendAt:329.869,x:16.78976892127797,y:21.38146112277473,sx:0,sy:0,collarLeafZ:120,collarLeaf:30},{thin:!1,r:2.4,domeRoute:!0,aim:[.8128728467291754,-.22673100450461264,.5364986362021211],az:-.2720120866801681,kink:15,angle:45,length:302.9,bendAt:242.9,x:50.34847141281384,y:-14.043474996898718,sx:0,sy:0,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5620126287756797,-.09456866264180284,.8217046751374796],az:-3.2366858512815897,kink:30,angle:0,length:360.122,bendAt:330.122,x:-6.465295638847912,y:-7.524772355077783,sx:-.06961088596103314,sy:.006639546995323547},{thin:!1,r:2.4,domeRoute:!0,aim:[.4990873579827145,-.34231696251106186,.7960721740389086],az:.44600710399429744,kink:30,angle:0,length:357.205,bendAt:312.205,x:1.0569922414161546,y:-26.054900959015256,sx:.06402605662587181,sy:.03070381048401383},{thin:!1,r:2.4,domeRoute:!0,aim:[-.48876601980257023,.7176050471480377,.496135842480682],az:2.168729759521379,kink:0,angle:50,length:334.027,x:-.9999010309649405,y:2.06837273007513,sx:-.12310729926548487,sy:.17877984337075775},{thin:!1,r:2.4,domeRoute:!0,aim:[-.01878184619133183,.9382221147258308,.3455235240805394],az:1.06721342761435,kink:30,angle:45,length:284.349,bendAt:239.349,x:-7.7156493762232845,y:46.61613676594555,sx:.016851602048695832,sy:.03058567720826739},{thin:!1,r:2.4,domeRoute:!0,aim:[-.15608696110457287,.6501569033323507,.7435945545943892],az:2.0682123983839524,kink:0,angle:45,length:371.085,x:28.570156731989226,y:-24.65485175151907,sx:-.11299875206271917,sy:.21506583354561457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6226468083529937,-.7120277678457827,.32454184609135106],az:-1.5039278166091252,kink:30,angle:45,length:290.275,bendAt:245.275,x:-38.92993779554997,y:-21.508582446861915,sx:.00467241787967021,sy:-.06977053489647911},{thin:!1,r:2.4,domeRoute:!0,aim:[-.12746086756859437,-.8709487519561879,.47455452658743014],az:-2.2397106802945017,kink:15,angle:50,length:300.017,bendAt:255.017,x:19.768922802506548,y:-21.289149431098846,sx:-.08715424386852909,sy:-.1102536348359993,collarLeafZ:120,collarLeaf:75},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3345068216344235,-.6058381581333696,.7218485384272815],az:-1.5516814379341226,kink:0,angle:50,length:355.347,x:-27.349938874851347,y:-37.886564674555096,sx:-.00456875842265838,sy:-.03930185339894828,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[.6868857106917964,.229360064531579,.689624521928778],az:.5840715464860923,kink:0,angle:50,length:357.18,x:16.8592348719597,y:-7.227548123339396,sx:.11612060413836334,sy:.07354159424568651},{thin:!1,r:2.4,domeRoute:!0,aim:[.6907310755290194,.5674100615549436,.44825930369010697],az:.9494912356195016,kink:15,angle:45,length:295.06,bendAt:250.06,x:32.23268330736561,y:19.780560296305552,sx:.04655644548830129,sy:.05819227607940983},{thin:!1,r:2.4,domeRoute:!0,aim:[.9515811481427411,.1045985182463425,.28905443860977525],az:-.1523181592997822,kink:30,angle:45,length:286.763,bendAt:256.763,x:21.43181784303053,y:13.469100752994951,sx:.1389136529310018,sy:-.02132424085894012},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6928498593456847,.3033791689394285,.6541560610880912],az:2.7288704844624254,kink:0,angle:45,length:350.817,x:-26.642814133260906,y:11.666127518001785,sx:-.09627887900796232,sy:.042157771854698614},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9110227590066745,.05799453684136667,.4082574754593259],az:3.0780197224379755,kink:15,angle:45,length:291.354,bendAt:246.354,x:-28.54626314692694,y:1.817218388224341,sx:-.1048919164806083,sy:.006677284463594423},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8024564901365585,.5397802878619977,.2543635631794272],az:2.811251757766103,kink:30,angle:45,length:284.649,bendAt:254.649,x:-3.21677161240524,y:18.866569150043656,sx:-.16969698069112676,sy:.05820486523572629}],fillers:[{thin:!0,r:2.3,angle:0,az:4.97418836818384,length:180,x:-54.93587944901817,y:-6.91117679605396,sx:.018098390694282936,sy:-.06754411360629559,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:.12217304763960307,length:294,x:31.759939759036143,y:44.75993975903614,sx:0,sy:0,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.956735075663896,length:300,x:-37.82516692136413,y:49.11745541040586,sx:.016916826898615504,sy:-.06784968678089347,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.413716694115407,length:294,x:17.73495888673657,y:-58.71153477595822,sx:.010938963418351882,sy:.06906589685159406,kind:"sprig"}]}};dr();Ha();var _h=n=>n*Math.PI/180,Qn=n=>({x:n[0],y:n[1],z:n[2]}),lo=n=>re(n,1/Math.hypot(...n));var P2=Wn.profile.at(-1)[1],L2=Wn.profile.at(-1)[0]-Wn.wall;function vh(n){let e=lo([n.sx,n.sy,1]),t=n.domeRoute&&Math.hypot(e[0],e[1])<1e-8?n.az:Math.atan2(e[1],e[0]),i=[Math.cos(t)*e[2],Math.sin(t)*e[2],-Math.hypot(e[0],e[1])];if(n.clock)i=lo(rn(n.clock,re(e,n.clock[0]*e[0]+n.clock[1]*e[1]+n.clock[2]*e[2])));else if(n.domeRoute&&n.aim){let d=rn(n.aim,re(e,n.aim[0]*e[0]+n.aim[1]*e[1]+n.aim[2]*e[2]));Math.hypot(...d)>1e-6&&(i=lo(d))}if(n.angle&&n.aim&&!n.clock&&!n.kink&&!n.domeRoute){let d=rn(n.aim,re(e,n.aim[0]*e[0]+n.aim[1]*e[1]+n.aim[2]*e[2])),p=Math.hypot(...d);p>1e-6&&(i=re(d,1/p))}n.item.species==="lavender"&&!n.angle&&!n.kink&&(i=lo(rn([1,0,0],re(e,e[0]))));let s=[n.x,n.y,Wn.floor+(n.thin?n.r:Se.collarD/2*Math.hypot(e[0],e[1]))],r=_h(n.angle||0),o=n.angle?Kn(n.angle):{x:0,z:0},a=_h(n.kink||0),l=we(re(e,Math.cos(a)),re(i,Math.sin(a))),c=rn(re(i,Math.cos(a)),re(e,Math.sin(a))),h=we(re(l,Math.cos(r)),re(c,Math.sin(r))),u=n.kink?so({socket:Qn(s),dir:Qn(e),out:Qn(i),kink:n.kink,bendAt:n.bendAt,domeRoute:n.domeRoute,collarLeafZ:n.collarLeafZ})(o.x,0,n.length+ur(n.kink)+(n.collarLeaf===void 0?0:rt)+o.z):we(we(s,re(e,n.length+(n.collarLeaf===void 0?0:rt)+o.z)),re(i,o.x));return{...Qn(u),...n.foliageLeaves&&{foliageLeaves:n.foliageLeaves},socket:Qn(s),dir:Qn(e),head:Qn(h),out:Qn(i),top:Qn(l),...n.kink&&{kink:n.kink},...n.domeRoute&&{domeRoute:!0,bendAt:n.bendAt},loose:!0,slim:!n.thin,thin:n.thin,length:n.length,len:n.length,segments:n.length/ot.segment,...n.collarLeaf!==void 0&&{collarLeaf:n.collarLeaf,collarLeafZ:n.collarLeafZ},bend:n.angle||0,lean:Math.acos(e[2])*180/Math.PI,azimuth:t*180/Math.PI,peg:n.index,kind:n.item.kind}}var I2=new Float64Array(2);function Mh(n,{s:e,f:t}){let i=$a(n),s=(r,o,[a,l,c,h,u,d,...p])=>{let g=r.species==="lavender"||r.kind==="sprig";return vh({item:r,index:o,vase:i,thin:g,r:g?2.3:Se.shaftD/2,x:a,y:l,sx:c,sy:h,length:u,angle:d,...p.length===3&&{aim:p}})};return{at:new Map(n.map((r,o)=>[r.id,s(r,o,e[o])])),fillers:t.map(([r,...o],a)=>s({kind:r},n.length+a,o)),vase:i}}var op=n=>JSON.stringify(n.map(({species:e,mm:t,width:i,stage:s,form:r})=>[e,t,i,s,r])),ap=n=>Object.values(yh).find(e=>e.flowers.length===n.length&&op(n)===JSON.stringify(e.flowers)),bh=n=>!!ap(n);el();var nl=64e3,tl=(n,e)=>typeof n=="string"?n.slice(0,e):"";function il(n){if(!n||n.v!==1||!Array.isArray(n.flowers)||!n.flowers.length||n.flowers.length>Ft.flowers)throw new Error("This card\u2019s bouquet is incomplete.");let e=new Set,t=n.flowers.map(o=>{if(!o||!Number.isSafeInteger(o.id)||o.id<1||o.id>1e9||e.has(o.id)||!Object.hasOwn($t,o.species)||!Object.hasOwn(mn,o.color)||!or.includes(o.stage)||!Number.isInteger(o.form)||o.form<0||o.form>2||!Number.isFinite(o.width)||o.width<Ft.minWidth||o.width>Ft.maxWidth||o.species!=="lavender"&&(!Number.isFinite(o.mm)||o.mm<Ft.minMm||o.mm>Ft.maxMm))throw new Error("This card contains a bouquet we couldn\u2019t read.");return e.add(o.id),{id:o.id,species:o.species,color:o.color,stage:o.stage,form:o.form,width:o.width,mm:o.species==="lavender"?null:o.mm}}),i=n.loose===!0,s=i&&n.rounded===!0&&bh(t),r=i&&!s?cp(n.stems,t.length):null;return{v:1,wrap:ho(n.wrap),to:tl(n.to,60),from:tl(n.from,60),message:tl(n.message,400),flowers:t,loose:i,rounded:s,...r&&{stems:r}}}var lp=[0,45,50,55,60,65,70];function Eh(n){if(!Array.isArray(n)||n.length!==6&&n.length!==9||!n.every(Number.isFinite))return!1;let[e,t,i,s,r,o,...a]=n;return Math.hypot(e,t)<=60&&Math.hypot(i,s)<=.5&&r>=30&&r<=330&&lp.includes(o)&&a.every(l=>Math.abs(l)<=1)}function cp(n,e){if(!n||!Array.isArray(n.s)||n.s.length!==e||!n.s.every(Eh))return null;let t=Array.isArray(n.f)?n.f:[];return t.length>6||!t.every(i=>Array.isArray(i)&&["sprig","foliage"].includes(i[0])&&Eh(i.slice(1)))?null:{s:n.s.map(i=>[...i]),f:t.map(i=>[...i])}}async function hp(n){let e=n.getReader(),t=[],i=0;try{for(;;){let{done:o,value:a}=await e.read();if(o)break;if(i+=a.byteLength,i>nl)throw new Error("This card\u2019s link is too large.");t.push(a)}}finally{await e.cancel().catch(()=>{})}let s=new Uint8Array(i),r=0;for(let o of t)s.set(o,r),r+=o.byteLength;return s}async function sl(n){let e=/^#?g1([jz])\.([A-Za-z0-9_-]+)$/.exec(n);if(!e||e[2].length>nl*1.4)throw new Error("This card\u2019s link is incomplete.");let t;try{t=Uint8Array.from(atob(e[2].replaceAll("-","+").replaceAll("_","/")),i=>i.charCodeAt(0))}catch{throw new Error("This card\u2019s link is incomplete.")}if(e[1]==="z"){if(!globalThis.DecompressionStream)throw new Error("Try opening this card in a newer browser.");t=await hp(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate")))}if(t.byteLength>nl)throw new Error("This card\u2019s link is too large.");try{return il(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t)))}catch(i){throw new Error(i instanceof SyntaxError?"This card\u2019s link is incomplete.":i.message)}}var Ye=n=>document.getElementById(n),_n=null,ft=null,Di=null,Na=!1,ka="loading",Jc=!1,$c=!1,Ui=window.PETAL_GIFT,hf=!Ui&&new URLSearchParams(location.search).has("preview"),$r=null,Zc=null;Ye("edit-card").hidden=!hf;var qt=null,Fa=!1;async function p2(n){try{if(n&&!qt){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("Sound unavailable");let t=new e,i=t.createGain();i.gain.value=.45,i.connect(t.destination),qt={context:t,gain:i,voices:new Set}}if(n)await qt.context.resume(),qt.gain.gain.setTargetAtTime(.45,qt.context.currentTime,.02);else if(qt){qt.gain.gain.setTargetAtTime(0,qt.context.currentTime,.015);for(let e of qt.voices)try{e.stop()}catch{}qt.voices.clear()}Fa=n,Ye("sound").setAttribute("aria-pressed",String(n)),Ye("sound").querySelector("span").textContent=n?"Sound on":"Sound off",Ye("sound").setAttribute("aria-label",n?"Mute sound":"Turn on sound")}catch{Ye("sound").querySelector("span").textContent="Sound unavailable",Ye("sound").disabled=!0}}function m2(){if(!Fa||!qt||document.hidden)return;let{context:n,gain:e,voices:t}=qt;[523.25,659.25,783.99,1046.5].forEach((i,s)=>{let r=n.createOscillator(),o=n.createGain(),a=n.currentTime+s*.14;r.type="sine",r.frequency.value=i,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(s===3?.022:.043,a+.016),o.gain.exponentialRampToValueAtTime(1e-4,a+1.7),r.connect(o),o.connect(e),r.start(a),r.stop(a+1.8),t.add(r),r.onended=()=>{t.delete(r),r.disconnect(),o.disconnect()}})}Ye("sound").addEventListener("click",()=>p2(!Fa));document.addEventListener("visibilitychange",()=>{document.hidden&&qt?qt.gain.gain.setTargetAtTime(0,qt.context.currentTime,.03):Fa&&qt&&qt.gain.gain.setTargetAtTime(.45,qt.context.currentTime,.03)});function Kc(){Ye("personal-note").hidden=!1,requestAnimationFrame(()=>{document.body.dataset.note="true"})}function g2(n){ka=n,document.body.dataset.phase=n,Ye("open-card").disabled=!Na||n!=="waiting",Ye("skip").hidden=!["arrival","opening"].includes(n),(n==="arrival"||n==="waiting")&&(delete document.body.dataset.note,Ye("personal-note").hidden=!0,Ye("gift-status").textContent=n==="arrival"?"Card arriving.":"Card ready to open.",n==="waiting"&&Na&&$c&&($c=!1,requestAnimationFrame(()=>Ye("open-card").focus({preventScroll:!0})))),n==="opening"&&(m2(),Ye("gift-status").textContent="Card opening."),n==="open"&&(Kc(),Ye("gift-status").textContent=ft.message.trim()?"Card open. Flowers and note.":"Card open. Flowers.")}function tr(n,e=!1){if(clearTimeout(Zc),Di?.terminate(),Di=null,$r&&URL.revokeObjectURL($r),_n?.stop(),ka="fallback",Ye("open-card").hidden=!0,Ye("skip").hidden=!0,e||!ft){document.body.dataset.phase="error",Ye("gift-error").hidden=!1,Ye("gift-error-text").textContent=/newer browser|too large/.test(n.message)?n.message:Ui?"This gift file is incomplete. Ask the sender for another copy.":"This link is incomplete. Ask the sender for the full link.";return}document.body.dataset.phase="fallback",Kc(),Ye("keep").hidden=!0,Ye("gift-status").textContent="The 3D view could not load. Your note is available.",Ye("keep-status").textContent=ft.message.trim()?"The flowers couldn\u2019t load. Your message is still here.":"The flowers couldn\u2019t load in this browser. Retry or try another browser.",Ye("retry-gift").hidden=!1}Ye("retry-gift").addEventListener("click",()=>location.reload());Ye("open-card").addEventListener("click",()=>_n?.open());Ye("open-card").addEventListener("focus",()=>_n?.peek(Ye("open-card").matches(":focus-visible")));Ye("open-card").addEventListener("blur",()=>_n?.peek(!1));new URLSearchParams(location.search).has("embed")&&(document.body.dataset.embed="true");Ui&&(document.getElementById("made-with").textContent="Made with Petal, a bouquet builder for cards and 3D prints.",document.getElementById("make-back")?.remove(),document.querySelector(".petal-tag")?.removeAttribute("href"));matchMedia("(prefers-reduced-motion: reduce)").matches&&(Jc=!0);Ye("skip").addEventListener("click",()=>{_n&&Na?_n.open(!0):Jc=!0});Ye("replay").addEventListener("click",n=>{Ye("keep-status").textContent="",$c=n.detail===0,_n?.replay()});function uf(n,e,t){let i=[],s="";for(let r of e.split(`
`)){for(let o of r.split(/\s+/))if(n.measureText(o).width>t){s&&(i.push(s),s="");for(let a of o)n.measureText(s+a).width>t?(i.push(s),s=a):s+=a}else n.measureText(s?s+" "+o:o).width>t?(i.push(s),s=o):s=s?s+" "+o:o;i.push(s),s=""}return i}Ye("keep").addEventListener("click",async()=>{if(!(!_n||ka!=="open")){Ye("keep").disabled=!0;try{let n=new Image;n.src=_n.capture(),await n.decode();let e=document.createElement("canvas");e.width=1080,e.height=1600;let t=e.getContext("2d"),i=t.createRadialGradient(540,610,70,540,690,1e3);i.addColorStop(0,"#251825"),i.addColorStop(1,"#09080f"),t.fillStyle=i,t.fillRect(0,0,1080,1600);let s=n.width<n.height,r=s?n.width:Math.min(n.width,n.height*.96),o=s?Math.min(n.height*.76,n.width*1.5):n.height,a=(n.width-r)/2,l=s?n.height*.13:0,c=Math.min(1080/r,1020/o);t.drawImage(n,a,l,r,o,(1080-r*c)/2,145+(1020-o*c)/2,r*c,o*c),t.textAlign="center",t.fillStyle="#d9b990",t.font="22px Figtree, sans-serif",ft.to&&x2(t,`FOR ${ft.to.toUpperCase()}`);let h=40,u;do{if(t.font=`500 ${h}px "Cormorant Garamond", Georgia, serif`,u=uf(t,ft.message,880),u.length*h*1.3<=235)break;h-=2}while(h>20);t.fillStyle="#f4e6de";let d=h*1.3,p=1220+Math.max(0,(235-u.length*d)/2);u.forEach((m,_)=>t.fillText(m,540,p+_*d)),t.font='italic 30px "Cormorant Garamond", Georgia, serif',t.fillStyle="#d9b2bb",t.fillText(ft.from?`\u2014 ${ft.from}`:"",540,1510,920),t.font="15px Figtree, sans-serif",t.fillStyle="#8c7b8e",t.fillText("Petal",540,1560);let g=await new Promise(m=>e.toBlob(m,"image/png"));if(!g)throw new Error("Image unavailable");let x=URL.createObjectURL(g),f=document.createElement("a");f.href=x,f.download="petal-keepsake.png",document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(x),1e3),Ye("keep-status").textContent="Image saved."}catch{Ye("keep-status").textContent="The image couldn\u2019t be saved. Try again."}finally{Ye("keep").disabled=!1}}});function x2(n,e){uf(n,e,900).slice(0,2).forEach((t,i)=>n.fillText(t,540,85+i*28))}async function y2(){try{ft=Ui?.packet?await sl(Ui.packet):location.hash?await sl(location.hash):il({v:1,flowers:uh(),loose:!0,rounded:!0,to:"",from:"",message:""})}catch(n){tr(n,!0);return}document.body.dataset.hasMessage=String(ft.message.trim().length>0),Ye("gift-note").textContent=ft.message,Ye("gift-signature").textContent=ft.from?`\u2014 ${ft.from}`:"",Ye("note-heading").textContent=ft.to?`For ${ft.to}`:"Note",Ye("note-heading").classList.toggle("sr",!ft.to),document.title=ft.to?`For ${ft.to} \xB7 Petal`:"A card for you \xB7 Petal";try{let{createGiftScene:n}=await Promise.resolve().then(()=>(cf(),lf));await document.fonts.ready,_n=n(Ye("gift-stage"),ft,{control:Ye("open-card"),onPhase:g2,onNote:Kc,onReady:()=>{Na=!0,Ye("open-card").disabled=ka!=="waiting",Jc&&_n.open(!0)}});let e=Ui?.poses||ft.stems&&Mh(ft.flowers,ft.stems);if(!e&&hf)try{let t=JSON.parse(sessionStorage.getItem("petal:export"))?.poses;Array.isArray(t?.at)&&t.at.length===ft.flowers.length&&ft.flowers.every(i=>t.at.some(([s])=>s===i.id))&&(e=t)}catch{}if(e){_n.attachBouquet(ft.flowers,{...e,at:new Map(e.at)});return}Di=Ui?new Worker($r=URL.createObjectURL(new Blob([Ui.worker],{type:"text/javascript"}))):new Worker(new URL("./gift-worker.js",document.baseURI),{type:"module"}),Zc=setTimeout(()=>tr(new Error("The bouquet took too long to load.")),6e4),Di.onmessage=({data:t})=>{if(clearTimeout(Zc),Di.terminate(),Di=null,$r&&URL.revokeObjectURL($r),t.error){tr(new Error(t.error));return}try{_n.attachBouquet(ft.flowers,t.result)}catch(i){tr(i)}},Di.onerror=()=>tr(new Error("The flowers could not be prepared.")),Di.postMessage({flowers:ft.flowers,loose:ft.loose,rounded:ft.rounded})}catch(n){tr(n)}}y2();})();
