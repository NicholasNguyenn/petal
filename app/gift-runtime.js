(()=>{var ef=Object.defineProperty;var Qt=(n,e)=>()=>(n&&(e=n(n=0)),e);var tf=(n,e)=>{for(var t in e)ef(n,t,{get:e[t],enumerable:!0})};function ir(n,e,t,i){let s=Ot(e,n),r=Ot(i,t),a=Ot(n,t),o=tr(s,s),l=tr(r,r),c=tr(r,a),h=0,u=0;if(o>1e-12||l>1e-12)if(o<=1e-12)u=nr(c/l);else{let d=tr(s,a);if(l<=1e-12)h=nr(-d/o);else{let p=tr(s,r),g=o*l-p*p;h=g>1e-12?nr((p*c-d*l)/g):0,u=(p*h+c)/l,u<0?(u=0,h=nr(-d/o)):u>1&&(u=1,h=nr((p-d)/o))}}return[Ae(n,fe(s,h)),Ae(t,fe(r,u))]}function Jr(n,e=""){let t=n.flatMap(s=>[s.a,s.b]),i=fe(t.reduce(Ae,[0,0,0]),1/t.length);return{label:e,shapes:n,c:i,r:Math.max(...n.map(s=>Math.max(gi(Ot(s.a,i)),gi(Ot(s.b,i)))+s.r))}}function sr(n,e,t=0){if(gi(Ot(n.c,e.c))>n.r+e.r+t)return-1/0;let i=(a,o)=>a.shapes.filter(l=>gi(Ot(l.a,o.c))<=l.r+o.r+t+gi(Ot(l.b,l.a))).map(l=>[l,l.r+gi(Ot(l.b,l.a))]),s=i(e,n),r=-1/0;for(let[a,o]of i(n,e))for(let[l,c]of s)gi(Ot(a.a,l.a))<=o+c+t&&(r=Math.max(r,nf(a,l,t)));return r}var Ae,Ot,fe,tr,nr,gi,et,Zr,Kc,nf,Fa=Qt(()=>{Ae=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Ot=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],fe=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],tr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],nr=n=>Math.max(0,Math.min(1,n)),gi=n=>Math.hypot(n[0],n[1],n[2]),et=(n,e,t)=>({a:n,b:e,r:t}),Zr=(n,e)=>({a:n,b:n,r:e});Kc=(n,e,t,i)=>{let[s,r]=ir(n,e,t,i);return gi(Ot(s,r))},nf=(n,e,t=0)=>n.r+e.r+t-Kc(n.a,n.b,e.a,e.b)});function Ga(n){let e=n-we.first,t=Math.ceil(e/120),i=Math.ceil(e/t/15)*15;return[we.first,...Array.from({length:t},(s,r)=>r<t-1?i:e-i*(t-1))]}function os(n,e=we.headAngle){let t=e*Math.PI/180,i=xi(e).x,s=n[0]+i,r=n[2]-we.mouthZ;return[-Math.cos(t)*s+Math.sin(t)*r,-n[1],Math.sin(t)*s+Math.cos(t)*r]}function uf(n=12,{classic:e=!0}={}){let t=n===30&&!e,i=[40,55,65,45,60,55,40,65,50,60,45,55,...n>=18?[40,45,40,45,40,40]:[],...n>=24?[45,50,40,50,45,40]:[],...n===30?[40,45,50,40,45,50]:[]],s=Bf(`${i.length} pink roses`),r={},a=[...i.keys()].sort((o,l)=>i[l]-i[o]||o-l);return s.map((o,l)=>{let c=t?a.indexOf(l)<12?"open":a.indexOf(l)<24?"half":"bud":i[l]>=60?"open":i[l]>=50?"half":"bud";return r[c]=(r[c]??-1)+1,{...o,mm:t&&c==="half"?Math.max(45,i[l]):i[l],width:t&&i[l]<=45?1.25:i[l]<=45?.75:1,stage:c,form:r[c]%Va.length,color:t?hf[l]:["blush","pink","berry","pink"][l%4]}})}function lh(n,e=0,t=!1){let i=new Set([0,n]);t&&i.add(1),e&&(i.add(1),i.add(2)),eo(n,t)>1&&i.add(2);let s=[...i].sort((a,o)=>a-o),r=[];for(let a=0;a+1<s.length;a++){let o=s[a+1]-s[a],l=Math.ceil(o/4);for(let c=0,h=s[a];c<l;c++){let u=Math.floor(o/l)+(c<o%l?1:0);r.push({start:h,units:u,bent:!!e&&h===1}),h+=u}}return r}function mf(n,e,t){let i=rt.segment,s=dt(e),r=(n-2)*i+(eo(n,t)>1?ct:0),a=0,o=rt.boss+i+(t?ct:0)+10;return e?(a=20/s*(1-Math.cos(s)),o+=20/s*Math.sin(s)):o+=20,{x:a+Math.sin(s)*r,z:o+Math.cos(s)*r}}function ch(n,e,t=rt.maxLean){let i=e===1?0:eh*Math.sqrt((n+.5)/e),s=Math.atan(i*Math.tan(dt(t))/eh),r=s*180/Math.PI,a=n*137.508%360,o=dt(a);return{i:n,lean:r,azimuth:a,a:o,dir:{x:Math.sin(s)*Math.cos(o),y:Math.sin(s)*Math.sin(o),z:Math.cos(s)},socket:{x:i*Math.cos(o),y:i*Math.sin(o),z:rt.soil},side:{x:Math.cos(s)*Math.cos(o),y:Math.cos(s)*Math.sin(o),z:-Math.sin(s)}}}function hh(n,e,t,i){let s=dt(n.lean+t),r=a=>n.socket[a]+n.side[a]*e.x+n.dir[a]*e.z;return{x:r("x"),y:r("y"),z:r("z"),socket:n.socket,dir:n.dir,out:n.side,lean:n.lean,bend:t,azimuth:n.azimuth,peg:n.i,head:{x:Math.sin(s)*Math.cos(n.a),y:Math.sin(s)*Math.sin(n.a),z:Math.cos(s)},...i}}function th(n,e,t,i,s,r){let a=ch(e,t,r),o=pf(a.lean,i);return hh(a,mf(i,o,n),o,{segments:i,ring:s})}function nh(n,e,t,i,s){let r=ch(n,e,s),a=xf(r.lean),o=gf(t),l=dt(a),c=a?{x:o/l*(1-Math.cos(l)),z:Kn.foot+o/l*Math.sin(l)}:{x:0,z:Kn.foot+o};return hh(r,c,a,{len:o,segments:0,thin:!0,ring:i})}function uh(n){let e=yf(n);return rr.has(e)||(rr.size>16&&rr.clear(),rr.set(e,_f(n))),rr.get(e)}function _f(n){let e=null;for(let t of[25,30,35,40]){let i=vf(n,t),s=Mf(n,i).length;if((!e||s<e.n)&&(e={a:i,n:s}),!s)break}return e.a}function vf(n,e,t=!1){let i=n.length,s=new Map,r=[];if(!i)return{at:s,fillers:r};let a=Math.min(40-i,Math.round(.8*i)),o=i+a,l=new Set(Array.from({length:a},(D,N)=>Math.floor((N+.5)*o/a))),c=Array.from({length:o},(D,N)=>N).filter(D=>!l.has(D)),h=Math.max(1,Math.round(.25*i)),u=Math.round(.4*i),d=n.filter(D=>D.species==="lavender"),p=n.filter(D=>D.species!=="lavender").sort((D,N)=>D.mm-N.mm||D.id-N.id),g=[...d,...p].slice(0,h),x=[...p.filter(D=>!g.includes(D)),...d.filter(D=>!g.includes(D))],f=p.filter(D=>!g.includes(D)).slice(-u),m=D=>D*137.508%360,_=(D,N)=>{let U=Math.abs(m(D)-m(N))%360;return Math.min(U,360-U)},y=(D,N,U)=>{let X=[...U],Z=new Map;return[...D].sort((ee,V)=>ee.species.localeCompare(V.species)||ee.id-V.id).map(ee=>{let V=`${ee.species}|${ee.color}`,Y=Z.get(V)||[],he=xe=>Y.length?Math.min(...Y.map(Ue=>_(xe,Ue))):-xe,be=X.reduce((xe,Ue)=>he(Ue)>he(xe)?Ue:xe);return X.splice(X.indexOf(be),1),Z.set(V,[...Y,be]),[ee,N,be]})},v=x.filter(D=>!f.includes(D)),R=[...y(g,"top",c.slice(0,h)),...y(f,"focal",c.slice(h,h+f.length)),...y(v,"collar",c.slice(h+f.length))],T=(D,N,U,X)=>D.species==="lavender"?nh(U,o,X,N,e):th(Zt[D.species].leaves,U,o,X,N,e),A=jc-rt.rim,k=R.map(([D,N,U],X)=>{let Z=rt.rim+ff[N]*A-(D.species==="lavender"?0:.3*D.mm)+Kr[X%Kr.length],ee=2;for(let V=3;V<=8;V++)Math.abs(T(D,N,U,V).z-Z)<Math.abs(T(D,N,U,ee).z-Z)&&(ee=V);return{f:D,ring:N,i:U,want:Z,k:ee}}),M=new Map,S=(D,N)=>{let U=`${D.f.id}|${D.i}|${N}`;if(!M.has(U)){let X=T(D.f,D.ring,D.i,N);M.set(U,{p:X,B:Fi(D.f,X,!1)})}return M.get(U)},F=new Map,q=(D,N,U)=>{let X=`${D.f.id}|${D.i}|${N}`,Z=`${U.f.id}|${U.i}|${U.k}`,ee=D.f.id<U.f.id?`${X}|${Z}`:`${Z}|${X}`;return F.has(ee)||F.set(ee,Math.max(0,sr(S(D,N).B,S(U,U.k).B,Oi))),F.get(ee)},J=(D,N)=>k.reduce((U,X)=>X===D?U:U+q(D,N,X),Math.max(0,cr(S(D,N).B))),P=(D,N)=>1e3*J(D,N)+((S(D,N).p.z-D.want)/25)**2+.15*N;for(let D of n)D.species!=="lavender"&&Xa(D);let O=t?1/0:Date.now()+1500;for(let D=0;D<80&&Date.now()<O;D++){let N=null,U=1e-6;for(let X of k.filter(Z=>J(Z,Z.k)>0)){let Z=P(X,X.k);for(let ee of[-2,-1,1,2]){let V=X.k+ee;V>=2&&V<=8&&Z-P(X,V)>U&&(U=Z-P(X,V),N=[X,V])}}if(!N)break;N[0].k=N[1]}let H=k.map(D=>(s.set(D.f.id,{...S(D,D.k).p}),Fi(D.f,s.get(D.f.id))));if(k.forEach((D,N)=>{let U=s.get(D.f.id),X=eo(U.segments,!!Zt[D.f.species].leaves);for(let Z=0;Z<X;Z++){let ee=null;for(let V of[0,30,-30,60,-60,90,-90,120,-120,150,-150,180]){U.leafTurn=Z?[U.leafTurn[0],V]:[V,0];let Y=Jr(Qr(U,!0,D.f.species).leaves),he=Math.max(cr(Y),...H.map((be,xe)=>xe===N?-1/0:sr(Y,be,Oi)));if((!ee||he<ee.worst)&&(ee={worst:he,turn:[...U.leafTurn]}),he<=0)break}U.leafTurn=ee.turn,H[N]=Fi(D.f,U)}}),t)return{at:s,fillers:r};for(let[D,N]of[...l].entries()){let U=N<o/2?"sprig":"foliage",X=U==="sprig"?0:hr.foliage.reach,Z=rt.rim+(U==="sprig"?.65:.2)*A-X+Kr[D%Kr.length],ee=Y=>U==="sprig"?nh(N,o,Y,"filler",e):th(!1,N,o,Y,"filler",e),V=[2,3,4,5,6,7].map(ee).filter(Y=>Y.z<=jc-X).sort((Y,he)=>Math.abs(Y.z-Z)-Math.abs(he.z-Z)).map(Y=>({p:Y,B:Fi({kind:U},Y)})).find(({B:Y})=>cr(Y)<=0&&H.every(he=>sr(Y,he,Oi)<=0));V&&(H.push(V.B),r.push({...V.p,kind:U}))}return{at:s,fillers:r}}function Mf(n,{at:e,fillers:t}){let i=[],s=[...n.map(r=>Fi(r,e.get(r.id))),...t.map(r=>Fi(r,r))];return s.forEach((r,a)=>{cr(r)>0&&i.push({a:r.label,b:"bucket",depth:cr(r)});for(let o of s.slice(a+1)){let l=sr(r,o,Oi);l>0&&i.push({a:r.label,b:o.label,depth:l})}}),i.sort((r,a)=>a.depth-r.depth)}function Wa(n){let e=Math.min(xn.span,n-25),t=[];for(let i=0;i<xn.nodes;i++){let s=i/xn.nodes,r=n-e+e*(1-Math.pow(1-s,1.15)),a=1-.48*s;for(let o of[-1,1])t.push({s:r+o*.7,x:o*xn.reach*(1-.65*s),rx:xn.rx*a,ry:xn.ry*(1-.3*s),angle:o*24+(i%2?5:-5)});t.push({s:r+1,x:0,rx:1.8*a,ry:2.6*(1-.3*s),angle:i%2?8:-8})}return t.push({s:n-1,x:0,rx:1.5,ry:2.5,angle:0}),t}function Xa(n){let e=JSON.stringify([n.species,n.width,n.mm,n.stage,n.form||0]);if(or.has(e))return or.get(e);let t=Ef(n);return or.size>96&&or.clear(),or.set(e,t),t}function Ef(n){let e=[];for(let t of io(n)){if(t.piece==="center"){e.push(Zr([0,0,t.z+5],10));continue}if(!t.tiers)continue;let i=t.scale;t.core&&e.push(...Tf(t.core,i,t.z)),t.tiers.some(s=>!s.flat)&&e.push(et([0,0,t.z],[0,0,t.z+10*i],6*i));for(let s of t.tiers)for(let r=0;r<s.n;r++)e.push(...Cf(s,dt(r*360/s.n+s.phase),i,t.z))}return e}function Tf(n,e,t){let i=n.at(-1)[1]*e,s=[[0,0],...n.map(([x,f])=>[x*e,f*e]),[0,i]],r=s.slice(1).map((x,f)=>[s[f],x]),a=([x,f],[[m,_],[y,v]])=>{let R=y-m,T=v-_,A=Math.max(0,Math.min(1,((x-m)*R+(f-_)*T)/(R*R+T*T||1)));return Math.hypot(x-m-A*R,f-_-A*T)},o={c:0,r:0};for(let x=0;x<=i;x+=.25){let f=Math.min(...r.map(m=>a([0,x],m)));f>o.r&&(o={c:x,r:f})}let l=[[6*e,0],...s.slice(1,-1).map(([x,f])=>[Math.max(0,x-wf*e),f])],c=Array.from({length:rs},(x,f)=>{let m=2*Math.PI*f/rs,_=([y,v])=>[y*Math.cos(m),y*Math.sin(m),t+v];return l.slice(1).map((y,v)=>({a:_(l[v]),b:_(y),r:0,k:f}))}),h=(x,f)=>{if(Math.hypot(x[0],x[1],x[2]-t-o.c)<=o.r||Math.hypot(x[0],x[1])<=6*e&&x[2]-t<=10*e)return;let m=Math.round(f*rs/(2*Math.PI)),_=null,y=1/0;for(let v of[-1,0,1])for(let R of c[((m+v)%rs+rs)%rs]){let[,T]=ir(x,x,R.a,R.b),A=Math.hypot(...Ot(x,T));A<y&&(y=A,_=R)}_.r=Math.max(_.r,y)},u=[];for(let[[x,f],[m,_]]of r){let y=Math.max(1,Math.ceil(Math.hypot(m-x,_-f)/Oa));for(let v=0;v<=y;v++)u.push([x+(m-x)*v/y,f+(_-f)*v/y])}let d=Math.max(...s.map(x=>x[0])),p=Math.ceil(2*Math.PI*d/Oa);for(let x=0;x<p;x++){let f=2*Math.PI*x/p;for(let[m,_]of u)h([m*Math.cos(f),m*Math.sin(f),t+_],f)}let g=Oa*Math.SQRT1_2+dh;return[Zr([0,0,t+o.c],o.r),...c.flat().filter(x=>x.r>0).map(x=>({...et(x.a,x.b,x.r+g),core:!0}))]}function Af(n,e,t,i,s){let[r,a,o]=ki(n,e,t);return s!==void 0?[r,a,i?s:s+n.thick+n.cup*t*t*ki(n,e,1)[1]+n.curl*n.len*e*e]:[r,a,i?o-n.thick*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)*Math.sqrt(1+(2*n.cup*t)**2):o]}function Cf(n,e,t,i){let s=Math.cos(dt(n.tilt)),r=Math.sin(dt(n.tilt)),a=Math.cos(e),o=Math.sin(e),l=n.flat?-n.h:void 0,c=([f,m,_])=>{let y=f*s-_*r+n.r,v=f*r+_*s+n.h;return[t*(y*a-m*o),t*(y*o+m*a),t*v+i]},h=(f,m,_)=>c(Af(n.petal,f,m,_,l)),u=(f,m)=>fe(Ae(h(f,m,!1),h(f,m,!0)),.5),d=Math.max(2,Math.ceil(t*n.petal.len/Rf)),p=Array.from({length:d},(f,m)=>{let _=(m+.5)/d,y=Math.min(4,Math.max(1,Math.ceil(Math.sqrt(t*n.petal.cup*ki(n.petal,_,1)[1]/.75)))),v=Array.from({length:y+1},(R,T)=>u(_,-1+2*T/y));return v.slice(1).map((R,T)=>({a:v[T],b:R,r:0}))}).flat(),g=[!1,!0].map(f=>Array.from({length:ka+1},(m,_)=>Array.from({length:za+1},(y,v)=>h(_/ka,v/za*2-1,f)))),x=(f,m)=>{let[,_]=ir(f,f,m.a,m.b);return Math.hypot(...Ot(f,_))};for(let f=0;f<ka;f++)for(let m=0;m<za;m++){let _=[0,1].flatMap(R=>[g[R][f][m],g[R][f+1][m],g[R][f][m+1],g[R][f+1][m+1]]),y=fe(_.reduce((R,T)=>Ae(R,T),[0,0,0]),1/8),v=p.reduce((R,T)=>x(y,T)<x(y,R)?T:R);v.r=Math.max(v.r,..._.map(R=>x(R,v)))}return p.filter(f=>f.r>0).map(f=>et(f.a,f.b,f.r+dh))}function Ya(n){let e=Gn(n.out),t=Gn(n.dir),i=lr(t,e),s=Gn(n.socket),r=dt(n.kink||0),a=(n.bendAt??we.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?ct:0)+lt.straight;return(n.kink||0)>30?(o,l,c)=>{let h=s,u=t,d=e,p=0,g=f=>{h=Ae(h,fe(u,f)),p+=f},x=(n.bendAt??we.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?ct:0);if(c<=x)return Ae(Ae(Ae(s,fe(e,o)),fe(i,l)),fe(t,c));g(x);for(let f of qa(n.kink)){if(c<=p+lt.straight)return Ae(Ae(Ae(h,fe(d,o)),fe(i,l)),fe(u,c-p));g(lt.straight);let m=lt.arc/dt(f),_=Math.min(lt.arc,c-p)/m;h=Ae(Ae(h,fe(u,m*Math.sin(_))),fe(d,m*(1-Math.cos(_))));let y=Ae(fe(u,Math.cos(_)),fe(d,Math.sin(_)));if(d=Ot(fe(d,Math.cos(_)),fe(u,Math.sin(_))),u=y,c<=p+lt.arc)return Ae(Ae(h,fe(d,o)),fe(i,l));p+=lt.arc}return Ae(Ae(Ae(h,fe(d,o)),fe(i,l)),fe(u,c-p))}:(o,l,c)=>{if(!r||c<=a)return Ae(Ae(Ae(s,fe(e,o)),fe(i,l)),fe(t,c));let h=lt.arc/r,u=Math.min(c-a,lt.arc)/h,d=Math.max(0,c-a-lt.arc),p=Ae(fe(t,Math.cos(u)),fe(e,Math.sin(u))),g=Ot(fe(e,Math.cos(u)),fe(t,Math.sin(u))),x=Ae(Ae(s,fe(t,a+h*Math.sin(u))),fe(e,h*(1-Math.cos(u))));return Ae(Ae(Ae(x,fe(g,o)),fe(i,l)),fe(p,d))}}function Ba(n){if(n<1e-6)return[];let e=[],t=Number(n.toFixed(3));for(;t>120+1e-6;){let i=Math.ceil(t/120),s=Math.min(120,t-30*(i-1));e.push(Number(s.toFixed(3))),t=Number((t-s).toFixed(3))}if(t<30-1e-6)throw new RangeError("stem run is too short for its socket");return e.push(Number(t.toFixed(3))),e}function no(n){let e=(h,u)=>u>1e-6&&u<h-1e-6?[...Ba(u),...Ba(h-u)]:Ba(h),t=n.kink?n.bendAt:n.length,i=n.collarLeaf===void 0?-1:n.collarLeafZ,s=n.domeRoute?e(t,i<=t?i:-1):Ga(n.length),r=n.domeRoute&&n.kink?e(n.length-n.bendAt,i-n.bendAt-to(n.kink)):[],a=[],o=0,l=h=>{let u={piece:"stem",length:h,start:o,end:o+h};a.push(u),o+=h,Math.abs(o-(n.collarLeafZ??-1))<1e-6&&(a.push({piece:"leaf",start:o,end:o+ct}),o+=ct)},c=()=>{for(let h of qa(n.kink))a.push({piece:"bend",angle:h,start:o,end:o+30}),o+=30;Math.abs(o-(n.collarLeafZ??-1))<1e-6&&(a.push({piece:"leaf",start:o,end:o+ct}),o+=ct)};return n.domeRoute?(s.forEach(l),n.kink&&c(),r.forEach(l)):s.forEach((h,u)=>{l(h),u===0&&n.kink&&c()}),a}function Pf(n,e){let t=Ya(n),i=[],s=[],r=we.collarD/2,a=(h,u,d)=>et(t(0,0,h),t(0,0,u),d),o=(h,u)=>a(h-u*.5,h-u*2.5,3);for(let h of no(n)){if(h.piece==="stem"&&i.push(a(h.start+4,h.end,we.shaftD/2),a(h.start+4,h.start+we.socketH,r),o(h.start+we.socketH+we.shoulder,1),a(h.end-we.topH,h.end,r),o(h.end-we.topH-we.shoulder,-1)),h.piece==="bend"){i.push(a(h.start,h.start+lt.straight,r));let u=lt.arc/dt(h.angle)*(1-Math.cos(dt(h.angle)/8));for(let d=0;d<4;d++)i.push(a(h.start+lt.straight+lt.arc*d/4,h.start+lt.straight+lt.arc*(d+1)/4,r+u))}if(h.piece==="leaf"&&e){let u=dt(n.collarLeaf),d=p=>t(p*Math.cos(u),p*Math.sin(u),h.start+ct/2);for(let p=0;p<32;p++){let g=dt(p*360/32);s.push(et(t(0,0,h.start+ct/2),t(4.5*Math.cos(g),4.5*Math.sin(g),h.start+ct/2),1.6))}s.push(et(d(6),d(42),6.5)),i.push(...s)}}let l=n.length+to(n.kink)+(n.collarLeaf===void 0?0:ct);if(n.bend){let h=xi(n.bend).x;for(let u=0;u<=4;u++){let d=-h*(1-u/4),p=we.inputTop+(we.printTop-we.inputTop)*u/4,g=os([d,0,0],n.bend),x=os([d,0,p],n.bend);i.push(et(t(g[0],g[1],l+g[2]),t(x[0],x[1],l+x[2]),r+.5))}}let c=n.bend?xi(n.bend):{x:0,z:0};return{shapes:i,leaves:s,end:t(c.x,0,l+c.z)}}function Qr(n,e,t,i=!0){if(n.domeRoute&&n.slim&&!n.thin)return Pf(n,i);let s=Gn(n.out),r=Gn(n.dir),a=lr(r,s),o=Gn(n.socket),l=[],c=(A,k,M)=>Ae(Ae(Ae(o,fe(s,A)),fe(a,k)),fe(r,M)),h=dt(n.bend);if(n.loose&&!n.thin){if(!n.slim)return{shapes:[et(c(0,0,4),c(0,0,n.length-4),4)],leaves:[],end:c(0,0,n.length)};let A=n.collarLeaf===void 0?0:ct,k=[],M=to(n.kink),S=Ya(n);if(M?l.push(et(c(0,0,4),c(0,0,we.first),we.shaftD/2),et(S(0,0,we.first+M),S(0,0,n.length+M+A),we.shaftD/2)):l.push(et(c(0,0,4),c(0,0,n.length+A),we.shaftD/2)),A&&i){let D=dt(n.collarLeaf),N=U=>S(U*Math.cos(D),U*Math.sin(D),(n.collarLeafZ??we.first)+ct/2);for(let U=0;U<32;U++){let X=dt(U*360/32);k.push(et(S(0,0,n.collarLeafZ+ct/2),S(4.5*Math.cos(X),4.5*Math.sin(X),n.collarLeafZ+ct/2),1.6))}k.push(et(N(6),N(42),6.5)),l.push(...k)}let F=we.collarD/2,q=(D,N)=>et(c(0,0,D-N*.5),c(0,0,D-N*2.5),3),J=Ga(n.length);l.push(et(c(0,0,F),c(0,0,we.socketH),F),q(we.socketH+we.shoulder,1));let P=(D,N)=>et(S(0,0,D-N*.5),S(0,0,D-N*2.5),3),O=0;if(J.forEach((D,N)=>{let U=O+D,X=M&&N===0,Z=U+(U===n.collarLeafZ?A:0)+(X?M:0);if(l.push((O?P:q)(U-we.topH-we.shoulder,-1)),X){l.push(et(c(0,0,U-we.topH),c(0,0,U+lt.straight),F));for(let ee=0;ee<4;ee++)l.push(et(S(0,0,U+lt.straight+lt.arc*ee/4),S(0,0,U+lt.straight+lt.arc*(ee+1)/4),F+lt.arc/dt(n.kink)*(1-Math.cos(dt(n.kink)/8))));l.push(et(S(0,0,Z),S(0,0,Z+we.socketH),F),P(Z+we.socketH+we.shoulder,1))}else N<J.length-1?l.push(et(S(0,0,U-we.topH),S(0,0,Z+we.socketH),F),P(Z+we.socketH+we.shoulder,1)):l.push(et(S(0,0,U-we.topH),S(0,0,U),F));O=Z}),n.bend){let D=xi(n.bend).x;for(let N=0;N<=4;N++){let U=-D*(1-N/4),X=we.inputTop+(we.printTop-we.inputTop)*N/4,Z=os([U,0,0],n.bend),ee=os([U,0,X],n.bend);l.push(et(S(Z[0],Z[1],n.length+M+A+Z[2]),S(ee[0],ee[1],n.length+M+A+ee[2]),we.collarD/2+.5))}}let H=n.bend?xi(n.bend):{x:0,z:0};return{shapes:l,leaves:k,end:S(H.x,0,n.length+M+A+H.z)}}if(n.thin){let A=h?n.len/h:0,k=J=>h*J/n.len,M=n.loose?0:Kn.foot,S=J=>h?c(A-A*Math.cos(k(J)),0,M+A*Math.sin(k(J))):c(0,0,M+J),F=J=>Ae(fe(s,Math.sin(k(J))),fe(r,Math.cos(k(J)))),q=J=>Ae(fe(s,Math.cos(k(J))),fe(r,-Math.sin(k(J))));n.loose||l.push(et(c(0,0,0),c(0,0,Kn.foot),5));for(let J=0;J<6;J++)l.push(et(S(n.len*J/6),S(n.len*(J+1)/6),2.3));if(t==="lavender"){let J=lr(r,s);for(let P of Wa(n.len)){let O=dt(P.angle),H=Ae(fe(F(P.s),Math.cos(O)),fe(q(P.s),-Math.sin(O))),D=Ot(Ae(S(P.s),fe(q(P.s),P.x)),fe(J,xn.thick/2)),N=Math.max(0,P.ry-P.rx);l.push(et(Ot(D,fe(H,N)),Ae(D,fe(H,N)),Math.hypot(P.rx,xn.thick/2)))}}else{let J=F(n.len),P=q(n.len),O=Ae(S(n.len),fe(J,St.hubH-St.socket));l.push(et(Ae(S(n.len),fe(J,3-St.socket)),Ae(O,fe(J,-3)),St.hubD/2+.6));for(let H=0;H<St.fins;H++){let D=2*Math.PI*H/St.fins,N=Ae(fe(P,Math.cos(D)),fe(lr(J,P),Math.sin(D))),U=Ae(O,fe(N,St.root));for(let[X,Z]of St.twigs){let ee=dt(X),V=Ae(U,fe(Ae(fe(J,Math.cos(ee)),fe(N,Math.sin(ee))),Z));l.push(et(U,V,1.6),Zr(V,5.8))}}}return{shapes:l,end:S(n.len)}}let u=rt.stemD/2,d=rt.segment,p=(A,k,M)=>{let S=dt((n.leafTurn||[0,0])[A]);return Ae(fe(k,Math.cos(S)),fe(M,Math.sin(S)))},g=[],x=(A,k)=>{let M=et(Ae(A,fe(k,6)),Ae(A,fe(k,42)),6.5);g.push(M),i&&l.push(M)},f=rt.boss+d;l.push(et(c(0,0,0),c(0,0,f),u)),e&&(x(c(0,0,f+1),p(0,s,a)),f+=ct),l.push(et(c(0,0,f),c(0,0,f+10),u));let m=h?20/h:0,_=A=>h?c(m-m*Math.cos(h*A/3),0,f+10+m*Math.sin(h*A/3)):c(0,0,f+10+20*A/3);for(let A=0;A<3;A++)l.push(et(_(A),_(A+1),u));let y=Ae(fe(s,Math.sin(h)),fe(r,Math.cos(h))),v=_(3),R=Ae(fe(s,Math.cos(h)),fe(r,-Math.sin(h)));eo(n.segments,e)>1&&(x(Ae(v,fe(y,1)),p(1,a,fe(R,-1))),v=Ae(v,fe(y,ct)));let T=(n.segments-2)*d;return T&&l.push(et(v,Ae(v,fe(y,T)),u)),{shapes:l,leaves:g,end:Ae(v,fe(y,T))}}function ih(n,e){let t=Gn(n.out),i=Gn(n.dir),s=dt(n.bend+(n.kink||0)),r=Gn(n),a=Ae(fe(t,Math.cos(s)),fe(i,-Math.sin(s))),o=lr(i,t),l=Gn(n.head),c=h=>Ae(Ae(Ae(r,fe(a,h[0])),fe(o,h[1])),fe(l,h[2]));return e.map(h=>et(c(h.a),c(h.b),h.r))}function Fi(n,e,t=!0){if(n.kind){let{shapes:s}=Qr(e,!1,n.kind);return Jr(n.kind==="sprig"?s:[...s,...ih(e,Lf(e.foliageLeaves||(e.slim?we.foliageLeaves:hr.foliage.leaves),e.slim?we.foliageHubH:10))],n.kind==="sprig"?"baby's breath":"foliage spray")}let{shapes:i}=Qr(e,!!Zt[n.species].leaves,n.species,t);return Jr(n.species==="lavender"?i:[...i,...ih(e,Xa(n))],`${n.species}${n.mm?` ${n.mm} mm`:""}`)}function cr(n){let e=-1/0;for(let t of n.shapes)for(let i of[t.a,t.b]){if(i[2]-t.r>=rt.rim+Oi)continue;let s=Math.hypot(i[0],i[1]);e=Math.max(e,Math.min(s+t.r+Oi-rt.rimInner,If+t.r+Oi-s))}return e}function jr(n,e,t){if(/\b(this|that|selected)\b/.test(n)){let l=e.find(c=>c.id===t);return l?[l]:$t("Select a flower first: click a bloom or a dot on its card.")}let s=oh.find(([l])=>new RegExp(`\\b${l}\\b`).test(n)),r=s?e.filter(l=>l.species===s[1]):e;if(s&&!r.length)return $t(`There aren't any ${Zt[s[1]].plural} in the bouquet yet. Try adding one.`);let a=/\bleft\b/.test(n)&&"left"||/\bright\b/.test(n)&&"right";if(a){let l=bf(e),c=[...r].sort((h,u)=>l.get(h.id).x-l.get(u.id).x);return[a==="left"?c[0]:c[c.length-1]]}if(s)return s[0]===s[1]&&s[1]!=="lavender"&&Zt[s[1]].plural!==s[0]&&r.length>1&&!/\b(all|every)\b/.test(n)?$t(`Which ${s[1]}? Say "left" or "right", or select one in the bouquet.`):r;let o=e.find(l=>l.id===t);return o?[o]:e}function Df(n){let e=[];for(let t of n.split(/,|\band\b|&|\+/)){let i=t.trim();if(!i)continue;let s=i.match(new RegExp(`^(${rf})\\s+(?:([a-z]+)\\s+)?([a-z]+)$`));if(!s)return/^-\s*\d/.test(i)?$t("A flower count has to be 1 or more."):null;let r=/\d/.test(s[1])?parseInt(s[1],10):rh[s[1]],a=lf(s[3]);if(!a)return $t(`Petal doesn't have a design for ${s[3]} yet. It can make roses, dahlias, tulips, daisies and lavender.`);if(s[2]&&!yn[s[2]])return $t(`"${s[2]}" isn't an available color. Try ${Object.keys(yn).slice(0,5).join(", ")} or another from the list.`);if(r<1)return $t(`A bouquet can't have zero ${Zt[a].plural}. Use a count of 1 or more.`);e.push({species:a,color:s[2],count:r})}return e.length?e:null}function Uf(n,e,t){return n.length>kt.flowers?$t(`That's ${n.length} flowers, and this demo can arrange up to ${kt.flowers}. Try fewer.`):{ok:!0,fresh:t,flowers:n,message:e}}function Ff(n,e,t=null){Ha=Math.max(Ha,1+Math.max(0,...e.map(p=>p.id)));let i=n.toLowerCase().trim().replace(/[.!?]+$/,"").replace(/^(please\s+|can you\s+|i want\s+|make me\s+|give me\s+)+/,"");if(!i)return $t(`Type what you'd like, such as "two daisies and one tulip".`);if(/^(start over|clear|reset|empty( the)? (bucket|bouquet))$/.test(i))return{ok:!0,fresh:!0,flowers:[],message:"Emptied the bucket."};let s=e.map(p=>({...p})),r=p=>s.find(g=>g.id===p.id),a=i.match(/\b(wider|broader|fuller|narrower|slimmer|thinner)\b/);if(a&&/petal/.test(i)){let p=jr(i,e,t);if(p.ok===!1)return p;let g=p.filter(f=>f.species!=="lavender");if(!g.length)return $t("Lavender has no petals to change. Pick a different flower.");let x=/wider|broader|fuller/.test(a[1])?.25:-.25;for(let f of g){let m=f.width+x;if(f.species==="tulip"&&m>1)return $t("Tulip petals are already as wide as they can print without supports. Try narrower, or another flower.");if(m>kt.maxWidth||m<kt.minWidth)return $t(`Those petals are already as ${x>0?"wide":"narrow"} as this demo allows. Try the opposite, or another flower.`);r(f).width=m}return{ok:!0,flowers:s,message:`Made petals ${x>0?"wider":"narrower"} on ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let o=i.match(/(-?\d+)\s*(mm|millimet)/),l=/\b(bigger|larger|smaller)\b/.test(i);if(o||l){let p=jr(i,e,t);if(p.ok===!1)return p;let g=p.filter(x=>x.species!=="lavender");if(!g.length)return $t("Lavender has no bloom size to change. Pick a different flower.");for(let x of g){let f=o?parseInt(o[1],10):x.mm+(/smaller/.test(i)?-10:10);if(f<kt.minMm||f>kt.maxMm)return $t(`${f} mm is outside the ${kt.minMm} to ${kt.maxMm} mm range for a bloom. Try a size in that range.`);r(x).mm=f}return{ok:!0,flowers:s,message:`Resized ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let c=i.match(/^(remove|take out|take away|without|no)\s+(.+)$/);if(c&&!/^\d/.test(c[2])){let p=/^(a|an|one)\s/.test(c[2]),g=jr(p?c[2].replace(/^(a|an|one)\s/,"all "):c[2],e,t);if(g.ok===!1)return g;let x=new Set((p?g.slice(-1):g).map(f=>f.id));return{ok:!0,flowers:s.filter(f=>!x.has(f.id)),message:`Removed ${x.size} ${x.size===1?"flower":"flowers"}.`}}let h=i.match(/^(?:make|turn|change|color)\s+(.+?)\s+(?:to\s+|into\s+)?([a-z]+)$/);if(h){if(!yn[h[2]])return $t(`"${h[2]}" isn't an available color. Choose from ${Object.keys(yn).join(", ")}.`);let p=jr(h[1],e,t);return p.ok===!1?p:(p.forEach(g=>{r(g).color=h[2]}),{ok:!0,flowers:s,message:`Changed ${p.length===1?`one ${p[0].species}`:`${p.length} flowers`} to ${h[2]}.`})}let u=i.match(/^(?:add|plus|also)\s+(.+)$/),d=Df(u?u[1]:i);if(d&&d.ok===!1)return d;if(d){let p=d.flatMap(g=>Array.from({length:Math.min(g.count,kt.flowers+1)},(x,f)=>af(g.species,g.color,f+(u?s.filter(m=>m.species===g.species).length:0))));return d.some(g=>g.count>kt.flowers)?$t(`That's too many, and this demo can arrange up to ${kt.flowers} flowers. Try fewer.`):Uf(u?[...s,...p]:p,`${u?"Added":"Arranged"} ${Nf(d)}.`,!u)}return $t(`This demo didn't understand that. Try "add a tulip", "wider petals on the left daisy", or "make the roses peach".`)}function kf(n,e=0){let t=fh[e],i=n.filter(r=>!r.flat),s=Math.min(...i.map(r=>r.tilt));return n.map((r,a)=>{let o=a>=n.length*.4,l=r.tilt+(o?t.heart:t.outer);return{...r,...!r.flat&&{tilt:Math.min(88,Math.max(48,o?s+2:48,l))},petal:{...r.petal,...r.flat?{width:r.petal.width*t.width}:{width:r.petal.width*Math.min(1,t.width),curl:Math.min(r.petal.maxCurl??1/0,r.petal.curl+t.curl)}}}})}function ki(n,e,t,i=!1){let{len:s,width:r,cup:a=.4,curl:o=0,tip:l=0,pointed:c=!1,wave:h=0,thick:u=2.4}=n,d=c?Math.pow(Math.sin(Math.PI*Math.pow(e,.86)),.78):Math.pow(Math.sin(Math.PI*Math.pow(e,1.55)),.58),p=Math.max(r/2*d,.05),g=a*t*t*p+o*s*e*e-l*s*Math.pow(e,5)+h*Math.sin(t*7.5)*e*e;return i&&(g-=u*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)*Math.sqrt(1+(2*a*t)**2)),[s*e*(1-.25*Math.abs(o)*e),t*p,g]}function zf(n){let e=0;for(let t of n){let i=Math.cos(t.tilt*Math.PI/180),s=Math.sin(t.tilt*Math.PI/180);for(let r=0;r<=20;r++)for(let a=0;a<=8;a++){let[o,l,c]=ki(t.petal,r/20,a/4-1);e=Math.max(e,Math.hypot(t.r+o*i-c*s,l))}}return 2*e}function io(n){if(n.species==="lavender")return[{piece:"lavender",color:n.color,z:0}];let e=Zt[n.species],t=n.form||0,i=sh[n.species](n.width,n.stage||"open",0,n.mm),s=t?kf(sh[n.species](n.width,n.stage||"open",fh[t].extra,n.mm),t):i,r=n.mm/zf(i),a=[],o=0;return e.sepals&&(a.push({piece:"head",role:"sepals",color:"green",tiers:Of,scale:r,z:o}),o+=ct),a.push({piece:"head",role:"bloom",color:n.color,tiers:s,scale:r,z:o,...s.some(l=>!l.flat)&&{core:n.species==="tulip"?n.mm>45&&(n.stage||"open")!=="open"?[[9,0],[11,4],[11,9],[2,16]]:[[9,0],[11,4],[7,10],[2,16]]:[[14,0],[19,9],[7,14],[2,22]]}}),e.center&&a.push({piece:"center",color:"yellow",z:o+ct}),a}function Bf(n=sf){return Ff(n,[]).flowers}var yn,Zt,kt,sf,rh,rf,oh,Ha,ar,of,Va,af,lf,$t,cf,rt,yi,n2,i2,s2,we,xi,hf,ah,dt,df,jc,ff,Kr,Qc,hr,pf,eo,eh,Kn,gf,xf,rr,yf,bf,Oi,_n,xn,St,Sf,Gn,lr,or,rs,wf,Oa,dh,Rf,ka,za,lt,qa,to,Lf,If,Nf,ct,Cn,Of,sh,fh,r2,ur=Qt(()=>{Fa();yn={red:"#b81d3a",pink:"#e768a1",blush:"#efacc9",berry:"#c94a87",peach:"#f5a97a",coral:"#ef7f5f",white:"#fbf8f0",cream:"#f7e6bd",yellow:"#f7c21c",lavender:"#a896dc",purple:"#7d5bbf"},Zt={rose:{plural:"roses",color:"red",bloomMm:55,sepals:!0,leaves:1,center:!1,shape:"round",order:1},dahlia:{plural:"dahlias",color:"peach",bloomMm:70,sepals:!0,leaves:1,center:!1,shape:"pointed",order:0},tulip:{plural:"tulips",color:"pink",bloomMm:45,sepals:!1,leaves:1,center:!1,shape:"pointed",order:2},daisy:{plural:"daisies",color:"white",bloomMm:55,sepals:!1,leaves:1,center:!0,shape:"round",order:3},lavender:{plural:"lavender",color:"lavender",bloomMm:null,sepals:!1,leaves:0,center:!1,shape:null,order:4}},kt={flowers:40,minMm:40,maxMm:110,minWidth:.75,maxWidth:1.5},sf="three roses, four daisies, two tulips, one dahlia and three lavender",rh={a:1,an:1,zero:0,no:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12},rf=`\\d+|${Object.keys(rh).join("|")}`,oh=Object.entries(Zt).flatMap(([n,e])=>[[n,n],[e.plural,n]]),Ha=1,ar=["open","half","bud"],of={open:1.1,half:.95,bud:.8},Va=["classic","relaxed","tight"],af=(n,e,t=0)=>{let i=ar[t%ar.length],s=Zt[n].bloomMm,r=s&&Math.min(kt.maxMm,Math.max(kt.minMm,Math.round(s*of[i]*Qc[t%Qc.length]/5)*5));return{id:Ha++,species:n,color:e||Zt[n].color,width:1,mm:r,stage:i,form:Math.floor(t/ar.length)%Va.length}},lf=n=>(oh.find(([e])=>e===n)||[])[1],$t=n=>({ok:!1,message:n}),cf=(n,e)=>e===1?n:Zt[n].plural,rt={soil:-10,rim:3,rimInner:54.4,focal:80,maxLean:25,maxBend:30,boss:4,segment:30,stemD:8},yi={profile:[[45,0],[49,8],[49,25],[18,92],[18,105]],wall:.8,floor:4,flutes:24,fluteDepth:.03},n2={...yi,profile:[[45,0],[49,8],[49,25],[24,92],[24,105]]},i2={...yi,profile:[[45,0],[49,8],[49,25],[30,92],[30,105]]},s2={...yi,profile:[[45,0],[49,8],[49,25],[36,92],[36,105]]},we={shaftD:4.8,collarD:8,socketH:10,shoulder:4,topH:4,first:120,headAngle:70,connectorRise:15,printTop:20,mouthZ:5,inputTop:12,foliageHubH:12,foliageLeaves:[[38,10,20,0],[34,9,28,120],[30,8,34,240]]},xi=(n=we.headAngle)=>({x:we.connectorRise*Math.tan(n*Math.PI/360),z:we.connectorRise});hf=["pink","blush","pink","pink","berry","blush","blush","blush","pink","berry","pink","pink","blush","berry","pink","pink","pink","pink","pink","pink","pink","blush","blush","pink","blush","pink","pink","pink","pink","pink"];ah=(n=30)=>uf(n,{classic:!1}),dt=n=>n*Math.PI/180,df=95,jc=rt.rim+2.2*df,ff={top:1,focal:.55,collar:.3},Kr=[0,28,-28,14,-14,40,-40],Qc=[1,.85,1.12,.92,1.2],hr={sprig:{name:"Baby's breath",color:"white"},foliage:{name:"Foliage sprays",color:"green",reach:26,r:16,leaves:[[58,16,14,0],[50,14,30,120],[46,13,34,240]]}},pf=(n,e=2)=>{let t=Math.min(rt.maxBend,Math.round(1.2*n/15)*15);return e>=5?0:e>=3?Math.min(15,t):t};eo=(n,e)=>e?n>=4?2:1:0;eh=rt.focal*Math.tan(dt(rt.maxLean));Kn={foot:16.5,maxBend:35},gf=n=>40+25*n,xf=n=>Math.min(Kn.maxBend,Math.round(.5*n/5)*5);rr=new Map,yf=n=>JSON.stringify(n.map(e=>[e.id,e.species,e.color,e.width,e.mm,e.stage,e.form]));bf=n=>uh(n).at,Oi=1,_n={diameter:17,height:8.5,foot:1.2,roofD:1.6},xn={span:66,nodes:9,reach:4.4,rx:2.55,ry:3,thick:4,topScale:.65};St={fins:6,root:6,hubD:12,hubH:12,socket:6,slot:2.6,floret:2.1,twigs:[[26,7],[46,8],[66,7],[86,6]],florets:[[0,0],[-2,-2.2],[2,-2]]},Sf=["hub onto the stem tip",`${St.fins} floret fins down into the hub slots`],Gn=n=>[n.x,n.y,n.z],lr=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],or=new Map;rs=16,wf=3,Oa=1;dh=.25,Rf=6,ka=26,za=12;lt={straight:10,arc:20},qa=n=>n?n<=30?[n]:[30,n-30]:[],to=n=>qa(n).length*(lt.straight+lt.arc);Lf=(n=hr.foliage.leaves,e=10)=>[et([0,0,0],[0,0,e],4.5),...n.map(([t,i,s,r])=>{let a=[Math.sin(dt(s))*Math.cos(dt(r)),Math.sin(dt(s))*Math.sin(dt(r)),Math.cos(dt(s))];return et(Ae([0,0,6],fe(a,5)),Ae([0,0,6],fe(a,.95*t)),.45*i)})];If=56;Nf=n=>n.map(e=>`${e.count} ${cf(e.species,e.count)}`).join(", ");ct=2,Cn=(n,e,t,i={})=>({len:n,width:e,cup:t,curl:0,tip:0,pointed:!1,wave:0,thick:2.4,...i}),Of=[{n:5,r:2,h:0,tilt:0,phase:0,flat:!0,petal:Cn(17,8,0,{pointed:!0,thick:ct})}],sh={rose:(n,e,t=0)=>{let[i,s]={open:[52,22],half:[62,18],bud:[74,12]}[e],r=s+t;return Array.from({length:r},(a,o)=>{let l=o/(r-1);return{n:1,r:8-6*l,h:6*l,tilt:i+(78-i)*Math.pow(l,.75),phase:o*137.5,flat:!1,petal:Cn(30-16*l,(31-14*l)*n,.25*(.38+.8*l))}})},dahlia:(n,e)=>({open:[[13,8,0,0,22,10],[13,7,2,48,28,11.5],[11,6,4,56,24,11],[9,5,6,64,20,10],[7,3.5,7,72,15,8.5]],half:[[13,7,0,50,28,11.5],[11,6,2,58,24,11],[9,5,4,66,20,10],[7,3.5,5,74,15,8.5]],bud:[[11,6,0,66,22,10],[9,5,2,74,18,9],[7,3.5,3,80,13,8]]})[e].map(([t,i,s,r,a,o],l)=>({n:t,r:i,h:s,tilt:r,phase:l*14,flat:r===0,petal:Cn(a,o*1.2*n,r?.72:.3,{pointed:!0,curl:r?.04:0,thick:r?2.4:1.6})})),tulip:(n,e,t=0,i=45)=>{let s=Math.min(n,1),r=e==="open"?0:Math.max(0,Math.min(1,(i-45)/15)),[a,o,l]={open:[56,61,.14],half:[62,68,.16],bud:[64,70,.12]}[e],c=l-.12*r,h=1-.25*r;return[{n:3,r:4,h:0,tilt:a,phase:0,flat:!1,petal:Cn(48,37*s,(e==="bud"?.95:1)*h,{curl:c,pointed:!0,maxCurl:c+.02*(1-r)})},{n:3,r:3,h:1,tilt:o,phase:60,flat:!1,petal:Cn(45,35*s,(e==="bud"?1.05:1.1)*h,{curl:c+.03,pointed:!0,maxCurl:c+.05*(1-r)})}]},daisy:(n,e)=>({open:[{n:9,r:6,h:0,tilt:0,phase:0,flat:!0,petal:Cn(29,10.5*n,.55,{thick:1.9,curl:.075})},{n:9,r:6,h:0,tilt:0,phase:20,flat:!0,petal:Cn(25.5,10*n,.55,{thick:2.2,curl:.065})},{n:9,r:5.8,h:0,tilt:0,phase:10,flat:!0,petal:Cn(18.5,9*n,.58,{thick:2.8,curl:.055})}],half:[{n:9,r:6,h:0,tilt:0,phase:0,flat:!0,petal:Cn(28,9*n,.5,{thick:1.9,curl:.075})},{n:9,r:6,h:0,tilt:0,phase:20,flat:!0,petal:Cn(24.5,8.6*n,.5,{thick:2.2,curl:.065})}],bud:[{n:12,r:6.3,h:0,tilt:0,phase:0,flat:!0,petal:Cn(18,10*n,.48,{thick:1.9,curl:.075})}]})[e]},fh=[{extra:0,heart:0,outer:0,width:1,curl:0},{extra:0,heart:-8,outer:0,width:1.08,curl:0},{extra:-2,heart:6,outer:3,width:.86,curl:.06}];r2=Object.fromEntries(Object.keys(Zt).map(n=>[n,n==="daisy"?{open:"double",half:"single",bud:"young"}:{open:"open",half:"half-open",bud:"bud"}]))});var so,ro,$a=Qt(()=>{so=Object.freeze({kraft:{label:"Kraft",paper:"#b88b5d",inside:"#d4b48b",edge:"#87603e",ribbon:"#f4e5c4"},cream:{label:"Cream",paper:"#eee3cc",inside:"#faf1dc",edge:"#c7b79c",ribbon:"#c5a08c"},newspaper:{label:"Newspaper",paper:"#e6dfcb",inside:"#f3ecdc",edge:"#a29c8b",ribbon:"#d4bc95"}}),ro=n=>Object.hasOwn(so,n)?n:"kraft"});function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function Ec(n,e){return(n%e+e)%e}function Vp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gp(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function Wp(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function Xp(n,e=1){return e-Math.abs(Ec(n,e*2)-e)}function qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $p(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zp(n,e){return n+Math.random()*(e-n)}function Jp(n){return n*(.5-Math.random())}function Kp(n){n!==void 0&&(jh=n);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(n){return n*vr}function Qp(n){return n*Cr}function Hl(n){return(n&n-1)===0&&n!==0}function em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function ld(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nm(){let n=$o("canvas");return n.style.display="block",n}function br(n){n in Qh||(Qh[n]=!0,console.warn(n))}function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function al(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function hl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function _l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function gm(n,e,t,i,s,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Yn,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:n}}function wo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,xs),n.getVertexPosition(l,ys),n.getVertexPosition(c,_s);let h=gm(n,e,t,i,xs,ys,_s,So);if(h){s&&(vo.fromBufferAttribute(s,o),Mo.fromBufferAttribute(s,l),bo.fromBufferAttribute(s,c),h.uv=ri.getInterpolation(So,xs,ys,_s,vo,Mo,bo,new oe)),r&&(vo.fromBufferAttribute(r,o),Mo.fromBufferAttribute(r,l),bo.fromBufferAttribute(r,c),h.uv1=ri.getInterpolation(So,xs,ys,_s,vo,Mo,bo,new oe),h.uv2=h.uv1),a&&(du.fromBufferAttribute(a,o),fu.fromBufferAttribute(a,l),pu.fromBufferAttribute(a,c),h.normal=ri.getInterpolation(So,xs,ys,_s,du,fu,pu,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};ri.getNormal(xs,ys,_s,u.normal),h.face=u}return h}function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function xm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hd(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}function ud(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,f=g.length;x<f;x++){let m=g[x];t?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}function i1(n,e,t,i,s,r,a){let o=new $e(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(f,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===xa)?(h===void 0&&(h=new Te(new ci(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Os(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=mt.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Te(new hi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Os(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=mt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function x(f,m){f.getRGB(Ao,hd(n)),i.buffers.color.setClear(Ao.r,Ao.g,Ao.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,x(o,l)},render:g}}function s1(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=f(null),c=l,h=!1;function u(P,O,H,D,N){let U=!1;if(a){let X=x(D,H,O);c!==X&&(c=X,p(c.object)),U=m(P,D,H,N),U&&_(P,D,H,N)}else{let X=O.wireframe===!0;(c.geometry!==D.id||c.program!==H.id||c.wireframe!==X)&&(c.geometry=D.id,c.program=H.id,c.wireframe=X,U=!0)}N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,k(P,O,H,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,O,H){let D=H.wireframe===!0,N=o[P.id];N===void 0&&(N={},o[P.id]=N);let U=N[O.id];U===void 0&&(U={},N[O.id]=U);let X=U[D];return X===void 0&&(X=f(d()),U[D]=X),X}function f(P){let O=[],H=[],D=[];for(let N=0;N<s;N++)O[N]=0,H[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:D,object:P,attributes:{},index:null}}function m(P,O,H,D){let N=c.attributes,U=O.attributes,X=0,Z=H.getAttributes();for(let ee in Z)if(Z[ee].location>=0){let Y=N[ee],he=U[ee];if(he===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),Y===void 0||Y.attribute!==he||he&&Y.data!==he.data)return!0;X++}return c.attributesNum!==X||c.index!==D}function _(P,O,H,D){let N={},U=O.attributes,X=0,Z=H.getAttributes();for(let ee in Z)if(Z[ee].location>=0){let Y=U[ee];Y===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let he={};he.attribute=Y,Y&&Y.data&&(he.data=Y.data),N[ee]=he,X++}c.attributes=N,c.attributesNum=X,c.index=D}function y(){let P=c.newAttributes;for(let O=0,H=P.length;O<H;O++)P[O]=0}function v(P){R(P,0)}function R(P,O){let H=c.newAttributes,D=c.enabledAttributes,N=c.attributeDivisors;H[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),N[P]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,O),N[P]=O)}function T(){let P=c.newAttributes,O=c.enabledAttributes;for(let H=0,D=O.length;H<D;H++)O[H]!==P[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function A(P,O,H,D,N,U,X){X===!0?n.vertexAttribIPointer(P,O,H,N,U):n.vertexAttribPointer(P,O,H,D,N,U)}function k(P,O,H,D){if(i.isWebGL2===!1&&(P.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let N=D.attributes,U=H.getAttributes(),X=O.defaultAttributeValues;for(let Z in U){let ee=U[Z];if(ee.location>=0){let V=N[Z];if(V===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let Y=V.normalized,he=V.itemSize,be=t.get(V);if(be===void 0)continue;let xe=be.buffer,Ue=be.type,He=be.bytesPerElement,_e=i.isWebGL2===!0&&(Ue===n.INT||Ue===n.UNSIGNED_INT||V.gpuType===ju);if(V.isInterleavedBufferAttribute){let Ve=V.data,L=Ve.stride,le=V.offset;if(Ve.isInstancedInterleavedBuffer){for(let Q=0;Q<ee.locationSize;Q++)R(ee.location+Q,Ve.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Q=0;Q<ee.locationSize;Q++)v(ee.location+Q);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Q=0;Q<ee.locationSize;Q++)A(ee.location+Q,he/ee.locationSize,Ue,Y,L*He,(le+he/ee.locationSize*Q)*He,_e)}else{if(V.isInstancedBufferAttribute){for(let Ve=0;Ve<ee.locationSize;Ve++)R(ee.location+Ve,V.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ve=0;Ve<ee.locationSize;Ve++)v(ee.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Ve=0;Ve<ee.locationSize;Ve++)A(ee.location+Ve,he/ee.locationSize,Ue,Y,he*He,he/ee.locationSize*Ve*He,_e)}}else if(X!==void 0){let Y=X[Z];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(ee.location,Y);break;case 3:n.vertexAttrib3fv(ee.location,Y);break;case 4:n.vertexAttrib4fv(ee.location,Y);break;default:n.vertexAttrib1fv(ee.location,Y)}}}}T()}function M(){q();for(let P in o){let O=o[P];for(let H in O){let D=O[H];for(let N in D)g(D[N].object),delete D[N];delete O[H]}delete o[P]}}function S(P){if(o[P.id]===void 0)return;let O=o[P.id];for(let H in O){let D=O[H];for(let N in D)g(D[N].object),delete D[N];delete O[H]}delete o[P.id]}function F(P){for(let O in o){let H=o[O];if(H[P.id]===void 0)continue;let D=H[P.id];for(let N in D)g(D[N].object),delete D[N];delete H[P.id]}}function q(){J(),h=!0,c!==l&&(c=l,p(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:J,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:v,disableUnusedAttributes:T}}function r1(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function o1(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=a||e.has("OES_texture_float"),R=y&&v,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:R,maxSamples:T}}function a1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(g,d,y,p);for(let R=0;R!==y;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,v=p;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function l1(n){let e=new WeakMap;function t(a,o){return o===Fl?a.mapping=Ds:o===Ol&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fl||o===Ol)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xl(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function c1(n){let e=[],t=[],i=[],s=n,r=n-As+1+mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-As?l=mu[a-n+As-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,f=2,m=1,_=new Float32Array(x*g*p),y=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,k=T>2?0:-1,M=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];_.set(M,x*g*T),y.set(d,f*g*T);let S=[T,T,T,T,T,T];v.set(S,m*g*T)}let R=new gt;R.setAttribute("position",new zt(_,x)),R.setAttribute("uv",new zt(y,f)),R.setAttribute("faceIndex",new zt(v,m)),e.push(R),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function yu(n,e,t){let i=new ai(n,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ro(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function h1(n,e,t){let i=new Float32Array(Xi),s=new C(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function _u(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function vu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function u1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fl||l===Ol,h=l===Ds||l===Us;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Ji(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Ji(n));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function d1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)e.remove(x[f])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let f=0,m=x.length;f<m;f++)e.update(x[f],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let R=_[y+0],T=_[y+1],A=_[y+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let R=y+0,T=y+1,A=y+2;d.push(R,T,T,A,A,R)}}else return;let f=new(ld(d)?ta:ea)(d,1);f.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function p1(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let f,m;if(s)f=n,m="drawElementsInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,g,o,p*l,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<x;m++)this.render(p[m]/l,g[m]);else{f.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let m=0;for(let _=0;_<x;_++)m+=g[_];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function m1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g1(n,e){return n[0]-e[0]}function x1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function y1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new wt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let P=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],k=0;_===!0&&(k=1),y===!0&&(k=2),v===!0&&(k=3);let M=h.attributes.position.count*k,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let F=new Float32Array(M*S*4*g),q=new Ko(F,M,S,g);q.type=wi,q.needsUpdate=!0;let J=k*4;for(let O=0;O<g;O++){let H=R[O],D=T[O],N=A[O],U=M*S*4*O;for(let X=0;X<H.count;X++){let Z=X*J;_===!0&&(a.fromBufferAttribute(H,X),F[U+Z+0]=a.x,F[U+Z+1]=a.y,F[U+Z+2]=a.z,F[U+Z+3]=0),y===!0&&(a.fromBufferAttribute(D,X),F[U+Z+4]=a.x,F[U+Z+5]=a.y,F[U+Z+6]=a.z,F[U+Z+7]=0),v===!0&&(a.fromBufferAttribute(N,X),F[U+Z+8]=a.x,F[U+Z+9]=a.y,F[U+Z+10]=a.z,F[U+Z+11]=N.itemSize===4?a.w:1)}}x={count:g,texture:q,size:new oe(M,S)},r.set(h,x),h.addEventListener("dispose",P)}let f=0;for(let _=0;_<d.length;_++)f+=d[_];let m=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<p;y++){let v=g[y];v[0]=y,v[1]=d[y]}g.sort(x1);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(g1);let x=h.morphAttributes.position,f=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=o[y],R=v[0],T=v[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+y)!==x[R]&&h.setAttribute("morphTarget"+y,x[R]),f&&h.getAttribute("morphNormal"+y)!==f[R]&&h.setAttribute("morphNormal"+y,f[R]),s[y]=T,m+=T):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),f&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function _1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}function $s(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function va(n,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function E1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),Ht(t,i)}}function w1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),Ht(t,i)}}function T1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),Ht(t,i)}}function A1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function L1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function N1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?fd:dd;t.setTexture2D(e||r,s)}function F1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||md,s)}function O1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||gd,s)}function k1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pd,s)}function z1(n){switch(n){case 5126:return v1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return E1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return L1;case 36294:return I1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return k1}}function B1(n,e){n.uniform1fv(this.addr,e)}function H1(n,e){let t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function V1(n,e){let t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function G1(n,e){let t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function W1(n,e){let t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function X1(n,e){let t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function q1(n,e){let t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Y1(n,e){n.uniform1iv(this.addr,e)}function $1(n,e){n.uniform2iv(this.addr,e)}function Z1(n,e){n.uniform3iv(this.addr,e)}function J1(n,e){n.uniform4iv(this.addr,e)}function K1(n,e){n.uniform1uiv(this.addr,e)}function j1(n,e){n.uniform2uiv(this.addr,e)}function Q1(n,e){n.uniform3uiv(this.addr,e)}function ex(n,e){n.uniform4uiv(this.addr,e)}function tx(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||dd,r[a])}function nx(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||md,r[a])}function ix(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gd,r[a])}function sx(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pd,r[a])}function rx(n){switch(n){case 5126:return B1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return j1;case 36295:return Q1;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function Tu(n,e){n.seq.push(e),n.map[e.id]=e}function ox(n,e,t){let i=n.name,s=i.length;for(Al.lastIndex=0;;){let r=Al.exec(i),a=Al.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tu(t,c===void 0?new ql(o,n,e):new Yl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new $l(o),Tu(t,u)),t=u}}}function Au(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function cx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function hx(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===Xo&&t===Wo?i="LinearDisplayP3ToLinearSRGB":e===Wo&&t===Xo&&(i="LinearSRGBToLinearDisplayP3"),n){case oi:case ya:return[i,"LinearTransferOETF"];case Rt:case Sc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ru(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+cx(n.getShaderSource(e),a)}else return s}function ux(n,e){let t=hx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function dx(n,e){let t;switch(e){case yp:t="Linear";break;case _p:t="Reinhard";break;case vp:t="OptimizedCineon";break;case ga:t="ACESFilmic";break;case bp:t="AgX";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function px(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rs).join(`
`)}function mx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rs(n){return n!==""}function Cu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Zl(n){return n.replace(xx,_x)}function _x(n,e){let t=Je[e];if(t===void 0){let i=yx.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}function Lu(n){return n.replace(vx,Mx)}function Mx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Sx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ex(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function wx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case xp:e="ENVMAP_BLENDING_ADD";break}return e}function Tx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ax(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bx(t),c=Sx(t),h=Ex(t),u=wx(t),d=Tx(t),p=t.isWebGL2?"":fx(t),g=px(t),x=mx(r),f=s.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),m.length>0&&(m+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),_.length>0&&(_+=`
`)):(m=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),_=[p,Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ai?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Zl(a),a=Cu(a,t),a=Pu(a,t),o=Zl(o),o=Cu(o,t),o=Pu(o,t),a=Lu(a),o=Lu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=y+m+a,R=y+_+o,T=Au(s,s.VERTEX_SHADER,v),A=Au(s,s.FRAGMENT_SHADER,R);s.attachShader(f,T),s.attachShader(f,A),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function k(q){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(f).trim(),P=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(A).trim(),H=!0,D=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,T,A);else{let N=Ru(s,T,"vertex"),U=Ru(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+N+`
`+U)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(P===""||O==="")&&(D=!1);D&&(q.diagnostics={runnable:H,programLog:J,vertexShader:{log:P,prefix:m},fragmentShader:{log:O,prefix:_}})}s.deleteShader(T),s.deleteShader(A),M=new Is(s,f),S=gx(s,f)}let M;this.getUniforms=function(){return M===void 0&&k(this),M};let S;this.getAttributes=function(){return S===void 0&&k(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(f,ax)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=A,this}function Cx(n,e,t,i,s,r,a){let o=new Qo,l=new Jl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function f(M,S,F,q,J){let P=q.fog,O=J.geometry,H=M.isMeshStandardMaterial?q.environment:null,D=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),N=D&&D.mapping===xa?D.image.height:null,U=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=X!==void 0?X.length:0,ee=0;O.morphAttributes.position!==void 0&&(ee=1),O.morphAttributes.normal!==void 0&&(ee=2),O.morphAttributes.color!==void 0&&(ee=3);let V,Y,he,be;if(U){let Lt=Wn[U];V=Lt.vertexShader,Y=Lt.fragmentShader}else V=M.vertexShader,Y=M.fragmentShader,l.update(M),he=l.getVertexShaderID(M),be=l.getFragmentShaderID(M);let xe=n.getRenderTarget(),Ue=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,_e=!!M.map,Ve=!!M.matcap,L=!!D,le=!!M.aoMap,Q=!!M.lightMap,ae=!!M.bumpMap,j=!!M.normalMap,Ne=!!M.displacementMap,de=!!M.emissiveMap,E=!!M.metalnessMap,b=!!M.roughnessMap,z=M.anisotropy>0,ne=M.clearcoat>0,te=M.iridescence>0,ie=M.sheen>0,Re=M.transmission>0,ue=z&&!!M.anisotropyMap,Se=ne&&!!M.clearcoatMap,ze=ne&&!!M.clearcoatNormalMap,Xe=ne&&!!M.clearcoatRoughnessMap,se=te&&!!M.iridescenceMap,it=te&&!!M.iridescenceThicknessMap,Ze=ie&&!!M.sheenColorMap,ye=ie&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Ee=!!M.specularColorMap,We=!!M.specularIntensityMap,tt=Re&&!!M.transmissionMap,ht=Re&&!!M.thicknessMap,qe=!!M.gradientMap,ce=!!M.alphaMap,I=M.alphaTest>0,me=!!M.alphaHash,ge=!!M.extensions,Be=!!O.attributes.uv1,Oe=!!O.attributes.uv2,ot=!!O.attributes.uv3,ut=Ai;return M.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ut=n.toneMapping),{isWebGL2:h,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:Y,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,instancing:Ue,instancingColor:Ue&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:oi,map:_e,matcap:Ve,envMap:L,envMapMode:L&&D.mapping,envMapCubeUVHeight:N,aoMap:le,lightMap:Q,bumpMap:ae,normalMap:j,displacementMap:d&&Ne,emissiveMap:de,normalMapObjectSpace:j&&M.normalMapType===Up,normalMapTangentSpace:j&&M.normalMapType===od,metalnessMap:E,roughnessMap:b,anisotropy:z,anisotropyMap:ue,clearcoat:ne,clearcoatMap:Se,clearcoatNormalMap:ze,clearcoatRoughnessMap:Xe,iridescence:te,iridescenceMap:se,iridescenceThicknessMap:it,sheen:ie,sheenColorMap:Ze,sheenRoughnessMap:ye,specularMap:Fe,specularColorMap:Ee,specularIntensityMap:We,transmission:Re,transmissionMap:tt,thicknessMap:ht,gradientMap:qe,opaque:M.transparent===!1&&M.blending===Ps,alphaMap:ce,alphaTest:I,alphaHash:me,combine:M.combine,mapUv:_e&&x(M.map.channel),aoMapUv:le&&x(M.aoMap.channel),lightMapUv:Q&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:j&&x(M.normalMap.channel),displacementMapUv:Ne&&x(M.displacementMap.channel),emissiveMapUv:de&&x(M.emissiveMap.channel),metalnessMapUv:E&&x(M.metalnessMap.channel),roughnessMapUv:b&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(M.sheenRoughnessMap.channel),specularMapUv:Fe&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:We&&x(M.specularIntensityMap.channel),transmissionMapUv:tt&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(j||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:Oe,vertexUv3s:ot,pointsUvs:J.isPoints===!0&&!!O.attributes.uv&&(_e||ce),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,useLegacyLights:n._useLegacyLights,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ge&&M.extensions.derivatives===!0,extensionFragDepth:ge&&M.extensions.fragDepth===!0,extensionDrawBuffers:ge&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)S.push(F),S.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function v(M){let S=g[M.type],F;if(S){let q=Wn[S];F=ym.clone(q.uniforms)}else F=M.uniforms;return F}function R(M,S){let F;for(let q=0,J=c.length;q<J;q++){let P=c[q];if(P.cacheKey===S){F=P,++F.usedTimes;break}}return F===void 0&&(F=new Ax(n,S,M,r),c.push(F)),F}function T(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function k(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:k}}function Px(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,g,x,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),e++,m}function o(u,d,p,g,x,f){let m=a(u,d,p,g,x,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,x,f){let m=a(u,d,p,g,x,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Lx),i.length>1&&i.sort(d||Du),s.length>1&&s.sort(d||Du)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ix(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Uu,n.set(i,[a])):s>=r.length?(a=new Uu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new $e};break;case"SpotLight":t={position:new C,direction:new C,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function Ux(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Fx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ox(n,e){let t=new Dx,i=Ux(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new yt,o=new yt;function l(h,u){let d=0,p=0,g=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let x=0,f=0,m=0,_=0,y=0,v=0,R=0,T=0,A=0,k=0,M=0;h.sort(Fx);let S=u===!0?Math.PI:1;for(let q=0,J=h.length;q<J;q++){let P=h[q],O=P.color,H=P.intensity,D=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=O.r*H*S,p+=O.g*H*S,g+=O.b*H*S;else if(P.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(P.sh.coefficients[U],H);M++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let X=P.shadow,Z=i.get(P);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.directionalShadow[x]=Z,s.directionalShadowMap[x]=N,s.directionalShadowMatrix[x]=P.shadow.matrix,v++}s.directional[x]=U,x++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(O).multiplyScalar(H*S),U.distance=D,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,s.spot[m]=U;let X=P.shadow;if(P.map&&(s.spotLightMap[A]=P.map,A++,X.updateMatrices(P),P.castShadow&&k++),s.spotLightMatrix[m]=X.matrix,P.castShadow){let Z=i.get(P);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.spotShadow[m]=Z,s.spotShadowMap[m]=N,T++}m++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(O).multiplyScalar(H),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),s.rectArea[_]=U,_++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity*S),U.distance=P.distance,U.decay=P.decay,P.castShadow){let X=P.shadow,Z=i.get(P);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,s.pointShadow[f]=Z,s.pointShadowMap[f]=N,s.pointShadowMatrix[f]=P.shadow.matrix,R++}s.point[f]=U,f++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(H*S),U.groundColor.copy(P.groundColor).multiplyScalar(H*S),s.hemi[y]=U,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==x||F.pointLength!==f||F.spotLength!==m||F.rectAreaLength!==_||F.hemiLength!==y||F.numDirectionalShadows!==v||F.numPointShadows!==R||F.numSpotShadows!==T||F.numSpotMaps!==A||F.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=_,s.point.length=f,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+A-k,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=M,F.directionalLength=x,F.pointLength=f,F.spotLength=m,F.rectAreaLength=_,F.hemiLength=y,F.numDirectionalShadows=v,F.numPointShadows=R,F.numSpotShadows=T,F.numSpotMaps=A,F.numLightProbes=M,s.version=Nx++)}function c(h,u){let d=0,p=0,g=0,x=0,f=0,m=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let v=h[_];if(v.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let R=s.hemi[f];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:l,setupView:c,state:s}}function Nu(n,e){let t=new Ox(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Nu(n,e),t.set(r,[l])):a>=o.length?(l=new Nu(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}function Hx(n,e,t){let i=new Pr,s=new oe,r=new oe,a=new wt,o=new jl({depthPacking:Dp}),l=new Ql,c={},h=t.maxTextureSize,u={[Yn]:Xt,[Xt]:Yn,[nn]:nn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:zx,fragmentShader:Bx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let m=this.type;this.render=function(T,A,k){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ti),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let J=m!==ii&&this.type===ii,P=m===ii&&this.type!==ii;for(let O=0,H=T.length;O<H;O++){let D=T[O],N=D.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let U=N.getFrameExtents();if(s.multiply(U),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,N.mapSize.y=r.y)),N.map===null||J===!0||P===!0){let Z=this.type!==ii?{minFilter:an,magFilter:an}:{};N.map!==null&&N.map.dispose(),N.map=new ai(s.x,s.y,Z),N.map.texture.name=D.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let X=N.getViewportCount();for(let Z=0;Z<X;Z++){let ee=N.getViewport(Z);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),q.viewport(a),N.updateMatrices(D,Z),i=N.getFrustum(),v(A,k,N.camera,D,this.type)}N.isPointLightShadow!==!0&&this.type===ii&&_(N,k),N.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(M,S,F)};function _(T,A){let k=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,k,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,k,p,x,null)}function y(T,A,k,M){let S=null,F=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)S=F;else if(S=k.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let q=S.uuid,J=A.uuid,P=c[q];P===void 0&&(P={},c[q]=P);let O=P[J];O===void 0&&(O=S.clone(),P[J]=O,A.addEventListener("dispose",R)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,M===ii?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=n.properties.get(S);q.light=k}return S}function v(T,A,k,M,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ii)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);let J=e.update(T),P=T.material;if(Array.isArray(P)){let O=J.groups;for(let H=0,D=O.length;H<D;H++){let N=O[H],U=P[N.materialIndex];if(U&&U.visible){let X=y(T,U,M,S);T.onBeforeShadow(n,T,A,k,J,X,N),n.renderBufferDirect(k,null,J,X,T,N),T.onAfterShadow(n,T,A,k,J,X,N)}}}else if(P.visible){let O=y(T,P,M,S);T.onBeforeShadow(n,T,A,k,J,O,null),n.renderBufferDirect(k,null,J,O,T,null),T.onAfterShadow(n,T,A,k,J,O,null)}}let q=T.children;for(let J=0,P=q.length;J<P;J++)v(q[J],A,k,M,S)}function R(T){T.target.removeEventListener("dispose",R);for(let k in c){let M=c[k],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Vx(n,e,t){let i=t.isWebGL2;function s(){let I=!1,me=new wt,ge=null,Be=new wt(0,0,0,0);return{setMask:function(Oe){ge!==Oe&&!I&&(n.colorMask(Oe,Oe,Oe,Oe),ge=Oe)},setLocked:function(Oe){I=Oe},setClear:function(Oe,ot,ut,Pt,Lt){Lt===!0&&(Oe*=Pt,ot*=Pt,ut*=Pt),me.set(Oe,ot,ut,Pt),Be.equals(me)===!1&&(n.clearColor(Oe,ot,ut,Pt),Be.copy(me))},reset:function(){I=!1,ge=null,Be.set(-1,0,0,0)}}}function r(){let I=!1,me=null,ge=null,Be=null;return{setTest:function(Oe){Oe?He(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(Oe){me!==Oe&&!I&&(n.depthMask(Oe),me=Oe)},setFunc:function(Oe){if(ge!==Oe){switch(Oe){case cp:n.depthFunc(n.NEVER);break;case hp:n.depthFunc(n.ALWAYS);break;case up:n.depthFunc(n.LESS);break;case zo:n.depthFunc(n.LEQUAL);break;case dp:n.depthFunc(n.EQUAL);break;case fp:n.depthFunc(n.GEQUAL);break;case pp:n.depthFunc(n.GREATER);break;case mp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Oe}},setLocked:function(Oe){I=Oe},setClear:function(Oe){Be!==Oe&&(n.clearDepth(Oe),Be=Oe)},reset:function(){I=!1,me=null,ge=null,Be=null}}}function a(){let I=!1,me=null,ge=null,Be=null,Oe=null,ot=null,ut=null,Pt=null,Lt=null;return{setTest:function(at){I||(at?He(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(at){me!==at&&!I&&(n.stencilMask(at),me=at)},setFunc:function(at,It,dn){(ge!==at||Be!==It||Oe!==dn)&&(n.stencilFunc(at,It,dn),ge=at,Be=It,Oe=dn)},setOp:function(at,It,dn){(ot!==at||ut!==It||Pt!==dn)&&(n.stencilOp(at,It,dn),ot=at,ut=It,Pt=dn)},setLocked:function(at){I=at},setClear:function(at){Lt!==at&&(n.clearStencil(at),Lt=at)},reset:function(){I=!1,me=null,ge=null,Be=null,Oe=null,ot=null,ut=null,Pt=null,Lt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,R=null,T=null,A=null,k=null,M=new $e(0,0,0),S=0,F=!1,q=null,J=null,P=null,O=null,H=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=U>=1):X.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=U>=2);let Z=null,ee={},V=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),he=new wt().fromArray(V),be=new wt().fromArray(Y);function xe(I,me,ge,Be){let Oe=new Uint8Array(4),ot=n.createTexture();n.bindTexture(I,ot),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<ge;ut++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(me+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ot}let Ue={};Ue[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ue[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(n.DEPTH_TEST),l.setFunc(zo),de(!1),E(gh),He(n.CULL_FACE),j(Ti);function He(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function _e(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ve(I,me){return p[I]!==me?(n.bindFramebuffer(I,me),p[I]=me,i&&(I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=me),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function L(I,me){let ge=x,Be=!1;if(I)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),I.isWebGLMultipleRenderTargets){let Oe=I.texture;if(ge.length!==Oe.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,ut=Oe.length;ot<ut;ot++)ge[ot]=n.COLOR_ATTACHMENT0+ot;ge.length=Oe.length,Be=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,Be=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function le(I){return f!==I?(n.useProgram(I),f=I,!0):!1}let Q={[Wi]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Zf]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[_h]=n.MIN,Q[vh]=n.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Q[_h]=I.MIN_EXT,Q[vh]=I.MAX_EXT)}let ae={[Jf]:n.ZERO,[Kf]:n.ONE,[jf]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[sp]:n.SRC_ALPHA_SATURATE,[np]:n.DST_COLOR,[ep]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[rp]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[ap]:n.CONSTANT_ALPHA,[lp]:n.ONE_MINUS_CONSTANT_ALPHA};function j(I,me,ge,Be,Oe,ot,ut,Pt,Lt,at){if(I===Ti){m===!0&&(_e(n.BLEND),m=!1);return}if(m===!1&&(He(n.BLEND),m=!0),I!==Yf){if(I!==_||at!==F){if((y!==Wi||T!==Wi)&&(n.blendEquation(n.FUNC_ADD),y=Wi,T=Wi),at)switch(I){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,R=null,A=null,k=null,M.set(0,0,0),S=0,_=I,F=at}return}Oe=Oe||me,ot=ot||ge,ut=ut||Be,(me!==y||Oe!==T)&&(n.blendEquationSeparate(Q[me],Q[Oe]),y=me,T=Oe),(ge!==v||Be!==R||ot!==A||ut!==k)&&(n.blendFuncSeparate(ae[ge],ae[Be],ae[ot],ae[ut]),v=ge,R=Be,A=ot,k=ut),(Pt.equals(M)===!1||Lt!==S)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Lt),M.copy(Pt),S=Lt),_=I,F=!1}function Ne(I,me){I.side===nn?_e(n.CULL_FACE):He(n.CULL_FACE);let ge=I.side===Xt;me&&(ge=!ge),de(ge),I.blending===Ps&&I.transparent===!1?j(Ti):j(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let Be=I.stencilWrite;c.setTest(Be),Be&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){q!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),q=I)}function E(I){I!==Xf?(He(n.CULL_FACE),I!==J&&(I===gh?n.cullFace(n.BACK):I===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),J=I}function b(I){I!==P&&(N&&n.lineWidth(I),P=I)}function z(I,me,ge){I?(He(n.POLYGON_OFFSET_FILL),(O!==me||H!==ge)&&(n.polygonOffset(me,ge),O=me,H=ge)):_e(n.POLYGON_OFFSET_FILL)}function ne(I){I?He(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function te(I){I===void 0&&(I=n.TEXTURE0+D-1),Z!==I&&(n.activeTexture(I),Z=I)}function ie(I,me,ge){ge===void 0&&(Z===null?ge=n.TEXTURE0+D-1:ge=Z);let Be=ee[ge];Be===void 0&&(Be={type:void 0,texture:void 0},ee[ge]=Be),(Be.type!==I||Be.texture!==me)&&(Z!==ge&&(n.activeTexture(ge),Z=ge),n.bindTexture(I,me||Ue[I]),Be.type=I,Be.texture=me)}function Re(){let I=ee[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(I){he.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),he.copy(I))}function tt(I){be.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),be.copy(I))}function ht(I,me){let ge=u.get(me);ge===void 0&&(ge=new WeakMap,u.set(me,ge));let Be=ge.get(I);Be===void 0&&(Be=n.getUniformBlockIndex(me,I.name),ge.set(I,Be))}function qe(I,me){let Be=u.get(me).get(I);h.get(me)!==Be&&(n.uniformBlockBinding(me,Be,I.__bindingPointIndex),h.set(me,Be))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,ee={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,R=null,T=null,A=null,k=null,M=new $e(0,0,0),S=0,F=!1,q=null,J=null,P=null,O=null,H=null,he.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:He,disable:_e,bindFramebuffer:Ve,drawBuffers:L,useProgram:le,setBlending:j,setMaterial:Ne,setFlipSided:de,setCullFace:E,setLineWidth:b,setPolygonOffset:z,setScissorTest:ne,activeTexture:te,bindTexture:ie,unbindTexture:Re,compressedTexImage2D:ue,compressedTexImage3D:Se,texImage2D:Fe,texImage3D:Ee,updateUBOMapping:ht,uniformBlockBinding:qe,texStorage2D:Ze,texStorage3D:ye,texSubImage2D:ze,texSubImage3D:Xe,compressedTexSubImage2D:se,compressedTexSubImage3D:it,scissor:We,viewport:tt,reset:ce}}function Gx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return p?new OffscreenCanvas(E,b):$o("canvas")}function x(E,b,z,ne){let te=1;if((E.width>ne||E.height>ne)&&(te=ne/Math.max(E.width,E.height)),te<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ie=b?Yo:Math.floor,Re=ie(te*E.width),ue=ie(te*E.height);u===void 0&&(u=g(Re,ue));let Se=z?g(Re,ue):u;return Se.width=Re,Se.height=ue,Se.getContext("2d").drawImage(E,0,0,Re,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Re+"x"+ue+")."),Se}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function f(E){return Hl(E.width)&&Hl(E.height)}function m(E){return o?!1:E.wrapS!==Dn||E.wrapT!==Dn||E.minFilter!==an&&E.minFilter!==Mn}function _(E,b){return E.generateMipmaps&&b&&E.minFilter!==an&&E.minFilter!==Mn}function y(E){n.generateMipmap(E)}function v(E,b,z,ne,te=!1){if(o===!1)return b;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie=b;if(b===n.RED&&(z===n.FLOAT&&(ie=n.R32F),z===n.HALF_FLOAT&&(ie=n.R16F),z===n.UNSIGNED_BYTE&&(ie=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.R8UI),z===n.UNSIGNED_SHORT&&(ie=n.R16UI),z===n.UNSIGNED_INT&&(ie=n.R32UI),z===n.BYTE&&(ie=n.R8I),z===n.SHORT&&(ie=n.R16I),z===n.INT&&(ie=n.R32I)),b===n.RG&&(z===n.FLOAT&&(ie=n.RG32F),z===n.HALF_FLOAT&&(ie=n.RG16F),z===n.UNSIGNED_BYTE&&(ie=n.RG8)),b===n.RGBA){let Re=te?Go:mt.getTransfer(ne);z===n.FLOAT&&(ie=n.RGBA32F),z===n.HALF_FLOAT&&(ie=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ie=Re===bt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function R(E,b,z){return _(E,z)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){return E===an||E===Mh||E===Qa?n.NEAREST:n.LINEAR}function A(E){let b=E.target;b.removeEventListener("dispose",A),M(b),b.isVideoTexture&&h.delete(b)}function k(E){let b=E.target;b.removeEventListener("dispose",k),F(b)}function M(E){let b=i.get(E);if(b.__webglInit===void 0)return;let z=E.source,ne=d.get(z);if(ne){let te=ne[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(E),Object.keys(ne).length===0&&d.delete(z)}i.remove(E)}function S(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let z=E.source,ne=d.get(z);delete ne[b.__cacheKey],a.memory.textures--}function F(E){let b=E.texture,z=i.get(E),ne=i.get(b);if(ne.__webglTexture!==void 0&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(z.__webglFramebuffer[te]))for(let ie=0;ie<z.__webglFramebuffer[te].length;ie++)n.deleteFramebuffer(z.__webglFramebuffer[te][ie]);else n.deleteFramebuffer(z.__webglFramebuffer[te]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[te])}else{if(Array.isArray(z.__webglFramebuffer))for(let te=0;te<z.__webglFramebuffer.length;te++)n.deleteFramebuffer(z.__webglFramebuffer[te]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let te=0;te<z.__webglColorRenderbuffer.length;te++)z.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[te]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let te=0,ie=b.length;te<ie;te++){let Re=i.get(b[te]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(b[te])}i.remove(b),i.remove(E)}let q=0;function J(){q=0}function P(){let E=q;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function O(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function H(E,b){let z=i.get(E);if(E.isVideoTexture&&Ne(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,E,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function D(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){he(z,E,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function N(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){he(z,E,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function U(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){be(z,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let X={[Bo]:n.REPEAT,[Dn]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},Z={[an]:n.NEAREST,[Mh]:n.NEAREST_MIPMAP_NEAREST,[Qa]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Sp]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},ee={[Np]:n.NEVER,[Hp]:n.ALWAYS,[Fp]:n.LESS,[ad]:n.LEQUAL,[Op]:n.EQUAL,[Bp]:n.GEQUAL,[kp]:n.GREATER,[zp]:n.NOTEQUAL};function V(E,b,z){if(z?(n.texParameteri(E,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,X[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Z[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Z[b.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Dn||b.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,T(b.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==an&&b.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===an||b.minFilter!==Qa&&b.minFilter!==Ar||b.type===wi&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===Rr&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(E,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function Y(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));let ne=b.source,te=d.get(ne);te===void 0&&(te={},d.set(ne,te));let ie=O(b);if(ie!==E.__cacheKey){te[ie]===void 0&&(te[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[ie].usedTimes++;let Re=te[E.__cacheKey];Re!==void 0&&(te[E.__cacheKey].usedTimes--,Re.usedTimes===0&&S(b)),E.__cacheKey=ie,E.__webglTexture=te[ie].texture}return z}function he(E,b,z){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);let te=Y(E,b),ie=b.source;t.bindTexture(ne,E.__webglTexture,n.TEXTURE0+z);let Re=i.get(ie);if(ie.version!==Re.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let ue=mt.getPrimaries(mt.workingColorSpace),Se=b.colorSpace===bn?null:mt.getPrimaries(b.colorSpace),ze=b.colorSpace===bn||ue===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Xe=m(b)&&f(b.image)===!1,se=x(b.image,Xe,!1,s.maxTextureSize);se=de(b,se);let it=f(se)||o,Ze=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),Fe=v(b.internalFormat,Ze,ye,b.colorSpace,b.isVideoTexture);V(ne,b,it);let Ee,We=b.mipmaps,tt=o&&b.isVideoTexture!==!0&&Fe!==sd,ht=Re.__version===void 0||te===!0,qe=R(b,se,it);if(b.isDepthTexture)Fe=n.DEPTH_COMPONENT,o?b.type===wi?Fe=n.DEPTH_COMPONENT32F:b.type===Ei?Fe=n.DEPTH_COMPONENT24:b.type===qi?Fe=n.DEPTH24_STENCIL8:Fe=n.DEPTH_COMPONENT16:b.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Yi&&Fe===n.DEPTH_COMPONENT&&b.type!==bc&&b.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ei,ye=r.convert(b.type)),b.format===Ns&&Fe===n.DEPTH_COMPONENT&&(Fe=n.DEPTH_STENCIL,b.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=qi,ye=r.convert(b.type))),ht&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Fe,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Ze,ye,null));else if(b.isDataTexture)if(We.length>0&&it){tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,ye,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ze,ye,Ee.data);b.generateMipmaps=!1}else tt?(ht&&t.texStorage2D(n.TEXTURE_2D,qe,Fe,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,Ze,ye,se.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Ze,ye,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Fe,We[0].width,We[0].height,se.depth);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],b.format!==Un?Ze!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,se.depth,Ze,Ee.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Fe,Ee.width,Ee.height,se.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,se.depth,Ze,ye,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Fe,Ee.width,Ee.height,se.depth,0,Ze,ye,Ee.data)}else{tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],b.format!==Un?Ze!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,ye,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ze,ye,Ee.data)}else if(b.isDataArrayTexture)tt?(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Fe,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ze,ye,se.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,se.width,se.height,se.depth,0,Ze,ye,se.data);else if(b.isData3DTexture)tt?(ht&&t.texStorage3D(n.TEXTURE_3D,qe,Fe,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ze,ye,se.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,se.width,se.height,se.depth,0,Ze,ye,se.data);else if(b.isFramebufferTexture){if(ht)if(tt)t.texStorage2D(n.TEXTURE_2D,qe,Fe,se.width,se.height);else{let ce=se.width,I=se.height;for(let me=0;me<qe;me++)t.texImage2D(n.TEXTURE_2D,me,Fe,ce,I,0,Ze,ye,null),ce>>=1,I>>=1}}else if(We.length>0&&it){tt&&ht&&t.texStorage2D(n.TEXTURE_2D,qe,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ze,ye,Ee):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ze,ye,Ee);b.generateMipmaps=!1}else tt?(ht&&t.texStorage2D(n.TEXTURE_2D,qe,Fe,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,ye,se)):t.texImage2D(n.TEXTURE_2D,0,Fe,Ze,ye,se);_(b,it)&&y(ne),Re.__version=ie.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function be(E,b,z){if(b.image.length!==6)return;let ne=Y(E,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ie=i.get(te);if(te.version!==ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);let Re=mt.getPrimaries(mt.workingColorSpace),ue=b.colorSpace===bn?null:mt.getPrimaries(b.colorSpace),Se=b.colorSpace===bn||Re===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Xe=b.image[0]&&b.image[0].isDataTexture,se=[];for(let ce=0;ce<6;ce++)!ze&&!Xe?se[ce]=x(b.image[ce],!1,!0,s.maxCubemapSize):se[ce]=Xe?b.image[ce].image:b.image[ce],se[ce]=de(b,se[ce]);let it=se[0],Ze=f(it)||o,ye=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),Ee=v(b.internalFormat,ye,Fe,b.colorSpace),We=o&&b.isVideoTexture!==!0,tt=ie.__version===void 0||ne===!0,ht=R(b,it,Ze);V(n.TEXTURE_CUBE_MAP,b,Ze);let qe;if(ze){We&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ee,it.width,it.height);for(let ce=0;ce<6;ce++){qe=se[ce].mipmaps;for(let I=0;I<qe.length;I++){let me=qe[I];b.format!==Un?ye!==null?We?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,ye,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Ee,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,ye,Fe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Ee,me.width,me.height,0,ye,Fe,me.data)}}}else{qe=b.mipmaps,We&&tt&&(qe.length>0&&ht++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ee,se[0].width,se[0].height));for(let ce=0;ce<6;ce++)if(Xe){We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,se[ce].width,se[ce].height,ye,Fe,se[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ee,se[ce].width,se[ce].height,0,ye,Fe,se[ce].data);for(let I=0;I<qe.length;I++){let ge=qe[I].image[ce].image;We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,ge.width,ge.height,ye,Fe,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Ee,ge.width,ge.height,0,ye,Fe,ge.data)}}else{We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ye,Fe,se[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ee,ye,Fe,se[ce]);for(let I=0;I<qe.length;I++){let me=qe[I];We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,ye,Fe,me.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Ee,ye,Fe,me.image[ce])}}}_(b,Ze)&&y(n.TEXTURE_CUBE_MAP),ie.__version=te.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function xe(E,b,z,ne,te,ie){let Re=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Se=v(z.internalFormat,Re,ue,z.colorSpace);if(!i.get(b).__hasExternalTextures){let Xe=Math.max(1,b.width>>ie),se=Math.max(1,b.height>>ie);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ie,Se,Xe,se,b.depth,0,Re,ue,null):t.texImage2D(te,ie,Se,Xe,se,0,Re,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,te,i.get(z).__webglTexture,0,ae(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,te,i.get(z).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(E,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let ne=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||j(b)){let te=b.depthTexture;te&&te.isDepthTexture&&(te.type===wi?ne=n.DEPTH_COMPONENT32F:te.type===Ei&&(ne=n.DEPTH_COMPONENT24));let ie=ae(b);j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,ne,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,ne,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ne,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){let ne=ae(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,b.width,b.height):j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let ne=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let te=0;te<ne.length;te++){let ie=ne[te],Re=r.convert(ie.format,ie.colorSpace),ue=r.convert(ie.type),Se=v(ie.internalFormat,Re,ue,ie.colorSpace),ze=ae(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Se,b.width,b.height):j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let ne=i.get(b.depthTexture).__webglTexture,te=ae(b);if(b.depthTexture.format===Yi)j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(b.depthTexture.format===Ns)j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function _e(E){let b=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");He(b.__webglFramebuffer,E)}else if(z){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ue(b.__webglDepthbuffer[ne],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Ue(b.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(E,b,z){let ne=i.get(E);b!==void 0&&xe(ne.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&_e(E)}function L(E){let b=E.texture,z=i.get(E),ne=i.get(b);E.addEventListener("dispose",k),E.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++);let te=E.isWebGLCubeRenderTarget===!0,ie=E.isWebGLMultipleRenderTargets===!0,Re=f(E)||o;if(te){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Se=0;Se<b.mipmaps.length;Se++)z.__webglFramebuffer[ue][Se]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ie)if(s.drawBuffers){let ue=E.texture;for(let Se=0,ze=ue.length;Se<ze;Se++){let Xe=i.get(ue[Se]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&j(E)===!1){let ue=ie?b:[b];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){let ze=ue[Se];z.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Se]);let Xe=r.convert(ze.format,ze.colorSpace),se=r.convert(ze.type),it=v(ze.internalFormat,Xe,se,ze.colorSpace,E.isXRRenderTarget===!0),Ze=ae(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,it,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,z.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),V(n.TEXTURE_CUBE_MAP,b,Re);for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)xe(z.__webglFramebuffer[ue][Se],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se);else xe(z.__webglFramebuffer[ue],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(b,Re)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let ue=E.texture;for(let Se=0,ze=ue.length;Se<ze;Se++){let Xe=ue[Se],se=i.get(Xe);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),V(n.TEXTURE_2D,Xe,Re),xe(z.__webglFramebuffer,E,Xe,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),_(Xe,Re)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,ne.__webglTexture),V(ue,b,Re),o&&b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)xe(z.__webglFramebuffer[Se],E,b,n.COLOR_ATTACHMENT0,ue,Se);else xe(z.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,ue,0);_(b,Re)&&y(ue),t.unbindTexture()}E.depthBuffer&&_e(E)}function le(E){let b=f(E)||o,z=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ne=0,te=z.length;ne<te;ne++){let ie=z[ne];if(_(ie,b)){let Re=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ie).__webglTexture;t.bindTexture(Re,ue),y(Re),t.unbindTexture()}}}function Q(E){if(o&&E.samples>0&&j(E)===!1){let b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],z=E.width,ne=E.height,te=n.COLOR_BUFFER_BIT,ie=[],Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(E),Se=E.isWebGLMultipleRenderTargets===!0;if(Se)for(let ze=0;ze<b.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ze=0;ze<b.length;ze++){ie.push(n.COLOR_ATTACHMENT0+ze),E.depthBuffer&&ie.push(Re);let Xe=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Xe===!1&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Se&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ze]),Xe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Re]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Re])),Se){let se=i.get(b[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,z,ne,0,0,z,ne,te,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let ze=0;ze<b.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ze]);let Xe=i.get(b[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function ae(E){return Math.min(s.maxSamples,E.samples)}function j(E){let b=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function de(E,b){let z=E.colorSpace,ne=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Bl||z!==oi&&z!==bn&&(mt.getTransfer(z)===bt?o===!1?e.has("EXT_sRGB")===!0&&ne===Un?(E.format=Bl,E.minFilter=Mn,E.generateMipmaps=!1):b=Zo.sRGBToLinear(b):(ne!==Un||te!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}this.allocateTextureUnit=P,this.resetTextureUnits=J,this.setTexture2D=H,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=Ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=j}function Wx(n,e,t){let i=t.isWebGL2;function s(r,a=bn){let o,l=mt.getTransfer(a);if(r===Ri)return n.UNSIGNED_BYTE;if(r===Qu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ed)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Ep)return n.BYTE;if(r===wp)return n.SHORT;if(r===bc)return n.UNSIGNED_SHORT;if(r===ju)return n.INT;if(r===Ei)return n.UNSIGNED_INT;if(r===wi)return n.FLOAT;if(r===Rr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Tp)return n.ALPHA;if(r===Un)return n.RGBA;if(r===Ap)return n.LUMINANCE;if(r===Rp)return n.LUMINANCE_ALPHA;if(r===Yi)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===Bl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Cp)return n.RED;if(r===td)return n.RED_INTEGER;if(r===Pp)return n.RG;if(r===nd)return n.RG_INTEGER;if(r===id)return n.RGBA_INTEGER;if(r===el||r===tl||r===nl||r===il)if(l===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===el)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===el)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===il)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bh||r===Sh||r===Eh||r===wh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===bh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Eh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Th||r===Ah)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Th)return l===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ah)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===Fh||r===Oh||r===kh||r===zh||r===Bh||r===Hh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Rh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ch)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ph)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ih)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Uh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sl||r===Vh||r===Gh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===sl)return l===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lp||r===Wh||r===Xh||r===qh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===sl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Wh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function qx(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,hd(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Xt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Xt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(f.envMap.value=_,f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),e.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yx(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",f));let R=y.program;i.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),R=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){let k=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,S=k.length;M<S;M++){let F=k[M];if(p(F,T,M,R)===!0){let q=F.__offset,J=Array.isArray(F.value)?F.value:[F.value],P=0;for(let O=0;O<J.length;O++){let H=J[O],D=x(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,q+P,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,v,R){let T=_.value,A=y+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let k=R[A];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return R[A]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,R=16;for(let A=0,k=y.length;A<k;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,F=M.length;S<F;S++){let q=M[S],J=Array.isArray(q.value)?q.value:[q.value];for(let P=0,O=J.length;P<O;P++){let H=J[P],D=x(H),N=v%R;N!==0&&R-N<D.boundary&&(v+=R-N),q.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=D.storage}}}let T=v%R;return T>0&&(v+=R-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}function Lo(n,e,t,i,s,r){Ts.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*Ts.x-s*Ts.y,xr.y=s*Ts.x+r*Ts.y):xr.copy(Ts),n.copy(e),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(xd)}function zu(n,e,t,i,s,r,a){let o=ic.distanceSqToPoint(n);if(o<t){let l=new C;ic.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}function Tc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function Bu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function $x(n,e){let t=1-n;return t*t*e}function Zx(n,e){return 2*(1-n)*n*e}function Jx(n,e){return n*n*e}function Er(n,e,t,i){return $x(n,e)+Zx(n,t)+Jx(n,i)}function Kx(n,e){let t=1-n;return t*t*t*e}function jx(n,e){let t=1-n;return 3*t*t*n*e}function Qx(n,e){return 3*(1-n)*n*n*e}function ey(n,e){return n*n*n*e}function wr(n,e,t,i,s){return Kx(n,e)+jx(n,t)+Qx(n,i)+ey(n,s)}function yd(n,e,t,i,s){let r,a;if(s===xy(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Hu(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Hu(r,n[r],n[r+1],a);return a&&Ma(a,a.next)&&(kr(a),a=a.next),a}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ma(t,t.next)||At(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&uy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?iy(n,i,s,r):ny(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),kr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=sy(Qi(n),e,t),Fr(n,e,t,i,s,r,2)):a===2&&ry(n,e,t,i,s,r):Fr(Qi(n),e,t,i,s,r,1);break}}}function ny(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Cs(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function iy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=lc(p,g,e,t,i),_=lc(x,f,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Cs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Cs(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Cs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Cs(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ma(s,r)&&_d(s,i,i.next,r)&&Or(s,r)&&Or(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),kr(i),kr(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function ry(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&py(a,o)){let l=vd(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Fr(a,e,t,i,s,r,0),Fr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function oy(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=yd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(fy(c));for(s.sort(ay),r=0;r<s.length;r++)t=ly(s[r],t);return t}function ay(n,e){return n.x-e.x}function ly(n,e){let t=cy(n,e);if(!t)return e;let i=vd(t,n);return Qi(i,i.next),Qi(t,t.next)}function cy(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Cs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Or(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&hy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function hy(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function uy(n,e,t,i){let s=n;do s.z===0&&(s.z=lc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dy(s)}function dy(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function lc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function py(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!my(n,e)&&(Or(n,e)&&Or(e,n)&&gy(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||Ma(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ma(n,e){return n.x===e.x&&n.y===e.y}function _d(n,e,t,i){let s=Fo(At(n,e,t)),r=Fo(At(n,e,i)),a=Fo(At(t,i,n)),o=Fo(At(t,i,e));return!!(s!==r&&a!==o||s===0&&No(n,t,e)||r===0&&No(n,i,e)||a===0&&No(t,n,i)||o===0&&No(t,e,i))}function No(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fo(n){return n>0?1:n<0?-1:0}function my(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_d(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Or(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function gy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vd(n,e){let t=new cc(n.i,n.x,n.y),i=new cc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hu(n,e,t,i){let s=new cc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function kr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Vu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function _y(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Oo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xf,gh,qf,$u,Zu,ii,Yn,Xt,nn,Ti,Ps,$n,xh,yh,Yf,Wi,$f,Zf,_h,vh,Jf,Kf,jf,Qf,Ul,Nl,ep,tp,np,ip,sp,rp,op,ap,lp,cp,hp,up,zo,dp,fp,pp,mp,Ju,gp,xp,Ai,yp,_p,vp,ga,Mp,bp,Ku,Ds,Us,Fl,Ol,xa,Bo,Dn,kl,an,Mh,Qa,Mn,Sp,Ar,Ri,Ep,wp,bc,ju,Ei,wi,Rr,Qu,ed,qi,Tp,Un,Ap,Rp,Yi,Ns,Cp,td,Pp,nd,id,el,tl,nl,il,bh,Sh,Eh,wh,sd,Th,Ah,Rh,Ch,Ph,Lh,Ih,Dh,Uh,Nh,Fh,Oh,kh,zh,Bh,Hh,sl,Vh,Gh,Lp,Wh,Xh,qh,Ho,Vo,rl,Yh,$h,Zh,rd,$i,Ip,Dp,od,Up,bn,Rt,oi,Sc,ya,Go,bt,Wo,Xo,as,Jh,Np,Fp,Op,ad,kp,zp,Bp,Hp,zl,Kh,Bl,si,qo,Ci,en,jh,vr,Cr,_a,oe,Ke,ol,Qh,eu,tu,oo,im,mt,ls,Zo,sm,Jo,rm,Sn,wt,Vl,ai,Ko,Gl,ln,C,cl,nu,Zn,jn,Pn,ao,cs,hs,us,_i,vi,zi,dr,lo,co,Bi,om,fr,ul,Fs,Qn,dl,ho,Mi,fl,uo,pl,jo,yt,ds,Ln,am,lm,bi,fo,fn,iu,su,Zi,Qo,cm,ru,fs,ei,po,pr,hm,um,ou,au,lu,dm,fm,Kt,In,ti,ml,ni,ps,ms,cu,gl,xl,yl,mo,ri,cd,Si,go,$e,tn,pm,li,En,Dt,xo,zt,ea,ta,je,mm,vn,vl,gs,pn,mr,Wt,gt,hu,Hi,yo,uu,xs,ys,_s,Ml,_o,vo,Mo,bo,du,fu,pu,So,Eo,Te,ci,ym,_m,vm,Nn,na,Jt,vs,Ms,Wl,ia,Xl,bl,Mm,bm,mn,Vi,To,Pr,hi,Em,wm,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,Fm,Om,km,zm,Bm,Hm,Vm,Gm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,jm,Qm,e0,t0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,y0,_0,v0,M0,b0,S0,E0,w0,T0,A0,R0,C0,P0,L0,I0,D0,U0,N0,F0,O0,k0,z0,B0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Mg,bg,Sg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ug,Ng,Fg,Og,kg,zg,Bg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,e1,t1,n1,Je,pe,Wn,Ao,Lr,As,mu,Xi,Sl,gu,El,wl,Tl,Gi,bs,xu,Ji,sa,dd,fd,pd,md,gd,Mu,bu,Su,Eu,wu,ql,Yl,$l,Al,Is,ax,lx,xx,yx,vx,Rx,Jl,Kl,Nx,jl,Ql,zx,Bx,ec,nt,Xx,Sr,tc,ks,nc,Ki,ra,rn,Ir,zs,Ss,gr,Es,ws,Ts,xr,xd,Co,yr,Po,Fu,Rl,Ou,Bs,Dr,ku,ic,Io,Do,Hs,ji,wn,Ur,sc,Uo,Cl,Pl,Ll,ui,oa,rc,aa,oc,la,ca,ha,ua,ac,Vs,Nr,qt,da,Gs,ty,Tr,zr,yy,es,Br,Ws,cn,fa,Xs,hc,uc,dc,Fn,ts,fc,pc,mc,Hr,ns,gc,xc,My,yc,Vr,Gr,Il,Wu,Xu,pa,qu,_r,Dl,_c,qs,vc,Ys,Ac,by,Rc,Sy,Ey,wy,Ty,Ay,Ry,Cy,Mc,Et,E2,Yu,ko,ma,Pi=Qt(()=>{/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xf=0,gh=1,qf=2,$u=1,Zu=2,ii=3,Yn=0,Xt=1,nn=2,Ti=0,Ps=1,$n=2,xh=3,yh=4,Yf=5,Wi=100,$f=101,Zf=102,_h=103,vh=104,Jf=200,Kf=201,jf=202,Qf=203,Ul=204,Nl=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,cp=0,hp=1,up=2,zo=3,dp=4,fp=5,pp=6,mp=7,Ju=0,gp=1,xp=2,Ai=0,yp=1,_p=2,vp=3,ga=4,Mp=5,bp=6,Ku=300,Ds=301,Us=302,Fl=303,Ol=304,xa=306,Bo=1e3,Dn=1001,kl=1002,an=1003,Mh=1004,Qa=1005,Mn=1006,Sp=1007,Ar=1008,Ri=1009,Ep=1010,wp=1011,bc=1012,ju=1013,Ei=1014,wi=1015,Rr=1016,Qu=1017,ed=1018,qi=1020,Tp=1021,Un=1023,Ap=1024,Rp=1025,Yi=1026,Ns=1027,Cp=1028,td=1029,Pp=1030,nd=1031,id=1033,el=33776,tl=33777,nl=33778,il=33779,bh=35840,Sh=35841,Eh=35842,wh=35843,sd=36196,Th=37492,Ah=37496,Rh=37808,Ch=37809,Ph=37810,Lh=37811,Ih=37812,Dh=37813,Uh=37814,Nh=37815,Fh=37816,Oh=37817,kh=37818,zh=37819,Bh=37820,Hh=37821,sl=36492,Vh=36494,Gh=36495,Lp=36283,Wh=36284,Xh=36285,qh=36286,Ho=2300,Vo=2301,rl=2302,Yh=2400,$h=2401,Zh=2402,rd=3e3,$i=3001,Ip=3200,Dp=3201,od=0,Up=1,bn="",Rt="srgb",oi="srgb-linear",Sc="display-p3",ya="display-p3-linear",Go="linear",bt="srgb",Wo="rec709",Xo="p3",as=7680,Jh=519,Np=512,Fp=513,Op=514,ad=515,kp=516,zp=517,Bp=518,Hp=519,zl=35044,Kh="300 es",Bl=1035,si=2e3,qo=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,vr=Math.PI/180,Cr=180/Math.PI;_a={DEG2RAD:vr,RAD2DEG:Cr,generateUUID:qn,clamp:Ut,euclideanModulo:Ec,mapLinear:Vp,inverseLerp:Gp,lerp:Mr,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:$p,randFloat:Zp,randFloatSpread:Jp,seededRandom:Kp,degToRad:jp,radToDeg:Qp,isPowerOfTwo:Hl,ceilPowerOfTwo:em,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:tm,normalize:pt,denormalize:Xn},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],_=s[1],y=s[4],v=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*x+o*_+l*R,r[3]=a*f+o*y+l*T,r[6]=a*m+o*v+l*A,r[1]=c*x+h*_+u*R,r[4]=c*f+h*y+u*T,r[7]=c*m+h*v+u*A,r[2]=d*x+p*_+g*R,r[5]=d*f+p*y+g*T,r[8]=d*m+p*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new Ke;Qh={};eu=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tu=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oo={[oi]:{transfer:Go,primaries:Wo,toReference:n=>n,fromReference:n=>n},[Rt]:{transfer:bt,primaries:Wo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ya]:{transfer:Go,primaries:Xo,toReference:n=>n.applyMatrix3(tu),fromReference:n=>n.applyMatrix3(eu)},[Sc]:{transfer:bt,primaries:Xo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(tu),fromReference:n=>n.applyMatrix3(eu).convertLinearToSRGB()}},im=new Set([oi,ya]),mt={enabled:!0,_workingColorSpace:oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!im.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=oo[e].toReference,s=oo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return oo[n].primaries},getTransfer:function(n){return n===bn?Go:oo[n].transfer}};Zo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=$o("canvas")),ls.width=e.width,ls.height=e.height;let i=ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=qn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);i.url=r}return t||(e.images[this.uuid]=i),i}};rm=0,Sn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Dn,s=Dn,r=Mn,a=Ar,o=Un,l=Ri,c=n.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=qn(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===$i?Rt:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Rt?$i:rd}set encoding(e){br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===$i?Rt:bn}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ku;Sn.DEFAULT_ANISOTROPY=1;wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,R=(m+1)/2,T=(h+d)/4,A=(u+x)/4,k=(g+f)/4;return y>v&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=A/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=k/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=k/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Ci{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===$i?Rt:bn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gl=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let f=1-o,m=l*d+c*p+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,m*_);f=Math.sin(f*T)/R,o=Math.sin(o*T)/R}let v=o*_;if(l=l*f+d*v,c=c*f+p*v,h=h*f+g*v,u=u*f+x*v,f===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new C,nu=new ln,Zn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),lo.subVectors(this.max,dr),cs.subVectors(e.a,dr),hs.subVectors(e.b,dr),us.subVectors(e.c,dr),_i.subVectors(hs,cs),vi.subVectors(us,hs),zi.subVectors(cs,us);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-zi.y,zi.x,0];return!hl(t,cs,hs,us,lo)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,cs,hs,us,lo))?!1:(co.crossVectors(_i,vi),t=[co.x,co.y,co.z],hl(t,cs,hs,us,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new C,new C,new C,new C,new C,new C,new C,new C],Pn=new C,ao=new Zn,cs=new C,hs=new C,us=new C,_i=new C,vi=new C,zi=new C,dr=new C,lo=new C,co=new C,Bi=new C;om=new Zn,fr=new C,ul=new C,Fs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):om.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(ul)),this.expandByPoint(fr.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new C,dl=new C,ho=new C,Mi=new C,fl=new C,uo=new C,pl=new C,jo=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=Mi.dot(this.direction),l=-Mi.dot(ho),c=Mi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(ho,d),p}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,i,s,r){fl.subVectors(t,e),uo.subVectors(i,e),pl.crossVectors(fl,uo);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,e);let l=o*this.direction.dot(uo.crossVectors(Mi,uo));if(l<0)return null;let c=o*this.direction.dot(fl.cross(Mi));if(c<0||l+c>a)return null;let h=-o*Mi.dot(pl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,lm)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(i,fn),bi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(i,fn)),bi.normalize(),fo.crossVectors(fn,bi),s[0]=bi.x,s[4]=fo.x,s[8]=fn.x,s[1]=bi.y,s[5]=fo.y,s[9]=fn.y,s[2]=bi.z,s[6]=fo.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],_=i[3],y=i[7],v=i[11],R=i[15],T=s[0],A=s[4],k=s[8],M=s[12],S=s[1],F=s[5],q=s[9],J=s[13],P=s[2],O=s[6],H=s[10],D=s[14],N=s[3],U=s[7],X=s[11],Z=s[15];return r[0]=a*T+o*S+l*P+c*N,r[4]=a*A+o*F+l*O+c*U,r[8]=a*k+o*q+l*H+c*X,r[12]=a*M+o*J+l*D+c*Z,r[1]=h*T+u*S+d*P+p*N,r[5]=h*A+u*F+d*O+p*U,r[9]=h*k+u*q+d*H+p*X,r[13]=h*M+u*J+d*D+p*Z,r[2]=g*T+x*S+f*P+m*N,r[6]=g*A+x*F+f*O+m*U,r[10]=g*k+x*q+f*H+m*X,r[14]=g*M+x*J+f*D+m*Z,r[3]=_*T+y*S+v*P+R*N,r[7]=_*A+y*F+v*O+R*U,r[11]=_*k+y*q+v*H+R*X,r[15]=_*M+y*J+v*D+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+f*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],_=u*f*c-x*d*c+x*l*p-o*f*p-u*l*m+o*d*m,y=g*d*c-h*f*c-g*l*p+a*f*p+h*l*m-a*d*m,v=h*x*c-g*u*c+g*o*p-a*x*p-h*o*m+a*u*m,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*f-a*u*f,T=t*_+i*y+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=_*A,e[1]=(x*d*r-u*f*r-x*s*p+i*f*p+u*s*m-i*d*m)*A,e[2]=(o*f*r-x*l*r+x*s*c-i*f*c-o*s*m+i*l*m)*A,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*A,e[4]=y*A,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*A,e[6]=(g*l*r-a*f*r-g*s*c+t*f*c+a*s*m-t*l*m)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*m-t*u*m)*A,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*m+t*o*m)*A,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*A,e[12]=R*A,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*f+t*u*f)*A,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*f-t*o*f)*A,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,f=a*u,m=o*u,_=l*c,y=l*h,v=l*u,R=i.x,T=i.y,A=i.z;return s[0]=(1-(x+m))*R,s[1]=(p+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(d+m))*T,s[6]=(f+_)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(f-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let c=1/r,h=1/a,u=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=si){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===si)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=si){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,p=(i+s)*h,g,x;if(o===si)g=(a+r)*u,x=-2*u;else if(o===qo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new C,Ln=new yt,am=new C(0,0,0),lm=new C(1,1,1),bi=new C,fo=new C,fn=new C,iu=new yt,su=new ln,Zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,ru=new C,fs=new ln,ei=new yt,po=new C,pr=new C,hm=new C,um=new ln,ou=new C(1,0,0),au=new C(0,1,0),lu=new C(0,0,1),dm={type:"added"},fm={type:"removed"},Kt=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Zi,i=new ln,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?po.copy(e):po.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(pr,po,this.up):ei.lookAt(po,pr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ei),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(dm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new C(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;In=new C,ti=new C,ml=new C,ni=new C,ps=new C,ms=new C,cu=new C,gl=new C,xl=new C,yl=new C,mo=!1,ri=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){In.subVectors(s,t),ti.subVectors(i,t),ml.subVectors(e,t);let a=In.dot(In),o=In.dot(ti),l=In.dot(ml),c=ti.dot(ti),h=ti.dot(ml),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(e,t,i,s,r,a,o,l){return mo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),mo=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static isFrontFacing(e,t,i,s){return In.subVectors(i,t),ti.subVectors(e,t),In.cross(ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return mo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),mo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,i),ms.subVectors(r,i),gl.subVectors(e,i);let l=ps.dot(gl),c=ms.dot(gl);if(l<=0&&c<=0)return t.copy(i);xl.subVectors(e,s);let h=ps.dot(xl),u=ms.dot(xl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ps,a);yl.subVectors(e,r);let p=ps.dot(yl),g=ms.dot(yl);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ms,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return cu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(cu,o);let m=1/(f+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},go={h:0,s:0,l:0};$e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Ec(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_l(a,r,e+1/3),this.g=_l(a,r,e),this.b=_l(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=cd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=al(e.r),this.g=al(e.g),this.b=al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return mt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Ut(tn.r*255,0,255))*65536+Math.round(Ut(tn.g*255,0,255))*256+Math.round(Ut(tn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(tn.copy(this),t);let i=tn.r,s=tn.g,r=tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Rt){mt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,s=tn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(go);let i=Mr(Si.h,go.h,t),s=Mr(Si.s,go.s,t),r=Mr(Si.l,go.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new $e;$e.NAMES=cd;pm=0,li=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Ps,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ul&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dt=new C,xo=new oe,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}},ea=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ta=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},je=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mm=0,vn=new yt,vl=new Kt,gs=new C,pn=new Zn,mr=new Zn,Wt=new C,gt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?ta:ea)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(pn.min,mr.min),pn.expandByPoint(Wt),Wt.addVectors(pn.max,mr.max),pn.expandByPoint(Wt)):(pn.expandByPoint(mr.min),pn.expandByPoint(mr.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Wt.add(gs)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<o;S++)c[S]=new C,h[S]=new C;let u=new C,d=new C,p=new C,g=new oe,x=new oe,f=new oe,m=new C,_=new C;function y(S,F,q){u.fromArray(s,S*3),d.fromArray(s,F*3),p.fromArray(s,q*3),g.fromArray(a,S*2),x.fromArray(a,F*2),f.fromArray(a,q*2),d.sub(u),p.sub(u),x.sub(g),f.sub(g);let J=1/(x.x*f.y-f.x*x.y);isFinite(J)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(J),_.copy(p).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(J),c[S].add(m),c[F].add(m),c[q].add(m),h[S].add(_),h[F].add(_),h[q].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let S=0,F=v.length;S<F;++S){let q=v[S],J=q.start,P=q.count;for(let O=J,H=J+P;O<H;O+=3)y(i[O+0],i[O+1],i[O+2])}let R=new C,T=new C,A=new C,k=new C;function M(S){A.fromArray(r,S*3),k.copy(A);let F=c[S];R.copy(F),R.sub(A.multiplyScalar(A.dot(F))).normalize(),T.crossVectors(k,F);let J=T.dot(h[S])<0?-1:1;l[S*4]=R.x,l[S*4+1]=R.y,l[S*4+2]=R.z,l[S*4+3]=J}for(let S=0,F=v.length;S<F;++S){let q=v[S],J=q.start,P=q.count;for(let O=J,H=J+P;O<H;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new yt,Hi=new jo,yo=new Fs,uu=new C,xs=new C,ys=new C,_s=new C,Ml=new C,_o=new C,vo=new oe,Mo=new oe,bo=new oe,du=new C,fu=new C,pu=new C,So=new C,Eo=new C,Te=class extends Kt{constructor(e=new gt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ml.fromBufferAttribute(u,e),a?_o.addScaledVector(Ml,h):_o.addScaledVector(Ml.sub(t),h))}t.add(_o)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(yo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(yo,uu)===null||Hi.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(hu),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,R=y;v<R;v+=3){let T=o.getX(v),A=o.getX(v+1),k=o.getX(v+2);s=wo(this,m,e,i,c,h,u,T,A,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);s=wo(this,a,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,R=y;v<R;v+=3){let T=v,A=v+1,k=v+2;s=wo(this,m,e,i,c,h,u,T,A,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=f,y=f+1,v=f+2;s=wo(this,a,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};ci=class n extends gt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,f,m,_,y,v,R,T,A,k,M){let S=v/A,F=R/k,q=v/2,J=R/2,P=T/2,O=A+1,H=k+1,D=0,N=0,U=new C;for(let X=0;X<H;X++){let Z=X*F-J;for(let ee=0;ee<O;ee++){let V=ee*S-q;U[x]=V*_,U[f]=Z*y,U[m]=P,c.push(U.x,U.y,U.z),U[x]=0,U[f]=0,U[m]=T>0?1:-1,h.push(U.x,U.y,U.z),u.push(ee/A),u.push(1-X/k),D+=1}}for(let X=0;X<k;X++)for(let Z=0;Z<A;Z++){let ee=d+Z+O*X,V=d+Z+O*(X+1),Y=d+(Z+1)+O*(X+1),he=d+(Z+1)+O*X;l.push(ee,V,he),l.push(V,Y,he),N+=6}o.addGroup(p,N,M),p+=N,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};ym={clone:Os,merge:on},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},na=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jt=class extends na{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,Ms=1,Wl=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Jt(vs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Jt(vs,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Jt(vs,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Jt(vs,Ms,e,t);l.layers=this.layers,this.add(l);let c=new Jt(vs,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ia=class extends Sn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ds,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xl=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===$i?Rt:bn),this.texture=new ia(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Ti});r.uniforms.tEquirect.value=t;let a=new Te(s,r),o=t.minFilter;return t.minFilter===Ar&&(t.minFilter=Mn),new Wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},bl=new C,Mm=new C,bm=new Ke,mn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=bl.subVectors(i,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bm.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Fs,To=new C,Pr=class{constructor(e=new mn,t=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],f=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,f-p,v-m).normalize(),i[1].setComponents(l+r,d+c,f+p,v+m).normalize(),i[2].setComponents(l+a,d+h,f+g,v+_).normalize(),i[3].setComponents(l-a,d-h,f-g,v-_).normalize(),i[4].setComponents(l-o,d-u,f-x,v-y).normalize(),t===si)i[5].setComponents(l+o,d+u,f+x,v+y).normalize();else if(t===qo)i[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};hi=class n extends gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let _=m*d-a;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),f.push(y/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,v=_+c*(m+1),R=_+1+c*(m+1),T=_+1+c*m;p.push(y,v,T),p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`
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
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Em,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Im,batching_vertex:Dm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:x0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:y0,lights_toon_pars_fragment:_0,lights_phong_fragment:v0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:E0,lights_fragment_maps:w0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:I0,map_particle_fragment:D0,map_particle_pars_fragment:U0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:F0,morphcolor_vertex:O0,morphnormal_vertex:k0,morphtarget_pars_vertex:z0,morphtarget_vertex:B0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:G0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:og,shadowmap_vertex:ag,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:dg,specularmap_fragment:fg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:Eg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distanceRGBA_vert:Lg,distanceRGBA_frag:Ig,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Ng,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:kg,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Gg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:$g,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Kg,points_frag:jg,shadow_vert:Qg,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Wn={basic:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([pe.points,pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([pe.common,pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([pe.sprite,pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:on([pe.common,pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:on([pe.lights,pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Wn.physical={uniforms:on([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Ao={r:0,b:0,g:0};Lr=class extends na{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,mu=[.125,.215,.35,.446,.526,.582],Xi=20,Sl=new Lr,gu=new $e,El=null,wl=0,Tl=0,Gi=(1+Math.sqrt(5))/2,bs=1/Gi,xu=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Gi,bs),new C(0,Gi,-bs),new C(bs,0,Gi),new C(-bs,0,Gi),new C(Gi,bs,0),new C(-Gi,bs,0)],Ji=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){El=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,wl,Tl),e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Rr,format:Un,colorSpace:oi,depthBuffer:!1},s=yu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=h1(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Sl)}_sceneToCubeUV(e,t,i,s){let o=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(gu),h.toneMapping=Ai,h.autoClear=!1;let p=new En({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new Te(new ci,p),x=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,x=!0):(p.color.copy(gu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;Ro(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ro(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Sl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xu[(s-1)%xu.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):Xi;f>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Xi}`);let m=[],_=0;for(let A=0;A<Xi;++A){let k=A/x,M=Math.exp(-k*k/2);m.push(M),A===0?_+=M:A<f&&(_+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],R=3*v*(s>y-As?s-y+As:0),T=4*(this._cubeSize-v);Ro(t,R,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Sl)}};sa=class extends Sn{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Yi,h!==Yi&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Yi&&(i=Ei),i===void 0&&h===Ns&&(i=qi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dd=new Sn,fd=new sa(1,1);fd.compareFunction=ad;pd=new Ko,md=new Gl,gd=new ia,Mu=[],bu=[],Su=new Float32Array(16),Eu=new Float32Array(9),wu=new Float32Array(4);ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}},Yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Al=/(\w+)(\])?(\[|\.)?/g;Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ox(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};ax=37297,lx=0;xx=/^[ \t]*#include +<([\w\d./]+)>/gm;yx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Rx=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};Nx=0;jl=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;ec=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tc=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=t.getContextAttributes(),f=null,m=null,_=[],y=[],v=new oe,R=null,T=new Jt;T.layers.enable(1),T.viewport=new wt;let A=new Jt;A.layers.enable(2),A.viewport=new wt;let k=[T,A],M=new ec;M.layers.enable(1),M.layers.enable(2);let S=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=_[V];return Y===void 0&&(Y=new Sr,_[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=_[V];return Y===void 0&&(Y=new Sr,_[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=_[V];return Y===void 0&&(Y=new Sr,_[V]=Y),Y.getHandSpace()};function q(V){let Y=y.indexOf(V.inputSource);if(Y===-1)return;let he=_[Y];he!==void 0&&(he.update(V.inputSource,V.frame,c||a),he.dispatchEvent({type:V.type,data:V.inputSource}))}function J(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",P);for(let V=0;V<_.length;V++){let Y=y[V];Y!==null&&(y[V]=null,_[V].disconnect(Y))}S=null,F=null,e.setRenderTarget(f),p=null,d=null,u=null,s=null,m=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(v),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new ai(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Y=null,he=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=x.stencil?Ns:Yi,he=x.stencil?qi:Ei);let xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new ai(d.textureWidth,d.textureHeight,{format:Un,type:Ri,depthTexture:new sa(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ue=e.properties.get(m);Ue.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(V){for(let Y=0;Y<V.removed.length;Y++){let he=V.removed[Y],be=y.indexOf(he);be>=0&&(y[be]=null,_[be].disconnect(he))}for(let Y=0;Y<V.added.length;Y++){let he=V.added[Y],be=y.indexOf(he);if(be===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=y.length){y.push(he),be=Ue;break}else if(y[Ue]===null){y[Ue]=he,be=Ue;break}if(be===-1)break}let xe=_[be];xe&&xe.connect(he)}}let O=new C,H=new C;function D(V,Y,he){O.setFromMatrixPosition(Y.matrixWorld),H.setFromMatrixPosition(he.matrixWorld);let be=O.distanceTo(H),xe=Y.projectionMatrix.elements,Ue=he.projectionMatrix.elements,He=xe[14]/(xe[10]-1),_e=xe[14]/(xe[10]+1),Ve=(xe[9]+1)/xe[5],L=(xe[9]-1)/xe[5],le=(xe[8]-1)/xe[0],Q=(Ue[8]+1)/Ue[0],ae=He*le,j=He*Q,Ne=be/(-le+Q),de=Ne*-le;Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(de),V.translateZ(Ne),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let E=He+Ne,b=_e+Ne,z=ae-de,ne=j+(be-de),te=Ve*_e/b*E,ie=L*_e/b*E;V.projectionMatrix.makePerspective(z,ne,te,ie,E,b),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function N(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;M.near=A.near=T.near=V.near,M.far=A.far=T.far=V.far,(S!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,F=M.far);let Y=V.parent,he=M.cameras;N(M,Y);for(let be=0;be<he.length;be++)N(he[be],Y);he.length===2?D(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),U(V,M,Y)};function U(V,Y,he){he===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(he.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let X=null;function Z(V,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let be=!1;he.length!==M.cameras.length&&(M.cameras.length=0,be=!0);for(let xe=0;xe<he.length;xe++){let Ue=he[xe],He=null;if(p!==null)He=p.getViewport(Ue);else{let Ve=u.getViewSubImage(d,Ue);He=Ve.viewport,xe===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let _e=k[xe];_e===void 0&&(_e=new Jt,_e.layers.enable(xe),_e.viewport=new wt,k[xe]=_e),_e.matrix.fromArray(Ue.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ue.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(He.x,He.y,He.width,He.height),xe===0&&(M.matrix.copy(_e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),be===!0&&M.cameras.push(_e)}}for(let he=0;he<_.length;he++){let be=y[he],xe=_[he];be!==null&&xe!==void 0&&xe.update(be,Y,c||a)}X&&X(V,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ee=new ud;ee.setAnimationLoop(Z),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}};ks=class{constructor(e={}){let{canvas:t=nm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this._useLegacyLights=!1,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,v=!1,R=0,T=0,A=null,k=-1,M=null,S=new wt,F=new wt,q=null,J=new $e(0),P=0,O=t.width,H=t.height,D=1,N=null,U=null,X=new wt(0,0,O,H),Z=new wt(0,0,O,H),ee=!1,V=new Pr,Y=!1,he=!1,be=null,xe=new yt,Ue=new oe,He=new C,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return A===null?D:1}let L=i;function le(w,B){for(let W=0;W<w.length;W++){let $=w[W],G=t.getContext($,B);if(G!==null)return G}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let B=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&B.shift(),L=le(B,w),L===null)throw le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,ae,j,Ne,de,E,b,z,ne,te,ie,Re,ue,Se,ze,Xe,se,it,Ze,ye,Fe,Ee,We,tt;function ht(){Q=new d1(L),ae=new o1(L,Q,e),Q.init(ae),Ee=new Wx(L,Q,ae),j=new Vx(L,Q,ae),Ne=new m1(L),de=new Px,E=new Gx(L,Q,j,de,ae,Ee,Ne),b=new l1(y),z=new u1(y),ne=new Sm(L,ae),We=new s1(L,Q,ne,ae),te=new f1(L,ne,Ne,We),ie=new _1(L,te,ne,Ne),Ze=new y1(L,ae,E),Xe=new a1(de),Re=new Cx(y,b,z,Q,ae,We,Xe),ue=new qx(y,de),Se=new Ix,ze=new kx(Q,ae),it=new i1(y,b,z,j,ie,d,l),se=new Hx(y,ie,ae),tt=new Yx(L,Ne,ae,j),ye=new r1(L,Q,Ne,ae),Fe=new p1(L,Q,Ne,ae),Ne.programs=Re.programs,y.capabilities=ae,y.extensions=Q,y.properties=de,y.renderLists=Se,y.shadowMap=se,y.state=j,y.info=Ne}ht();let qe=new tc(y,L);this.xr=qe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(O,H,!1))},this.getSize=function(w){return w.set(O,H)},this.setSize=function(w,B,W=!0){if(qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,H=B,t.width=Math.floor(w*D),t.height=Math.floor(B*D),W===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(O*D,H*D).floor()},this.setDrawingBufferSize=function(w,B,W){O=w,H=B,D=W,t.width=Math.floor(w*W),t.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(X)},this.setViewport=function(w,B,W,$){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,B,W,$),j.viewport(S.copy(X).multiplyScalar(D).floor())},this.getScissor=function(w){return w.copy(Z)},this.setScissor=function(w,B,W,$){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,B,W,$),j.scissor(F.copy(Z).multiplyScalar(D).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){j.setScissorTest(ee=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){U=w},this.getClearColor=function(w){return w.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(w=!0,B=!0,W=!0){let $=0;if(w){let G=!1;if(A!==null){let ve=A.texture.format;G=ve===id||ve===nd||ve===td}if(G){let ve=A.texture.type,Ie=ve===Ri||ve===Ei||ve===bc||ve===qi||ve===Qu||ve===ed,K=it.getClearColor(),re=it.getClearAlpha(),Me=K.r,Ce=K.g,Pe=K.b;Ie?(p[0]=Me,p[1]=Ce,p[2]=Pe,p[3]=re,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=Me,g[1]=Ce,g[2]=Pe,g[3]=re,L.clearBufferiv(L.COLOR,0,g))}else $|=L.COLOR_BUFFER_BIT}B&&($|=L.DEPTH_BUFFER_BIT),W&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Se.dispose(),ze.dispose(),de.dispose(),b.dispose(),z.dispose(),ie.dispose(),We.dispose(),tt.dispose(),Re.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Lt),qe.removeEventListener("sessionend",at),be&&(be.dispose(),be=null),It.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let w=Ne.autoReset,B=se.enabled,W=se.autoUpdate,$=se.needsUpdate,G=se.type;ht(),Ne.autoReset=w,se.enabled=B,se.autoUpdate=W,se.needsUpdate=$,se.type=G}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let B=w.target;B.removeEventListener("dispose",ge),Be(B)}function Be(w){Oe(w),de.remove(w)}function Oe(w){let B=de.get(w).programs;B!==void 0&&(B.forEach(function(W){Re.releaseProgram(W)}),w.isShaderMaterial&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,$,G,ve){B===null&&(B=_e);let Ie=G.isMesh&&G.matrixWorld.determinant()<0,K=Yr(w,B,W,$,G);j.setMaterial($,Ie);let re=W.index,Me=1;if($.wireframe===!0){if(re=te.getWireframeAttribute(W),re===void 0)return;Me=2}let Ce=W.drawRange,Pe=W.attributes.position,ke=Ce.start*Me,xt=(Ce.start+Ce.count)*Me;ve!==null&&(ke=Math.max(ke,ve.start*Me),xt=Math.min(xt,(ve.start+ve.count)*Me)),re!==null?(ke=Math.max(ke,0),xt=Math.min(xt,re.count)):Pe!=null&&(ke=Math.max(ke,0),xt=Math.min(xt,Pe.count));let st=xt-ke;if(st<0||st===1/0)return;We.setup(G,$,K,W,re);let _t,Qe=ye;if(re!==null&&(_t=ne.get(re),Qe=Fe,Qe.setIndex(_t)),G.isMesh)$.wireframe===!0?(j.setLineWidth($.wireframeLinewidth*Ve()),Qe.setMode(L.LINES)):Qe.setMode(L.TRIANGLES);else if(G.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),j.setLineWidth(Ge*Ve()),G.isLineSegments?Qe.setMode(L.LINES):G.isLineLoop?Qe.setMode(L.LINE_LOOP):Qe.setMode(L.LINE_STRIP)}else G.isPoints?Qe.setMode(L.POINTS):G.isSprite&&Qe.setMode(L.TRIANGLES);if(G.isBatchedMesh)Qe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Qe.renderInstances(ke,st,G.count);else if(W.isInstancedBufferGeometry){let Ge=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Hn=Math.min(W.instanceCount,Ge);Qe.renderInstances(ke,st,Hn)}else Qe.render(ke,st)};function ot(w,B,W){w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,Bn(w,B,W),w.side=Yn,w.needsUpdate=!0,Bn(w,B,W),w.side=nn):Bn(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),f=ze.get(W),f.init(),_.push(f),W.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights(y._useLegacyLights);let $=new Set;return w.traverse(function(G){let ve=G.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let K=ve[Ie];ot(K,W,G),$.add(K)}else ot(ve,W,G),$.add(ve)}),_.pop(),f=null,$},this.compileAsync=function(w,B,W=null){let $=this.compile(w,B,W);return new Promise(G=>{function ve(){if($.forEach(function(Ie){de.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){G(w);return}setTimeout(ve,10)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ut=null;function Pt(w){ut&&ut(w)}function Lt(){It.stop()}function at(){It.start()}let It=new ud;It.setAnimationLoop(Pt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(w){ut=w,qe.setAnimationLoop(w),w===null?It.stop():It.start()},qe.addEventListener("sessionstart",Lt),qe.addEventListener("sessionend",at),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(B),B=qe.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,A),f=ze.get(w,_.length),f.init(),_.push(f),xe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V.setFromProjectionMatrix(xe),he=this.localClippingEnabled,Y=Xe.init(this.clippingPlanes,he),x=Se.get(w,m.length),x.init(),m.push(x),dn(w,B,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(N,U),this.info.render.frame++,Y===!0&&Xe.beginShadows();let W=f.state.shadowsArray;if(se.render(W,w,B),Y===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(x,w),f.setupLights(y._useLegacyLights),B.isArrayCamera){let $=B.cameras;for(let G=0,ve=$.length;G<ve;G++){let Ie=$[G];Di(x,w,Ie,Ie.viewport)}}else Di(x,w,B);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,B),We.resetDefaultState(),k=-1,M=null,_.pop(),_.length>0?f=_[_.length-1]:f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function dn(w,B,W,$){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){$&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let Ie=ie.update(w),K=w.material;K.visible&&x.push(w,Ie,K,W,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){let Ie=ie.update(w),K=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),He.copy(Ie.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(K)){let re=Ie.groups;for(let Me=0,Ce=re.length;Me<Ce;Me++){let Pe=re[Me],ke=K[Pe.materialIndex];ke&&ke.visible&&x.push(w,Ie,ke,W,He.z,Pe)}}else K.visible&&x.push(w,Ie,K,W,He.z,null)}}let ve=w.children;for(let Ie=0,K=ve.length;Ie<K;Ie++)dn(ve[Ie],B,W,$)}function Di(w,B,W,$){let G=w.opaque,ve=w.transmissive,Ie=w.transparent;f.setupLightsView(W),Y===!0&&Xe.setGlobalState(y.clippingPlanes,W),ve.length>0&&kn(G,ve,B,W),$&&j.viewport(S.copy($)),G.length>0&&Rn(G,B,W),ve.length>0&&Rn(ve,B,W),Ie.length>0&&Rn(Ie,B,W),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function kn(w,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ve=ae.isWebGL2;be===null&&(be=new ai(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Rr:Ri,minFilter:Ar,samples:ve?4:0})),y.getDrawingBufferSize(Ue),ve?be.setSize(Ue.x,Ue.y):be.setSize(Yo(Ue.x),Yo(Ue.y));let Ie=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(J),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let K=y.toneMapping;y.toneMapping=Ai,Rn(w,W,$),E.updateMultisampleRenderTarget(be),E.updateRenderTargetMipmap(be);let re=!1;for(let Me=0,Ce=B.length;Me<Ce;Me++){let Pe=B[Me],ke=Pe.object,xt=Pe.geometry,st=Pe.material,_t=Pe.group;if(st.side===nn&&ke.layers.test($.layers)){let Qe=st.side;st.side=Xt,st.needsUpdate=!0,zn(ke,W,$,xt,st,_t),st.side=Qe,st.needsUpdate=!0,re=!0}}re===!0&&(E.updateMultisampleRenderTarget(be),E.updateRenderTargetMipmap(be)),y.setRenderTarget(Ie),y.setClearColor(J,P),y.toneMapping=K}function Rn(w,B,W){let $=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ve=w.length;G<ve;G++){let Ie=w[G],K=Ie.object,re=Ie.geometry,Me=$===null?Ie.material:$,Ce=Ie.group;K.layers.test(W.layers)&&zn(K,B,W,re,Me,Ce)}}function zn(w,B,W,$,G,ve){w.onBeforeRender(y,B,W,$,G,ve),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(y,B,W,$,w,ve),G.transparent===!0&&G.side===nn&&G.forceSinglePass===!1?(G.side=Xt,G.needsUpdate=!0,y.renderBufferDirect(W,B,$,G,w,ve),G.side=Yn,G.needsUpdate=!0,y.renderBufferDirect(W,B,$,G,w,ve),G.side=nn):y.renderBufferDirect(W,B,$,G,w,ve),w.onAfterRender(y,B,W,$,G,ve)}function Bn(w,B,W){B.isScene!==!0&&(B=_e);let $=de.get(w),G=f.state.lights,ve=f.state.shadowsArray,Ie=G.state.version,K=Re.getParameters(w,G.state,ve,B,W),re=Re.getProgramCacheKey(K),Me=$.programs;$.environment=w.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||$.environment),Me===void 0&&(w.addEventListener("dispose",ge),Me=new Map,$.programs=Me);let Ce=Me.get(re);if(Ce!==void 0){if($.currentProgram===Ce&&$.lightsStateVersion===Ie)return Ui(w,K),Ce}else K.uniforms=Re.getUniforms(w),w.onBuild(W,K,y),w.onBeforeCompile(K,y),Ce=Re.acquireProgram(K,re),Me.set(re,Ce),$.uniforms=K.uniforms;let Pe=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=Xe.uniform),Ui(w,K),$.needsLights=pi(w),$.lightsStateVersion=Ie,$.needsLights&&(Pe.ambientLightColor.value=G.state.ambient,Pe.lightProbe.value=G.state.probe,Pe.directionalLights.value=G.state.directional,Pe.directionalLightShadows.value=G.state.directionalShadow,Pe.spotLights.value=G.state.spot,Pe.spotLightShadows.value=G.state.spotShadow,Pe.rectAreaLights.value=G.state.rectArea,Pe.ltc_1.value=G.state.rectAreaLTC1,Pe.ltc_2.value=G.state.rectAreaLTC2,Pe.pointLights.value=G.state.point,Pe.pointLightShadows.value=G.state.pointShadow,Pe.hemisphereLights.value=G.state.hemi,Pe.directionalShadowMap.value=G.state.directionalShadowMap,Pe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pe.spotShadowMap.value=G.state.spotShadowMap,Pe.spotLightMatrix.value=G.state.spotLightMatrix,Pe.spotLightMap.value=G.state.spotLightMap,Pe.pointShadowMap.value=G.state.pointShadowMap,Pe.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Ce,$.uniformsList=null,Ce}function fi(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Is.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ui(w,B){let W=de.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Yr(w,B,W,$,G){B.isScene!==!0&&(B=_e),E.resetTextureUnits();let ve=B.fog,Ie=$.isMeshStandardMaterial?B.environment:null,K=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:oi,re=($.isMeshStandardMaterial?z:b).get($.envMap||Ie),Me=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ce=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pe=!!W.morphAttributes.position,ke=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color,st=Ai;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=y.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qe=_t!==void 0?_t.length:0,Ge=de.get($),Hn=f.state.lights;if(Y===!0&&(he===!0||w!==M)){let Gt=w===M&&$.id===k;Xe.setState($,w,Gt)}let ft=!1;$.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Hn.state.version||Ge.outputColorSpace!==K||G.isBatchedMesh&&Ge.batching===!1||!G.isBatchedMesh&&Ge.batching===!0||G.isInstancedMesh&&Ge.instancing===!1||!G.isInstancedMesh&&Ge.instancing===!0||G.isSkinnedMesh&&Ge.skinning===!1||!G.isSkinnedMesh&&Ge.skinning===!0||G.isInstancedMesh&&Ge.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ge.instancingColor===!1&&G.instanceColor!==null||Ge.envMap!==re||$.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Xe.numPlanes||Ge.numIntersection!==Xe.numIntersection)||Ge.vertexAlphas!==Me||Ge.vertexTangents!==Ce||Ge.morphTargets!==Pe||Ge.morphNormals!==ke||Ge.morphColors!==xt||Ge.toneMapping!==st||ae.isWebGL2===!0&&Ge.morphTargetsCount!==Qe)&&(ft=!0):(ft=!0,Ge.__version=$.version);let sn=Ge.currentProgram;ft===!0&&(sn=Bn($,B,G));let Tt=!1,Le=!1,De=!1,Mt=sn.getUniforms(),Ft=Ge.uniforms;if(j.useProgram(sn.program)&&(Tt=!0,Le=!0,De=!0),$.id!==k&&(k=$.id,Le=!0),Tt||M!==w){Mt.setValue(L,"projectionMatrix",w.projectionMatrix),Mt.setValue(L,"viewMatrix",w.matrixWorldInverse);let Gt=Mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(L,He.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Le=!0,De=!0)}if(G.isSkinnedMesh){Mt.setOptional(L,G,"bindMatrix"),Mt.setOptional(L,G,"bindMatrixInverse");let Gt=G.skeleton;Gt&&(ae.floatVertexTextures?(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Gt.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Mt.setOptional(L,G,"batchingTexture"),Mt.setValue(L,"batchingTexture",G._matricesTexture,E));let mi=W.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0&&ae.isWebGL2===!0)&&Ze.update(G,W,sn),(Le||Ge.receiveShadow!==G.receiveShadow)&&(Ge.receiveShadow=G.receiveShadow,Mt.setValue(L,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ft.envMap.value=re,Ft.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),Le&&(Mt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&$r(Ft,De),ve&&$.fog===!0&&ue.refreshFogUniforms(Ft,ve),ue.refreshMaterialUniforms(Ft,$,D,H,be),Is.upload(L,fi(Ge),Ft,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Is.upload(L,fi(Ge),Ft,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Mt.setValue(L,"center",G.center),Mt.setValue(L,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(L,"normalMatrix",G.normalMatrix),Mt.setValue(L,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Gt=$.uniformsGroups;for(let Ni=0,jt=Gt.length;Ni<jt;Ni++)if(ae.isWebGL2){let Vn=Gt[Ni];tt.update(Vn,sn),tt.bind(Vn,sn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return sn}function $r(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function pi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,B,W){de.get(w.texture).__webglTexture=B,de.get(w.depthTexture).__webglTexture=W;let $=de.get(w);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,B){let W=de.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,W=0){A=w,R=B,T=W;let $=!0,G=null,ve=!1,Ie=!1;if(w){let re=de.get(w);re.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(L.FRAMEBUFFER,null),$=!1):re.__webglFramebuffer===void 0?E.setupRenderTarget(w):re.__hasExternalTextures&&E.rebindTextures(w,de.get(w.texture).__webglTexture,de.get(w.depthTexture).__webglTexture);let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(Ie=!0);let Ce=de.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?G=Ce[B][W]:G=Ce[B],ve=!0):ae.isWebGL2&&w.samples>0&&E.useMultisampledRTT(w)===!1?G=de.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[W]:G=Ce,S.copy(w.viewport),F.copy(w.scissor),q=w.scissorTest}else S.copy(X).multiplyScalar(D).floor(),F.copy(Z).multiplyScalar(D).floor(),q=ee;if(j.bindFramebuffer(L.FRAMEBUFFER,G)&&ae.drawBuffers&&$&&j.drawBuffers(w,G),j.viewport(S),j.scissor(F),j.setScissorTest(q),ve){let re=de.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,re.__webglTexture,W)}else if(Ie){let re=de.get(w.texture),Me=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.__webglTexture,W||0,Me)}k=-1},this.readRenderTargetPixels=function(w,B,W,$,G,ve,Ie){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(K=K[Ie]),K){j.bindFramebuffer(L.FRAMEBUFFER,K);try{let re=w.texture,Me=re.format,Ce=re.type;if(Me!==Un&&Ee.convert(Me)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Pe=Ce===Rr&&(Q.has("EXT_color_buffer_half_float")||ae.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Ce!==Ri&&Ee.convert(Ce)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ce===wi&&(ae.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Pe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-$&&W>=0&&W<=w.height-G&&L.readPixels(B,W,$,G,Ee.convert(Me),Ee.convert(Ce),ve)}finally{let re=A!==null?de.get(A).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,re)}}},this.copyFramebufferToTexture=function(w,B,W=0){let $=Math.pow(2,-W),G=Math.floor(B.image.width*$),ve=Math.floor(B.image.height*$);E.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,w.x,w.y,G,ve),j.unbindTexture()},this.copyTextureToTexture=function(w,B,W,$=0){let G=B.image.width,ve=B.image.height,Ie=Ee.convert(W.format),K=Ee.convert(W.type);E.setTexture2D(W,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment),B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,w.x,w.y,G,ve,Ie,K,B.image.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,w.x,w.y,B.mipmaps[0].width,B.mipmaps[0].height,Ie,B.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,$,w.x,w.y,Ie,K,B.image),$===0&&W.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W,$,G=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=w.max.x-w.min.x+1,Ie=w.max.y-w.min.y+1,K=w.max.z-w.min.z+1,re=Ee.convert($.format),Me=Ee.convert($.type),Ce;if($.isData3DTexture)E.setTexture3D($,0),Ce=L.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)E.setTexture2DArray($,0),Ce=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let Pe=L.getParameter(L.UNPACK_ROW_LENGTH),ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),xt=L.getParameter(L.UNPACK_SKIP_PIXELS),st=L.getParameter(L.UNPACK_SKIP_ROWS),_t=L.getParameter(L.UNPACK_SKIP_IMAGES),Qe=W.isCompressedTexture?W.mipmaps[G]:W.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,w.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,w.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,w.min.z),W.isDataTexture||W.isData3DTexture?L.texSubImage3D(Ce,G,B.x,B.y,B.z,ve,Ie,K,re,Me,Qe.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Ce,G,B.x,B.y,B.z,ve,Ie,K,re,Qe.data)):L.texSubImage3D(Ce,G,B.x,B.y,B.z,ve,Ie,K,re,Me,Qe),L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_t),G===0&&$.generateMipmaps&&L.generateMipmap(Ce),j.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,j.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sc?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===ya?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Rt?$i:rd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===$i?Rt:oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},nc=class extends ks{};nc.prototype.isWebGL1Renderer=!0;Ki=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new C,Ir=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zs=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gr=new C,Es=new C,ws=new C,Ts=new oe,xr=new oe,xd=new yt,Co=new C,yr=new C,Po=new C,Fu=new oe,Rl=new oe,Ou=new oe,Bs=class extends Kt{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ra(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Ir(i,3,0,!1)),Ss.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),xd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-ws.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Lo(Co.set(-.5,-.5,0),ws,a,Es,s,r),Lo(yr.set(.5,-.5,0),ws,a,Es,s,r),Lo(Po.set(.5,.5,0),ws,a,Es,s,r),Fu.set(0,0),Rl.set(1,0),Ou.set(1,1);let o=e.ray.intersectTriangle(Co,yr,Po,!1,gr);if(o===null&&(Lo(yr.set(-.5,.5,0),ws,a,Es,s,r),Rl.set(0,1),o=e.ray.intersectTriangle(Co,Po,yr,!1,gr),o===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:ri.getInterpolation(gr,Co,yr,Po,Fu,Rl,Ou,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Dr=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new yt,ic=new jo,Io=new Fs,Do=new C,Hs=class extends Kt{constructor(e=new gt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;ku.copy(s).invert(),ic.copy(e.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let f=c.getX(g);Do.fromBufferAttribute(u,f),zu(Do,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Do.fromBufferAttribute(u,g),zu(Do,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ji=class extends Sn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],a=[],o=new C,l=new yt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends wn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends Ur{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Uo=new C,Cl=new Tc,Pl=new Tc,Ll=new Tc,ui=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Uo.subVectors(s[0],s[1]).add(s[0]),c=Uo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Cl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,f),Pl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,f),Ll.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ll.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Cl.calc(l),Pl.calc(l),Ll.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};oa=class extends wn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends wn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y),wr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends wn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends wn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends wn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends wn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Bu(o,l.x,c.x,h.x,u.x),Bu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:ui,CubicBezierCurve:oa,CubicBezierCurve3:rc,EllipseCurve:Ur,LineCurve:aa,LineCurve3:oc,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),ac=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},Vs=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new aa(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new la(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new oa(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ur(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nr=class n extends gt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new oe,p=new C,g=new C,x=new C,f=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),R=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*R,a.push(u.x,u.y,u.z),d.x=_/t,d.y=T/(e.length-1),o.push(d.x,d.y);let A=l[3*T+0]*v,k=l[3*T+1],M=l[3*T+0]*R;c.push(A,k,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,R=v,T=v+e.length,A=v+e.length+1,k=v+1;r.push(R,T,k),r.push(A,k,T)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},qt=class n extends gt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],f=i/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function _(){let v=new C,R=new C,T=0,A=(t-e)/i;for(let k=0;k<=r;k++){let M=[],S=k/r,F=S*(t-e)+e;for(let q=0;q<=s;q++){let J=q/s,P=J*l+o,O=Math.sin(P),H=Math.cos(P);R.x=F*O,R.y=-S*i+f,R.z=F*H,u.push(R.x,R.y,R.z),v.set(O,A,H).normalize(),d.push(v.x,v.y,v.z),p.push(J,1-S),M.push(g++)}x.push(M)}for(let k=0;k<s;k++)for(let M=0;M<r;M++){let S=x[M][k],F=x[M+1][k],q=x[M+1][k+1],J=x[M][k+1];h.push(S,F,J),h.push(F,q,J),T+=6}c.addGroup(m,T,0),m+=T}function y(v){let R=g,T=new oe,A=new C,k=0,M=v===!0?e:t,S=v===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,f*S,0),d.push(0,S,0),p.push(.5,.5),g++;let F=g;for(let q=0;q<=s;q++){let P=q/s*l+o,O=Math.cos(P),H=Math.sin(P);A.x=M*H,A.y=f*S,A.z=M*O,u.push(A.x,A.y,A.z),d.push(0,S,0),T.x=O*.5+.5,T.y=H*.5*S+.5,p.push(T.x,T.y),g++}for(let q=0;q<s;q++){let J=R+q,P=F+q;v===!0?h.push(P,P+1,J):h.push(P+1,P,J),k+=3}c.addGroup(m,k,v===!0?1:2),m+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class n extends qt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class extends Vs{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}},ty={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=yd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(i&&(r=oy(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Fr(r,a,t,o,l,p,0),a}};Tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vu(e),Gu(i,e);let a=e.length;t.forEach(Vu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gu(i,t[l]);let o=ty.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};zr=class n extends gt{constructor(e=new Gs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:yy,y,v=!1,R,T,A,k;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,R=m.computeFrenetFrames(h,!1),T=new C,A=new C,k=new C),d||(f=0,p=0,g=0,x=0);let M=o.extractPoints(c),S=M.shape,F=M.holes;if(!Tr.isClockWise(S)){S=S.reverse();for(let L=0,le=F.length;L<le;L++){let Q=F[L];Tr.isClockWise(Q)&&(F[L]=Q.reverse())}}let J=Tr.triangulateShape(S,F),P=S;for(let L=0,le=F.length;L<le;L++){let Q=F[L];S=S.concat(Q)}function O(L,le,Q){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(le,Q)}let H=S.length,D=J.length;function N(L,le,Q){let ae,j,Ne,de=L.x-le.x,E=L.y-le.y,b=Q.x-L.x,z=Q.y-L.y,ne=de*de+E*E,te=de*z-E*b;if(Math.abs(te)>Number.EPSILON){let ie=Math.sqrt(ne),Re=Math.sqrt(b*b+z*z),ue=le.x-E/ie,Se=le.y+de/ie,ze=Q.x-z/Re,Xe=Q.y+b/Re,se=((ze-ue)*z-(Xe-Se)*b)/(de*z-E*b);ae=ue+de*se-L.x,j=Se+E*se-L.y;let it=ae*ae+j*j;if(it<=2)return new oe(ae,j);Ne=Math.sqrt(it/2)}else{let ie=!1;de>Number.EPSILON?b>Number.EPSILON&&(ie=!0):de<-Number.EPSILON?b<-Number.EPSILON&&(ie=!0):Math.sign(E)===Math.sign(z)&&(ie=!0),ie?(ae=-E,j=de,Ne=Math.sqrt(ne)):(ae=de,j=E,Ne=Math.sqrt(ne/2))}return new oe(ae/Ne,j/Ne)}let U=[];for(let L=0,le=P.length,Q=le-1,ae=L+1;L<le;L++,Q++,ae++)Q===le&&(Q=0),ae===le&&(ae=0),U[L]=N(P[L],P[Q],P[ae]);let X=[],Z,ee=U.concat();for(let L=0,le=F.length;L<le;L++){let Q=F[L];Z=[];for(let ae=0,j=Q.length,Ne=j-1,de=ae+1;ae<j;ae++,Ne++,de++)Ne===j&&(Ne=0),de===j&&(de=0),Z[ae]=N(Q[ae],Q[Ne],Q[de]);X.push(Z),ee=ee.concat(Z)}for(let L=0;L<f;L++){let le=L/f,Q=p*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+x;for(let j=0,Ne=P.length;j<Ne;j++){let de=O(P[j],U[j],ae);xe(de.x,de.y,-Q)}for(let j=0,Ne=F.length;j<Ne;j++){let de=F[j];Z=X[j];for(let E=0,b=de.length;E<b;E++){let z=O(de[E],Z[E],ae);xe(z.x,z.y,-Q)}}}let V=g+x;for(let L=0;L<H;L++){let le=d?O(S[L],ee[L],V):S[L];v?(A.copy(R.normals[0]).multiplyScalar(le.x),T.copy(R.binormals[0]).multiplyScalar(le.y),k.copy(y[0]).add(A).add(T),xe(k.x,k.y,k.z)):xe(le.x,le.y,0)}for(let L=1;L<=h;L++)for(let le=0;le<H;le++){let Q=d?O(S[le],ee[le],V):S[le];v?(A.copy(R.normals[L]).multiplyScalar(Q.x),T.copy(R.binormals[L]).multiplyScalar(Q.y),k.copy(y[L]).add(A).add(T),xe(k.x,k.y,k.z)):xe(Q.x,Q.y,u/h*L)}for(let L=f-1;L>=0;L--){let le=L/f,Q=p*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+x;for(let j=0,Ne=P.length;j<Ne;j++){let de=O(P[j],U[j],ae);xe(de.x,de.y,u+Q)}for(let j=0,Ne=F.length;j<Ne;j++){let de=F[j];Z=X[j];for(let E=0,b=de.length;E<b;E++){let z=O(de[E],Z[E],ae);v?xe(z.x,z.y+y[h-1].y,y[h-1].x+Q):xe(z.x,z.y,u+Q)}}}Y(),he();function Y(){let L=s.length/3;if(d){let le=0,Q=H*le;for(let ae=0;ae<D;ae++){let j=J[ae];Ue(j[2]+Q,j[1]+Q,j[0]+Q)}le=h+f*2,Q=H*le;for(let ae=0;ae<D;ae++){let j=J[ae];Ue(j[0]+Q,j[1]+Q,j[2]+Q)}}else{for(let le=0;le<D;le++){let Q=J[le];Ue(Q[2],Q[1],Q[0])}for(let le=0;le<D;le++){let Q=J[le];Ue(Q[0]+H*h,Q[1]+H*h,Q[2]+H*h)}}i.addGroup(L,s.length/3-L,0)}function he(){let L=s.length/3,le=0;be(P,le),le+=P.length;for(let Q=0,ae=F.length;Q<ae;Q++){let j=F[Q];be(j,le),le+=j.length}i.addGroup(L,s.length/3-L,1)}function be(L,le){let Q=L.length;for(;--Q>=0;){let ae=Q,j=Q-1;j<0&&(j=L.length-1);for(let Ne=0,de=h+f*2;Ne<de;Ne++){let E=H*Ne,b=H*(Ne+1),z=le+ae+E,ne=le+j+E,te=le+j+b,ie=le+ae+b;He(z,ne,te,ie)}}}function xe(L,le,Q){l.push(L),l.push(le),l.push(Q)}function Ue(L,le,Q){_e(L),_e(le),_e(Q);let ae=s.length/3,j=_.generateTopUV(i,s,ae-3,ae-2,ae-1);Ve(j[0]),Ve(j[1]),Ve(j[2])}function He(L,le,Q,ae){_e(L),_e(le),_e(ae),_e(le),_e(Q),_e(ae);let j=s.length/3,Ne=_.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);Ve(Ne[0]),Ve(Ne[1]),Ve(Ne[3]),Ve(Ne[1]),Ve(Ne[2]),Ve(Ne[3])}function _e(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Ve(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _y(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new n(i,e.options)}},yy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(d,1-g),new oe(x,1-m)]:[new oe(o,1-l),new oe(h,1-u),new oe(p,1-g),new oe(f,1-m)]}};es=class n extends gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(T+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],R=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&p.push(y,v,T),(m!==i-1||l<Math.PI)&&p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Br=class n extends gt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,_=(s+1)*p+g;a.push(x,f,_),a.push(f,m,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ws=class n extends gt{constructor(e=new ca(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new oe,h=new C,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),_(),m()}function f(y){h=e.getPointAt(y/t,h);let v=a.normals[y],R=a.binormals[y];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,k=Math.sin(A),M=-Math.cos(A);l.x=M*v.x+k*R.x,l.y=M*v.y+k*R.y,l.z=M*v.z+k*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let R=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),A=(s+1)*y+v,k=(s+1)*(y-1)+v;g.push(R,T,k),g.push(T,A,k)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=e,o=2*t-i;break;case Zh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=e,l=2*i-t;break;case Zh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,v=p*f-p*x;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+_*a[c+R]+y*a[l+R]+v*a[u+R];return r}},uc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},dc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&vy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Vo;ts=class extends Fn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ho;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;fc=class extends Fn{};fc.prototype.ValueTypeName="color";pc=class extends Fn{};pc.prototype.ValueTypeName="number";mc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hr=class extends Fn{InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.DefaultInterpolation=Vo;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends Fn{};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ho;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;gc=class extends Fn{};gc.prototype.ValueTypeName="vector";xc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},My=new xc,yc=class{constructor(e){this.manager=e!==void 0?e:My,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";Vr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Gr=class extends Vr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new yt,Wu=new C,Xu=new C,pa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qu=new yt,_r=new C,Dl=new C,_c=class extends pa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),i.position.copy(_r),Dl.copy(i.position),Dl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dl),i.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu)}},qs=class extends Vr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vc=class extends pa{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ac="\\[\\]\\.:\\/",by=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",Sy="[^"+Ac.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",Rc),wy=/(WCOD+)?/.source.replace("WCOD",Sy),Ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Ry=new RegExp("^"+Ey+wy+Ty+Ay+"$"),Cy=["material","materials","bones","map"],Mc=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(by,"")}static parseTrackName(e){let t=Ry.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Mc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];E2=new Float32Array(1),Yu=new C,ko=new C,ma=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Yu.subVectors(e,this.start),ko.subVectors(this.end,this.start);let i=ko.dot(ko),r=ko.dot(Yu)/i;return t&&(r=Ut(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function ba(n,e,t,i,s){let r=n+e;if(e>0&&r>i){let a=Math.max(0,n-i),o=e-Math.max(0,i-n);return i+s-(s-Math.min(s,a))*Math.exp(-o/s)}return e<0&&r<t?-ba(-n,-e,-i,-t,s):r}function Wr(n,e,t,i=!1){let s=is(n.value,e,t);i?(n.value=s,n.velocity=0,n.target=null):s!==n.value&&(n.target=s,n.velocity=0)}function bd(n,e,t,i,s,r=!1){if(r){Wr(n,t,i,!0);return}if(e=is(e,0,.05),n.target!==null){let l=Math.sqrt(120),c=n.value-n.target,h=n.velocity,u=Math.cos(l*e),d=Math.sin(l*e),p=Math.exp(-10*e);n.value=n.target+p*(c*u+(h+10*c)/l*d),n.velocity=p*(h*u-(10*h+220*c)/l*d),Math.abs(n.value-n.target)<5e-5&&Math.abs(n.velocity)<5e-4&&(n.value=n.target,n.velocity=0,n.target=null)}else if(Math.abs(n.velocity)>1e-4){let a=Math.exp(-9*e),o=n.velocity*(1-a)/9;n.value=ba(n.value,o,t,i,s),n.velocity*=a,(n.value<t||n.value>i)&&(n.target=is(n.value,t,i),n.velocity*=.35)}}function Ed(n,e,{reduced:t=()=>!1}={}){let i=n.position.clone().set(0,0,0),s=n.position.clone(),r=Md(0),a=Md(1.3),o=!1,l=1,c=null;function h(){s.copy(n.position).sub(i),l=Math.max(1,s.length()),r.value=Math.atan2(s.x,s.z),a.value=Math.acos(is(s.y/l,-1,1)),r.velocity=a.velocity=0,r.target=a.target=null}function u(){let y=Math.sin(a.value);n.position.set(l*y*Math.sin(r.value),l*Math.cos(a.value),l*y*Math.cos(r.value)).add(i),n.lookAt(i)}function d(y=!1,v=null){if(!c||v&&v.pointerId!==c.id)return;let R=c.id;(y||v&&v.timeStamp-c.at>80)&&(r.velocity=a.velocity=0),c=null,Wr(r,_.minAzimuthAngle,_.maxAzimuthAngle,t()),Wr(a,_.minPolarAngle,_.maxPolarAngle,t()),e.hasPointerCapture(R)&&e.releasePointerCapture(R),e.style.cursor=o?"grab":"default"}function p(y){!o||c||y.isPrimary===!1||y.pointerType==="mouse"&&y.button!==0||(h(),c={id:y.pointerId,x:y.clientX,y:y.clientY,at:y.timeStamp},e.setPointerCapture(y.pointerId),e.style.cursor="grabbing",y.preventDefault())}function g(y){if(!c||y.pointerId!==c.id)return;let v=is((y.timeStamp-c.at)/1e3,.008,.06),R=2*Math.PI/Math.max(1,e.clientHeight)*_.rotateSpeed,T=r.value,A=a.value;r.value=ba(T,-(y.clientX-c.x)*R,_.minAzimuthAngle,_.maxAzimuthAngle,.16),a.value=ba(A,-(y.clientY-c.y)*R,_.minPolarAngle,_.maxPolarAngle,.075),r.velocity=is(r.velocity*.5+(r.value-T)/v*.5,-2,2),a.velocity=is(a.velocity*.5+(a.value-A)/v*.5,-2,2),c.x=y.clientX,c.y=y.clientY,c.at=y.timeStamp,u(),y.preventDefault()}let x=y=>d(!1,y),f=y=>d(!0,y),m=()=>{e.ownerDocument.hidden&&(d(!0),Wr(r,_.minAzimuthAngle,_.maxAzimuthAngle,!0),Wr(a,_.minPolarAngle,_.maxPolarAngle,!0))},_={target:i,minAzimuthAngle:-.6,maxAzimuthAngle:.6,minPolarAngle:.85,maxPolarAngle:1.48,rotateSpeed:.72,get enabled(){return o},set enabled(y){o=!!y,o||d(!0),h()},get dragging(){return c!==null},sync:h,update(y=1/60){if(!o){h();return}c||(bd(r,y,_.minAzimuthAngle,_.maxAzimuthAngle,.16,t()),bd(a,y,_.minPolarAngle,_.maxPolarAngle,.075,t())),u()},dispose(){d(!0),e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",g),e.removeEventListener("pointerup",x),e.removeEventListener("pointercancel",f),e.removeEventListener("lostpointercapture",f),e.ownerDocument.removeEventListener("visibilitychange",m)}};return e.addEventListener("pointerdown",p),e.addEventListener("pointermove",g),e.addEventListener("pointerup",x),e.addEventListener("pointercancel",f),e.addEventListener("lostpointercapture",f),e.ownerDocument.addEventListener("visibilitychange",m),h(),_}var is,Md,Sd,Pc=Qt(()=>{is=(n,e,t)=>Math.max(e,Math.min(t,n));Md=n=>({value:n,velocity:0,target:null});Sd=(n,e,t=15,i=7)=>n<=0?0:e/t*Math.exp(-i*n)*Math.sin(t*n)});function Py(n){let e=so[n],t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.fillStyle=e.paper,i.fillRect(0,0,1024,1024);let s=73,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<11e3;o++)i.fillStyle=o%2?"#fff8e813":"#442a160a",i.fillRect(r()*1024,r()*1024,1+r()*3,1);if(n==="newspaper"){i.fillStyle="#57584d99";for(let o=0;o<3;o++)for(let l=0;l<40;l++){let c=30+o*330,h=24+l*24,u=c;for(;u<c+285;){let d=8+r()*30;i.fillRect(u,h,Math.min(d,c+285-u),7.5),u+=d+4}l%19===0&&i.fillRect(c,h-9,275,5)}}let a=new ji(t);return a.colorSpace=Rt,a}function Ly(n,e,{start:t,end:i,topLeft:s,topRight:r,back:a=!1,phase:o=0},l=()=>0){let u=[],d=[],p=[],g=[];for(let f=0;f<=36;f++)for(let m=0;m<=72;m++){let _=m/72,y=f/36,v=t+(i-t)*_,R=_a.smoothstep(y,.18,.9),T=.13*Math.sin(2*v+.6)-.13*Math.exp(-Math.pow((v-.35)/.45,2)),A=Math.pow(y,10),k=Math.pow(Math.abs(2*_-1),6),M=e*(a?.86+.15*Math.sin(Math.PI*_):_a.lerp(s,r,_)+.045*Math.sin(Math.PI*_)),S=y<=.16?e*y:e*.16+(M-e*.16)*(y-.16)/.84,F=S/e,q=n*(.12+.88*Math.pow(F,.94))*(1+T*_a.smoothstep(F,.16,.9)+(.1*A+.06*k*Math.pow(y,5))*R),J=S-e*.045*A*(.65+.35*Math.sin(v+o)),P=Math.max(q,l(J)+n*.06*R*(1+Math.sin(v*2+.6)));u.push(Math.sin(v)*P,J,Math.cos(v)*P),d.push(_,y);let O=1-.12*R*Math.exp(-Math.pow((v-.35)/.3,2));if(p.push(O,O,O),f<36&&m<72){let H=f*73+m,D=H+72+1;g.push(H,H+1,D,H+1,D+1,D)}}let x=new gt;return x.setAttribute("position",new je(u,3)),x.setAttribute("uv",new je(d,2)),x.setAttribute("color",new je(p,3)),x.setIndex(g),x.computeVertexNormals(),x}function Sa(n,e,t){let i=new ui(n.map(o=>new C(...o))),s=[],r=[];for(let o=0;o<=36;o++){let l=o/36,c=i.getPoint(l),h=i.getTangent(l),u=new C(-h.y,h.x,0).normalize().multiplyScalar(e/2);if(s.push(c.x+u.x,c.y+u.y,c.z,c.x-u.x,c.y-u.y,c.z),o<36){let d=o*2;r.push(d,d+1,d+2,d+1,d+3,d+2)}}let a=new gt;return a.setAttribute("position",new je(s,3)),a.setIndex(r),a.computeVertexNormals(),new Te(a,t)}function Lc(n,{radius:e=55,height:t=120,clearance:i=()=>0}={}){let s=ro(n),r=so[s],a=new nt,o=Py(s),l=new cn({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.18,roughness:.98,envMapIntensity:.7,side:Yn,flatShading:!1,vertexColors:!0}),c=new cn({map:s==="newspaper"?o:null,color:s==="newspaper"?"#ffffff":r.inside,emissiveMap:s==="newspaper"?o:null,emissive:s==="newspaper"?"#ffffff":r.inside,emissiveIntensity:.16,roughness:1,envMapIntensity:.6,side:Xt,flatShading:!1,vertexColors:!0}),h=[{start:.43*Math.PI,end:1.57*Math.PI,back:!0,scale:1},{start:-.64*Math.PI,end:.15*Math.PI,topLeft:1.02,topRight:.25,scale:1.035,phase:.4},{start:-.25*Math.PI,end:.65*Math.PI,topLeft:.25,topRight:1.02,scale:1.13,phase:1.4}];for(let _ of h){let y=Ly(e*_.scale,t,_,i);a.add(new Te(y,l),new Te(y,c))}let u=new cn({color:r.ribbon,roughness:.7,envMapIntensity:.45,side:nn}),d=t*.16,p=Math.max(e*.3,i(d)+1),g=new Te(new qt(p,p,3.4,64,1,!0),u);g.position.y=d,a.add(g);let x=new nt;x.position.set(0,d,p+1.8);let f=Math.max(.65,Math.min(1.1,e/55));x.scale.setScalar(f),x.add(Sa([[0,0,0],[-8,10,3],[-17,10,2],[-15,1,1],[-7,-1,2],[0,0,0]],2.6,u)),x.add(Sa([[0,0,0],[9,9,2],[18,7,3],[14,-1,1],[6,-1,2],[0,0,0]],2.6,u)),x.add(Sa([[0,-1,0],[-3,-9,3],[-8,-20,2]],3.1,u),Sa([[1,-1,0],[6,-9,4],[8,-17,2]],3.1,u));let m=new Te(new es(2.5,12,8),u);return m.scale.set(1.15,.8,.7),x.add(m),a.add(x),a}var Ic=Qt(()=>{Pi();$a()});function Dc(n,e,t=3){let s=new Float64Array(Math.ceil(e/2)+3);for(let r=0;r<n.length;r+=9){let a=1/0,o=-1/0,l=0;for(let c=0;c<9;c+=3)a=Math.min(a,n[r+c+1]),o=Math.max(o,n[r+c+1]),l=Math.max(l,Math.hypot(n[r+c],n[r+c+2]));if(!(a>e+4||o<0))for(let c=Math.max(0,Math.floor((a-4)/2));c<=Math.min(s.length-1,Math.ceil((o+4)/2));c++)s[c]=Math.max(s[c],l)}for(let r=1;r<s.length;r++)s[r]=Math.max(s[r],s[r-1]-2);for(let r=s.length-2;r>=0;r--)s[r]=Math.max(s[r],s[r+1]-2);return r=>{let a=Math.max(0,Math.min(s.length-1.001,r/2)),o=Math.floor(a);return s[o]*(1-(a-o))+s[o+1]*(a-o)+t}}var Uc=Qt(()=>{});function Zs(n){let e=new En;return e.color.setScalar(n),e}var Ea,wd=Qt(()=>{Pi();Ea=class extends Ki{constructor(e=null){super();let t=new ci;t.deleteAttribute("uv");let i=new cn({side:Xt}),s=new cn,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new qs(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Te(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Te(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Te(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Te(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Te(t,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Te(t,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new Te(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new Te(t,Zs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Te(t,Zs(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let f=new Te(t,Zs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Te(t,Zs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Te(t,Zs(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new Te(t,Zs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function Ad(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new gt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Td(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let g=Td(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Td(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new zt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var Rd=Qt(()=>{Pi()});var Cd=Qt(()=>{});var Ta,Iy,Dy,Pd,Nc,Ld,wa,Aa,On,Xr,Fc,Ra,Id=Qt(()=>{Pi();Ta=0,Iy=1,Dy=new C,Pd=new ma,Nc=new mn,Ld=new C,wa=new ri,Aa=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Ra,this.unassigned=new Ra,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.vertices.push(new Fc(e[t]));this.compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(i){let s=i.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let a=0,o=r.count;a<o;a++){let l=new C;l.fromBufferAttribute(r,a).applyMatrix4(i.matrixWorld),t.push(l)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let i=0,s=t.length;i<s;i++)if(t[i].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let i=this.faces,s=-1/0,r=1/0;for(let a=0,o=i.length;a<o;a++){let l=i[a],c=l.distanceToPoint(e.origin),h=l.normal.dot(e.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?e.at(s,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Dy)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,i=e.outside;for(;i.next!==null&&i.next.face===e;)i=i.next;return this.assigned.removeSubList(t,i),t.prev=i.next=null,e.outside=null,t}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i!==void 0)if(t===void 0)this.unassigned.appendChain(i);else{let s=i;do{let r=s.next;t.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,t):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let i=t.next,s=this.tolerance,r=null;for(let a=0;a<e.length;a++){let o=e[a];if(o.mark===Ta){let l=o.distanceToPoint(t.point);if(l>s&&(s=l,r=o),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(t,r),t=i}while(t!==null)}return this}computeExtremes(){let e=new C,t=new C,i=[],s=[];for(let r=0;r<3;r++)i[r]=s[r]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let r=0,a=this.vertices.length;r<a;r++){let o=this.vertices[r],l=o.point;for(let c=0;c<3;c++)l.getComponent(c)<e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),i[c]=o);for(let c=0;c<3;c++)l.getComponent(c)>t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),s[c]=o)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:i,max:s}}computeInitialHull(){let e=this.vertices,t=this.computeExtremes(),i=t.min,s=t.max,r=0,a=0;for(let d=0;d<3;d++){let p=s[d].point.getComponent(d)-i[d].point.getComponent(d);p>r&&(r=p,a=d)}let o=i[a],l=s[a],c,h;r=0,Pd.set(o.point,l.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==o&&g!==l){Pd.closestPointToPoint(g.point,!0,Ld);let x=Ld.distanceToSquared(g.point);x>r&&(r=x,c=g)}}r=-1,Nc.setFromCoplanarPoints(o.point,l.point,c.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==o&&g!==l&&g!==c){let x=Math.abs(Nc.distanceToPoint(g.point));x>r&&(r=x,h=g)}}let u=[];if(Nc.distanceToPoint(h.point)<0){u.push(On.create(o,l,c),On.create(h,l,o),On.create(h,c,l),On.create(h,o,c));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge(p)),u[d+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(On.create(o,c,l),On.create(h,o,l),On.create(h,l,c),On.create(h,c,o));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge((3-d)%3)),u[d+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let d=0;d<4;d++)this.faces.push(u[d]);for(let d=0,p=e.length;d<p;d++){let g=e[d];if(g!==o&&g!==l&&g!==c&&g!==h){r=this.tolerance;let x=null;for(let f=0;f<4;f++){let m=this.faces[f].distanceToPoint(g.point);m>r&&(r=m,x=this.faces[f])}x!==null&&this.addVertexToFace(g,x)}}return this}reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let i=this.faces[t];i.mark===Ta&&e.push(i)}return this.faces=e,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,i=this.assigned.first().face,s=i.outside;do{let r=i.distanceToPoint(s.point);r>t&&(t=r,e=s),s=s.next}while(s!==null&&s.face===i);return e}}computeHorizon(e,t,i,s){this.deleteFaceVertices(i),i.mark=Iy;let r;t===null?r=t=i.getEdge(0):r=t.next;do{let a=r.twin,o=a.face;o.mark===Ta&&(o.distanceToPoint(e)>this.tolerance?this.computeHorizon(e,a,o,s):s.push(r)),r=r.next}while(r!==t);return this}addAdjoiningFace(e,t){let i=On.create(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setTwin(t.twin),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i=null,s=null;for(let r=0;r<t.length;r++){let a=t[r],o=this.addAdjoiningFace(e,a);i===null?i=o:o.next.setTwin(s),this.newFaces.push(o.face),s=o}return i.next.setTwin(s),this}addVertexToHull(e){let t=[];return this.unassigned.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let e;for(this.computeInitialHull();(e=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(e);return this.reindexFaces(),this.cleanup(),this}},On=class n{constructor(){this.normal=new C,this.midpoint=new C,this.area=0,this.constant=0,this.outside=null,this.mark=Ta,this.edge=null}static create(e,t,i){let s=new n,r=new Xr(e,s),a=new Xr(t,s),o=new Xr(i,s);return r.next=o.prev=a,a.next=r.prev=o,o.next=a.prev=r,s.edge=r,s.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),i=this.edge.next.head();return wa.set(e.point,t.point,i.point),wa.getNormal(this.normal),wa.getMidpoint(this.midpoint),this.area=wa.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Xr=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},Fc=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Ra=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}}});var Ca,Dd=Qt(()=>{Pi();Id();Ca=class extends gt{constructor(e=[]){super();let t=[],i=[],r=new Aa().setFromPoints(e).faces;for(let a=0;a<r.length;a++){let o=r[a],l=o.edge;do{let c=l.head().point;t.push(c.x,c.y,c.z),i.push(o.normal.x,o.normal.y,o.normal.z),l=l.next}while(l!==o.edge)}this.setAttribute("position",new je(t,3)),this.setAttribute("normal",new je(i,3))}}});var Ud=Qt(()=>{});function Nt(n,e=.52){let t=n+e;return Oc.has(t)||Oc.set(t,new fa({color:n,roughness:e,clearcoat:.16,clearcoatRoughness:.5,envMapIntensity:.72,emissive:n,emissiveIntensity:.08,side:nn})),Oc.get(t)}function kc(n,e){let t=JSON.stringify([n,e]);if(hn.has(t))return hn.get(t);let i=26,s=12,r=[],a=[];for(let u of[!1,!0])for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=d/i,x=p/s*2-1,f=ki(n,g,x,u);e!==void 0&&(f[2]=u?e:e+n.thick+n.cup*x*x*ki(n,g,1)[1]+n.curl*n.len*g*g),r.push(...f)}let o=(i+1)*(s+1),l=(u,d,p)=>u*(s+1)+d+(p?o:0),c=(u,d,p,g)=>a.push(u,d,p,u,p,g);for(let u=0;u<i;u++)for(let d=0;d<s;d++)c(l(u,d),l(u+1,d),l(u+1,d+1),l(u,d+1)),c(l(u,d,1),l(u,d+1,1),l(u+1,d+1,1),l(u+1,d,1));for(let u=0;u<i;u++)c(l(u,0),l(u,0,1),l(u+1,0,1),l(u+1,0)),c(l(u,s),l(u+1,s),l(u+1,s,1),l(u,s,1));for(let u=0;u<s;u++)c(l(0,u),l(0,u+1),l(0,u+1,1),l(0,u,1)),c(l(i,u),l(i,u,1),l(i,u+1,1),l(i,u+1));let h=new gt;return h.setAttribute("position",new je(r,3)),h.setIndex(a),h.computeVertexNormals(),hn.set(t,h),h}function Fy(){let n=new nt,e=Nt(yn.yellow),t=hn.get("daisy-dome")||new es(1,32,16,0,Li,0,Math.PI/2).rotateX(Math.PI/2);hn.set("daisy-dome",t);let i=Ct(new Te(t,e));i.scale.set(_n.diameter/2,_n.diameter/2,_n.height),i.position.z=_n.foot,n.add(i);let s=hn.get("daisy-foot")||new qt(_n.diameter/2,_n.diameter/2,_n.foot,48).rotateX(Math.PI/2);hn.set("daisy-foot",s);let r=Ct(new Te(s,e));r.position.z=_n.foot/2,n.add(r);let a=hn.get("daisy-nub")||new qt(.65,.95,1,10).rotateX(Math.PI/2);hn.set("daisy-nub",a);for(let[o,l]of[[0,1],[2.6,6],[5.1,11],[7.2,15]])for(let c=0;c<l;c++){let h=un(c*360/l+o*9),u=Ct(new Te(a,e)),d=_n.height*Math.sqrt(1-(o/(_n.diameter/2))**2)+.6;u.scale.z=d,u.position.set(o*Math.cos(h),o*Math.sin(h),_n.foot+d/2),n.add(u)}return n}function Oy(n){let e=new nt;for(let t of io(n)){if(t.piece==="center"){let s=Fy();s.position.z=t.z,e.add(Tn(s))}if(!t.tiers)continue;let i=new nt;if(i.position.z=t.z,i.scale.setScalar(t.scale),t.core){let s=[[0,0],...t.core,[0,t.core.at(-1)[1]]],r=Ct(new Te(new Nr(s.map(([a,o])=>new oe(a,o)),48).rotateX(Math.PI/2),Nt(yn[t.color]||Js)));r.userData.disposable=!0,i.add(r)}for(let s of t.tiers)for(let r=0;r<s.n;r++){let a=new nt;a.rotation.z=r/s.n*Li+un(s.phase);let o=Ct(new Te(kc(s.petal,s.flat?-s.h:void 0),Nt(yn[t.color]||Js)));o.position.set(s.r,0,s.h),o.rotation.y=-un(s.tilt),o.userData.petal=t.role==="bloom",a.add(o),i.add(a)}e.add(Tn(i))}return e}function By(){let n=[];for(let[s,r,a]of[[4,2,2],[22,15,6.3],[46,.6,.6]])for(let o=0;o<48;o++)n.push([s+r*Math.cos(o*Li/48),a*Math.sin(o*Li/48)]);n.sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let e=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),t=s=>{let r=[];for(let a of s){for(;r.length>1&&e(r.at(-2),r.at(-1),a)<=0;)r.pop();r.push(a)}return r.slice(0,-1)},i=new Gs(t(n).concat(t([...n].reverse())).map(([s,r])=>new oe(s,r)));return new zr(i,{depth:ct,bevelEnabled:!1})}function Gy(n){let e=`connector|${n}`;if(hn.has(e))return hn.get(e);let t=xi(n).x,i=un(n),s=we.collarD/2,r=[];for(let[c,h]of[[-t,we.inputTop],[0,we.printTop]])for(let u of[0,h])for(let d=0;d<24;d++)r.push([c+s*Math.cos(d*Li/24),s*Math.sin(d*Li/24),u]);let a=c=>(c[0]+t)*Math.sin(i)+(c[2]-we.mouthZ)*Math.cos(i)-.01,o=r.filter(c=>a(c)>=0);for(let c=0;c<r.length;c++)for(let h=c+1;h<r.length;h++){let u=r[c],d=r[h],p=a(u),g=a(d);p*g<0&&o.push(u.map((x,f)=>x+(d[f]-x)*p/(p-g)))}let l=new Ca(o.map(c=>new C(...os(c,n))));return hn.set(e,l),l}function Od(n,e,t){let i=new C(n.dir.x,n.dir.y,n.dir.z),s=new C(n.out.x,n.out.y,n.out.z),r=new ln().setFromRotationMatrix(new yt().makeBasis(s,i.clone().cross(s),i)),a=un(n.bend+(n.kink||0)),o=r.clone().multiply(new ln().setFromAxisAngle(new C(0,1,0),a)),l=new nt;if(l.position.set(n.socket.x,n.socket.y,n.socket.z),l.quaternion.copy(r),n.loose){if(n.slim){let f=0,m=l,_=0,y=we.collarD/2;for(let v of no(n)){if(v.piece==="stem"){let R=v.length,T=we.shaftD/2,A=[[0,0],[y,0],[y,we.socketH],[T,we.socketH+we.shoulder],[T,R-we.topH-we.shoulder],[y,R-we.topH],[y,R],[0,R]],k=new Nr(A.map(([S,F])=>new oe(S,F)),24).rotateX(Math.PI/2),M=Ct(new Te(k,Nt(Jn,.5)));M.position.z=v.start-_,M.userData.disposable=!0,m.add(Tn(M))}else if(v.piece==="leaf"){let R=new nt;R.position.z=v.start-_,R.rotation.z=un(n.collarLeaf);for(let T of[Hy,Vy])R.add(Ct(new Te(T,Nt(Js))));m.add(Tn(R))}else if(v.piece==="bend"){let R=un(v.angle),T=lt.arc/R,A=new ui(Array.from({length:13},(F,q)=>{let J=R*q/12;return new C(T*(1-Math.cos(J)),0,v.start-_+lt.straight+T*Math.sin(J))})),k=new qt(y,y,lt.straight,20).rotateX(Math.PI/2).translate(0,0,v.start-_+lt.straight/2),M=Tn(new nt);for(let F of[k,new Ws(A,16,y,16)]){let q=Ct(new Te(F,Nt(Jn,.5)));q.userData.disposable=!0,M.add(q)}m.add(M);let S=new nt;S.position.set(T*(1-Math.cos(R)),0,v.start-_+lt.straight+T*Math.sin(R)),S.rotation.y=R,m.add(S),m=S,_=v.end}f=v.end}if(n.bend){let v=Ct(new Te(Gy(n.bend),Nt(Jn,.5)));v.position.z=f-_,m.add(Tn(v))}}else{let f=new qt(rt.stemD/2,rt.stemD/2,n.length,20).rotateX(Math.PI/2).translate(0,0,n.length/2),m=Ct(new Te(f,Nt(Jn,.5)));m.userData.disposable=!0,l.add(Tn(m))}return{stem:l,turn:o}}l.add(Ct(new Te(zy,Nt(Uy,.8))));let c=(f,m,_=1)=>{let y=Ct(new Te(ky,Nt(Jn,.5)));y.position.z=m,y.scale.z=_,f.add(y)},h=rt.boss;if(c(l,h),h+=rt.segment,e){let f=Ct(new Te(Nd,Nt(t%2?Js:"#327f53")));f.position.z=h+ct,f.rotation.z=un((n.leafTurn||[0,0])[0]),l.add(f),h+=ct}let u=a?20/a:0,d=[];for(let f=0;f<=8;f++)d.push(a?new C(u-u*Math.cos(a*f/8),0,h+10+u*Math.sin(a*f/8)):new C(0,0,h+10+20*f/8));d.unshift(new C(0,0,h));let p=Ct(new Te(new Ws(new ui(d),16,rt.stemD/2,20),Nt(Jn,.5)));p.userData.disposable=!0,l.add(p);let g=new nt;g.position.copy(d[d.length-1]),g.rotation.y=a;let x=0;if(e&&n.segments>=4){let f=Ct(new Te(Nd,Nt(t%2?"#327f53":Js)));f.position.z=ct,f.rotation.z=Math.PI/2+un((n.leafTurn||[0,0])[1]),g.add(f),x=ct}for(let f of lh(n.segments,n.bend,e)){let m=Math.max(f.start,2),_=f.start+f.units;_>m&&c(g,x+(m-2)*rt.segment,_-m)}return l.add(g),{stem:l,turn:o}}function kd(n,e,t,i){let s=new nt,r=new C(n.out.x,n.out.y,n.out.z),a=new C(n.dir.x,n.dir.y,n.dir.z);s.position.set(n.socket.x,n.socket.y,n.socket.z),s.quaternion.setFromRotationMatrix(new yt().makeBasis(r,a.clone().cross(r),a)),n.loose||s.add(Ct(new Te(Wy,Nt(Jn,.5))));let o=un(n.bend),l=o?n.len/o:0,c=n.loose?0:Kn.foot,h=f=>o?new C(l-l*Math.cos(o*f/n.len),0,c+l*Math.sin(o*f/n.len)):new C(0,0,c+f),u=f=>new C(Math.cos(o*f/n.len),0,-Math.sin(o*f/n.len)),d=f=>new C(Math.sin(o*f/n.len),0,Math.cos(o*f/n.len)),p=e==="lavender"?s:Tn(new nt);p!==s?s.add(p):Tn(s);let g=(f,m)=>{let _=Ct(new Te(new Ws(new ui(f),24,m,8),Nt(Jn,.5)));_.userData.disposable=!0,p.add(_)};g(Array.from({length:13},(f,m)=>h(n.len*m/12)),1.9);let x=(f,m,_,y,v)=>{let R=Ct(new Te(Ny,Nt(v)));R.position.copy(f),R.scale.set(m,_,y),p.add(R)};if(e==="lavender"){let f=hn.get("lavender-bud")||new qt(xn.topScale,1,xn.thick,20).rotateX(Math.PI);hn.set("lavender-bud",f);for(let m of Wa(n.len)){let _=Ct(new Te(f,Nt(t)));_.scale.set(m.rx,1,m.ry),_.position.copy(h(m.s)).addScaledVector(u(m.s),m.x),_.position.y=-xn.thick/2,_.rotation.y=o*m.s/n.len-un(m.angle),p.add(_)}}else{let f=d(n.len),m=u(n.len),_=h(n.len).addScaledVector(f,St.hubH-St.socket),y=Ct(new Te(Xy,Nt(Jn,.5)));y.position.copy(_).addScaledVector(f,-St.hubH/2),y.quaternion.setFromUnitVectors(new C(0,1,0),f),s.add(Tn(y));for(let v=0;v<St.fins;v++){p=Tn(new nt),s.add(p);let R=m.clone().applyAxisAngle(f,2*Math.PI*v/St.fins),T=_.clone().addScaledVector(R,St.root);for(let[A,k]of St.twigs){let M=un(A),S=f.clone().multiplyScalar(Math.cos(M)).addScaledVector(R,Math.sin(M)),F=R.clone().multiplyScalar(Math.cos(M)).addScaledVector(f,-Math.sin(M)),q=T.clone().addScaledVector(S,k);g([T,q],1.1);for(let[J,P]of St.florets)x(q.clone().addScaledVector(F,J).addScaledVector(S,P),St.floret,St.floret,St.floret,t)}}}return s}function zd(n,e){if(n.thin)return kd(n,"sprig",yn.white,e);let t=new nt,{stem:i,turn:s}=Od(n,!1,e);t.add(i);let r=new nt;if(r.position.set(n.x,n.y,n.z),r.quaternion.copy(s),n.slim){let a=Ct(new Te(new qt(4,4,we.foliageHubH,20).rotateX(Math.PI/2).translate(0,0,we.foliageHubH/2),Nt(Jn)));a.userData.disposable=!0,r.add(a)}for(let[a,o,l,c]of n.foliageLeaves||(n.slim?we.foliageLeaves:hr.foliage.leaves)){let h=new nt;h.position.z=6,h.rotation.set(0,0,un(c));let u=Ct(new Te(kc({len:a,width:o,cup:.15,pointed:!0,thick:1.8}),Nt(e%2?Js:"#327f53")));u.rotation.y=-un(90-l),h.add(u),r.add(h)}return t.add(Tn(r)),t}function Bd(n,e,t){let i=new nt;i.userData.fid=n.id;let s=new C(e.x,e.y,e.z);if(e.thin)i.add(kd(e,"lavender",yn[n.color],t));else{let{stem:r,turn:a}=Od(e,Zt[n.species].leaves,t);i.add(r);let o=Oy(n);o.position.copy(s),o.quaternion.copy(a),o.userData.rest=o.quaternion.clone(),o.userData.base=s.clone(),i.add(o),i.userData.head=o}return i.userData.anchor=s,i}var Tn,Li,un,l_,Jn,Js,Uy,Oc,hn,Ny,Ct,ky,zy,Nd,Hy,Fd,Vy,Wy,Xy,Hd=Qt(()=>{Ic();Uc();Cd();Pi();Dd();ur();Ud();Tn=n=>(n.userData.printed=!0,n),Li=Math.PI*2,un=n=>n*Math.PI/180,l_=matchMedia("(prefers-reduced-motion: reduce)").matches,Jn="#245b3d",Js="#246c46",Uy="#17352a",Oc=new Map;hn=new Map;Ny=new es(1,28,20),Ct=n=>(n.castShadow=!0,n.receiveShadow=!0,n);ky=new qt(rt.stemD/2,rt.stemD/2,rt.segment-.6,20).rotateX(Math.PI/2).translate(0,0,rt.segment/2),zy=new qt(rt.stemD/2,rt.stemD/2,rt.boss,20).rotateX(Math.PI/2).translate(0,0,rt.boss/2),Nd=kc({len:44,width:15,cup:.12,pointed:!0,thick:ct});Hy=By(),Fd=new Gs().absarc(0,0,5.5,0,Li,!1);Fd.holes.push(new Vs().absarc(0,0,2.7,0,Li,!0));Vy=new zr(Fd,{depth:ct,bevelEnabled:!1});Wy=new qt(5,5,Kn.foot,20).rotateX(Math.PI/2).translate(0,0,Kn.foot/2),Xy=new qt(St.hubD/2,St.hubD/2,St.hubH,24)});function Qs(n){if(n>=di)return{x:0,y:68,z:0,rx:1.12,ry:-.08,rz:-.025,turn:1,light:0,gather:1,press:0};let e=Ks(n/zc),t=1-e,i=Vt((e-.17)/.67),s=u=>t*t*t*An[0][u]+3*t*t*e*An[1][u]+3*t*e*e*An[2][u]+e*e*e*An[3][u],r=u=>3*t*t*(An[1][u]-An[0][u])+6*t*e*(An[2][u]-An[1][u])+3*e*e*(An[3][u]-An[2][u]),a=Math.max(0,n-zc),o=1-Vt((a-.5)/.25),l=u=>Sd(a,3*(An[3][u]-An[2][u])/zc)*o,c=Math.sin(a*15)*Math.exp(-a*7)*o,h=Math.atan2(r(0),Math.abs(r(2))+400)*.65*Math.sin(Math.PI*e);return{x:s(0)+l(0),y:s(1)+l(1),z:s(2)+l(2),rx:1.12-1.085*(1-i)-.08*c,ry:-.08+Math.sin(e*Math.PI*2)*.25*(1-e),rz:-.025+h+.035*c,turn:i,light:1-Vt((e-.48)/.42),gather:Vt((e-.46)/.43),press:.065*Math.max(0,c)}}function Bc(n,e=0,t=!1){let i=Vt(e);return{cover:js-.38*i-(t?0:.012*(1+Math.sin(n*1.5))),light:1+.7*i}}function Hc(n,e=js,t=68){let i=Vt(n/1.05),s=Vt((n-.08)/1.22);return{flat:i,hinge:s,y:t+(-40-t)*i,rx:1.12*(1-i),cover:e+(-Math.PI-e)*s,reveal:Vt((n-.95)/1.9),note:Vt((n-2.25)/.9)}}function Vc(n,e,t){let i=.96+(t<2?0:e*.61803398875%1*.55),s=Ks((n-i)/1.45),r=s<.8?1.055*Vd(s/.8):1+.055*(1-Vt((s-.8)/.2));return{scale:Math.max(.001,r),lift:s===1?0:-65*(1-Vd(s)),visible:s>0,settled:s===1}}function Wd(n){let e=(n+.2)%5.8;return e<1.1?Math.sin(e*25)*Math.sin(Math.PI*e/1.1)*Math.exp(-e*2)*.024:0}var Ks,Vt,Vd,di,zc,Pa,js,An,Gd,Xd=Qt(()=>{Pc();Ks=n=>Math.max(0,Math.min(1,n)),Vt=n=>(n=Ks(n),n*n*(3-2*n)),Vd=n=>1-(1-Ks(n))**3,di=3.2,zc=2.45,Pa=3.8,js=-.14,An=[[180,210,-6500],[-850,300,-3500],[170,205,-140],[0,68,0]];Gd=(n,e=!1)=>e?0:3.2*Math.sin(n*Math.PI*2/5.4)*Vt(n/.6)});var $d={};tf($d,{createGiftScene:()=>Yy});function Xc(n,e=1024,t=720){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let s=new ji(i);return s.colorSpace=Rt,s}function qy(n,e,t,i,s,r,a=12){let o=[],l="";for(let c of e.split(`
`)){for(let h of c.split(/\s+/)){let u=l?`${l} ${h}`:h;n.measureText(u).width>s&&l?(o.push(l),l=h):l=u}o.push(l),l=""}o.slice(0,a).forEach((c,h)=>n.fillText(c,t,i+h*r))}function Gc(n,e=!1,t=!1){return Xc((i,s,r)=>{i.fillStyle=e?"#f4e6d4":"#ecddc8",i.fillRect(0,0,s,r);let a=41;for(let o=0;o<12e3;o++){a=a*16807%2147483647;let l=a%s;a=a*16807%2147483647,i.fillStyle=o%2?"#6c48290a":"#ffffff22",i.fillRect(l,a%r,1,1)}if(i.strokeStyle="#b694623e",i.lineWidth=1.6,i.strokeRect(37,36,s-74,r-72),i.textAlign="center",i.fillStyle="#806540",t){for(let o=0;o<3;o++)i.beginPath(),i.ellipse(s/2,r/2,178+o*8,178+o*8,0,0,Wc),i.strokeStyle=o===1?"#ba925755":"#ba925725",i.stroke();return}if(e){i.fillStyle="#876658",i.font="17px Figtree, sans-serif",i.fillText(n.to?`FOR ${n.to.toUpperCase()}`:"",s/2,125),i.font='36px "Cormorant Garamond", Georgia, serif',qy(i,n.message,s/2,230,s-190,46,7),i.font='italic 29px "Cormorant Garamond", Georgia, serif',i.fillText(n.from?`\u2014 ${n.from}`:"",s/2,r-103);return}i.strokeStyle="#a58451",i.lineWidth=2.4,i.beginPath(),i.moveTo(509,302),i.bezierCurveTo(492,270,515,243,506,203),i.moveTo(509,274),i.bezierCurveTo(475,279,466,250,470,241),i.bezierCurveTo(491,237,506,251,509,274),i.stroke();for(let o=0;o<5;o++)i.save(),i.translate(510,209),i.rotate(o*1.24),i.beginPath(),i.ellipse(0,-13,13,24,0,0,Wc),i.stroke(),i.restore();i.font='italic 98px "Cormorant Garamond", Georgia, serif',i.fillText("for you",s/2,436),i.font="23px Figtree, sans-serif",i.fillStyle="#947b5d",i.fillText(n.to,s/2,511)})}function qd(n=!1){return Xc((e,t,i)=>{let s=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);s.addColorStop(0,"#fff8e8"),s.addColorStop(.07,"#fff3d6ce"),s.addColorStop(.23,"#ffcb8e50"),s.addColorStop(.55,"#efb5b414"),s.addColorStop(1,"#efb5b400"),e.fillStyle=s,e.fillRect(0,0,t,i),n&&(e.strokeStyle="#fff6dcaa",e.lineWidth=1,e.beginPath(),e.moveTo(t/2,19),e.lineTo(t/2,i-19),e.moveTo(19,i/2),e.lineTo(t-19,i/2),e.stroke())},128,128)}function Yd(n,e,t,i,s,r){n.updateMatrixWorld(!0);let a=new Map;n.traverse(l=>{if(!l.isMesh)return;let c=l.material;if(!e.has(c.uuid)){let h=c.clone();h.clippingPlanes=[t],h.clipShadows=!1,h.envMapIntensity=.8,h.emissiveIntensity=.13,h.onBeforeCompile=u=>{u.uniforms.giftFloor=i,u.uniforms.giftSwayTime=s.time,u.uniforms.giftSwayAmount=s.amount,u.vertexShader=`varying float vGiftY; attribute float giftPhase; uniform float giftFloor, giftSwayTime, giftSwayAmount;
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
#include <opaque_fragment>`)},h.customProgramCacheKey=()=>"petal-gift-light-sway-v2",e.set(c.uuid,h)}a.has(c.uuid)||a.set(c.uuid,[]);for(let h=0;h<(l.isInstancedMesh?l.count:1);h++){let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let p of Object.keys(u.attributes))["position","normal"].includes(p)||u.deleteAttribute(p);u.setAttribute("giftPhase",new zt(new Float32Array(u.attributes.position.count).fill(r*2.3999632297),1));let d=l.matrixWorld;if(l.isInstancedMesh){let p=new yt;l.getMatrixAt(h,p),d=d.clone().multiply(p)}u.applyMatrix4(d),a.get(c.uuid).push(u)}});let o=new nt;for(let[l,c]of a){let h=Ad(c);if(!h)throw new Error("The flowers could not be prepared.");o.add(new Te(h,e.get(l))),c.forEach(u=>u.dispose())}return n.traverse(l=>{l.userData.disposable&&l.geometry.dispose()}),o}function Yy(n,e,{control:t,onPhase:i,onReady:s,onNote:r}){let a=new ks({antialias:!0,alpha:!0});a.setPixelRatio(Math.min(devicePixelRatio,1.7)),a.setClearColor(0,0),a.toneMapping=ga,a.toneMappingExposure=.88,a.localClippingEnabled=!0,n.append(a.domElement),a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label","A glowing card unfolds, and your bouquet rises in three dimensions.");let o=new Ki,l=e.message.trim().length>0,c=new Ji(a),h=c.fromScene(new Ea(a),.04);o.environment=h.texture,c.dispose(),o.add(new Gr("#f4e5f9","#2d132b",.75));let u=new Ys("#ffead1",1.65);u.position.set(-180,280,300),o.add(u);let d=new Ys("#dfafd9",.85);d.position.set(180,140,-140),o.add(d);let p=new Jt(36,1,5,1e4),g=matchMedia("(prefers-reduced-motion: reduce)"),x=Ed(p,a.domElement,{reduced:()=>g.matches}),f=new nt;o.add(f);let m=new cn({color:"#dfccb5",roughness:.88,envMapIntensity:.35}),_=new Te(new ci(170,2.2,120),m);_.position.z=60,f.add(_);let y=(K,re=!1)=>{let Me=new Te(new hi(170,120),new cn({map:K,roughness:.9,envMapIntensity:.35}));return Me.rotation.x=re?Math.PI/2:-Math.PI/2,Me.position.set(0,re?-1.13:1.13,60),Me};f.add(y(Gc(e,!0,!0)));let v=new nt;v.position.y=2.8,f.add(v);let R=_.clone();v.add(R),v.add(y(Gc(e))),v.add(y(Gc(e,!0),!0));let T=new Te(new qt(1.6,1.6,170,12),m);T.rotation.z=Math.PI/2,T.position.y=1.2,f.add(T);let A=qd(),k=qd(!0),M=new nt;o.add(M);for(let[K,re]of[[130,.38],[44,.8],[12,1.2]]){let Me=new Bs(new zs({map:A,color:"#ffe6bb",transparent:!0,opacity:re,blending:$n,depthWrite:!1,depthTest:!1}));Me.scale.set(K,K,1),Me.userData.glow=re,Me.userData.size=K,M.add(Me)}let S=new zs({map:A,color:"#ffd2aa",transparent:!0,blending:$n,depthWrite:!1,depthTest:!1,opacity:.58}),F=new Bs(S);F.position.set(0,5,118),F.scale.set(250,106,1),f.add(F);let q=new Bs(S.clone());q.scale.set(360,205,1),q.position.copy(F.position),f.add(q);let J=Xc((K,re,Me)=>{let Ce=K.createLinearGradient(0,0,0,Me);Ce.addColorStop(0,"#ffe9bd00"),Ce.addColorStop(.5,"#ffe9bddd"),Ce.addColorStop(1,"#ffe9bd00"),K.fillStyle=Ce,K.fillRect(0,0,re,Me),K.globalCompositeOperation="destination-in";let Pe=K.createLinearGradient(0,0,re,0);Pe.addColorStop(0,"#fff0"),Pe.addColorStop(.13,"#fff"),Pe.addColorStop(.87,"#fff"),Pe.addColorStop(1,"#fff0"),K.fillStyle=Pe,K.fillRect(0,0,re,Me)},512,32),P=new Te(new hi(158,16),new En({map:J,transparent:!0,blending:$n,depthWrite:!1,side:nn,opacity:.7}));P.position.set(0,6,120.2),f.add(P);let O=new qs("#ffd6a1",2200,300,2);O.position.set(0,9,75),f.add(O);let H=new nt;H.position.set(0,3,60),f.add(H);let D=new Te(new hi(185,185),new En({map:A,color:"#f5c2bc",transparent:!0,opacity:.62,blending:$n,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.y=.5,H.add(D);let N=new Te(new Br(34,.36,8,100),new En({color:"#f8d6a9",transparent:!0,opacity:.3}));N.rotation.x=Math.PI/2,N.position.y=.7,H.add(N);let U=new da(88,240,48,1,!0);U.rotateX(Math.PI),U.translate(0,120,0);let X=new Nn({transparent:!0,depthWrite:!1,blending:$n,side:nn,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform float opacity; varying vec2 vUv; void main(){float a=sin(vUv.y*3.14159)*pow(vUv.y,.7);float side=pow(sin(vUv.x*3.14159),2.0);gl_FragColor=vec4(.95,.68,.62,a*side*opacity);}"}),Z=new Te(U,X);H.add(Z);let ee=new Te(new hi(650,650),new En({map:A,color:"#b96a9d",transparent:!0,opacity:.1,depthWrite:!1,blending:$n}));ee.rotation.x=-Math.PI/2,ee.position.y=-45,o.add(ee);let V=new mn(new C(0,1,0),0),Y=new nt;Y.rotation.x=-Math.PI/2,H.add(Y),Y.visible=!1;let he=new Map,be=[],xe={value:0},Ue={time:{value:0},amount:{value:0}},He=new nt;for(let K of[...f.children])K!==H&&He.add(K);f.add(He);let _e=null,Ve=89,L=()=>(Ve=Ve*16807%2147483647)/2147483647,le=540,Q=390,ae=new Float32Array(le*3),j=new Float32Array(le*4),Ne=Array.from({length:le},(K,re)=>({a:L()*Wc,r:L(),b:L(),c:L(),color:new $e(re%6===0?"#f5c9e3":re%11===0?"#d9daff":"#fff4d6")})),de=new gt;de.setAttribute("position",new zt(ae,3)),de.setAttribute("color",new zt(j,4));let E=new Hs(de,new Dr({map:k,size:6,sizeAttenuation:!1,toneMapped:!1,vertexColors:!0,transparent:!0,blending:$n,depthWrite:!1}));E.frustumCulled=!1,de.setDrawRange(90,le-90),o.add(E);let b=new gt;b.setAttribute("position",de.attributes.position),b.setAttribute("color",de.attributes.color),b.setDrawRange(0,90);let z=new Hs(b,E.material.clone());z.material.size=1,z.frustumCulled=!1,o.add(z);let ne=new gt;ne.setAttribute("position",de.attributes.position),ne.setAttribute("color",de.attributes.color),ne.setIndex(Array.from({length:34},(K,re)=>90+re*9));let te=new Hs(ne,E.material.clone());te.material.size=13,te.frustumCulled=!1,o.add(te);let ie=new C,Re=new Zi,ue=new C,Se=new C,ze=new C,Xe=new ln,se=new ln,it=new ln,Ze=new Zi,ye="arrival",Fe=performance.now(),Ee=null,We=0,tt=!1,ht=!1,qe=!1,ce=0,I=!1,me=!1,ge=0,Be=0,Oe=0,ot=0,ut=js,Pt=68,Lt=null,at=null,It=0,dn=0,Di=0,kn=1,Rn=1,zn=!1,Bn=0,fi=K=>{ye!==K&&(ye=K,i(K))};function Ui(K=Bn,re=!1){let Me=zn?850:610;re&&(p.position.set(0,zn?230:180,Me),x.target.set(0,zn?75:65,20),p.lookAt(x.target),x.sync(),x.update()),p.setViewOffset(kn,Rn,zn||!l?0:kn*.12*K,zn?60+(l?40:-20)*K:40*(1-K),kn,Rn),p.updateProjectionMatrix()}let Yr=()=>{kn=n.clientWidth,Rn=n.clientHeight,zn=kn<=900,a.setSize(kn,Rn),p.aspect=kn/Math.max(1,Rn),Ui(Bn,!0)};new ResizeObserver(Yr).observe(n),Yr();function $r(K=!1){if(!tt){K&&(qe=!0);return}if(!(!K&&ye!=="waiting")){if(ye==="opening"||ye==="open"){K&&pi();return}ut=v.rotation.x,Pt=f.position.y,se.copy(f.quaternion),I=me=!1,a.domElement.style.cursor="default",Ee=performance.now(),ht=!1,fi("opening"),x.enabled=!1,(K||g.matches)&&pi()}}function pi(){if(!tt){qe=!0;return}Ee=performance.now()-Pa*1e3,Bn=1,M.visible=!1,f.scale.setScalar(1),f.position.set(0,-40,0),f.rotation.set(0,0,0),v.rotation.x=-Math.PI,Y.visible=!0,_e&&(_e.visible=!0,_e.scale.setScalar(1),_e.position.y=.4);for(let K of be)K.visible=!0,K.scale.setScalar(1),K.position.z=0;Ui(1),x.enabled=!0,ht||(ht=!0,r()),fi("open")}function w(){if(Fe=performance.now(),Ee=null,We=0,ht=!1,qe=!1,Bn=0,ce=Di=It=ge=Be=Oe=ot=0,I=me=!1,a.domElement.style.cursor="default",Y.visible=!1,_e&&(_e.visible=!1),f.scale.setScalar(1),x.enabled=!1,Ui(0,!0),fi(g.matches?"waiting":"arrival"),g.matches){let K=Qs(di);f.position.set(K.x,K.y,K.z),f.rotation.set(K.rx,K.ry,K.rz),v.rotation.x=js}}function B(K,re){for(let[Tt,Le]of K.entries()){let De=Yd(Bd(Le,re.at.get(Le.id),Tt),he,V,xe,Ue,Tt);be.push(De),Y.add(De)}for(let[Tt,Le]of(re.fillers||[]).entries()){let De=Yd(zd(Le,Tt),he,V,xe,Ue,K.length+Tt);be.push(De),Y.add(De)}Y.updateMatrixWorld(!0);let Me=f.rotation.clone(),Ce=f.position.clone();f.rotation.set(0,0,0),f.position.set(0,0,0),f.updateMatrixWorld(!0);let Pe=new Zn().setFromObject(Y),ke=Pe.getSize(new C),xt=Pe.min.y-H.position.y,st=Math.min(...K.map(Tt=>re.at.get(Tt.id).z)),_t=Math.max(0,Math.min((re.vase?.profile.at(-1)[1]??st*.7)-50,st-xt-48,ke.y*.55)),Qe=Math.min(1.1,208/(ke.y-_t),205/ke.x);Y.scale.setScalar(Qe),Y.position.y=-(xt+_t)*Qe;let Ge=Math.max(30,Math.min(94,(ke.y-_t)*Qe*.42)),Hn=Math.min(Ge*1.65+30,Math.max(65,(st-xt-_t)*Qe+22));re.handTied||Y.traverse(Tt=>{if(!Tt.isMesh)return;let Le=Tt.geometry.attributes.position;for(let De=0;De<Le.count;De++){let Mt=(Le.getZ(De)-xt-_t)*Qe;if(Mt>=Ge*1.15)continue;let Ft=.12+.88*Vt(Math.max(0,Mt)/(Ge*1.15));Le.setXY(De,Le.getX(De)*Ft,Le.getY(De)*Ft)}Le.needsUpdate=!0,Tt.geometry.computeVertexNormals(),Tt.geometry.computeBoundingSphere()}),Y.position.y+=30;let ft=[];Y.traverse(Tt=>{if(!Tt.isMesh)return;let Le=Tt.geometry.attributes.position;for(let De=0;De<Le.count;De++)ft.push(Le.getX(De)*Qe,Le.getZ(De)*Qe+Y.position.y,-Le.getY(De)*Qe)});let sn=Dc(ft,Hn,3);_e=Lc(e.wrap,{radius:Math.max(9,Math.min(63,ke.x*Qe*.3)),height:Hn,clearance:sn}),_e.traverse(Tt=>{Tt.isMesh&&(Tt.material.clippingPlanes=[V])}),_e.visible=!1,H.add(_e),f.rotation.copy(Me),f.position.copy(Ce),f.updateMatrixWorld(!0),tt=!0,s(),qe&&$r(!0)}function W(){if(t.hidden=ye!=="waiting"||!tt,t.hidden)return;let K=1/0,re=1/0,Me=-1/0,Ce=-1/0;for(let Pe of[f,v]){Pe.updateWorldMatrix(!0,!1);for(let ke of[-85,85])for(let xt of[0,120]){ze.set(ke,3,xt).applyMatrix4(Pe.matrixWorld).project(p);let st=(ze.x+1)*kn/2,_t=(1-ze.y)*Rn/2;K=Math.min(K,st),Me=Math.max(Me,st),re=Math.min(re,_t),Ce=Math.max(Ce,_t)}}at={left:K,top:re,right:Me,bottom:Ce},Object.assign(t.style,{left:`${K-6}px`,top:`${re-6}px`,width:`${Math.max(44,Me-K+12)}px`,height:`${Math.max(44,Ce-re+12)}px`})}function $(K){It=0;let re=I;if(I=!1,Oe=ot=0,Lt&&at&&ye==="waiting"){let Me=n.getBoundingClientRect(),Ce=Lt.x-Me.left,Pe=Lt.y-Me.top,ke=at,xt=Math.max(ke.left-Ce,0,Ce-ke.right),st=Math.max(ke.top-Pe,0,Pe-ke.bottom);It=1-Vt(Math.hypot(xt,st)/200),I=xt===0&&st===0;let _t=.25+.75*It;Oe=Math.max(-1,Math.min(1,(Ce-(ke.left+ke.right)/2)/Math.max(160,(ke.right-ke.left)*.6)))*_t,ot=Math.max(-1,Math.min(1,(Pe-(ke.top+ke.bottom)/2)/Math.max(160,(ke.bottom-ke.top)*.7)))*_t}I&&!re&&(dn=K),a.domElement.style.cursor=ye==="open"?x.dragging?"grabbing":"grab":"default"}let G=K=>{Lt=K.pointerType==="touch"?null:{x:K.clientX,y:K.clientY}},ve=K=>{K.relatedTarget||(Lt=null)};window.addEventListener("pointermove",G),window.addEventListener("pointerout",ve),g.addEventListener("change",()=>{g.matches&&(ye==="opening"?pi():ye==="arrival"&&(Fe=performance.now()-di*1e3,fi("waiting")))}),document.addEventListener("visibilitychange",()=>{document.hidden&&ye==="opening"&&pi()}),i(g.matches?"waiting":"arrival"),g.matches&&(ye="waiting",Fe-=di*1e3);let Ie=performance.now();return a.setAnimationLoop(()=>{let K=performance.now(),re=(K-Fe)/1e3,Me=Math.min(.05,(K-Ie)/1e3);Ie=K,$(re);let Ce=ye==="waiting"&&!g.matches?me?1:It*.75+(I?.25:0):0;ce+=(Ce-ce)*(g.matches?1:1-Math.exp(-Me*5)),Di+=((I?1:0)-Di)*(1-Math.exp(-Me*9));let Pe=g.matches?1:1-Math.exp(-Me*4);if(ge+=((g.matches?0:Oe)-ge)*Pe,Be+=((g.matches?0:ot)-Be)*Pe,ye==="arrival"){let Le=Qs(re);f.position.set(Le.x,Le.y,Le.z),f.rotation.set(Le.rx,Le.ry,Le.rz),v.rotation.x=js,f.scale.set(1+Le.press*.5,1-Le.press,1-Le.press*.6),re>=di&&(We=re,fi("waiting"))}if(ye==="waiting"){let Le=Qs(di),De=re-We;f.scale.setScalar(1),f.position.set(0,Le.y+Gd(De,g.matches),0),f.rotation.set(Le.rx,Le.ry,Le.rz+(g.matches?0:Wd(re-dn)*Di*1.35)),Ze.set(Be*.022,ge*.028,0,"YXZ"),f.quaternion.premultiply(Xe.setFromEuler(Ze)),v.rotation.x=Bc(De,ce,g.matches).cover}let ke=Ee===null?-1:(K-Ee)/1e3;if(Ue.time.value=Math.max(0,ke-Pa),Ue.amount.value=ye==="open"&&!g.matches?.85*Vt(Ue.time.value/1.8):0,ye==="opening"){let Le=Hc(ke,ut,Pt);if(Bn=Le.flat,f.position.set(0,Le.y,0),f.quaternion.slerpQuaternions(se,it,Le.flat),v.rotation.x=Le.cover,Ui(Le.flat),Y.visible=Le.reveal>0,_e){let De=Vc(ke,0,1);_e.visible=De.visible,_e.scale.setScalar(De.scale),_e.position.y=.4+Y.position.y*(1-De.scale)+De.lift*Y.scale.x}be.forEach((De,Mt)=>{let Ft=Vc(ke,0,1);De.visible=Ft.visible,De.position.z=Ft.lift,De.scale.setScalar(Ft.scale)}),Le.note>.1&&!ht&&(ht=!0,r()),ke>=Pa&&pi()}let xt=ye==="open"?1:ye==="opening"?Vt((ke-2.1)/1.7):0;He.scale.set(1-.16*xt,1,1-.16*xt),He.position.y=-4*xt,W(),H.getWorldPosition(ue);let st=Qs(re);M.visible=ye==="arrival"&&!g.matches,V.constant=-ue.y+.15,xe.value=ue.y;let _t=ye==="waiting"||ye==="arrival",Qe=g.matches?0:.07*Math.sin(re*1.4),Ge=Bc(re,ce,g.matches).light,Hn=Math.sin(Math.max(0,-v.rotation.x))*120;P.position.y=2.8+Hn*.5,P.scale.y=Math.max(.6,Hn/16),P.material.opacity=_t?.95:ye==="opening"?.95*(1-Vt(ke/.6)):0;let ft=ye==="arrival"?.12+.88*st.gather:1;S.opacity=_t?(.92+Qe)*Ge*ft:.15,F.position.y=3+Hn*.35,q.position.copy(F.position),q.material.opacity=_t?(.36+Qe)*Ge*ft:.06,O.intensity=_t?2200*Ge:850,F.getWorldPosition(Se),M.position.copy(ue).lerp(Se,st.gather),M.children.forEach(Le=>{Le.scale.setScalar(Le.userData.size*(1-.7*st.gather)),Le.material.opacity=Le.userData.glow*st.light*(1+.06*Math.sin(re*7))}),D.material.opacity=ke>.9?.4+.3*Math.exp(-Math.max(0,ke-1.3)*1.3):.28,N.material.opacity=ye==="open"?.18:ye==="opening"?.5:.17,N.scale.setScalar(1+(g.matches?0:.018*Math.sin(re*.8))),X.uniforms.opacity.value=ye==="opening"?.19*Hc(ke).reveal:ye==="open"?.008:0,E.visible=z.visible=te.visible=!g.matches;let sn=Math.max(0,re-di),Tt=Math.min(re,di);for(let Le=0;Le<le;Le++){let De=Ne[Le],Mt,Ft,mi,Gt;if(Le<90)Mt=Math.cos(De.a)*(110+De.r*450),Ft=-140+De.b*550+Math.sin(re*.13+De.a)*6,mi=-120-De.c*420,Gt=.16+.12*(1+Math.sin(re*.6+De.a))/2;else if(Le<Q){let jt=(Le-90)*.006,Vn=Qs(Math.max(0,Tt-jt)),Ua=1-Vn.z/(zn?850:610),Zc=(5+jt*16+sn*4)*Math.sqrt(De.r)*Ua,Jc=De.a+sn*.12,Na=ie.set(0,5,60).applyEuler(Re.set(Vn.rx,Vn.ry,Vn.rz));Mt=Vn.x+Na.x+Math.cos(Jc)*Zc+Math.sin(re*.8+De.a)*sn*3*Ua,Ft=Vn.y+Na.y+Math.sin(Jc)*Zc-(jt*jt*3+sn*(5+De.b*6))*Ua,mi=Vn.z+Na.z+De.c*jt*22;let Qd=.45+.55*(.5+.5*Math.sin(re*(5+De.b*3)+De.a*5))**2;Gt=re<jt||ye==="open"?0:1.45*Qd*(1-jt/3)*(1-Vt((sn-.5)/3.5))}else{let jt=ke-1.02-De.c*.25;Mt=ue.x+Math.cos(De.a)*De.r*80*Math.max(0,jt),mi=ue.z+Math.sin(De.a)*De.r*75*Math.max(0,jt),Ft=ue.y+Math.max(0,jt)*(145+De.b*80)-50*Math.max(0,jt)**2,Gt=jt<0?0:.75*(1-Vt(jt/(1.8+De.b*.9)))}let Ni=Math.max(1,Gt);ae.set([Mt,Ft,mi],Le*3),j.set([De.color.r*Ni,De.color.g*Ni,De.color.b*Ni,Ks(Gt)],Le*4)}de.attributes.position.needsUpdate=!0,de.attributes.color.needsUpdate=!0,ye==="open"&&x.update(Me),a.render(o,p)}),{open:$r,replay:w,attachBouquet:B,finishOpen:pi,peek:K=>{me=K},stop:()=>{a.setAnimationLoop(null),x.enabled=!1,x.dispose(),t.hidden=!0,window.removeEventListener("pointermove",G),window.removeEventListener("pointerout",ve)},capture:()=>{let K={...p.view};p.clearViewOffset(),a.render(o,p);let re=a.domElement.toDataURL("image/png");return K.enabled&&p.setViewOffset(K.fullWidth,K.fullHeight,K.offsetX,K.offsetY,K.width,K.height),re}}}var Wc,Zd=Qt(()=>{Pi();Pc();Ic();Uc();wd();Rd();Hd();Xd();Wc=Math.PI*2});ur();ur();var ph={12:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0]],vase:{profile:[[50.82,0],[50.35,6],[48.17,12.64],[47.02,19.28],[46.22,25.92],[45.83,32.56],[46.22,39.19],[47.01,45.83],[48.12,52.47],[49.4,59.11],[50.71,65.75],[51.9,72.39],[52.96,79.03],[54.01,85.67],[55.04,92.31],[56.05,98.94],[57,105.58],[57.88,112.22],[58.72,118.86],[59.52,125.5],[60.26,132.14],[60.94,138.78],[61.53,145.42],[62.15,152.06],[62.73,158.69],[63.17,165.33],[63.41,171.97],[63.36,178.61],[62.9,185.25],[61.88,191.89],[59.81,198.53],[55.99,205.17],[51.59,211.81],[45.39,218.44],[42.03,225.08],[42.59,231.72],[45.67,238.36],[48.8,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,258],r:105.60145689572413,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:338.4,x:3.692699517396758,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8168434185078598,-.34266584249581566,.4640548997985325],az:.1263958558390621,kink:15,angle:45,length:256.2,bendAt:256.2,x:9.333837865680664,y:-20.397474385951575,sx:.10426578438305169,sy:.013249395373738383},{thin:!1,r:2.4,domeRoute:!0,aim:[.39121737786653826,-.880590881749583,.2674110361124275],az:-1.4145196567109244,kink:30,angle:45,length:239.39999999999998,bendAt:239.39999999999998,x:10.068753428010748,y:13.612307736227251,sx:.027443767185589045,sy:-.1741781954448559},{thin:!1,r:2.4,domeRoute:!0,aim:[.06056168241008959,-.6900038808417707,.7212675835270534],az:-1.4832506115148612,kink:0,angle:45,length:294.6,x:5.840538169819613,y:-35.48152169567159,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8998959671121721,.328674165208144,.2866366018148726],az:.6119822489192912,kink:30,angle:50,length:247.2,bendAt:247.2,x:8.599622873234594,y:-7.494230069829108,sx:.11503419699824534,sy:.080739455904866},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3692363173402382,.8514531495062905,.3724138506458073],az:2.765372509840099,kink:30,angle:45,length:249.6,bendAt:249.6,x:2.3916867926742924,y:29.2380613554633,sx:-.0650361324111562,sy:.025691642796474286},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44260499505174206,.40545907938184605,.79981482438254],az:3.1853655112298096,kink:30,angle:0,length:295.2,bendAt:295.2,x:-11.984429303396148,y:21.591824735996116,sx:-.03488731963493314,sy:-.0015280937751943637},{thin:!1,r:2.4,domeRoute:!0,aim:[.2975261025476868,.9319917051574909,.20704994523161774],az:.9999864038661663,kink:0,angle:70,length:274.2,x:-31.83749823080451,y:-25.22156433420998,sx:.1755585784060942,sy:.27340810987992903},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8317216912558228,-.14713398537253006,.5353415906157019],az:-2.9665012230297223,kink:15,angle:45,length:264,bendAt:264,x:-21.73013460140514,y:-3.8441239902721724,sx:-.06885767406272562,sy:-.012181122741952521},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8861375913900862,.365746277626092,.28458712115630586],az:3.0119495967516534,kink:30,angle:50,length:246.6,bendAt:246.6,x:-1.429849637417277,y:11.375779248773517,sx:-.1393614304325459,sy:.018169147658588323},{thin:!1,r:2.4,domeRoute:!0,aim:[.4748268261241484,.6193433582171597,.6252625767029071],az:1.4403155119158007,kink:30,angle:0,length:277.2,bendAt:277.2,x:19.18533296321904,y:-.8646770358259559,sx:.013675205102220122,sy:.104210791361523},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44100749684240476,-.8491929457421029,.29048877539527534],az:-2.31158387451137,kink:30,angle:45,length:238.2,bendAt:238.2,x:-3.700676822681956,y:-30.77731612339391,sx:-.023566954622885463,sy:-.025769338208397937}],fillers:[{thin:!0,r:2.3,angle:0,az:2.356194490192345,length:291,x:41.912393155380734,y:-13.198537733693989,sx:-.04944572291201267,sy:.04944572291201268,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.049163864626845,length:276,x:17.418003481776566,y:36.23451745470985,sx:-.043051244205961466,sy:-.05510307977692118,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.076941809873252,length:300,x:-17.720363918950987,y:-33.93601654009623,sx:-.033901191143370306,sy:.061159367783224686,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.7699111843077517,length:225,x:22.54441688337363,y:28.554847688441562,sx:-.17196187065695445,sy:-.12493761222763454,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5714624341758798,-.8206095492729147,.005536602557711888],length:320,x:-4.059253794274422,y:-.9190560725202488,sx:-.07027041735119578,sy:-.12171193312134058,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.8247344779639629,-.5654674091561676,.007723343817334059],length:320,x:36.657990315186176,y:-8.461041713856552,sx:-.06483501103535086,sy:-.026195044810593544,kind:"foliage"}]},18:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0]],vase:{profile:[[62.72,0],[62.26,6],[60.1,12.64],[58.96,19.28],[58.17,25.92],[57.79,32.56],[58.17,39.19],[58.95,45.83],[60.05,52.47],[61.31,59.11],[62.61,65.75],[63.79,72.39],[64.84,79.03],[65.88,85.67],[66.9,92.31],[67.89,98.94],[68.83,105.58],[69.71,112.22],[70.54,118.86],[71.33,125.5],[72.06,132.14],[72.73,138.78],[73.31,145.42],[73.92,152.06],[74.5,158.69],[74.94,165.33],[75.17,171.97],[75.12,178.61],[74.67,185.25],[73.66,191.89],[71.62,198.53],[67.84,205.17],[63.49,211.81],[57.35,218.44],[54.03,225.08],[54.59,231.72],[57.63,238.36],[60.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,264],r:113.58660366119983,stretch:1.25},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06536960665585384,0,.9978611198587001],az:0,kink:0,angle:0,length:359.4,x:4.173935333793122,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.2754929870347211,.9239540566463347,.26535356658893505],az:1.0192222675830325,kink:0,angle:65,length:280.2,x:-9.408072565655644,y:14.177266704174649,sx:.09240036407995286,sy:.1501778174154077},{thin:!1,r:2.4,domeRoute:!0,aim:[.7925596599424305,.6063769946187078,.06446802175592703],az:.9148863836395931,kink:0,angle:60,length:271.2,x:-8.737012035708773,y:-38.17473490897942,sx:.22197839198039304,sy:.28844397190025167},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2331071791657247,.7948687190010276,.5602184953882404],az:.8088652801233989,kink:0,angle:55,length:302.4,x:-20.55717285601117,y:36.59712872566015,sx:.024106500424936075,sy:.025265327608371434},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5776055366944485,.8092870089186658,.10689425230290592],az:1.9288727229031124,kink:0,angle:60,length:279.59999999999997,x:-.6522834857731681,y:-56.83192966163514,sx:-.14160039975072303,sy:.3783999444411121},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8358412904831415,-.49782350548261517,.231389486607489],az:-2.0808191031903567,kink:15,angle:55,length:247.79999999999998,bendAt:247.79999999999998,x:-28.830974937122775,y:5.900350600306858,sx:-.06861163140890712,sy:-.12265467889262598},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4720552763634564,.33055690298140505,.817249013427831],az:2.5306986454904887,kink:30,angle:0,length:317.4,bendAt:317.4,x:-7.569323700061496,y:5.300422059109881,sx:-.057279537016540975,sy:.04011001954317378},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9979526834584393,.06241381935904548,-.013962690683264207],az:2.8173327564435318,kink:0,angle:70,length:270.59999999999997,x:38.0381003883907,y:-31.151095083005753,sx:-.38297112155464175,sy:.1287257208866229},{thin:!1,r:2.4,domeRoute:!0,aim:[.40150877045229966,-.8519182325422474,.3361934447784133],az:-1.130371465231048,kink:15,angle:50,length:259.8,bendAt:259.8,x:11.043609354004982,y:-23.432245704502442,sx:.04480843916265547,sy:-.09507420286591557},{thin:!1,r:2.4,domeRoute:!0,aim:[-.11264300471225382,-.9830783744362657,.1444592094853925],az:-2.208479483590472,kink:30,angle:45,length:249.6,bendAt:249.6,x:34.16457770716291,y:-1.3874296901442023,sx:-.1484338137593574,sy:-.20032936862732215},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3839219025468373,-.7637545651958283,.518924789239585],az:-1.7747839051529277,kink:0,angle:55,length:297,x:-16.05653733973782,y:-24.213373510460304,sx:-.014165482193641318,sy:-.068476989878386},{thin:!1,r:2.4,domeRoute:!0,aim:[.9576790608883152,-.22014207174222825,.18544078457856605],az:.2976534767809615,kink:30,angle:45,length:235.79999999999995,bendAt:235.79999999999995,x:40.1290530357383,y:-11.677327678406787,sx:.02379169812416766,sy:.02556198822987786},{thin:!1,r:2.4,domeRoute:!0,aim:[.07274812704032838,-.5833729790165078,.8089398478042291],az:-1.446734167932972,kink:30,angle:0,length:313.8,bendAt:313.8,x:4.145971128647023,y:-33.24687007947922,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8362950611179261,.2873868562293661,.4669254390332208],az:.3310002874471393,kink:0,angle:60,length:293.4,x:36.883217589719024,y:12.674655684996727,sx:.03302519099731218,sy:.01134887225616843},{thin:!1,r:2.4,domeRoute:!0,aim:[.36806594710691204,.4854262059226212,.7930251302347615],az:.922047176398402,kink:30,angle:0,length:313.8,bendAt:313.8,x:6.820564729152029,y:8.995346852231915,sx:.042249091098368816,sy:.055720492908308016},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8378377643330028,.35426105281720116,.4153636805431165],az:3.2651621388292207,kink:0,angle:60,length:289.2,x:-7.788787025096923,y:23.880946999127186,sx:-.13946921098002074,sy:-.01732239612338628},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7397812084548779,-.14765420426916095,.6564464940714371],az:-2.159191537486168,kink:0,angle:55,length:319.2,x:-24.839889939854388,y:19.639990344378305,sx:-.05833566971561001,sy:-.0874291136270632},{thin:!1,r:2.4,domeRoute:!0,aim:[.6715285582926578,-.427152078581919,.605467172653093],az:.4806636759992393,kink:0,angle:50,length:310.8,x:20.501856777878512,y:-35.95907617776821,sx:.06200328290889206,sy:.03233190277578733}],fillers:[{thin:!0,r:2.3,angle:0,az:.7853981633974483,length:276,x:-39.15112809513977,y:-31.151128095139768,sx:.04944572291201268,sy:.04944572291201267,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.0019663134302466,length:180,x:40.5871950925665,y:35.12998501430257,sx:-.06924628901655502,sy:.009731931258429706,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.12413936106985,length:270,x:49.74374435068886,y:-.8808680606985173,sx:-.0699161617513533,sy:.0012203911429016297,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.340707511102648,length:255,x:-8.201188085214891,y:50.62520889422424,sx:.04110194880022458,sy:-.05657197922476098,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[.7236952938918826,-.6900695337116038,.008316263691785215],length:260,x:17.404337349397604,y:33.56768590352281,sx:-3904600693304393e-32,sy:-.2125565616700221,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9098970276222531,.4147880146570517,.006188862662065018],length:320,x:32.65572492005252,y:-46.64286148669147,sx:-.034976071914910874,sy:.2846500646828918,kind:"foliage"}]},24:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1]],vase:{profile:[[60.68,0],[60.22,6],[58.07,12.64],[56.94,19.28],[56.15,25.92],[55.77,32.56],[56.15,39.19],[56.93,45.83],[58.02,52.47],[59.28,59.11],[60.57,65.75],[61.74,72.39],[62.78,79.03],[63.82,85.67],[64.84,92.31],[65.82,98.94],[66.76,105.58],[67.63,112.22],[68.45,118.86],[69.24,125.5],[69.97,132.14],[70.64,138.78],[71.22,145.42],[71.83,152.06],[72.4,158.69],[72.83,165.33],[73.07,171.97],[73.02,178.61],[72.57,185.25],[71.57,191.89],[69.53,198.53],[65.77,205.17],[61.44,211.81],[55.33,218.44],[52.03,225.08],[52.58,231.72],[55.61,238.36],[58.7,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,270],r:135.06294952980085,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:386.4,x:5.254714036668908,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9699925125393438,.031850363943585175,.24103958167544212],az:2.846969378902059,kink:30,angle:45,length:282.6,bendAt:252.6,x:27.095269325415956,y:-22.232605949012417,sx:-.27438998687799343,sy:.08326494673667996},{thin:!1,r:2.4,domeRoute:!0,aim:[-.812532879290335,.5441710950514964,.20896923070780785],az:2.289678455640168,kink:30,angle:45,length:278.4,bendAt:278.4,x:11.92213109996041,y:-40.63269215551926,sx:-.23969035506880468,sy:.2739030213757865},{thin:!1,r:2.4,domeRoute:!0,aim:[.7094118539806704,.2591025600926985,.6554393067135336],az:-.9588140778756054,kink:15,angle:45,length:306,bendAt:276,x:35.25218827468662,y:24.709571681336755,sx:.02006167057790343,sy:-.028583028452553148},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6147413504483785,-.7619218988675366,.20388254480212714],az:-2.511487362166148,kink:30,angle:45,length:283.2,bendAt:283.2,x:49.3303906441761,y:13.192919872790384,sx:-.32643924023423476,sy:-.23806430559388086},{thin:!1,r:2.4,domeRoute:!0,aim:[.6869755295954081,-.6712134495894571,.27845489190770195],az:-1.2973922413530805,kink:30,angle:45,length:270,bendAt:240,x:37.20227018193597,y:2.233843838048969,sx:.001630897287374326,sy:-.14053137156123852},{thin:!1,r:2.4,domeRoute:!0,aim:[-.34955796053304156,.3202210785076062,.8804928694245092],az:2.3999673478323618,kink:30,angle:0,length:354.59999999999997,bendAt:294.59999999999997,x:-4.418477980814359,y:4.0476543066589485,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.23272811783567943,-.9564315203456438,.17628491160046084],az:-1.5939048426900582,kink:30,angle:45,length:278.4,bendAt:278.4,x:19.144410970678262,y:46.986215650883295,sx:-.009335615534767997,sy:-.4039183549248389},{thin:!1,r:2.4,domeRoute:!0,aim:[-.497658380157246,.7451457573623388,.4439526291668655],az:1.897830192324428,kink:15,angle:45,length:294,bendAt:249,x:-14.886926640285374,y:-3.4105028332556486,sx:-.056642489028831795,sy:.16698153359692816},{thin:!1,r:2.4,domeRoute:!0,aim:[.9590904849241809,.1455752556150575,.2428029791425755],az:-.11116447697141821,kink:30,angle:45,length:280.2,bendAt:250.2,x:-15.990512997166661,y:16.443058872803064,sx:.247789048129515,sy:-.027659367831496504},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7635136962247351,.3278094743824657,.5564061324089936],az:1.6888514173123343,kink:15,angle:45,length:297,bendAt:252,x:-42.05268972477603,y:-3.0325584920969533,sx:-.008236053974390848,sy:.06944009247915782},{thin:!1,r:2.4,domeRoute:!0,aim:[-.054987742987539216,.9836225602790176,.1716479158955529],az:1.364842107870796,kink:30,angle:45,length:277.8,bendAt:277.8,x:-27.295591912285513,y:-43.187563126252826,sx:.08262389068191012,sy:.39548765322217694},{thin:!1,r:2.4,domeRoute:!0,aim:[.044036134189065414,-.5017215882804132,.8639075568248389],az:-2.00684938711316,kink:15,angle:0,length:343.2,bendAt:313.2,x:7.973176997965537,y:-20.416004752353423,sx:-.014749316267534448,sy:-.03165308533991628},{thin:!1,r:2.4,domeRoute:!0,aim:[.3329477325139947,-.7390054092812264,.5856763717846883],az:-2.1946952127393664,kink:15,angle:45,length:299.4,bendAt:269.4,x:33.88850588484398,y:-27.371766854563568,sx:-.040851520135023106,sy:-.056753082129879714},{thin:!1,r:2.4,domeRoute:!0,aim:[.2860343717562892,.5060585229519206,.8136885826418515],az:.5327443008787495,kink:30,angle:0,length:338.4,bendAt:338.4,x:11.286572022592743,y:32.73010424461084,sx:.030081326602833348,sy:.01773623217341975},{thin:!1,r:2.4,domeRoute:!0,aim:[.27492159506992697,.8341145593970717,.47819558589141775],az:.46701413612206366,kink:15,angle:45,length:282.6,bendAt:237.60000000000002,x:-15.424050020219298,y:37.29674694716834,sx:.09384931310431227,sy:.04732025676844457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6336174544130181,-.11208876989684027,.7654835263584582],az:-3.490099998628021,kink:30,angle:0,length:334.2,bendAt:334.2,x:-26.732884520869213,y:-17.353296262825022,sx:-.06572305635480549,sy:.023879675290215563},{thin:!1,r:2.4,domeRoute:!0,aim:[.5289926261605818,-.3364865083228898,.779065870889234],az:-1.090132650795657,kink:30,angle:0,length:349.8,bendAt:319.8,x:-8.06911254943789,y:46.8413842970544,sx:.09827929938837422,sy:-.18847140690489952},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7848397234153667,-.43001556188298856,.44622104957940795],az:-2.902160704292948,kink:15,angle:45,length:287.4,bendAt:257.4,x:-8.268806255091881,y:-17.479345892702263,sx:-.13653160456529156,sy:-.03332937403660287},{thin:!1,r:2.4,domeRoute:!0,aim:[-.13706545667548636,-.903288704502714,.4065495995621549],az:-1.7213880138598627,kink:30,angle:45,length:288.6,bendAt:243.6,x:-6.897671757996889,y:-45.457032993494465,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.19173001843296933,.7131558248851825,.6742761818899049],az:1.3098346970367052,kink:30,angle:0,length:326.4,bendAt:326.4,x:-28.059683508660953,y:10.675890435779905,sx:.03626090453641193,sy:.13578244739673143},{thin:!1,r:2.4,domeRoute:!0,aim:[.7328073230096553,.6176933737320924,.2853915264875398],az:.4385663344411342,kink:30,angle:65,length:269.4,bendAt:239.4,x:19.00465122595505,y:12.203061530004753,sx:.08036338476236536,sy:.06773940256836332},{thin:!1,r:2.4,domeRoute:!0,aim:[.852299963485936,-.20855055794293484,.4796784725454781],az:-1.0253743861423565,kink:15,angle:45,length:289.2,bendAt:244.2,x:33.91958341627462,y:15.651204935027202,sx:.05452585506987251,sy:-.08985450127668577},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3583625573010198,-.6871943207227568,.6319337331485496],az:-3.0986825574491146,kink:30,angle:0,length:327,bendAt:282,x:27.139507323531458,y:-32.53608988186129,sx:-.1404114672966847,sy:-.006028770225921993}],fillers:[{thin:!0,r:2.3,angle:0,az:6.021385919380437,length:297,x:-44.35825212087561,y:19.656401134169577,sx:.06754411360629559,sy:-.018098390694282904,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.88175957922089,length:300,x:-25.806616000671966,y:35.260133997682104,sx:.12936852045180844,sy:-.05491367894209003,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.8151424220741028,length:282,x:-16.627414939781712,y:-47.44196699898469,sx:-.033999905140362115,sy:.13636617127899167,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.817108735504349,length:300,x:29.234411376915606,y:36.82915375543803,sx:.022218210748823523,sy:-.21139215458503366,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5636036481189575,.8259967031831317,.008965163556787673],length:290,x:-49.4898220174083,y:-24.103594214783545,sx:.2027896775405011,sy:.20277376094930727,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.42790700170978946,-.9037246669188844,.01331631668628674],length:320,x:52.93745409930676,y:5.2183283451115265,sx:-.19707901216267415,sy:-.0796250894754062,kind:"foliage"}]},30:{flowers:[["rose",45,1.25,"half",0],["rose",55,1,"open",0],["rose",65,1,"open",1],["rose",45,1.25,"half",1],["rose",60,1,"open",2],["rose",55,1,"open",0],["rose",45,1.25,"half",2],["rose",65,1,"open",1],["rose",50,1,"open",2],["rose",60,1,"open",0],["rose",45,1.25,"half",0],["rose",55,1,"open",1],["rose",45,1.25,"half",1],["rose",45,1.25,"half",2],["rose",45,1.25,"half",0],["rose",45,1.25,"half",1],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",2],["rose",50,1,"open",2],["rose",40,1.25,"bud",2],["rose",50,1,"open",0],["rose",45,1.25,"half",0],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",1],["rose",50,1,"open",1],["rose",40,1.25,"bud",2],["rose",45,1.25,"half",2],["rose",50,1,"open",2]],vase:{profile:[[51.8,0],[51.5,6],[52,12.64],[52,19.28],[52,25.92],[52,32.56],[52,39.19],[52,45.83],[52,52.47],[52,59.11],[52,65.75],[52.88,72.39],[53.93,79.03],[54.98,85.67],[56.01,92.31],[57.01,98.94],[57.96,105.58],[58.84,112.22],[59.68,118.86],[60.48,125.5],[61.22,132.14],[61.89,138.78],[62.48,145.42],[63.1,152.06],[63.67,158.69],[64.12,165.33],[64.36,171.97],[64.31,178.61],[63.85,185.25],[63.85,190],[43,215],[43,220],[50,245]],wall:.8,floor:4,flutes:0,fluteDepth:.03,color:"slate"},dome:{c:[0,0,276],r:149.216,stretch:1.18},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.6283789697122536,-.692103016133025,.35515248201714206],az:-1.8808164765365036,kink:60,angle:0,length:268.2,bendAt:223.2,x:39.304593140497474,y:18.204310429923055,sx:-.05379345187917942,sy:-.1679210191151953,clock:[.7216477360601982,-.6879972613531604,-.07670927851141307]},{thin:!1,r:2.4,domeRoute:!0,aim:[.36641766052641966,-.7264413040074548,.5813958461206049],az:-1.8890323482528315,kink:45,angle:0,length:297,bendAt:297,x:31.092815832849258,y:7.169702624478248,sx:-.05517123837640439,sy:-.16747339663892097,clock:[.5444392176440408,-.8316561361624386,-.10924289210062224]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.029874019886621597,.763850901211292,.6447009722766912],az:1.6098861574240668,kink:30,angle:0,length:334.635,bendAt:334.635,x:-2.743127033874497,y:-36.220954104791986,sx:.015396560823456635,sy:.2709266211766165,clock:[-.037342640795777954,.9646721984870232,-.26079316832426913],collarLeafZ:270,collarLeaf:345},{thin:!1,r:2.4,domeRoute:!0,aim:[-.07179922320170767,.9863190312791572,.1483901616825598],az:.5962657303515877,kink:60,angle:0,length:271.79999999999995,bendAt:226.79999999999998,x:-44.55024590003746,y:4.861440536256904,sx:.14082096850567002,sy:.10154633069442777,clock:[-.10850043765823679,.9904303831571503,-.0852954345035628]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5712903538005745,.24415390601103062,.7835918592187973],az:-.11972014023068484,kink:30,angle:0,length:350.906,bendAt:320.906,x:-24.473191624916414,y:25.485771395584507,sx:.2113576984530235,sy:-.025530340966249798,clock:[.815778594990652,.556354690693978,-.1580339903245059]},{thin:!1,r:2.4,domeRoute:!0,aim:[.32830597530618133,.8883502710414142,.3210124335892661],az:.43139813736182386,kink:15,angle:50,length:283.2,bendAt:223.2,x:-33.72827940629496,y:16.52048792499987,sx:.1930659886339201,sy:.08888072385250113,clock:[.2722785534387287,.9523840467896041,-.13721886443915346]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3967777391929629,-.9107240394036961,.11466974201216354],az:-2.767070296731085,kink:60,angle:0,length:273.6,bendAt:228.6,x:37.55563564611661,y:-12.539740849127746,sx:-.19217504722500706,sy:-.08300415836623828,clock:[-.35857753109966634,-.9221885778075212,-.14488057548135763]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5990166200994986,-.48629645604976246,.6361563060113563],az:-3.245081197568842,kink:60,angle:0,length:308.381,bendAt:308.381,x:27.46123997538046,y:-33.71011995300028,sx:-.18839312347930798,sy:.026957138177099847,clock:[-.6845102528183712,-.720774614324011,-.10922302473655832]},{thin:!1,r:2.4,domeRoute:!0,aim:[.695839298302589,-.3682253964807454,.616617975998396],az:-1.5339170371714006,kink:45,angle:0,length:311.4,bendAt:281.4,x:31.27255206436662,y:29.358322694263286,sx:.006501339830222039,sy:-.17620708472185603,clock:[.9379443824447956,-.34043091718084917,-.06608423463774657]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6550731688908592,.5726782571231914,.49286789022782934],az:1.3760068778615107,kink:45,angle:0,length:294.474,bendAt:249.474,x:-17.50916544832216,y:-20.126421209149694,sx:-.01518746151701359,sy:.10941624554702944,clock:[-.7884926154923614,.609967159804224,-.07886354845163594]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9233483558412499,-.18396040177120923,.3370257918104129],az:-.7202556213587746,kink:60,angle:0,length:304.2,bendAt:259.2,x:-3.1072276490973394,y:38.95394861713655,sx:.1597654086046525,sy:-.14019738272296792,clock:[.9755828526710488,-.1333017779691001,-.1745529534682687]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8834231090025125,-.3067909513085454,.3541792239467648],az:-3.854544868895207,kink:60,angle:0,length:274.2,bendAt:229.2,x:2.182841233822259,y:-42.943655633515505,sx:-.13337976218290393,sy:.11533014855533381,clock:[-.9159425849966458,-.39390389010336024,-.0767392099979026]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2792221735718284,-.5724902951284406,.7709019650834824],az:-3.33357887130917,kink:45,angle:0,length:294.486,bendAt:264.486,x:14.948436340426277,y:11.357224388402244,sx:-.04369670325623852,sy:-.004264921915406845,clock:[-.4001191145837723,-.916214037648272,-.021366594509867696]},{thin:!1,r:2.4,domeRoute:!0,aim:[.6297136244721991,-.7375047373050952,.24402359231563772],az:-1.3876739174521133,kink:30,angle:45,length:273.6,bendAt:228.6,x:7.262658085895843,y:-5.763177850457453,sx:.006359095118168715,sy:-.03433689052861167,clock:[.6528093712931411,-.7569223252993731,-.03014163590855173]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9359923036548509,.30412233497987234,.1772794767176265],az:.3141592653589793,kink:30,angle:45,length:255.493,bendAt:225.493,x:-30.20066668372493,y:-11.755228829085778,sx:.17035574882227653,sy:.060582601292293384,clock:[.9358045231558262,.30422955892553205,-.17808500755839315]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.265210915273253,.6908980552157864,.6725496618978911],az:.890117918517108,kink:30,angle:0,length:315.877,bendAt:285.877,x:-39.35417770896122,y:-23.912527940130996,sx:.10406081307772612,sy:.10252038455659647,clock:[-.46968669590981055,.8818442375422122,-.04177497335629882]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10269084405179964,0,.9947133207854055],az:-1.0471975511965976,kink:15,angle:0,length:370.79999999999995,bendAt:250.79999999999998,x:-30.150209725304467,y:1.6830310486680333,sx:.017051988686610422,sy:-.03433519251969918,clock:[.9430245193299547,.3326784330083665,-.005460416980936935]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4227019230022359,.3844043814100944,.820704792140837],az:3.4508069076731758,kink:45,angle:0,length:328.538,bendAt:328.538,x:26.32588654569653,y:37.77921314426236,sx:-.14551059879495984,sy:-.07436073199296357,clock:[-.5952370070947217,.803122815316917,-.026203986382754382]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8755211336312237,.4585981358363607,.1521528651472306],az:3.444484846486615,kink:30,angle:50,length:254.4,bendAt:224.4,x:-1.922911393261714,y:20.598621818380366,sx:-.10031965854157641,sy:-.031350699846800556,clock:[-.875456490077842,.4777753262444839,-.07284690530531808]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6793812773200949,.7258173617170646,.10784357865443764],az:2.8467593651524137,kink:60,angle:0,length:284.4,bendAt:224.4,x:45.88844471806141,y:-2.4546599095733703,sx:-.24268366768551916,sy:.05070274959323563,clock:[-.6457751008474895,.7384593159606377,-.19404215468903105]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10654030341605822,-.34812989884180656,.9313725018919167],az:-.7502123256772427,kink:15,angle:0,length:366.76,bendAt:306.76,x:-24.713222067240327,y:17.455349627759873,sx:.08877791499819067,sy:-.1176001132440656,clock:[.11349435325461173,-.9855086773619269,-.12606220140733243]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.09258250984140948,-.9687021605495155,.23031413985720853],az:-2.975077611217875,kink:30,angle:50,length:303.59999999999997,bendAt:258.59999999999997,x:33.53745623353435,y:-27.62183698624488,sx:-.13830024587199108,sy:-.023503201289287765,clock:[-.05853165119161271,-.9977930175084991,-.03135506370695287]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8092059648684546,-.5622734691564253,.17039440220885108],az:-3.31973234393057,kink:30,angle:45,length:263.371,bendAt:263.371,x:14.615797668132153,y:-36.2520674859696,sx:-.17370467582434237,sy:.031232580644576926,clock:[-.7936684914627756,-.5965800852794114,-.11909041736097849]},{thin:!1,r:2.4,domeRoute:!0,aim:[.30616400996373316,.3993469527490264,.8641675823201159],az:1.4403155119158007,kink:15,angle:0,length:351.83,bendAt:351.83,x:12.78153742993512,y:-20.385551288467365,sx:.0492174597787219,sy:.1303130266294394,clock:[.7227128946791552,.6796132431243392,-.1257454239107497]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2977918722103731,-.0990456872524808,.9494787794796283],az:-3.3441006856553885,kink:15,angle:0,length:365.4,bendAt:365.4,x:24.847556704848927,y:-20.503510097034148,sx:-.1564919361088063,sy:.017808999003889322,clock:[-.7864003141448793,-.6074161834527164,-.11233933412910807]},{thin:!1,r:2.4,domeRoute:!0,aim:[.12486575804509528,-.9915561216934843,.034999999999999996],az:-2.7545235818147837,kink:30,angle:55,length:237.6,bendAt:237.6,x:40.39395283886032,y:-22.13424188355384,sx:-.1299726648019193,sy:-.053007182243794346,clock:[.13430763166019202,-.9903193426374429,-.035057947401027724]},{thin:!1,r:2.4,domeRoute:!0,aim:[.7207084731607649,.5241723948327461,.45367675409875546],az:-.41838240869470644,kink:60,angle:0,length:306.59999999999997,bendAt:261.59999999999997,x:-14.744642869023124,y:41.19597132284708,sx:.12841881319517023,sy:-.057099340069644296,clock:[.7629473453429516,.6435543512566215,-.06123026386364647]},{thin:!1,r:2.4,domeRoute:!0,aim:[.4362405500876872,-.35174693156229564,.8282320197841315],az:-1.9875761361606892,kink:30,angle:0,length:357.878,bendAt:297.878,x:18.721483645732096,y:31.391282114372896,sx:-.010546215645679164,sy:-.15429962275333745,clock:[.8685525625532304,-.4910749304886463,-.06679714610511667]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5607971633712673,-.02256407600422272,.8276456995773106],az:1.2687829135578452,kink:30,angle:0,length:364.2,bendAt:244.2,x:-25.937264794611153,y:-34.39365873973468,sx:.03173631852012214,sy:.10152810074500043,clock:[.98077427218425,-.1948290895066733,-.011110936209670144]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9153060480218792,.09717749362242985,.390859787120435],az:3.2976188771088464,kink:60,angle:0,length:281.4,bendAt:236.39999999999998,x:-24.272090104271612,y:8.060025513568696,sx:-.03449657230989995,sy:-.005426475906481397,clock:[-.99339506554575,.1096920245632116,-.03367348358247124]}],fillers:[{thin:!0,r:2.3,angle:0,az:-1.9198621771937625,length:300,x:-4.823979990990994,y:-9.2893037423997,sx:-.020978466914626293,sy:-.07183762296740948,clock:[-.3410774626128422,-.9371113344212649,-.07408448823324236],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:-.17453292519943295,length:300,x:-2.413962842956325,y:-3.334092779187382,sx:.11958634659941429,sy:-.0006653756453744405,clock:[.9778482290837915,-.17329258528274832,-.11739898110168606],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.3962634015954636,length:290.602,x:.8993685011695001,y:5.773244090820219,sx:.023554387601910722,sy:.06773430450912667,clock:[.17326161113141444,.9823407439885297,-.07061923823016197],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.9670597283903604,length:297.085,x:-12.423399587225063,y:.40928219111647013,sx:-.07594171720992626,sy:-.0009608738711588394,clock:[-.9821316045937097,.17316047289688738,-.07370862828944302],kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5455373829306704,.8380719216036383,.004941461801908246],length:270,x:-35.08621616335677,y:30.790216804550816,sx:.06992701884050655,sy:-18218916477618336e-23,foliageLeaves:[[56,20,20,105],[52,18,28,225],[48,17,34,345]],kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9971674390495042,-.07505561369189831,.004873741148824558],length:258,x:10.603023496432314,y:37.15198667624717,sx:.12791973208256405,sy:-.169755218043237,foliageLeaves:[[56,20,20,30],[52,18,28,150],[48,17,34,270]],kind:"foliage"}]},"30-earlier":{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1],["rose",40,.75,"bud",2],["rose",45,.75,"bud",0],["rose",50,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",50,1,"half",1]],vase:{profile:[[68.72,0],[68.26,6],[66.1,12.64],[64.96,19.28],[64.17,25.92],[63.79,32.56],[64.17,39.19],[64.95,45.83],[66.05,52.47],[67.31,59.11],[68.61,65.75],[69.79,72.39],[70.84,79.03],[71.88,85.67],[72.9,92.31],[73.89,98.94],[74.83,105.58],[75.71,112.22],[76.54,118.86],[77.33,125.5],[78.06,132.14],[78.73,138.78],[79.31,145.42],[79.92,152.06],[80.5,158.69],[80.94,165.33],[81.17,171.97],[81.12,178.61],[80.67,185.25],[79.66,191.89],[77.62,198.53],[73.84,205.17],[69.49,211.81],[63.35,218.44],[60.03,225.08],[60.59,231.72],[63.63,238.36],[66.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,276],r:144.2997201463557,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:401.232,x:4.581402624308867,y:-3.132655628166681,sx:.003032214419412666,sy:.009628387610218479},{thin:!1,r:2.4,domeRoute:!0,aim:[.23718435029067356,-.9459773835050544,.2210664467397126],az:-.8015325033934216,kink:30,angle:50,length:267.825,bendAt:237.825,x:-4.456870087404614,y:-34.00142604599549,sx:.051076746368531746,sy:-.0918589475837136},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3054675024109672,-.9403047101941041,.15005551291967775],az:-1.8849017053682127,kink:30,angle:45,length:283.463,bendAt:283.463,x:12.112954213449617,y:37.28667636123393,sx:-.12483026368194243,sy:-.38425850209422546},{thin:!1,r:2.4,domeRoute:!0,aim:[.3089796319956862,-.7158523241501342,.6261685372331175],az:-1.686926579492873,kink:0,angle:45,length:344.937,x:32.046390266743074,y:-11.424009824683418,sx:-.01718732891527292,sy:-.14010202427169877},{thin:!1,r:2.4,domeRoute:!0,aim:[.8983589755158773,-.38430311621697805,.21274930311515228],az:-.14242651605400297,kink:30,angle:45,length:281.525,bendAt:251.525,x:-1.0792422311855878,y:-17.208136195980753,sx:.21040431547595245,sy:-.030171442426204786},{thin:!1,r:2.4,domeRoute:!0,aim:[.4664252491519362,.8626291147826958,.1957511105531119],az:.5515209698374696,kink:30,angle:50,length:268.477,bendAt:238.477,x:-9.899853888244705,y:27.55732051259097,sx:.15018272268129118,sy:.09239239110336751},{thin:!1,r:2.4,domeRoute:!0,aim:[-.33879721097141996,.2869890654218437,.8960210523008284],az:2.4387950002510657,kink:30,angle:0,length:367.188,bendAt:337.188,x:-16.27674352132736,y:13.787738682686035,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8516956607615233,.5034676862820593,.1453780943257354],az:.7956755030087759,kink:30,angle:45,length:287.077,bendAt:257.077,x:-19.075387476525222,y:-42.617187074387935,sx:.2547072395711121,sy:.25999721833484746},{thin:!1,r:2.4,domeRoute:!0,aim:[.6417739002348128,-.6670948523767204,.3782997738697157],az:-1.851938978743104,kink:30,angle:45,length:296.161,bendAt:251.161,x:40.83074748755107,y:-28.851435976371178,sx:-.009688893901048826,sy:-.0335497463011272},{thin:!1,r:2.4,domeRoute:!0,aim:[-.42186114613485526,.8897231487719649,.1744301921144569],az:2.2753493033644605,kink:30,angle:45,length:282.811,bendAt:252.811,x:25.88244806358614,y:-3.3886355435333244,sx:-.1855090100575854,sy:.21866087366326525},{thin:!1,r:2.4,domeRoute:!0,aim:[.2820026758823784,.7462712044103246,.6029542107516471],az:.42410294665494175,kink:15,angle:45,length:316.591,bendAt:316.591,x:-32.10553589967916,y:31.363666460480786,sx:.15572290597386476,sy:.07509748721851749},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9310171812910628,-.32278645186636956,.17034058421986287],az:-3.331456815711162,kink:30,angle:45,length:282.625,bendAt:252.625,x:32.89525472096739,y:-38.31909300642,sx:-.319080850382113,sy:.061320632086694415,collarLeafZ:120,collarLeaf:315},{thin:!1,r:2.4,domeRoute:!0,aim:[-.023163907952466565,-.4443679587633218,.8955448344962349],az:-.8374787882769592,kink:15,angle:0,length:361.968,bendAt:331.968,x:-19.248372172655635,y:-8.413391960968367,sx:.04908141301241789,sy:-.05732048078060686},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7286910610585813,-.39024067668631557,.5627801984724814],az:-2.388122223411402,kink:15,angle:45,length:313.233,bendAt:253.233,x:-17.590308674894732,y:.7168012562793449,sx:-.07665450395806013,sy:-.07190957720447541},{thin:!1,r:2.4,domeRoute:!0,aim:[.3144132513517518,.40039947790722663,.8607116622110104],az:.905114898124328,kink:30,angle:0,length:359.869,bendAt:329.869,x:16.78976892127797,y:21.38146112277473,sx:0,sy:0,collarLeafZ:120,collarLeaf:30},{thin:!1,r:2.4,domeRoute:!0,aim:[.8128728467291754,-.22673100450461264,.5364986362021211],az:-.2720120866801681,kink:15,angle:45,length:302.9,bendAt:242.9,x:50.34847141281384,y:-14.043474996898718,sx:0,sy:0,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5620126287756797,-.09456866264180284,.8217046751374796],az:-3.2366858512815897,kink:30,angle:0,length:360.122,bendAt:330.122,x:-6.465295638847912,y:-7.524772355077783,sx:-.06961088596103314,sy:.006639546995323547},{thin:!1,r:2.4,domeRoute:!0,aim:[.4990873579827145,-.34231696251106186,.7960721740389086],az:.44600710399429744,kink:30,angle:0,length:357.205,bendAt:312.205,x:1.0569922414161546,y:-26.054900959015256,sx:.06402605662587181,sy:.03070381048401383},{thin:!1,r:2.4,domeRoute:!0,aim:[-.48876601980257023,.7176050471480377,.496135842480682],az:2.168729759521379,kink:0,angle:50,length:334.027,x:-.9999010309649405,y:2.06837273007513,sx:-.12310729926548487,sy:.17877984337075775},{thin:!1,r:2.4,domeRoute:!0,aim:[-.01878184619133183,.9382221147258308,.3455235240805394],az:1.06721342761435,kink:30,angle:45,length:284.349,bendAt:239.349,x:-7.7156493762232845,y:46.61613676594555,sx:.016851602048695832,sy:.03058567720826739},{thin:!1,r:2.4,domeRoute:!0,aim:[-.15608696110457287,.6501569033323507,.7435945545943892],az:2.0682123983839524,kink:0,angle:45,length:371.085,x:28.570156731989226,y:-24.65485175151907,sx:-.11299875206271917,sy:.21506583354561457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6226468083529937,-.7120277678457827,.32454184609135106],az:-1.5039278166091252,kink:30,angle:45,length:290.275,bendAt:245.275,x:-38.92993779554997,y:-21.508582446861915,sx:.00467241787967021,sy:-.06977053489647911},{thin:!1,r:2.4,domeRoute:!0,aim:[-.12746086756859437,-.8709487519561879,.47455452658743014],az:-2.2397106802945017,kink:15,angle:50,length:300.017,bendAt:255.017,x:19.768922802506548,y:-21.289149431098846,sx:-.08715424386852909,sy:-.1102536348359993,collarLeafZ:120,collarLeaf:75},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3345068216344235,-.6058381581333696,.7218485384272815],az:-1.5516814379341226,kink:0,angle:50,length:355.347,x:-27.349938874851347,y:-37.886564674555096,sx:-.00456875842265838,sy:-.03930185339894828,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[.6868857106917964,.229360064531579,.689624521928778],az:.5840715464860923,kink:0,angle:50,length:357.18,x:16.8592348719597,y:-7.227548123339396,sx:.11612060413836334,sy:.07354159424568651},{thin:!1,r:2.4,domeRoute:!0,aim:[.6907310755290194,.5674100615549436,.44825930369010697],az:.9494912356195016,kink:15,angle:45,length:295.06,bendAt:250.06,x:32.23268330736561,y:19.780560296305552,sx:.04655644548830129,sy:.05819227607940983},{thin:!1,r:2.4,domeRoute:!0,aim:[.9515811481427411,.1045985182463425,.28905443860977525],az:-.1523181592997822,kink:30,angle:45,length:286.763,bendAt:256.763,x:21.43181784303053,y:13.469100752994951,sx:.1389136529310018,sy:-.02132424085894012},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6928498593456847,.3033791689394285,.6541560610880912],az:2.7288704844624254,kink:0,angle:45,length:350.817,x:-26.642814133260906,y:11.666127518001785,sx:-.09627887900796232,sy:.042157771854698614},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9110227590066745,.05799453684136667,.4082574754593259],az:3.0780197224379755,kink:15,angle:45,length:291.354,bendAt:246.354,x:-28.54626314692694,y:1.817218388224341,sx:-.1048919164806083,sy:.006677284463594423},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8024564901365585,.5397802878619977,.2543635631794272],az:2.811251757766103,kink:30,angle:45,length:284.649,bendAt:254.649,x:-3.21677161240524,y:18.866569150043656,sx:-.16969698069112676,sy:.05820486523572629}],fillers:[{thin:!0,r:2.3,angle:0,az:4.97418836818384,length:180,x:-54.93587944901817,y:-6.91117679605396,sx:.018098390694282936,sy:-.06754411360629559,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:.12217304763960307,length:294,x:31.759939759036143,y:44.75993975903614,sx:0,sy:0,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.956735075663896,length:300,x:-37.82516692136413,y:49.11745541040586,sx:.016916826898615504,sy:-.06784968678089347,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.413716694115407,length:294,x:17.73495888673657,y:-58.71153477595822,sx:.010938963418351882,sy:.06906589685159406,kind:"sprig"}]}};ur();Fa();var d2=yi.profile.at(-1)[1],f2=yi.profile.at(-1)[0]-yi.wall;var Vf=n=>JSON.stringify(n.map(({species:e,mm:t,width:i,stage:s,form:r})=>[e,t,i,s,r])),Gf=n=>Object.values(ph).find(e=>e.flowers.length===n.length&&Vf(n)===JSON.stringify(e.flowers)),mh=n=>!!Gf(n);$a();var Ja=64e3,Za=(n,e)=>typeof n=="string"?n.slice(0,e):"";function Ka(n){if(!n||n.v!==1||!Array.isArray(n.flowers)||!n.flowers.length||n.flowers.length>kt.flowers)throw new Error("This card\u2019s bouquet is incomplete.");let e=new Set,t=n.flowers.map(s=>{if(!s||!Number.isSafeInteger(s.id)||s.id<1||s.id>1e9||e.has(s.id)||!Object.hasOwn(Zt,s.species)||!Object.hasOwn(yn,s.color)||!ar.includes(s.stage)||!Number.isInteger(s.form)||s.form<0||s.form>2||!Number.isFinite(s.width)||s.width<kt.minWidth||s.width>kt.maxWidth||s.species!=="lavender"&&(!Number.isFinite(s.mm)||s.mm<kt.minMm||s.mm>kt.maxMm))throw new Error("This card contains a bouquet we couldn\u2019t read.");return e.add(s.id),{id:s.id,species:s.species,color:s.color,stage:s.stage,form:s.form,width:s.width,mm:s.species==="lavender"?null:s.mm}}),i=n.loose===!0;return{v:1,wrap:ro(n.wrap),to:Za(n.to,60),from:Za(n.from,60),message:Za(n.message,400),flowers:t,loose:i,rounded:i&&n.rounded===!0&&mh(t)}}async function Wf(n){let e=n.getReader(),t=[],i=0;try{for(;;){let{done:a,value:o}=await e.read();if(a)break;if(i+=o.byteLength,i>Ja)throw new Error("This card\u2019s link is too large.");t.push(o)}}finally{await e.cancel().catch(()=>{})}let s=new Uint8Array(i),r=0;for(let a of t)s.set(a,r),r+=a.byteLength;return s}async function ja(n){let e=/^#?g1([jz])\.([A-Za-z0-9_-]+)$/.exec(n);if(!e||e[2].length>Ja*1.4)throw new Error("This card\u2019s link is incomplete.");let t;try{t=Uint8Array.from(atob(e[2].replaceAll("-","+").replaceAll("_","/")),i=>i.charCodeAt(0))}catch{throw new Error("This card\u2019s link is incomplete.")}if(e[1]==="z"){if(!globalThis.DecompressionStream)throw new Error("Try opening this card in a newer browser.");t=await Wf(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate")))}if(t.byteLength>Ja)throw new Error("This card\u2019s link is too large.");try{return Ka(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t)))}catch(i){throw new Error(i instanceof SyntaxError?"This card\u2019s link is incomplete.":i.message)}}var Ye=n=>document.getElementById(n),gn=null,vt=null,Ii=null,La=!1,Ia="loading",Jd=!1,qc=!1,ss=window.PETAL_GIFT,Kd=!ss&&new URLSearchParams(location.search).has("preview"),qr=null,Yc=null;Ye("edit-card").hidden=!Kd;var Yt=null,Da=!1;async function $y(n){try{if(n&&!Yt){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("Sound unavailable");let t=new e,i=t.createGain();i.gain.value=.45,i.connect(t.destination),Yt={context:t,gain:i,voices:new Set}}if(n)await Yt.context.resume(),Yt.gain.gain.setTargetAtTime(.45,Yt.context.currentTime,.02);else if(Yt){Yt.gain.gain.setTargetAtTime(0,Yt.context.currentTime,.015);for(let e of Yt.voices)try{e.stop()}catch{}Yt.voices.clear()}Da=n,Ye("sound").setAttribute("aria-pressed",String(n)),Ye("sound").querySelector("span").textContent=n?"Sound on":"Sound off",Ye("sound").setAttribute("aria-label",n?"Mute sound":"Turn on sound")}catch{Ye("sound").querySelector("span").textContent="Sound unavailable",Ye("sound").disabled=!0}}function Zy(){if(!Da||!Yt||document.hidden)return;let{context:n,gain:e,voices:t}=Yt;[523.25,659.25,783.99,1046.5].forEach((i,s)=>{let r=n.createOscillator(),a=n.createGain(),o=n.currentTime+s*.14;r.type="sine",r.frequency.value=i,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(s===3?.022:.043,o+.016),a.gain.exponentialRampToValueAtTime(1e-4,o+1.7),r.connect(a),a.connect(e),r.start(o),r.stop(o+1.8),t.add(r),r.onended=()=>{t.delete(r),r.disconnect(),a.disconnect()}})}Ye("sound").addEventListener("click",()=>$y(!Da));document.addEventListener("visibilitychange",()=>{document.hidden&&Yt?Yt.gain.gain.setTargetAtTime(0,Yt.context.currentTime,.03):Da&&Yt&&Yt.gain.gain.setTargetAtTime(.45,Yt.context.currentTime,.03)});function $c(){Ye("personal-note").hidden=!1,requestAnimationFrame(()=>{document.body.dataset.note="true"})}function Jy(n){Ia=n,document.body.dataset.phase=n,Ye("open-card").disabled=!La||n!=="waiting",Ye("skip").hidden=!["arrival","opening"].includes(n),(n==="arrival"||n==="waiting")&&(delete document.body.dataset.note,Ye("personal-note").hidden=!0,Ye("gift-status").textContent=n==="arrival"?"Card arriving.":"Card ready to open.",n==="waiting"&&La&&qc&&(qc=!1,requestAnimationFrame(()=>Ye("open-card").focus({preventScroll:!0})))),n==="opening"&&(Zy(),Ye("gift-status").textContent="Card opening."),n==="open"&&($c(),Ye("gift-status").textContent=vt.message.trim()?"Card open. Flowers and note.":"Card open. Flowers.")}function er(n,e=!1){if(clearTimeout(Yc),Ii?.terminate(),Ii=null,qr&&URL.revokeObjectURL(qr),gn?.stop(),Ia="fallback",Ye("open-card").hidden=!0,Ye("skip").hidden=!0,e||!vt){document.body.dataset.phase="error",Ye("gift-error").hidden=!1,Ye("gift-error-text").textContent=/newer browser|too large/.test(n.message)?n.message:ss?"This gift file is incomplete. Ask the sender for another copy.":"This link is incomplete. Ask the sender for the full link.";return}document.body.dataset.phase="fallback",$c(),Ye("keep").hidden=!0,Ye("gift-status").textContent="The 3D view could not load. Your note is available.",Ye("keep-status").textContent=vt.message.trim()?"The flowers couldn\u2019t load. Your message is still here.":"The flowers couldn\u2019t load in this browser. Retry or try another browser.",Ye("retry-gift").hidden=!1}Ye("retry-gift").addEventListener("click",()=>location.reload());Ye("open-card").addEventListener("click",()=>gn?.open());Ye("open-card").addEventListener("focus",()=>gn?.peek(Ye("open-card").matches(":focus-visible")));Ye("open-card").addEventListener("blur",()=>gn?.peek(!1));Ye("skip").addEventListener("click",()=>{gn&&La?gn.open(!0):Jd=!0});Ye("replay").addEventListener("click",n=>{Ye("keep-status").textContent="",qc=n.detail===0,gn?.replay()});function jd(n,e,t){let i=[],s="";for(let r of e.split(`
`)){for(let a of r.split(/\s+/))if(n.measureText(a).width>t){s&&(i.push(s),s="");for(let o of a)n.measureText(s+o).width>t?(i.push(s),s=o):s+=o}else n.measureText(s?s+" "+a:a).width>t?(i.push(s),s=a):s=s?s+" "+a:a;i.push(s),s=""}return i}Ye("keep").addEventListener("click",async()=>{if(!(!gn||Ia!=="open")){Ye("keep").disabled=!0;try{let n=new Image;n.src=gn.capture(),await n.decode();let e=document.createElement("canvas");e.width=1080,e.height=1600;let t=e.getContext("2d"),i=t.createRadialGradient(540,610,70,540,690,1e3);i.addColorStop(0,"#251825"),i.addColorStop(1,"#09080f"),t.fillStyle=i,t.fillRect(0,0,1080,1600);let s=n.width<n.height,r=s?n.width:Math.min(n.width,n.height*.96),a=s?Math.min(n.height*.76,n.width*1.5):n.height,o=(n.width-r)/2,l=s?n.height*.13:0,c=Math.min(1080/r,1020/a);t.drawImage(n,o,l,r,a,(1080-r*c)/2,145+(1020-a*c)/2,r*c,a*c),t.textAlign="center",t.fillStyle="#d9b990",t.font="22px Figtree, sans-serif",vt.to&&Ky(t,`FOR ${vt.to.toUpperCase()}`);let h=40,u;do{if(t.font=`500 ${h}px "Cormorant Garamond", Georgia, serif`,u=jd(t,vt.message,880),u.length*h*1.3<=235)break;h-=2}while(h>20);t.fillStyle="#f4e6de";let d=h*1.3,p=1220+Math.max(0,(235-u.length*d)/2);u.forEach((m,_)=>t.fillText(m,540,p+_*d)),t.font='italic 30px "Cormorant Garamond", Georgia, serif',t.fillStyle="#d9b2bb",t.fillText(vt.from?`\u2014 ${vt.from}`:"",540,1510,920),t.font="15px Figtree, sans-serif",t.fillStyle="#8c7b8e",t.fillText("Petal",540,1560);let g=await new Promise(m=>e.toBlob(m,"image/png"));if(!g)throw new Error("Image unavailable");let x=URL.createObjectURL(g),f=document.createElement("a");f.href=x,f.download="petal-keepsake.png",document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(x),1e3),Ye("keep-status").textContent="Image saved."}catch{Ye("keep-status").textContent="The image couldn\u2019t be saved. Try again."}finally{Ye("keep").disabled=!1}}});function Ky(n,e){jd(n,e,900).slice(0,2).forEach((t,i)=>n.fillText(t,540,85+i*28))}async function jy(){try{vt=ss?.packet?await ja(ss.packet):location.hash?await ja(location.hash):Ka({v:1,flowers:ah(),loose:!0,rounded:!0,to:"",from:"",message:""})}catch(n){er(n,!0);return}document.body.dataset.hasMessage=String(vt.message.trim().length>0),Ye("gift-note").textContent=vt.message,Ye("gift-signature").textContent=vt.from?`\u2014 ${vt.from}`:"",Ye("note-heading").textContent=vt.to?`FOR ${vt.to.toUpperCase()}`:"Note",Ye("note-heading").classList.toggle("sr",!vt.to),document.title=vt.to?`For ${vt.to} \xB7 Petal`:"A card for you \xB7 Petal";try{let{createGiftScene:n}=await Promise.resolve().then(()=>(Zd(),$d));await document.fonts.ready,gn=n(Ye("gift-stage"),vt,{control:Ye("open-card"),onPhase:Jy,onNote:$c,onReady:()=>{La=!0,Ye("open-card").disabled=Ia!=="waiting",Jd&&gn.open(!0)}});let e=ss?.poses;if(!e&&Kd)try{let t=JSON.parse(sessionStorage.getItem("petal:export"))?.poses;Array.isArray(t?.at)&&t.at.length===vt.flowers.length&&vt.flowers.every(i=>t.at.some(([s])=>s===i.id))&&(e=t)}catch{}if(e){gn.attachBouquet(vt.flowers,{...e,at:new Map(e.at)});return}Ii=ss?new Worker(qr=URL.createObjectURL(new Blob([ss.worker],{type:"text/javascript"}))):new Worker(new URL("./gift-worker.js",document.baseURI),{type:"module"}),Yc=setTimeout(()=>er(new Error("The bouquet took too long to load.")),6e4),Ii.onmessage=({data:t})=>{if(clearTimeout(Yc),Ii.terminate(),Ii=null,qr&&URL.revokeObjectURL(qr),t.error){er(new Error(t.error));return}try{gn.attachBouquet(vt.flowers,t.result)}catch(i){er(i)}},Ii.onerror=()=>er(new Error("The flowers could not be prepared.")),Ii.postMessage({flowers:vt.flowers,loose:vt.loose,rounded:vt.rounded})}catch(n){er(n)}}jy();})();
