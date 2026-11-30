(()=>{var af=Object.defineProperty;var Kt=(n,e)=>()=>(n&&(e=n(n=0)),e);var lf=(n,e)=>{for(var t in e)af(n,t,{get:e[t],enumerable:!0})};function nr(n,e,t,i){let s=qt(e,n),r=qt(i,t),a=qt(n,t),o=er(s,s),l=er(r,r),c=er(r,a),h=0,u=0;if(o>1e-12||l>1e-12)if(o<=1e-12)u=tr(c/l);else{let d=er(s,a);if(l<=1e-12)h=tr(-d/o);else{let p=er(s,r),g=o*l-p*p;h=g>1e-12?tr((p*c-d*l)/g):0,u=(p*h+c)/l,u<0?(u=0,h=tr(-d/o)):u>1&&(u=1,h=tr((p-d)/o))}}return[De(n,ye(s,h)),De(t,ye(r,u))]}function Kr(n,e=""){let t=n.flatMap(s=>[s.a,s.b]),i=ye(t.reduce(De,[0,0,0]),1/t.length);return{label:e,shapes:n,c:i,r:Math.max(...n.map(s=>Math.max(fi(qt(s.a,i)),fi(qt(s.b,i)))+s.r))}}function ir(n,e,t=0){if(fi(qt(n.c,e.c))>n.r+e.r+t)return-1/0;let i=(a,o)=>a.shapes.filter(l=>fi(qt(l.a,o.c))<=l.r+o.r+t+fi(qt(l.b,l.a))).map(l=>[l,l.r+fi(qt(l.b,l.a))]),s=i(e,n),r=-1/0;for(let[a,o]of i(n,e))for(let[l,c]of s)fi(qt(a.a,l.a))<=o+c+t&&(r=Math.max(r,cf(a,l,t)));return r}var De,qt,ye,er,tr,fi,je,Jr,Jc,cf,Ba=Kt(()=>{De=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],qt=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],ye=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],er=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],tr=n=>Math.max(0,Math.min(1,n)),fi=n=>Math.hypot(n[0],n[1],n[2]),je=(n,e,t)=>({a:n,b:e,r:t}),Jr=(n,e)=>({a:n,b:n,r:e});Jc=(n,e,t,i)=>{let[s,r]=nr(n,e,t,i);return fi(qt(s,r))},cf=(n,e,t=0)=>n.r+e.r+t-Jc(n.a,n.b,e.a,e.b)});function Ya(n){let e=n-we.first,t=Math.ceil(e/120),i=Math.ceil(e/t/15)*15;return[we.first,...Array.from({length:t},(s,r)=>r<t-1?i:e-i*(t-1))]}function is(n,e=we.headAngle){let t=e*Math.PI/180,i=pi(e).x,s=n[0]+i,r=n[2]-we.mouthZ;return[-Math.cos(t)*s+Math.sin(t)*r,-n[1],Math.sin(t)*s+Math.cos(t)*r]}function xf(n=12,{classic:e=!0}={}){let t=n===30&&!e,i=[40,55,65,45,60,55,40,65,50,60,45,55,...n>=18?[40,45,40,45,40,40]:[],...n>=24?[45,50,40,50,45,40]:[],...n===30?[40,45,50,40,45,50]:[]],s=qf(`${i.length} pink roses`),r={},a=[...i.keys()].sort((o,l)=>i[l]-i[o]||o-l);return s.map((o,l)=>{let c=t?a.indexOf(l)<12?"open":a.indexOf(l)<24?"half":"bud":i[l]>=60?"open":i[l]>=50?"half":"bud";return r[c]=(r[c]??-1)+1,{...o,mm:t&&c==="half"?Math.max(45,i[l]):i[l],width:t&&i[l]<=45?1.25:i[l]<=45?.75:1,stage:c,form:r[c]%qa.length,color:t?gf[l]:["blush","pink","berry","pink"][l%4]}})}function ah(n,e=0,t=!1){let i=new Set([0,n]);t&&i.add(1),e&&(i.add(1),i.add(2)),no(n,t)>1&&i.add(2);let s=[...i].sort((a,o)=>a-o),r=[];for(let a=0;a+1<s.length;a++){let o=s[a+1]-s[a],l=Math.ceil(o/4);for(let c=0,h=s[a];c<l;c++){let u=Math.floor(o/l)+(c<o%l?1:0);r.push({start:h,units:u,bent:!!e&&h===1}),h+=u}}return r}function Mf(n,e,t){let i=rt.segment,s=pt(e),r=(n-2)*i+(no(n,t)>1?ht:0),a=0,o=rt.boss+i+(t?ht:0)+10;return e?(a=20/s*(1-Math.cos(s)),o+=20/s*Math.sin(s)):o+=20,{x:a+Math.sin(s)*r,z:o+Math.cos(s)*r}}function lh(n,e,t=rt.maxLean){let i=e===1?0:Qc*Math.sqrt((n+.5)/e),s=Math.atan(i*Math.tan(pt(t))/Qc),r=s*180/Math.PI,a=n*137.508%360,o=pt(a);return{i:n,lean:r,azimuth:a,a:o,dir:{x:Math.sin(s)*Math.cos(o),y:Math.sin(s)*Math.sin(o),z:Math.cos(s)},socket:{x:i*Math.cos(o),y:i*Math.sin(o),z:rt.soil},side:{x:Math.cos(s)*Math.cos(o),y:Math.cos(s)*Math.sin(o),z:-Math.sin(s)}}}function ch(n,e,t,i){let s=pt(n.lean+t),r=a=>n.socket[a]+n.side[a]*e.x+n.dir[a]*e.z;return{x:r("x"),y:r("y"),z:r("z"),socket:n.socket,dir:n.dir,out:n.side,lean:n.lean,bend:t,azimuth:n.azimuth,peg:n.i,head:{x:Math.sin(s)*Math.cos(n.a),y:Math.sin(s)*Math.sin(n.a),z:Math.cos(s)},...i}}function eh(n,e,t,i,s,r){let a=lh(e,t,r),o=vf(a.lean,i);return ch(a,Mf(i,o,n),o,{segments:i,ring:s})}function th(n,e,t,i,s){let r=lh(n,e,s),a=Sf(r.lean),o=bf(t),l=pt(a),c=a?{x:o/l*(1-Math.cos(l)),z:$n.foot+o/l*Math.sin(l)}:{x:0,z:$n.foot+o};return ch(r,c,a,{len:o,segments:0,thin:!0,ring:i})}function hh(n){let e=Ef(n);return sr.has(e)||(sr.size>16&&sr.clear(),sr.set(e,wf(n))),sr.get(e)}function wf(n){let e=null;for(let t of[25,30,35,40]){let i=Tf(n,t),s=Af(n,i).length;if((!e||s<e.n)&&(e={a:i,n:s}),!s)break}return e.a}function Tf(n,e,t=!1){let i=n.length,s=new Map,r=[];if(!i)return{at:s,fillers:r};let a=Math.min(40-i,Math.round(.8*i)),o=i+a,l=new Set(Array.from({length:a},(D,F)=>Math.floor((F+.5)*o/a))),c=Array.from({length:o},(D,F)=>F).filter(D=>!l.has(D)),h=Math.max(1,Math.round(.25*i)),u=Math.round(.4*i),d=n.filter(D=>D.species==="lavender"),p=n.filter(D=>D.species!=="lavender").sort((D,F)=>D.mm-F.mm||D.id-F.id),g=[...d,...p].slice(0,h),x=[...p.filter(D=>!g.includes(D)),...d.filter(D=>!g.includes(D))],f=p.filter(D=>!g.includes(D)).slice(-u),m=D=>D*137.508%360,_=(D,F)=>{let U=Math.abs(m(D)-m(F))%360;return Math.min(U,360-U)},y=(D,F,U)=>{let X=[...U],Z=new Map;return[...D].sort((ee,H)=>ee.species.localeCompare(H.species)||ee.id-H.id).map(ee=>{let H=`${ee.species}|${ee.color}`,q=Z.get(H)||[],he=ge=>q.length?Math.min(...q.map(Ue=>_(ge,Ue))):-ge,be=X.reduce((ge,Ue)=>he(Ue)>he(ge)?Ue:ge);return X.splice(X.indexOf(be),1),Z.set(H,[...q,be]),[ee,F,be]})},v=x.filter(D=>!f.includes(D)),R=[...y(g,"top",c.slice(0,h)),...y(f,"focal",c.slice(h,h+f.length)),...y(v,"collar",c.slice(h+f.length))],T=(D,F,U,X)=>D.species==="lavender"?th(U,o,X,F,e):eh(Yt[D.species].leaves,U,o,X,F,e),A=Kc-rt.rim,O=R.map(([D,F,U],X)=>{let Z=rt.rim+_f[F]*A-(D.species==="lavender"?0:.3*D.mm)+jr[X%jr.length],ee=2;for(let H=3;H<=8;H++)Math.abs(T(D,F,U,H).z-Z)<Math.abs(T(D,F,U,ee).z-Z)&&(ee=H);return{f:D,ring:F,i:U,want:Z,k:ee}}),M=new Map,S=(D,F)=>{let U=`${D.f.id}|${D.i}|${F}`;if(!M.has(U)){let X=T(D.f,D.ring,D.i,F);M.set(U,{p:X,B:Di(D.f,X,!1)})}return M.get(U)},N=new Map,$=(D,F,U)=>{let X=`${D.f.id}|${D.i}|${F}`,Z=`${U.f.id}|${U.i}|${U.k}`,ee=D.f.id<U.f.id?`${X}|${Z}`:`${Z}|${X}`;return N.has(ee)||N.set(ee,Math.max(0,ir(S(D,F).B,S(U,U.k).B,Ui))),N.get(ee)},J=(D,F)=>O.reduce((U,X)=>X===D?U:U+$(D,F,X),Math.max(0,ar(S(D,F).B))),L=(D,F)=>1e3*J(D,F)+((S(D,F).p.z-D.want)/25)**2+.15*F;for(let D of n)D.species!=="lavender"&&$a(D);let k=t?1/0:Date.now()+1500;for(let D=0;D<80&&Date.now()<k;D++){let F=null,U=1e-6;for(let X of O.filter(Z=>J(Z,Z.k)>0)){let Z=L(X,X.k);for(let ee of[-2,-1,1,2]){let H=X.k+ee;H>=2&&H<=8&&Z-L(X,H)>U&&(U=Z-L(X,H),F=[X,H])}}if(!F)break;F[0].k=F[1]}let V=O.map(D=>(s.set(D.f.id,{...S(D,D.k).p}),Di(D.f,s.get(D.f.id))));if(O.forEach((D,F)=>{let U=s.get(D.f.id),X=no(U.segments,!!Yt[D.f.species].leaves);for(let Z=0;Z<X;Z++){let ee=null;for(let H of[0,30,-30,60,-60,90,-90,120,-120,150,-150,180]){U.leafTurn=Z?[U.leafTurn[0],H]:[H,0];let q=Kr(to(U,!0,D.f.species).leaves),he=Math.max(ar(q),...V.map((be,ge)=>ge===F?-1/0:ir(q,be,Ui)));if((!ee||he<ee.worst)&&(ee={worst:he,turn:[...U.leafTurn]}),he<=0)break}U.leafTurn=ee.turn,V[F]=Di(D.f,U)}}),t)return{at:s,fillers:r};for(let[D,F]of[...l].entries()){let U=F<o/2?"sprig":"foliage",X=U==="sprig"?0:lr.foliage.reach,Z=rt.rim+(U==="sprig"?.65:.2)*A-X+jr[D%jr.length],ee=q=>U==="sprig"?th(F,o,q,"filler",e):eh(!1,F,o,q,"filler",e),H=[2,3,4,5,6,7].map(ee).filter(q=>q.z<=Kc-X).sort((q,he)=>Math.abs(q.z-Z)-Math.abs(he.z-Z)).map(q=>({p:q,B:Di({kind:U},q)})).find(({B:q})=>ar(q)<=0&&V.every(he=>ir(q,he,Ui)<=0));H&&(V.push(H.B),r.push({...H.p,kind:U}))}return{at:s,fillers:r}}function Af(n,{at:e,fillers:t}){let i=[],s=[...n.map(r=>Di(r,e.get(r.id))),...t.map(r=>Di(r,r))];return s.forEach((r,a)=>{ar(r)>0&&i.push({a:r.label,b:"bucket",depth:ar(r)});for(let o of s.slice(a+1)){let l=ir(r,o,Ui);l>0&&i.push({a:r.label,b:o.label,depth:l})}}),i.sort((r,a)=>a.depth-r.depth)}function $a(n){let e=JSON.stringify([n.species,n.width,n.mm,n.stage,n.form||0]);if(rr.has(e))return rr.get(e);let t=Pf(n);return rr.size>96&&rr.clear(),rr.set(e,t),t}function Pf(n){let e=[];for(let t of ro(n)){if(t.piece==="center"){e.push(Jr([0,0,t.z+4.5],9));continue}if(!t.tiers)continue;let i=t.scale;t.core&&e.push(...If(t.core,i,t.z)),t.tiers.some(s=>!s.flat)&&e.push(je([0,0,t.z],[0,0,t.z+10*i],6*i));for(let s of t.tiers)for(let r=0;r<s.n;r++)e.push(...Nf(s,pt(r*360/s.n+s.phase),i,t.z))}return e}function If(n,e,t){let i=n.at(-1)[1]*e,s=[[0,0],...n.map(([x,f])=>[x*e,f*e]),[0,i]],r=s.slice(1).map((x,f)=>[s[f],x]),a=([x,f],[[m,_],[y,v]])=>{let R=y-m,T=v-_,A=Math.max(0,Math.min(1,((x-m)*R+(f-_)*T)/(R*R+T*T||1)));return Math.hypot(x-m-A*R,f-_-A*T)},o={c:0,r:0};for(let x=0;x<=i;x+=.25){let f=Math.min(...r.map(m=>a([0,x],m)));f>o.r&&(o={c:x,r:f})}let l=[[6*e,0],...s.slice(1,-1).map(([x,f])=>[Math.max(0,x-Lf*e),f])],c=Array.from({length:ns},(x,f)=>{let m=2*Math.PI*f/ns,_=([y,v])=>[y*Math.cos(m),y*Math.sin(m),t+v];return l.slice(1).map((y,v)=>({a:_(l[v]),b:_(y),r:0,k:f}))}),h=(x,f)=>{if(Math.hypot(x[0],x[1],x[2]-t-o.c)<=o.r||Math.hypot(x[0],x[1])<=6*e&&x[2]-t<=10*e)return;let m=Math.round(f*ns/(2*Math.PI)),_=null,y=1/0;for(let v of[-1,0,1])for(let R of c[((m+v)%ns+ns)%ns]){let[,T]=nr(x,x,R.a,R.b),A=Math.hypot(...qt(x,T));A<y&&(y=A,_=R)}_.r=Math.max(_.r,y)},u=[];for(let[[x,f],[m,_]]of r){let y=Math.max(1,Math.ceil(Math.hypot(m-x,_-f)/Ha));for(let v=0;v<=y;v++)u.push([x+(m-x)*v/y,f+(_-f)*v/y])}let d=Math.max(...s.map(x=>x[0])),p=Math.ceil(2*Math.PI*d/Ha);for(let x=0;x<p;x++){let f=2*Math.PI*x/p;for(let[m,_]of u)h([m*Math.cos(f),m*Math.sin(f),t+_],f)}let g=Ha*Math.SQRT1_2+uh;return[Jr([0,0,t+o.c],o.r),...c.flat().filter(x=>x.r>0).map(x=>({...je(x.a,x.b,x.r+g),core:!0}))]}function Df(n,e,t,i,s){let[r,a,o]=ss(n,e,t);return s!==void 0?[r,a,i?s:s+n.thick+n.cup*t*t*ss(n,e,1)[1]]:[r,a,i?o-n.thick*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)*Math.sqrt(1+(2*n.cup*t)**2):o]}function Nf(n,e,t,i){let s=Math.cos(pt(n.tilt)),r=Math.sin(pt(n.tilt)),a=Math.cos(e),o=Math.sin(e),l=n.flat?-n.h:void 0,c=([f,m,_])=>{let y=f*s-_*r+n.r,v=f*r+_*s+n.h;return[t*(y*a-m*o),t*(y*o+m*a),t*v+i]},h=(f,m,_)=>c(Df(n.petal,f,m,_,l)),u=(f,m)=>ye(De(h(f,m,!1),h(f,m,!0)),.5),d=Math.max(2,Math.ceil(t*n.petal.len/Uf)),p=Array.from({length:d},(f,m)=>{let _=(m+.5)/d,y=Math.min(4,Math.max(1,Math.ceil(Math.sqrt(t*n.petal.cup*ss(n.petal,_,1)[1]/.75)))),v=Array.from({length:y+1},(R,T)=>u(_,-1+2*T/y));return v.slice(1).map((R,T)=>({a:v[T],b:R,r:0}))}).flat(),g=[!1,!0].map(f=>Array.from({length:Va+1},(m,_)=>Array.from({length:Ga+1},(y,v)=>h(_/Va,v/Ga*2-1,f)))),x=(f,m)=>{let[,_]=nr(f,f,m.a,m.b);return Math.hypot(...qt(f,_))};for(let f=0;f<Va;f++)for(let m=0;m<Ga;m++){let _=[0,1].flatMap(R=>[g[R][f][m],g[R][f+1][m],g[R][f][m+1],g[R][f+1][m+1]]),y=ye(_.reduce((R,T)=>De(R,T),[0,0,0]),1/8),v=p.reduce((R,T)=>x(y,T)<x(y,R)?T:R);v.r=Math.max(v.r,..._.map(R=>x(R,v)))}return p.filter(f=>f.r>0).map(f=>je(f.a,f.b,f.r+uh))}function Ja(n){let e=Bn(n.out),t=Bn(n.dir),i=eo(t,e),s=Bn(n.socket),r=pt(n.kink||0),a=(n.bendAt??we.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?ht:0)+ct.straight;return(n.kink||0)>30?(o,l,c)=>{let h=s,u=t,d=e,p=0,g=f=>{h=De(h,ye(u,f)),p+=f},x=(n.bendAt??we.first)+(n.domeRoute&&n.collarLeafZ<=n.bendAt?ht:0);if(c<=x)return De(De(De(s,ye(e,o)),ye(i,l)),ye(t,c));g(x);for(let f of Za(n.kink)){if(c<=p+ct.straight)return De(De(De(h,ye(d,o)),ye(i,l)),ye(u,c-p));g(ct.straight);let m=ct.arc/pt(f),_=Math.min(ct.arc,c-p)/m;h=De(De(h,ye(u,m*Math.sin(_))),ye(d,m*(1-Math.cos(_))));let y=De(ye(u,Math.cos(_)),ye(d,Math.sin(_)));if(d=qt(ye(d,Math.cos(_)),ye(u,Math.sin(_))),u=y,c<=p+ct.arc)return De(De(h,ye(d,o)),ye(i,l));p+=ct.arc}return De(De(De(h,ye(d,o)),ye(i,l)),ye(u,c-p))}:(o,l,c)=>{if(!r||c<=a)return De(De(De(s,ye(e,o)),ye(i,l)),ye(t,c));let h=ct.arc/r,u=Math.min(c-a,ct.arc)/h,d=Math.max(0,c-a-ct.arc),p=De(ye(t,Math.cos(u)),ye(e,Math.sin(u))),g=qt(ye(e,Math.cos(u)),ye(t,Math.sin(u))),x=De(De(s,ye(t,a+h*Math.sin(u))),ye(e,h*(1-Math.cos(u))));return De(De(De(x,ye(g,o)),ye(i,l)),ye(p,d))}}function Wa(n){if(n<1e-6)return[];let e=[],t=Number(n.toFixed(3));for(;t>120+1e-6;){let i=Math.ceil(t/120),s=Math.min(120,t-30*(i-1));e.push(Number(s.toFixed(3))),t=Number((t-s).toFixed(3))}if(t<30-1e-6)throw new RangeError("stem run is too short for its socket");return e.push(Number(t.toFixed(3))),e}function so(n){let e=(h,u)=>u>1e-6&&u<h-1e-6?[...Wa(u),...Wa(h-u)]:Wa(h),t=n.kink?n.bendAt:n.length,i=n.collarLeaf===void 0?-1:n.collarLeafZ,s=n.domeRoute?e(t,i<=t?i:-1):Ya(n.length),r=n.domeRoute&&n.kink?e(n.length-n.bendAt,i-n.bendAt-io(n.kink)):[],a=[],o=0,l=h=>{let u={piece:"stem",length:h,start:o,end:o+h};a.push(u),o+=h,Math.abs(o-(n.collarLeafZ??-1))<1e-6&&(a.push({piece:"leaf",start:o,end:o+ht}),o+=ht)},c=()=>{for(let h of Za(n.kink))a.push({piece:"bend",angle:h,start:o,end:o+30}),o+=30;Math.abs(o-(n.collarLeafZ??-1))<1e-6&&(a.push({piece:"leaf",start:o,end:o+ht}),o+=ht)};return n.domeRoute?(s.forEach(l),n.kink&&c(),r.forEach(l)):s.forEach((h,u)=>{l(h),u===0&&n.kink&&c()}),a}function Ff(n,e){let t=Ja(n),i=[],s=[],r=we.collarD/2,a=(h,u,d)=>je(t(0,0,h),t(0,0,u),d),o=(h,u)=>a(h-u*.5,h-u*2.5,3);for(let h of so(n)){if(h.piece==="stem"&&i.push(a(h.start+4,h.end,we.shaftD/2),a(h.start+4,h.start+we.socketH,r),o(h.start+we.socketH+we.shoulder,1),a(h.end-we.topH,h.end,r),o(h.end-we.topH-we.shoulder,-1)),h.piece==="bend"){i.push(a(h.start,h.start+ct.straight,r));let u=ct.arc/pt(h.angle)*(1-Math.cos(pt(h.angle)/8));for(let d=0;d<4;d++)i.push(a(h.start+ct.straight+ct.arc*d/4,h.start+ct.straight+ct.arc*(d+1)/4,r+u))}if(h.piece==="leaf"&&e){let u=pt(n.collarLeaf),d=p=>t(p*Math.cos(u),p*Math.sin(u),h.start+ht/2);for(let p=0;p<32;p++){let g=pt(p*360/32);s.push(je(t(0,0,h.start+ht/2),t(4.5*Math.cos(g),4.5*Math.sin(g),h.start+ht/2),1.6))}s.push(je(d(6),d(42),6.5)),i.push(...s)}}let l=n.length+io(n.kink)+(n.collarLeaf===void 0?0:ht);if(n.bend){let h=pi(n.bend).x;for(let u=0;u<=4;u++){let d=-h*(1-u/4),p=we.inputTop+(we.printTop-we.inputTop)*u/4,g=is([d,0,0],n.bend),x=is([d,0,p],n.bend);i.push(je(t(g[0],g[1],l+g[2]),t(x[0],x[1],l+x[2]),r+.5))}}let c=n.bend?pi(n.bend):{x:0,z:0};return{shapes:i,leaves:s,end:t(c.x,0,l+c.z)}}function to(n,e,t,i=!0){if(n.domeRoute&&n.slim&&!n.thin)return Ff(n,i);let s=Bn(n.out),r=Bn(n.dir),a=eo(r,s),o=Bn(n.socket),l=[],c=(A,O,M)=>De(De(De(o,ye(s,A)),ye(a,O)),ye(r,M)),h=pt(n.bend);if(n.loose&&!n.thin){if(!n.slim)return{shapes:[je(c(0,0,4),c(0,0,n.length-4),4)],leaves:[],end:c(0,0,n.length)};let A=n.collarLeaf===void 0?0:ht,O=[],M=io(n.kink),S=Ja(n);if(M?l.push(je(c(0,0,4),c(0,0,we.first),we.shaftD/2),je(S(0,0,we.first+M),S(0,0,n.length+M+A),we.shaftD/2)):l.push(je(c(0,0,4),c(0,0,n.length+A),we.shaftD/2)),A&&i){let D=pt(n.collarLeaf),F=U=>S(U*Math.cos(D),U*Math.sin(D),(n.collarLeafZ??we.first)+ht/2);for(let U=0;U<32;U++){let X=pt(U*360/32);O.push(je(S(0,0,n.collarLeafZ+ht/2),S(4.5*Math.cos(X),4.5*Math.sin(X),n.collarLeafZ+ht/2),1.6))}O.push(je(F(6),F(42),6.5)),l.push(...O)}let N=we.collarD/2,$=(D,F)=>je(c(0,0,D-F*.5),c(0,0,D-F*2.5),3),J=Ya(n.length);l.push(je(c(0,0,N),c(0,0,we.socketH),N),$(we.socketH+we.shoulder,1));let L=(D,F)=>je(S(0,0,D-F*.5),S(0,0,D-F*2.5),3),k=0;if(J.forEach((D,F)=>{let U=k+D,X=M&&F===0,Z=U+(U===n.collarLeafZ?A:0)+(X?M:0);if(l.push((k?L:$)(U-we.topH-we.shoulder,-1)),X){l.push(je(c(0,0,U-we.topH),c(0,0,U+ct.straight),N));for(let ee=0;ee<4;ee++)l.push(je(S(0,0,U+ct.straight+ct.arc*ee/4),S(0,0,U+ct.straight+ct.arc*(ee+1)/4),N+ct.arc/pt(n.kink)*(1-Math.cos(pt(n.kink)/8))));l.push(je(S(0,0,Z),S(0,0,Z+we.socketH),N),L(Z+we.socketH+we.shoulder,1))}else F<J.length-1?l.push(je(S(0,0,U-we.topH),S(0,0,Z+we.socketH),N),L(Z+we.socketH+we.shoulder,1)):l.push(je(S(0,0,U-we.topH),S(0,0,U),N));k=Z}),n.bend){let D=pi(n.bend).x;for(let F=0;F<=4;F++){let U=-D*(1-F/4),X=we.inputTop+(we.printTop-we.inputTop)*F/4,Z=is([U,0,0],n.bend),ee=is([U,0,X],n.bend);l.push(je(S(Z[0],Z[1],n.length+M+A+Z[2]),S(ee[0],ee[1],n.length+M+A+ee[2]),we.collarD/2+.5))}}let V=n.bend?pi(n.bend):{x:0,z:0};return{shapes:l,leaves:O,end:S(V.x,0,n.length+M+A+V.z)}}if(n.thin){let A=h?n.len/h:0,O=J=>h*J/n.len,M=n.loose?0:$n.foot,S=J=>h?c(A-A*Math.cos(O(J)),0,M+A*Math.sin(O(J))):c(0,0,M+J),N=J=>De(ye(s,Math.sin(O(J))),ye(r,Math.cos(O(J)))),$=J=>De(ye(s,Math.cos(O(J))),ye(r,-Math.sin(O(J))));n.loose||l.push(je(c(0,0,0),c(0,0,$n.foot),5));for(let J=0;J<6;J++)l.push(je(S(n.len*J/6),S(n.len*(J+1)/6),2.3));if(t==="lavender"){let J=Math.min(70,n.len-25);l.push(je(S(n.len-J),S(n.len-J/2),5.6),je(S(n.len-J/2),S(n.len),5.6))}else{let J=N(n.len),L=$(n.len),k=De(S(n.len),ye(J,St.hubH-St.socket));l.push(je(De(S(n.len),ye(J,3-St.socket)),De(k,ye(J,-3)),St.hubD/2+.6));for(let V=0;V<St.fins;V++){let D=2*Math.PI*V/St.fins,F=De(ye(L,Math.cos(D)),ye(eo(J,L),Math.sin(D))),U=De(k,ye(F,St.root));for(let[X,Z]of St.twigs){let ee=pt(X),H=De(U,ye(De(ye(J,Math.cos(ee)),ye(F,Math.sin(ee))),Z));l.push(je(U,H,1.6),Jr(H,5.8))}}}return{shapes:l,end:S(n.len)}}let u=rt.stemD/2,d=rt.segment,p=(A,O,M)=>{let S=pt((n.leafTurn||[0,0])[A]);return De(ye(O,Math.cos(S)),ye(M,Math.sin(S)))},g=[],x=(A,O)=>{let M=je(De(A,ye(O,6)),De(A,ye(O,42)),6.5);g.push(M),i&&l.push(M)},f=rt.boss+d;l.push(je(c(0,0,0),c(0,0,f),u)),e&&(x(c(0,0,f+1),p(0,s,a)),f+=ht),l.push(je(c(0,0,f),c(0,0,f+10),u));let m=h?20/h:0,_=A=>h?c(m-m*Math.cos(h*A/3),0,f+10+m*Math.sin(h*A/3)):c(0,0,f+10+20*A/3);for(let A=0;A<3;A++)l.push(je(_(A),_(A+1),u));let y=De(ye(s,Math.sin(h)),ye(r,Math.cos(h))),v=_(3),R=De(ye(s,Math.cos(h)),ye(r,-Math.sin(h)));no(n.segments,e)>1&&(x(De(v,ye(y,1)),p(1,a,ye(R,-1))),v=De(v,ye(y,ht)));let T=(n.segments-2)*d;return T&&l.push(je(v,De(v,ye(y,T)),u)),{shapes:l,leaves:g,end:De(v,ye(y,T))}}function nh(n,e){let t=Bn(n.out),i=Bn(n.dir),s=pt(n.bend+(n.kink||0)),r=Bn(n),a=De(ye(t,Math.cos(s)),ye(i,-Math.sin(s))),o=eo(i,t),l=Bn(n.head),c=h=>De(De(De(r,ye(a,h[0])),ye(o,h[1])),ye(l,h[2]));return e.map(h=>je(c(h.a),c(h.b),h.r))}function Di(n,e,t=!0){if(n.kind){let{shapes:s}=to(e,!1,n.kind);return Kr(n.kind==="sprig"?s:[...s,...nh(e,Of(e.foliageLeaves||(e.slim?we.foliageLeaves:lr.foliage.leaves),e.slim?we.foliageHubH:10))],n.kind==="sprig"?"baby's breath":"foliage spray")}let{shapes:i}=to(e,!!Yt[n.species].leaves,n.species,t);return Kr(n.species==="lavender"?i:[...i,...nh(e,$a(n))],`${n.species}${n.mm?` ${n.mm} mm`:""}`)}function ar(n){let e=-1/0;for(let t of n.shapes)for(let i of[t.a,t.b]){if(i[2]-t.r>=rt.rim+Ui)continue;let s=Math.hypot(i[0],i[1]);e=Math.max(e,Math.min(s+t.r+Ui-rt.rimInner,kf+t.r+Ui-s))}return e}function Qr(n,e,t){if(/\b(this|that|selected)\b/.test(n)){let l=e.find(c=>c.id===t);return l?[l]:jt("Select a flower first: click a bloom or a dot on its card.")}let s=rh.find(([l])=>new RegExp(`\\b${l}\\b`).test(n)),r=s?e.filter(l=>l.species===s[1]):e;if(s&&!r.length)return jt(`There aren't any ${Yt[s[1]].plural} in the bouquet yet. Try adding one.`);let a=/\bleft\b/.test(n)&&"left"||/\bright\b/.test(n)&&"right";if(a){let l=Rf(e),c=[...r].sort((h,u)=>l.get(h.id).x-l.get(u.id).x);return[a==="left"?c[0]:c[c.length-1]]}if(s)return s[0]===s[1]&&s[1]!=="lavender"&&Yt[s[1]].plural!==s[0]&&r.length>1&&!/\b(all|every)\b/.test(n)?jt(`Which ${s[1]}? Say "left" or "right", or select one in the bouquet.`):r;let o=e.find(l=>l.id===t);return o?[o]:e}function zf(n){let e=[];for(let t of n.split(/,|\band\b|&|\+/)){let i=t.trim();if(!i)continue;let s=i.match(new RegExp(`^(${uf})\\s+(?:([a-z]+)\\s+)?([a-z]+)$`));if(!s)return/^-\s*\d/.test(i)?jt("A flower count has to be 1 or more."):null;let r=/\d/.test(s[1])?parseInt(s[1],10):sh[s[1]],a=pf(s[3]);if(!a)return jt(`Petal doesn't have a design for ${s[3]} yet. It can make roses, dahlias, tulips, daisies and lavender.`);if(s[2]&&!mn[s[2]])return jt(`"${s[2]}" isn't an available color. Try ${Object.keys(mn).slice(0,5).join(", ")} or another from the list.`);if(r<1)return jt(`A bouquet can't have zero ${Yt[a].plural}. Use a count of 1 or more.`);e.push({species:a,color:s[2],count:r})}return e.length?e:null}function Bf(n,e,t){return n.length>Ot.flowers?jt(`That's ${n.length} flowers, and this demo can arrange up to ${Ot.flowers}. Try fewer.`):{ok:!0,fresh:t,flowers:n,message:e}}function Vf(n,e,t=null){Xa=Math.max(Xa,1+Math.max(0,...e.map(p=>p.id)));let i=n.toLowerCase().trim().replace(/[.!?]+$/,"").replace(/^(please\s+|can you\s+|i want\s+|make me\s+|give me\s+)+/,"");if(!i)return jt(`Type what you'd like, such as "two daisies and one tulip".`);if(/^(start over|clear|reset|empty( the)? (bucket|bouquet))$/.test(i))return{ok:!0,fresh:!0,flowers:[],message:"Emptied the bucket."};let s=e.map(p=>({...p})),r=p=>s.find(g=>g.id===p.id),a=i.match(/\b(wider|broader|fuller|narrower|slimmer|thinner)\b/);if(a&&/petal/.test(i)){let p=Qr(i,e,t);if(p.ok===!1)return p;let g=p.filter(f=>f.species!=="lavender");if(!g.length)return jt("Lavender has no petals to change. Pick a different flower.");let x=/wider|broader|fuller/.test(a[1])?.25:-.25;for(let f of g){let m=f.width+x;if(m>Ot.maxWidth||m<Ot.minWidth)return jt(`Those petals are already as ${x>0?"wide":"narrow"} as this demo allows. Try the opposite, or another flower.`);r(f).width=m}return{ok:!0,flowers:s,message:`Made petals ${x>0?"wider":"narrower"} on ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let o=i.match(/(-?\d+)\s*(mm|millimet)/),l=/\b(bigger|larger|smaller)\b/.test(i);if(o||l){let p=Qr(i,e,t);if(p.ok===!1)return p;let g=p.filter(x=>x.species!=="lavender");if(!g.length)return jt("Lavender has no bloom size to change. Pick a different flower.");for(let x of g){let f=o?parseInt(o[1],10):x.mm+(/smaller/.test(i)?-10:10);if(f<Ot.minMm||f>Ot.maxMm)return jt(`${f} mm is outside the ${Ot.minMm} to ${Ot.maxMm} mm range for a bloom. Try a size in that range.`);r(x).mm=f}return{ok:!0,flowers:s,message:`Resized ${g.length===1?`one ${g[0].species}`:`${g.length} flowers`}.`}}let c=i.match(/^(remove|take out|take away|without|no)\s+(.+)$/);if(c&&!/^\d/.test(c[2])){let p=/^(a|an|one)\s/.test(c[2]),g=Qr(p?c[2].replace(/^(a|an|one)\s/,"all "):c[2],e,t);if(g.ok===!1)return g;let x=new Set((p?g.slice(-1):g).map(f=>f.id));return{ok:!0,flowers:s.filter(f=>!x.has(f.id)),message:`Removed ${x.size} ${x.size===1?"flower":"flowers"}.`}}let h=i.match(/^(?:make|turn|change|color)\s+(.+?)\s+(?:to\s+|into\s+)?([a-z]+)$/);if(h){if(!mn[h[2]])return jt(`"${h[2]}" isn't an available color. Choose from ${Object.keys(mn).join(", ")}.`);let p=Qr(h[1],e,t);return p.ok===!1?p:(p.forEach(g=>{r(g).color=h[2]}),{ok:!0,flowers:s,message:`Changed ${p.length===1?`one ${p[0].species}`:`${p.length} flowers`} to ${h[2]}.`})}let u=i.match(/^(?:add|plus|also)\s+(.+)$/),d=zf(u?u[1]:i);if(d&&d.ok===!1)return d;if(d){let p=d.flatMap(g=>Array.from({length:Math.min(g.count,Ot.flowers+1)},(x,f)=>ff(g.species,g.color,f+(u?s.filter(m=>m.species===g.species).length:0))));return d.some(g=>g.count>Ot.flowers)?jt(`That's too many, and this demo can arrange up to ${Ot.flowers} flowers. Try fewer.`):Bf(u?[...s,...p]:p,`${u?"Added":"Arranged"} ${Hf(d)}.`,!u)}return jt(`This demo didn't understand that. Try "add a tulip", "wider petals on the left daisy", or "make the roses peach".`)}function Wf(n,e=0){let t=dh[e],i=n.filter(r=>!r.flat),s=Math.min(...i.map(r=>r.tilt));return n.map((r,a)=>{let o=a>=n.length*.4,l=r.tilt+(o?t.heart:t.outer);return{...r,...!r.flat&&{tilt:Math.min(88,Math.max(48,o?s+2:48,l))},petal:{...r.petal,...r.flat?{width:r.petal.width*t.width}:{width:r.petal.width*Math.min(1,t.width),curl:r.petal.curl+t.curl}}}})}function ss(n,e,t,i=!1){let{len:s,width:r,cup:a=.4,curl:o=0,tip:l=0,pointed:c=!1,wave:h=0,thick:u=2.4}=n,d=c?Math.pow(Math.sin(Math.PI*Math.pow(e,.86)),.78):Math.pow(Math.sin(Math.PI*Math.pow(e,1.55)),.58),p=Math.max(r/2*d,.05),g=a*t*t*p+o*s*e*e-l*s*Math.pow(e,5)+h*Math.sin(t*7.5)*e*e;return i&&(g-=u*(.6+.4*(1-e))*Math.sqrt(1-.6*t*t)),[s*e*(1-.25*Math.abs(o)*e),t*p,g]}function Xf(n){let e=0;for(let t of n){let i=Math.cos(t.tilt*Math.PI/180),s=Math.sin(t.tilt*Math.PI/180);for(let r=0;r<=20;r++)for(let a=0;a<=8;a++){let[o,l,c]=ss(t.petal,r/20,a/4-1);e=Math.max(e,Math.hypot(t.r+o*i-c*s,l))}}return 2*e}function ro(n){if(n.species==="lavender")return[{piece:"lavender",color:n.color,z:0}];let e=Yt[n.species],t=n.form||0,i=ih[n.species](n.width,n.stage||"open"),s=t?Wf(ih[n.species](n.width,n.stage||"open",dh[t].extra),t):i,r=n.mm/Xf(i),a=[],o=0;return e.sepals&&(a.push({piece:"head",role:"sepals",color:"green",tiers:Gf,scale:r,z:o}),o+=ht),a.push({piece:"head",role:"bloom",color:n.color,tiers:s,scale:r,z:o,...s.some(l=>!l.flat)&&{core:[[14,0],[19,9],[7,14],[2,22]]}}),e.center&&a.push({piece:"center",color:"yellow",z:o+ht}),a}function qf(n=hf){return Vf(n,[]).flowers}var mn,Yt,Ot,hf,sh,uf,rh,Xa,or,df,qa,ff,pf,jt,mf,rt,mi,c_,h_,u_,we,pi,gf,oh,pt,yf,Kc,_f,jr,jc,lr,vf,no,Qc,$n,bf,Sf,sr,Ef,Rf,Ui,St,Cf,Bn,eo,rr,ns,Lf,Ha,uh,Uf,Va,Ga,ct,Za,io,Of,kf,Hf,ht,Yn,Gf,ih,dh,d_,cr=Kt(()=>{Ba();mn={red:"#b81d3a",pink:"#e768a1",blush:"#efacc9",berry:"#c94a87",peach:"#f5a97a",coral:"#ef7f5f",white:"#fbf8f0",cream:"#f7e6bd",yellow:"#f7c21c",lavender:"#a896dc",purple:"#7d5bbf"},Yt={rose:{plural:"roses",color:"red",bloomMm:55,sepals:!0,leaves:1,center:!1,shape:"round",order:1},dahlia:{plural:"dahlias",color:"peach",bloomMm:70,sepals:!0,leaves:1,center:!1,shape:"pointed",order:0},tulip:{plural:"tulips",color:"pink",bloomMm:45,sepals:!1,leaves:1,center:!1,shape:"pointed",order:2},daisy:{plural:"daisies",color:"white",bloomMm:55,sepals:!1,leaves:1,center:!0,shape:"round",order:3},lavender:{plural:"lavender",color:"lavender",bloomMm:null,sepals:!1,leaves:0,center:!1,shape:null,order:4}},Ot={flowers:40,minMm:40,maxMm:110,minWidth:.75,maxWidth:1.5},hf="three roses, four daisies, two tulips, one dahlia and three lavender",sh={a:1,an:1,zero:0,no:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12},uf=`\\d+|${Object.keys(sh).join("|")}`,rh=Object.entries(Yt).flatMap(([n,e])=>[[n,n],[e.plural,n]]),Xa=1,or=["open","half","bud"],df={open:1.1,half:.95,bud:.8},qa=["classic","relaxed","tight"],ff=(n,e,t=0)=>{let i=or[t%or.length],s=Yt[n].bloomMm,r=s&&Math.min(Ot.maxMm,Math.max(Ot.minMm,Math.round(s*df[i]*jc[t%jc.length]/5)*5));return{id:Xa++,species:n,color:e||Yt[n].color,width:1,mm:r,stage:i,form:Math.floor(t/or.length)%qa.length}},pf=n=>(rh.find(([e])=>e===n)||[])[1],jt=n=>({ok:!1,message:n}),mf=(n,e)=>e===1?n:Yt[n].plural,rt={soil:-10,rim:3,rimInner:54.4,focal:80,maxLean:25,maxBend:30,boss:4,segment:30,stemD:8},mi={profile:[[45,0],[49,8],[49,25],[18,92],[18,105]],wall:.8,floor:4,flutes:24,fluteDepth:.03},c_={...mi,profile:[[45,0],[49,8],[49,25],[24,92],[24,105]]},h_={...mi,profile:[[45,0],[49,8],[49,25],[30,92],[30,105]]},u_={...mi,profile:[[45,0],[49,8],[49,25],[36,92],[36,105]]},we={shaftD:4.8,collarD:8,socketH:10,shoulder:4,topH:4,first:120,headAngle:70,connectorRise:15,printTop:20,mouthZ:5,inputTop:12,foliageHubH:12,foliageLeaves:[[38,10,20,0],[34,9,28,120],[30,8,34,240]]},pi=(n=we.headAngle)=>({x:we.connectorRise*Math.tan(n*Math.PI/360),z:we.connectorRise});gf=["pink","blush","pink","pink","berry","blush","blush","blush","pink","berry","pink","pink","blush","berry","pink","pink","pink","pink","pink","pink","pink","blush","blush","pink","blush","pink","pink","pink","pink","pink"];oh=(n=30)=>xf(n,{classic:!1}),pt=n=>n*Math.PI/180,yf=95,Kc=rt.rim+2.2*yf,_f={top:1,focal:.55,collar:.3},jr=[0,28,-28,14,-14,40,-40],jc=[1,.85,1.12,.92,1.2],lr={sprig:{name:"Baby's breath",color:"white"},foliage:{name:"Foliage sprays",color:"green",reach:26,r:16,leaves:[[58,16,14,0],[50,14,30,120],[46,13,34,240]]}},vf=(n,e=2)=>{let t=Math.min(rt.maxBend,Math.round(1.2*n/15)*15);return e>=5?0:e>=3?Math.min(15,t):t};no=(n,e)=>e?n>=4?2:1:0;Qc=rt.focal*Math.tan(pt(rt.maxLean));$n={foot:16.5,maxBend:35},bf=n=>40+25*n,Sf=n=>Math.min($n.maxBend,Math.round(.5*n/5)*5);sr=new Map,Ef=n=>JSON.stringify(n.map(e=>[e.id,e.species,e.color,e.width,e.mm,e.stage,e.form]));Rf=n=>hh(n).at,Ui=1,St={fins:6,root:6,hubD:12,hubH:12,socket:6,slot:2.6,floret:2.1,twigs:[[26,7],[46,8],[66,7],[86,6]],florets:[[0,0],[-2,-2.2],[2,-2]]},Cf=["hub onto the stem tip",`${St.fins} floret fins down into the hub slots`],Bn=n=>[n.x,n.y,n.z],eo=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],rr=new Map;ns=16,Lf=3,Ha=1;uh=.25,Uf=6,Va=26,Ga=12;ct={straight:10,arc:20},Za=n=>n?n<=30?[n]:[30,n-30]:[],io=n=>Za(n).length*(ct.straight+ct.arc);Of=(n=lr.foliage.leaves,e=10)=>[je([0,0,0],[0,0,e],4.5),...n.map(([t,i,s,r])=>{let a=[Math.sin(pt(s))*Math.cos(pt(r)),Math.sin(pt(s))*Math.sin(pt(r)),Math.cos(pt(s))];return je(De([0,0,6],ye(a,5)),De([0,0,6],ye(a,.95*t)),.45*i)})];kf=56;Hf=n=>n.map(e=>`${e.count} ${mf(e.species,e.count)}`).join(", ");ht=2,Yn=(n,e,t,i={})=>({len:n,width:e,cup:t,curl:0,tip:0,pointed:!1,wave:0,thick:2.4,...i}),Gf=[{n:5,r:2,h:0,tilt:0,phase:0,flat:!0,petal:Yn(17,8,0,{pointed:!0,thick:ht})}],ih={rose:(n,e,t=0)=>{let[i,s]={open:[52,22],half:[62,18],bud:[74,12]}[e],r=s+t;return Array.from({length:r},(a,o)=>{let l=o/(r-1);return{n:1,r:8-6*l,h:6*l,tilt:i+(78-i)*Math.pow(l,.75),phase:o*137.5,flat:!1,petal:Yn(30-16*l,(31-14*l)*n,.25*(.38+.8*l))}})},dahlia:(n,e)=>({open:[[13,8,0,0,22,10],[13,7,2,48,28,11.5],[11,6,4,56,24,11],[9,5,6,64,20,10],[7,3.5,7,72,15,8.5]],half:[[13,7,0,50,28,11.5],[11,6,2,58,24,11],[9,5,4,66,20,10],[7,3.5,5,74,15,8.5]],bud:[[11,6,0,66,22,10],[9,5,2,74,18,9],[7,3.5,3,80,13,8]]})[e].map(([t,i,s,r,a,o],l)=>({n:t,r:i,h:s,tilt:r,phase:l*14,flat:r===0,petal:Yn(a,o*1.2*n,r?.72:.3,{pointed:!0,curl:r?.04:0,thick:r?2.4:1.6})})),tulip:(n,e)=>{let[t,i]={open:[62,68],half:[72,79],bud:[80,85]}[e];return[{n:3,r:5,h:0,tilt:t,phase:0,flat:!1,petal:Yn(46,31*n,.8,{curl:.09,tip:-.05,pointed:!0})},{n:3,r:4,h:1,tilt:i,phase:60,flat:!1,petal:Yn(44,29*n,.9,{curl:.07,pointed:!0})}]},daisy:(n,e)=>({open:[{n:13,r:6,h:0,tilt:0,phase:0,flat:!0,petal:Yn(28,12.5*n,.3,{thick:1.8})},{n:13,r:6,h:0,tilt:0,phase:13.8,flat:!0,petal:Yn(25,12*n,.32,{thick:2.8})}],half:[{n:16,r:6,h:0,tilt:0,phase:0,flat:!0,petal:Yn(27,9.5*n,.3,{thick:1.8})}],bud:[{n:11,r:6.3,h:0,tilt:0,phase:0,flat:!0,petal:Yn(18,11*n,.3,{thick:1.8})}]})[e]},dh=[{extra:0,heart:0,outer:0,width:1,curl:0},{extra:0,heart:-8,outer:0,width:1.08,curl:0},{extra:-2,heart:6,outer:3,width:.86,curl:.06}];d_=Object.fromEntries(Object.keys(Yt).map(n=>[n,n==="daisy"?{open:"double",half:"single",bud:"young"}:{open:"open",half:"half-open",bud:"bud"}]))});var oo,ao,Ka=Kt(()=>{oo=Object.freeze({kraft:{label:"Kraft",paper:"#b88b5d",inside:"#d4b48b",edge:"#87603e",ribbon:"#f4e5c4"},cream:{label:"Cream",paper:"#eee3cc",inside:"#faf1dc",edge:"#c7b79c",ribbon:"#c5a08c"},newspaper:{label:"Newspaper",paper:"#e6dfcb",inside:"#f3ecdc",edge:"#a29c8b",ribbon:"#d4bc95"}}),ao=n=>Object.hasOwn(oo,n)?n:"kraft"});function Gn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function Ac(n,e){return(n%e+e)%e}function $p(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zp(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function Jp(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function Kp(n,e=1){return e-Math.abs(Ac(n,e*2)-e)}function jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t0(n,e){return n+Math.random()*(e-n)}function n0(n){return n*(.5-Math.random())}function i0(n){n!==void 0&&(Kh=n);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s0(n){return n*vr}function r0(n){return n*Cr}function Wl(n){return(n&n-1)===0&&n!==0}function o0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function cd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){let n=Ko("canvas");return n.style.display="block",n}function br(n){n in jh||(jh[n]=!0,console.warn(n))}function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function fl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fi.fromArray(n,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function bl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function b0(n,e,t,i,s,r,a,o){let l;if(e.side===Wt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Wn,o),l===null)return null;To.copy(o),To.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:n}}function Ao(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ms),n.getVertexPosition(l,gs),n.getVertexPosition(c,xs);let h=b0(n,e,t,i,ms,gs,xs,wo);if(h){s&&(bo.fromBufferAttribute(s,o),So.fromBufferAttribute(s,l),Eo.fromBufferAttribute(s,c),h.uv=ni.getInterpolation(wo,ms,gs,xs,bo,So,Eo,new oe)),r&&(bo.fromBufferAttribute(r,o),So.fromBufferAttribute(r,l),Eo.fromBufferAttribute(r,c),h.uv1=ni.getInterpolation(wo,ms,gs,xs,bo,So,Eo,new oe),h.uv2=h.uv1),a&&(uu.fromBufferAttribute(a,o),du.fromBufferAttribute(a,l),fu.fromBufferAttribute(a,c),h.normal=ni.getInterpolation(wo,ms,gs,xs,uu,du,fu,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};ni.getNormal(ms,gs,xs,u.normal),h.face=u}return h}function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function S0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ud(n){return n.getRenderTarget()===null?n.outputColorSpace:gt.workingColorSpace}function dd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function C0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,f=g.length;x<f;x++){let m=g[x];t?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}function c1(n,e,t,i,s,r,a){let o=new Xe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(f,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ma)?(h===void 0&&(h=new Te(new oi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ns(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=gt.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Te(new ai(2,2),new In({name:"BackgroundMaterial",uniforms:Ns(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=gt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function x(f,m){f.getRGB(Co,ud(n)),i.buffers.color.setClear(Co.r,Co.g,Co.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,x(o,l)},render:g}}function h1(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=f(null),c=l,h=!1;function u(L,k,V,D,F){let U=!1;if(a){let X=x(D,V,k);c!==X&&(c=X,p(c.object)),U=m(L,D,V,F),U&&_(L,D,V,F)}else{let X=k.wireframe===!0;(c.geometry!==D.id||c.program!==V.id||c.wireframe!==X)&&(c.geometry=D.id,c.program=V.id,c.wireframe=X,U=!0)}F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,O(L,k,V,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,k,V){let D=V.wireframe===!0,F=o[L.id];F===void 0&&(F={},o[L.id]=F);let U=F[k.id];U===void 0&&(U={},F[k.id]=U);let X=U[D];return X===void 0&&(X=f(d()),U[D]=X),X}function f(L){let k=[],V=[],D=[];for(let F=0;F<s;F++)k[F]=0,V[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:L,attributes:{},index:null}}function m(L,k,V,D){let F=c.attributes,U=k.attributes,X=0,Z=V.getAttributes();for(let ee in Z)if(Z[ee].location>=0){let q=F[ee],he=U[ee];if(he===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),q===void 0||q.attribute!==he||he&&q.data!==he.data)return!0;X++}return c.attributesNum!==X||c.index!==D}function _(L,k,V,D){let F={},U=k.attributes,X=0,Z=V.getAttributes();for(let ee in Z)if(Z[ee].location>=0){let q=U[ee];q===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let he={};he.attribute=q,q&&q.data&&(he.data=q.data),F[ee]=he,X++}c.attributes=F,c.attributesNum=X,c.index=D}function y(){let L=c.newAttributes;for(let k=0,V=L.length;k<V;k++)L[k]=0}function v(L){R(L,0)}function R(L,k){let V=c.newAttributes,D=c.enabledAttributes,F=c.attributeDivisors;V[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),F[L]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,k),F[L]=k)}function T(){let L=c.newAttributes,k=c.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==L[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function A(L,k,V,D,F,U,X){X===!0?n.vertexAttribIPointer(L,k,V,F,U):n.vertexAttribPointer(L,k,V,D,F,U)}function O(L,k,V,D){if(i.isWebGL2===!1&&(L.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let F=D.attributes,U=V.getAttributes(),X=k.defaultAttributeValues;for(let Z in U){let ee=U[Z];if(ee.location>=0){let H=F[Z];if(H===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let q=H.normalized,he=H.itemSize,be=t.get(H);if(be===void 0)continue;let ge=be.buffer,Ue=be.type,He=be.bytesPerElement,_e=i.isWebGL2===!0&&(Ue===n.INT||Ue===n.UNSIGNED_INT||H.gpuType===Qu);if(H.isInterleavedBufferAttribute){let Ve=H.data,P=Ve.stride,le=H.offset;if(Ve.isInstancedInterleavedBuffer){for(let Q=0;Q<ee.locationSize;Q++)R(ee.location+Q,Ve.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Q=0;Q<ee.locationSize;Q++)v(ee.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Q=0;Q<ee.locationSize;Q++)A(ee.location+Q,he/ee.locationSize,Ue,q,P*He,(le+he/ee.locationSize*Q)*He,_e)}else{if(H.isInstancedBufferAttribute){for(let Ve=0;Ve<ee.locationSize;Ve++)R(ee.location+Ve,H.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Ve=0;Ve<ee.locationSize;Ve++)v(ee.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Ve=0;Ve<ee.locationSize;Ve++)A(ee.location+Ve,he/ee.locationSize,Ue,q,he*He,he/ee.locationSize*Ve*He,_e)}}else if(X!==void 0){let q=X[Z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(ee.location,q);break;case 3:n.vertexAttrib3fv(ee.location,q);break;case 4:n.vertexAttrib4fv(ee.location,q);break;default:n.vertexAttrib1fv(ee.location,q)}}}}T()}function M(){$();for(let L in o){let k=o[L];for(let V in k){let D=k[V];for(let F in D)g(D[F].object),delete D[F];delete k[V]}delete o[L]}}function S(L){if(o[L.id]===void 0)return;let k=o[L.id];for(let V in k){let D=k[V];for(let F in D)g(D[F].object),delete D[F];delete k[V]}delete o[L.id]}function N(L){for(let k in o){let V=o[k];if(V[L.id]===void 0)continue;let D=V[L.id];for(let F in D)g(D[F].object),delete D[F];delete V[L.id]}}function $(){J(),h=!0,c!==l&&(c=l,p(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:$,resetDefaultState:J,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:v,disableUnusedAttributes:T}}function u1(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function d1(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,v=a||e.has("OES_texture_float"),R=y&&v,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:R,maxSamples:T}}function f1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(g,d,y,p);for(let R=0;R!==y;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,v=p;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function p1(n){let e=new WeakMap;function t(a,o){return o===zl?a.mapping=Is:o===Bl&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zl||o===Bl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $l(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function m1(n){let e=[],t=[],i=[],s=n,r=n-Ts+1+pu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ts?l=pu[a-n+Ts-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,f=2,m=1,_=new Float32Array(x*g*p),y=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,O=T>2?0:-1,M=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];_.set(M,x*g*T),y.set(d,f*g*T);let S=[T,T,T,T,T,T];v.set(S,m*g*T)}let R=new xt;R.setAttribute("position",new Ut(_,x)),R.setAttribute("uv",new Ut(y,f)),R.setAttribute("faceIndex",new Ut(v,m)),e.push(R),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xu(n,e,t){let i=new si(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function g1(n,e,t){let i=new Float32Array(Hi),s=new C(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function yu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function _u(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function x1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===zl||l===Bl,h=l===Is||l===Ds;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new qi(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new qi(n));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function y1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)e.remove(x[f])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let f=0,m=x.length;f<m;f++)e.update(x[f],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let R=_[y+0],T=_[y+1],A=_[y+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let R=y+0,T=y+1,A=y+2;d.push(R,T,T,A,A,R)}}else return;let f=new(cd(d)?sa:ia)(d,1);f.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function v1(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let f,m;if(s)f=n,m="drawElementsInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,g,o,p*l,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<x;m++)this.render(p[m]/l,g[m]);else{f.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let m=0;for(let _=0;_<x;_++)m+=g[_];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function M1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b1(n,e){return n[0]-e[0]}function S1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function E1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new wt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],O=0;_===!0&&(O=1),y===!0&&(O=2),v===!0&&(O=3);let M=h.attributes.position.count*O,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let N=new Float32Array(M*S*4*g),$=new ea(N,M,S,g);$.type=bi,$.needsUpdate=!0;let J=O*4;for(let k=0;k<g;k++){let V=R[k],D=T[k],F=A[k],U=M*S*4*k;for(let X=0;X<V.count;X++){let Z=X*J;_===!0&&(a.fromBufferAttribute(V,X),N[U+Z+0]=a.x,N[U+Z+1]=a.y,N[U+Z+2]=a.z,N[U+Z+3]=0),y===!0&&(a.fromBufferAttribute(D,X),N[U+Z+4]=a.x,N[U+Z+5]=a.y,N[U+Z+6]=a.z,N[U+Z+7]=0),v===!0&&(a.fromBufferAttribute(F,X),N[U+Z+8]=a.x,N[U+Z+9]=a.y,N[U+Z+10]=a.z,N[U+Z+11]=F.itemSize===4?a.w:1)}}x={count:g,texture:$,size:new oe(M,S)},r.set(h,x),h.addEventListener("dispose",L)}let f=0;for(let _=0;_<d.length;_++)f+=d[_];let m=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<p;y++){let v=g[y];v[0]=y,v[1]=d[y]}g.sort(S1);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(b1);let x=h.morphAttributes.position,f=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=o[y],R=v[0],T=v[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+y)!==x[R]&&h.setAttribute("morphTarget"+y,x[R]),f&&h.getAttribute("morphNormal"+y)!==f[R]&&h.setAttribute("morphNormal"+y,f[R]),s[y]=T,m+=T):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),f&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function w1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}function qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ea(n,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function P1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Eu.set(i),n.uniformMatrix2fv(this.addr,!1,Eu),zt(t,i)}}function L1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Su.set(i),n.uniformMatrix3fv(this.addr,!1,Su),zt(t,i)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;bu.set(i),n.uniformMatrix4fv(this.addr,!1,bu),zt(t,i)}}function D1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function F1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function O1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?pd:fd;t.setTexture2D(e||r,s)}function V1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gd,s)}function G1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xd,s)}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||md,s)}function X1(n){switch(n){case 5126:return T1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return k1;case 36295:return z1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(n,e){n.uniform1fv(this.addr,e)}function Y1(n,e){let t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Z1(n,e){let t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function J1(n,e){let t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K1(n,e){let t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j1(n,e){let t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q1(n,e){n.uniform1iv(this.addr,e)}function ex(n,e){n.uniform2iv(this.addr,e)}function tx(n,e){n.uniform3iv(this.addr,e)}function nx(n,e){n.uniform4iv(this.addr,e)}function ix(n,e){n.uniform1uiv(this.addr,e)}function sx(n,e){n.uniform2uiv(this.addr,e)}function rx(n,e){n.uniform3uiv(this.addr,e)}function ox(n,e){n.uniform4uiv(this.addr,e)}function ax(n,e,t){let i=this.cache,s=e.length,r=Ea(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fd,r[a])}function lx(n,e,t){let i=this.cache,s=e.length,r=Ea(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function cx(n,e,t){let i=this.cache,s=e.length,r=Ea(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xd,r[a])}function hx(n,e,t){let i=this.cache,s=e.length,r=Ea(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function ux(n){switch(n){case 5126:return q1;case 35664:return Y1;case 35665:return $1;case 35666:return Z1;case 35674:return J1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function wu(n,e){n.seq.push(e),n.map[e.id]=e}function dx(n,e,t){let i=n.name,s=i.length;for(Pl.lastIndex=0;;){let r=Pl.exec(i),a=Pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wu(t,c===void 0?new Zl(o,n,e):new Jl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Kl(o),wu(t,u)),t=u}}}function Tu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function mx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function gx(n){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n),i;switch(e===t?i="":e===$o&&t===Yo?i="LinearDisplayP3ToLinearSRGB":e===Yo&&t===$o&&(i="LinearSRGBToLinearDisplayP3"),n){case ii:case ba:return[i,"LinearTransferOETF"];case Rt:case Tc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Au(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mx(n.getShaderSource(e),a)}else return s}function xx(n,e){let t=gx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function yx(n,e){let t;switch(e){case Ep:t="Linear";break;case wp:t="Reinhard";break;case Tp:t="OptimizedCineon";break;case va:t="ACESFilmic";break;case Rp:t="AgX";break;case Ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _x(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(As).join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(As).join(`
`)}function Mx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function As(n){return n!==""}function Ru(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function jl(n){return n.replace(Sx,wx)}function wx(n,e){let t=Je[e];if(t===void 0){let i=Ex.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}function Pu(n){return n.replace(Tx,Ax)}function Ax(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Cx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ds:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Px(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Lx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ku:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function Ix(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Rx(t),c=Cx(t),h=Px(t),u=Lx(t),d=Ix(t),p=t.isWebGL2?"":_x(t),g=vx(t),x=Mx(r),f=s.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(As).join(`
`),m.length>0&&(m+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(As).join(`
`),_.length>0&&(_+=`
`)):(m=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),_=[p,Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ei?yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),a=jl(a),a=Ru(a,t),a=Cu(a,t),o=jl(o),o=Ru(o,t),o=Cu(o,t),a=Pu(a),o=Pu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=y+m+a,R=y+_+o,T=Tu(s,s.VERTEX_SHADER,v),A=Tu(s,s.FRAGMENT_SHADER,R);s.attachShader(f,T),s.attachShader(f,A),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function O($){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(f).trim(),L=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(A).trim(),V=!0,D=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,T,A);else{let F=Au(s,T,"vertex"),U=Au(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+F+`
`+U)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||k==="")&&(D=!1);D&&($.diagnostics={runnable:V,programLog:J,vertexShader:{log:L,prefix:m},fragmentShader:{log:k,prefix:_}})}s.deleteShader(T),s.deleteShader(A),M=new Ls(s,f),S=bx(s,f)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let S;this.getAttributes=function(){return S===void 0&&O(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(f,fx)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=A,this}function Nx(n,e,t,i,s,r,a){let o=new na,l=new Ql,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function f(M,S,N,$,J){let L=$.fog,k=J.geometry,V=M.isMeshStandardMaterial?$.environment:null,D=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),F=D&&D.mapping===Ma?D.image.height:null,U=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let X=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=X!==void 0?X.length:0,ee=0;k.morphAttributes.position!==void 0&&(ee=1),k.morphAttributes.normal!==void 0&&(ee=2),k.morphAttributes.color!==void 0&&(ee=3);let H,q,he,be;if(U){let Pt=Hn[U];H=Pt.vertexShader,q=Pt.fragmentShader}else H=M.vertexShader,q=M.fragmentShader,l.update(M),he=l.getVertexShaderID(M),be=l.getFragmentShaderID(M);let ge=n.getRenderTarget(),Ue=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,_e=!!M.map,Ve=!!M.matcap,P=!!D,le=!!M.aoMap,Q=!!M.lightMap,ae=!!M.bumpMap,j=!!M.normalMap,Ne=!!M.displacementMap,de=!!M.emissiveMap,E=!!M.metalnessMap,b=!!M.roughnessMap,z=M.anisotropy>0,ne=M.clearcoat>0,te=M.iridescence>0,ie=M.sheen>0,Ae=M.transmission>0,ue=z&&!!M.anisotropyMap,Se=ne&&!!M.clearcoatMap,ze=ne&&!!M.clearcoatNormalMap,qe=ne&&!!M.clearcoatRoughnessMap,se=te&&!!M.iridescenceMap,it=te&&!!M.iridescenceThicknessMap,Ze=ie&&!!M.sheenColorMap,xe=ie&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Ee=!!M.specularColorMap,We=!!M.specularIntensityMap,tt=Ae&&!!M.transmissionMap,ut=Ae&&!!M.thicknessMap,Ye=!!M.gradientMap,ce=!!M.alphaMap,I=M.alphaTest>0,pe=!!M.alphaHash,me=!!M.extensions,Be=!!k.attributes.uv1,Oe=!!k.attributes.uv2,ot=!!k.attributes.uv3,dt=Ei;return M.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(dt=n.toneMapping),{isWebGL2:h,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:q,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,instancing:Ue,instancingColor:Ue&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ii,map:_e,matcap:Ve,envMap:P,envMapMode:P&&D.mapping,envMapCubeUVHeight:F,aoMap:le,lightMap:Q,bumpMap:ae,normalMap:j,displacementMap:d&&Ne,emissiveMap:de,normalMapObjectSpace:j&&M.normalMapType===Bp,normalMapTangentSpace:j&&M.normalMapType===ad,metalnessMap:E,roughnessMap:b,anisotropy:z,anisotropyMap:ue,clearcoat:ne,clearcoatMap:Se,clearcoatNormalMap:ze,clearcoatRoughnessMap:qe,iridescence:te,iridescenceMap:se,iridescenceThicknessMap:it,sheen:ie,sheenColorMap:Ze,sheenRoughnessMap:xe,specularMap:Fe,specularColorMap:Ee,specularIntensityMap:We,transmission:Ae,transmissionMap:tt,thicknessMap:ut,gradientMap:Ye,opaque:M.transparent===!1&&M.blending===Cs,alphaMap:ce,alphaTest:I,alphaHash:pe,combine:M.combine,mapUv:_e&&x(M.map.channel),aoMapUv:le&&x(M.aoMap.channel),lightMapUv:Q&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:j&&x(M.normalMap.channel),displacementMapUv:Ne&&x(M.displacementMap.channel),emissiveMapUv:de&&x(M.emissiveMap.channel),metalnessMapUv:E&&x(M.metalnessMap.channel),roughnessMapUv:b&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Fe&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:We&&x(M.specularIntensityMap.channel),transmissionMapUv:tt&&x(M.transmissionMap.channel),thicknessMapUv:ut&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:Oe,vertexUv3s:ot,pointsUvs:J.isPoints===!0&&!!k.attributes.uv&&(_e||ce),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)S.push(N),S.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function v(M){let S=g[M.type],N;if(S){let $=Hn[S];N=E0.clone($.uniforms)}else N=M.uniforms;return N}function R(M,S){let N;for(let $=0,J=c.length;$<J;$++){let L=c[$];if(L.cacheKey===S){N=L,++N.usedTimes;break}}return N===void 0&&(N=new Dx(n,S,M,r),c.push(N)),N}function T(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function O(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:O}}function Fx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Ox(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Iu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Du(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,g,x,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),e++,m}function o(u,d,p,g,x,f){let m=a(u,d,p,g,x,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,x,f){let m=a(u,d,p,g,x,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Ox),i.length>1&&i.sort(d||Iu),s.length>1&&s.sort(d||Iu)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function kx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Du,n.set(i,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Xe};break;case"SpotLight":t={position:new C,direction:new C,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function Bx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gx(n,e){let t=new zx,i=Bx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new at,o=new at;function l(h,u){let d=0,p=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let x=0,f=0,m=0,_=0,y=0,v=0,R=0,T=0,A=0,O=0,M=0;h.sort(Vx);let S=u===!0?Math.PI:1;for(let $=0,J=h.length;$<J;$++){let L=h[$],k=L.color,V=L.intensity,D=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=k.r*V*S,p+=k.g*V*S,g+=k.b*V*S;else if(L.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(L.sh.coefficients[U],V);M++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let X=L.shadow,Z=i.get(L);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.directionalShadow[x]=Z,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=L.shadow.matrix,v++}s.directional[x]=U,x++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(k).multiplyScalar(V*S),U.distance=D,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,s.spot[m]=U;let X=L.shadow;if(L.map&&(s.spotLightMap[A]=L.map,A++,X.updateMatrices(L),L.castShadow&&O++),s.spotLightMatrix[m]=X.matrix,L.castShadow){let Z=i.get(L);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.spotShadow[m]=Z,s.spotShadowMap[m]=F,T++}m++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(k).multiplyScalar(V),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),s.rectArea[_]=U,_++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity*S),U.distance=L.distance,U.decay=L.decay,L.castShadow){let X=L.shadow,Z=i.get(L);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,s.pointShadow[f]=Z,s.pointShadowMap[f]=F,s.pointShadowMatrix[f]=L.shadow.matrix,R++}s.point[f]=U,f++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(V*S),U.groundColor.copy(L.groundColor).multiplyScalar(V*S),s.hemi[y]=U,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==x||N.pointLength!==f||N.spotLength!==m||N.rectAreaLength!==_||N.hemiLength!==y||N.numDirectionalShadows!==v||N.numPointShadows!==R||N.numSpotShadows!==T||N.numSpotMaps!==A||N.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=_,s.point.length=f,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+A-O,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=M,N.directionalLength=x,N.pointLength=f,N.spotLength=m,N.rectAreaLength=_,N.hemiLength=y,N.numDirectionalShadows=v,N.numPointShadows=R,N.numSpotShadows=T,N.numSpotMaps=A,N.numLightProbes=M,s.version=Hx++)}function c(h,u){let d=0,p=0,g=0,x=0,f=0,m=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let v=h[_];if(v.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let R=s.hemi[f];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:l,setupView:c,state:s}}function Uu(n,e){let t=new Gx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Uu(n,e),t.set(r,[l])):a>=o.length?(l=new Uu(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}function Yx(n,e,t){let i=new Pr,s=new oe,r=new oe,a=new wt,o=new tc({depthPacking:zp}),l=new nc,c={},h=t.maxTextureSize,u={[Wn]:Wt,[Wt]:Wn,[tn]:tn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let m=this.type;this.render=function(T,A,O){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Si),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let J=m!==ei&&this.type===ei,L=m===ei&&this.type!==ei;for(let k=0,V=T.length;k<V;k++){let D=T[k],F=D.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let U=F.getFrameExtents();if(s.multiply(U),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,F.mapSize.y=r.y)),F.map===null||J===!0||L===!0){let Z=this.type!==ei?{minFilter:on,magFilter:on}:{};F.map!==null&&F.map.dispose(),F.map=new si(s.x,s.y,Z),F.map.texture.name=D.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let X=F.getViewportCount();for(let Z=0;Z<X;Z++){let ee=F.getViewport(Z);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),$.viewport(a),F.updateMatrices(D,Z),i=F.getFrustum(),v(A,O,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===ei&&_(F,O),F.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(M,S,N)};function _(T,A){let O=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,O,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,O,p,x,null)}function y(T,A,O,M){let S=null,N=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)S=N;else if(S=O.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let $=S.uuid,J=A.uuid,L=c[$];L===void 0&&(L={},c[$]=L);let k=L[J];k===void 0&&(k=S.clone(),L[J]=k,A.addEventListener("dispose",R)),S=k}if(S.visible=A.visible,S.wireframe=A.wireframe,M===ei?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let $=n.properties.get(S);$.light=O}return S}function v(T,A,O,M,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ei)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let J=e.update(T),L=T.material;if(Array.isArray(L)){let k=J.groups;for(let V=0,D=k.length;V<D;V++){let F=k[V],U=L[F.materialIndex];if(U&&U.visible){let X=y(T,U,M,S);T.onBeforeShadow(n,T,A,O,J,X,F),n.renderBufferDirect(O,null,J,X,T,F),T.onAfterShadow(n,T,A,O,J,X,F)}}}else if(L.visible){let k=y(T,L,M,S);T.onBeforeShadow(n,T,A,O,J,k,null),n.renderBufferDirect(O,null,J,k,T,null),T.onAfterShadow(n,T,A,O,J,k,null)}}let $=T.children;for(let J=0,L=$.length;J<L;J++)v($[J],A,O,M,S)}function R(T){T.target.removeEventListener("dispose",R);for(let O in c){let M=c[O],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function $x(n,e,t){let i=t.isWebGL2;function s(){let I=!1,pe=new wt,me=null,Be=new wt(0,0,0,0);return{setMask:function(Oe){me!==Oe&&!I&&(n.colorMask(Oe,Oe,Oe,Oe),me=Oe)},setLocked:function(Oe){I=Oe},setClear:function(Oe,ot,dt,Ct,Pt){Pt===!0&&(Oe*=Ct,ot*=Ct,dt*=Ct),pe.set(Oe,ot,dt,Ct),Be.equals(pe)===!1&&(n.clearColor(Oe,ot,dt,Ct),Be.copy(pe))},reset:function(){I=!1,me=null,Be.set(-1,0,0,0)}}}function r(){let I=!1,pe=null,me=null,Be=null;return{setTest:function(Oe){Oe?He(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(Oe){pe!==Oe&&!I&&(n.depthMask(Oe),pe=Oe)},setFunc:function(Oe){if(me!==Oe){switch(Oe){case mp:n.depthFunc(n.NEVER);break;case gp:n.depthFunc(n.ALWAYS);break;case xp:n.depthFunc(n.LESS);break;case Vo:n.depthFunc(n.LEQUAL);break;case yp:n.depthFunc(n.EQUAL);break;case _p:n.depthFunc(n.GEQUAL);break;case vp:n.depthFunc(n.GREATER);break;case Mp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Oe}},setLocked:function(Oe){I=Oe},setClear:function(Oe){Be!==Oe&&(n.clearDepth(Oe),Be=Oe)},reset:function(){I=!1,pe=null,me=null,Be=null}}}function a(){let I=!1,pe=null,me=null,Be=null,Oe=null,ot=null,dt=null,Ct=null,Pt=null;return{setTest:function(lt){I||(lt?He(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!I&&(n.stencilMask(lt),pe=lt)},setFunc:function(lt,Lt,hn){(me!==lt||Be!==Lt||Oe!==hn)&&(n.stencilFunc(lt,Lt,hn),me=lt,Be=Lt,Oe=hn)},setOp:function(lt,Lt,hn){(ot!==lt||dt!==Lt||Ct!==hn)&&(n.stencilOp(lt,Lt,hn),ot=lt,dt=Lt,Ct=hn)},setLocked:function(lt){I=lt},setClear:function(lt){Pt!==lt&&(n.clearStencil(lt),Pt=lt)},reset:function(){I=!1,pe=null,me=null,Be=null,Oe=null,ot=null,dt=null,Ct=null,Pt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,R=null,T=null,A=null,O=null,M=new Xe(0,0,0),S=0,N=!1,$=null,J=null,L=null,k=null,V=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,U=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=U>=1):X.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=U>=2);let Z=null,ee={},H=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),he=new wt().fromArray(H),be=new wt().fromArray(q);function ge(I,pe,me,Be){let Oe=new Uint8Array(4),ot=n.createTexture();n.bindTexture(I,ot),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<me;dt++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(pe,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(pe+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ot}let Ue={};Ue[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ue[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(n.DEPTH_TEST),l.setFunc(Vo),de(!1),E(mh),He(n.CULL_FACE),j(Si);function He(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function _e(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ve(I,pe){return p[I]!==pe?(n.bindFramebuffer(I,pe),p[I]=pe,i&&(I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=pe),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=pe)),!0):!1}function P(I,pe){let me=x,Be=!1;if(I)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),I.isWebGLMultipleRenderTargets){let Oe=I.texture;if(me.length!==Oe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,dt=Oe.length;ot<dt;ot++)me[ot]=n.COLOR_ATTACHMENT0+ot;me.length=Oe.length,Be=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,Be=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function le(I){return f!==I?(n.useProgram(I),f=I,!0):!1}let Q={[Bi]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[tp]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[yh]=n.MIN,Q[_h]=n.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Q[yh]=I.MIN_EXT,Q[_h]=I.MAX_EXT)}let ae={[np]:n.ZERO,[ip]:n.ONE,[sp]:n.SRC_COLOR,[Ol]:n.SRC_ALPHA,[hp]:n.SRC_ALPHA_SATURATE,[lp]:n.DST_COLOR,[op]:n.DST_ALPHA,[rp]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[cp]:n.ONE_MINUS_DST_COLOR,[ap]:n.ONE_MINUS_DST_ALPHA,[up]:n.CONSTANT_COLOR,[dp]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[pp]:n.ONE_MINUS_CONSTANT_ALPHA};function j(I,pe,me,Be,Oe,ot,dt,Ct,Pt,lt){if(I===Si){m===!0&&(_e(n.BLEND),m=!1);return}if(m===!1&&(He(n.BLEND),m=!0),I!==Qf){if(I!==_||lt!==N){if((y!==Bi||T!==Bi)&&(n.blendEquation(n.FUNC_ADD),y=Bi,T=Bi),lt)switch(I){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,R=null,A=null,O=null,M.set(0,0,0),S=0,_=I,N=lt}return}Oe=Oe||pe,ot=ot||me,dt=dt||Be,(pe!==y||Oe!==T)&&(n.blendEquationSeparate(Q[pe],Q[Oe]),y=pe,T=Oe),(me!==v||Be!==R||ot!==A||dt!==O)&&(n.blendFuncSeparate(ae[me],ae[Be],ae[ot],ae[dt]),v=me,R=Be,A=ot,O=dt),(Ct.equals(M)===!1||Pt!==S)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Pt),M.copy(Ct),S=Pt),_=I,N=!1}function Ne(I,pe){I.side===tn?_e(n.CULL_FACE):He(n.CULL_FACE);let me=I.side===Wt;pe&&(me=!me),de(me),I.blending===Cs&&I.transparent===!1?j(Si):j(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let Be=I.stencilWrite;c.setTest(Be),Be&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){$!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),$=I)}function E(I){I!==Kf?(He(n.CULL_FACE),I!==J&&(I===mh?n.cullFace(n.BACK):I===jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),J=I}function b(I){I!==L&&(F&&n.lineWidth(I),L=I)}function z(I,pe,me){I?(He(n.POLYGON_OFFSET_FILL),(k!==pe||V!==me)&&(n.polygonOffset(pe,me),k=pe,V=me)):_e(n.POLYGON_OFFSET_FILL)}function ne(I){I?He(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function te(I){I===void 0&&(I=n.TEXTURE0+D-1),Z!==I&&(n.activeTexture(I),Z=I)}function ie(I,pe,me){me===void 0&&(Z===null?me=n.TEXTURE0+D-1:me=Z);let Be=ee[me];Be===void 0&&(Be={type:void 0,texture:void 0},ee[me]=Be),(Be.type!==I||Be.texture!==pe)&&(Z!==me&&(n.activeTexture(me),Z=me),n.bindTexture(I,pe||Ue[I]),Be.type=I,Be.texture=pe)}function Ae(){let I=ee[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qe(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(I){he.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),he.copy(I))}function tt(I){be.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),be.copy(I))}function ut(I,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let Be=me.get(I);Be===void 0&&(Be=n.getUniformBlockIndex(pe,I.name),me.set(I,Be))}function Ye(I,pe){let Be=u.get(pe).get(I);h.get(pe)!==Be&&(n.uniformBlockBinding(pe,Be,I.__bindingPointIndex),h.set(pe,Be))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,ee={},p={},g=new WeakMap,x=[],f=null,m=!1,_=null,y=null,v=null,R=null,T=null,A=null,O=null,M=new Xe(0,0,0),S=0,N=!1,$=null,J=null,L=null,k=null,V=null,he.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:He,disable:_e,bindFramebuffer:Ve,drawBuffers:P,useProgram:le,setBlending:j,setMaterial:Ne,setFlipSided:de,setCullFace:E,setLineWidth:b,setPolygonOffset:z,setScissorTest:ne,activeTexture:te,bindTexture:ie,unbindTexture:Ae,compressedTexImage2D:ue,compressedTexImage3D:Se,texImage2D:Fe,texImage3D:Ee,updateUBOMapping:ut,uniformBlockBinding:Ye,texStorage2D:Ze,texStorage3D:xe,texSubImage2D:ze,texSubImage3D:qe,compressedTexSubImage2D:se,compressedTexSubImage3D:it,scissor:We,viewport:tt,reset:ce}}function Zx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return p?new OffscreenCanvas(E,b):Ko("canvas")}function x(E,b,z,ne){let te=1;if((E.width>ne||E.height>ne)&&(te=ne/Math.max(E.width,E.height)),te<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ie=b?Jo:Math.floor,Ae=ie(te*E.width),ue=ie(te*E.height);u===void 0&&(u=g(Ae,ue));let Se=z?g(Ae,ue):u;return Se.width=Ae,Se.height=ue,Se.getContext("2d").drawImage(E,0,0,Ae,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Ae+"x"+ue+")."),Se}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function f(E){return Wl(E.width)&&Wl(E.height)}function m(E){return o?!1:E.wrapS!==Pn||E.wrapT!==Pn||E.minFilter!==on&&E.minFilter!==xn}function _(E,b){return E.generateMipmaps&&b&&E.minFilter!==on&&E.minFilter!==xn}function y(E){n.generateMipmap(E)}function v(E,b,z,ne,te=!1){if(o===!1)return b;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie=b;if(b===n.RED&&(z===n.FLOAT&&(ie=n.R32F),z===n.HALF_FLOAT&&(ie=n.R16F),z===n.UNSIGNED_BYTE&&(ie=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.R8UI),z===n.UNSIGNED_SHORT&&(ie=n.R16UI),z===n.UNSIGNED_INT&&(ie=n.R32UI),z===n.BYTE&&(ie=n.R8I),z===n.SHORT&&(ie=n.R16I),z===n.INT&&(ie=n.R32I)),b===n.RG&&(z===n.FLOAT&&(ie=n.RG32F),z===n.HALF_FLOAT&&(ie=n.RG16F),z===n.UNSIGNED_BYTE&&(ie=n.RG8)),b===n.RGBA){let Ae=te?qo:gt.getTransfer(ne);z===n.FLOAT&&(ie=n.RGBA32F),z===n.HALF_FLOAT&&(ie=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ie=Ae===bt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function R(E,b,z){return _(E,z)===!0||E.isFramebufferTexture&&E.minFilter!==on&&E.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){return E===on||E===vh||E===nl?n.NEAREST:n.LINEAR}function A(E){let b=E.target;b.removeEventListener("dispose",A),M(b),b.isVideoTexture&&h.delete(b)}function O(E){let b=E.target;b.removeEventListener("dispose",O),N(b)}function M(E){let b=i.get(E);if(b.__webglInit===void 0)return;let z=E.source,ne=d.get(z);if(ne){let te=ne[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(E),Object.keys(ne).length===0&&d.delete(z)}i.remove(E)}function S(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let z=E.source,ne=d.get(z);delete ne[b.__cacheKey],a.memory.textures--}function N(E){let b=E.texture,z=i.get(E),ne=i.get(b);if(ne.__webglTexture!==void 0&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(z.__webglFramebuffer[te]))for(let ie=0;ie<z.__webglFramebuffer[te].length;ie++)n.deleteFramebuffer(z.__webglFramebuffer[te][ie]);else n.deleteFramebuffer(z.__webglFramebuffer[te]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[te])}else{if(Array.isArray(z.__webglFramebuffer))for(let te=0;te<z.__webglFramebuffer.length;te++)n.deleteFramebuffer(z.__webglFramebuffer[te]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let te=0;te<z.__webglColorRenderbuffer.length;te++)z.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[te]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let te=0,ie=b.length;te<ie;te++){let Ae=i.get(b[te]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(b[te])}i.remove(b),i.remove(E)}let $=0;function J(){$=0}function L(){let E=$;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function k(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function V(E,b){let z=i.get(E);if(E.isVideoTexture&&Ne(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,E,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function D(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){he(z,E,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function F(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){he(z,E,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function U(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){be(z,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let X={[Go]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},Z={[on]:n.NEAREST,[vh]:n.NEAREST_MIPMAP_NEAREST,[nl]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Cp]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},ee={[Hp]:n.NEVER,[Yp]:n.ALWAYS,[Vp]:n.LESS,[ld]:n.LEQUAL,[Gp]:n.EQUAL,[qp]:n.GEQUAL,[Wp]:n.GREATER,[Xp]:n.NOTEQUAL};function H(E,b,z){if(z?(n.texParameteri(E,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,X[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Z[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Z[b.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Pn||b.wrapT!==Pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,T(b.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==on&&b.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===on||b.minFilter!==nl&&b.minFilter!==Ar||b.type===bi&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===Rr&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(E,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function q(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));let ne=b.source,te=d.get(ne);te===void 0&&(te={},d.set(ne,te));let ie=k(b);if(ie!==E.__cacheKey){te[ie]===void 0&&(te[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[ie].usedTimes++;let Ae=te[E.__cacheKey];Ae!==void 0&&(te[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(b)),E.__cacheKey=ie,E.__webglTexture=te[ie].texture}return z}function he(E,b,z){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);let te=q(E,b),ie=b.source;t.bindTexture(ne,E.__webglTexture,n.TEXTURE0+z);let Ae=i.get(ie);if(ie.version!==Ae.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let ue=gt.getPrimaries(gt.workingColorSpace),Se=b.colorSpace===yn?null:gt.getPrimaries(b.colorSpace),ze=b.colorSpace===yn||ue===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let qe=m(b)&&f(b.image)===!1,se=x(b.image,qe,!1,s.maxTextureSize);se=de(b,se);let it=f(se)||o,Ze=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Fe=v(b.internalFormat,Ze,xe,b.colorSpace,b.isVideoTexture);H(ne,b,it);let Ee,We=b.mipmaps,tt=o&&b.isVideoTexture!==!0&&Fe!==rd,ut=Ae.__version===void 0||te===!0,Ye=R(b,se,it);if(b.isDepthTexture)Fe=n.DEPTH_COMPONENT,o?b.type===bi?Fe=n.DEPTH_COMPONENT32F:b.type===Mi?Fe=n.DEPTH_COMPONENT24:b.type===Vi?Fe=n.DEPTH24_STENCIL8:Fe=n.DEPTH_COMPONENT16:b.type===bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Gi&&Fe===n.DEPTH_COMPONENT&&b.type!==wc&&b.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Mi,xe=r.convert(b.type)),b.format===Us&&Fe===n.DEPTH_COMPONENT&&(Fe=n.DEPTH_STENCIL,b.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Vi,xe=r.convert(b.type))),ut&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Fe,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Ze,xe,null));else if(b.isDataTexture)if(We.length>0&&it){tt&&ut&&t.texStorage2D(n.TEXTURE_2D,Ye,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,xe,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ze,xe,Ee.data);b.generateMipmaps=!1}else tt?(ut&&t.texStorage2D(n.TEXTURE_2D,Ye,Fe,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,Ze,xe,se.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Ze,xe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Fe,We[0].width,We[0].height,se.depth);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],b.format!==Ln?Ze!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,se.depth,Ze,Ee.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Fe,Ee.width,Ee.height,se.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,se.depth,Ze,xe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Fe,Ee.width,Ee.height,se.depth,0,Ze,xe,Ee.data)}else{tt&&ut&&t.texStorage2D(n.TEXTURE_2D,Ye,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],b.format!==Ln?Ze!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Ze,xe,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ee.width,Ee.height,0,Ze,xe,Ee.data)}else if(b.isDataArrayTexture)tt?(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Fe,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ze,xe,se.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,se.width,se.height,se.depth,0,Ze,xe,se.data);else if(b.isData3DTexture)tt?(ut&&t.texStorage3D(n.TEXTURE_3D,Ye,Fe,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ze,xe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,se.width,se.height,se.depth,0,Ze,xe,se.data);else if(b.isFramebufferTexture){if(ut)if(tt)t.texStorage2D(n.TEXTURE_2D,Ye,Fe,se.width,se.height);else{let ce=se.width,I=se.height;for(let pe=0;pe<Ye;pe++)t.texImage2D(n.TEXTURE_2D,pe,Fe,ce,I,0,Ze,xe,null),ce>>=1,I>>=1}}else if(We.length>0&&it){tt&&ut&&t.texStorage2D(n.TEXTURE_2D,Ye,Fe,We[0].width,We[0].height);for(let ce=0,I=We.length;ce<I;ce++)Ee=We[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ze,xe,Ee):t.texImage2D(n.TEXTURE_2D,ce,Fe,Ze,xe,Ee);b.generateMipmaps=!1}else tt?(ut&&t.texStorage2D(n.TEXTURE_2D,Ye,Fe,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,xe,se)):t.texImage2D(n.TEXTURE_2D,0,Fe,Ze,xe,se);_(b,it)&&y(ne),Ae.__version=ie.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function be(E,b,z){if(b.image.length!==6)return;let ne=q(E,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ie=i.get(te);if(te.version!==ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);let Ae=gt.getPrimaries(gt.workingColorSpace),ue=b.colorSpace===yn?null:gt.getPrimaries(b.colorSpace),Se=b.colorSpace===yn||Ae===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ze=b.isCompressedTexture||b.image[0].isCompressedTexture,qe=b.image[0]&&b.image[0].isDataTexture,se=[];for(let ce=0;ce<6;ce++)!ze&&!qe?se[ce]=x(b.image[ce],!1,!0,s.maxCubemapSize):se[ce]=qe?b.image[ce].image:b.image[ce],se[ce]=de(b,se[ce]);let it=se[0],Ze=f(it)||o,xe=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),Ee=v(b.internalFormat,xe,Fe,b.colorSpace),We=o&&b.isVideoTexture!==!0,tt=ie.__version===void 0||ne===!0,ut=R(b,it,Ze);H(n.TEXTURE_CUBE_MAP,b,Ze);let Ye;if(ze){We&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,it.width,it.height);for(let ce=0;ce<6;ce++){Ye=se[ce].mipmaps;for(let I=0;I<Ye.length;I++){let pe=Ye[I];b.format!==Ln?xe!==null?We?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,pe.width,pe.height,xe,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Ee,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,pe.width,pe.height,xe,Fe,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Ee,pe.width,pe.height,0,xe,Fe,pe.data)}}}else{Ye=b.mipmaps,We&&tt&&(Ye.length>0&&ut++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,se[0].width,se[0].height));for(let ce=0;ce<6;ce++)if(qe){We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,se[ce].width,se[ce].height,xe,Fe,se[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ee,se[ce].width,se[ce].height,0,xe,Fe,se[ce].data);for(let I=0;I<Ye.length;I++){let me=Ye[I].image[ce].image;We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,me.width,me.height,xe,Fe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Ee,me.width,me.height,0,xe,Fe,me.data)}}else{We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,xe,Fe,se[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ee,xe,Fe,se[ce]);for(let I=0;I<Ye.length;I++){let pe=Ye[I];We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,xe,Fe,pe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Ee,xe,Fe,pe.image[ce])}}}_(b,Ze)&&y(n.TEXTURE_CUBE_MAP),ie.__version=te.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ge(E,b,z,ne,te,ie){let Ae=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Se=v(z.internalFormat,Ae,ue,z.colorSpace);if(!i.get(b).__hasExternalTextures){let qe=Math.max(1,b.width>>ie),se=Math.max(1,b.height>>ie);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ie,Se,qe,se,b.depth,0,Ae,ue,null):t.texImage2D(te,ie,Se,qe,se,0,Ae,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,te,i.get(z).__webglTexture,0,ae(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,te,i.get(z).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(E,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let ne=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||j(b)){let te=b.depthTexture;te&&te.isDepthTexture&&(te.type===bi?ne=n.DEPTH_COMPONENT32F:te.type===Mi&&(ne=n.DEPTH_COMPONENT24));let ie=ae(b);j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,ne,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,ne,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ne,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){let ne=ae(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,b.width,b.height):j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let ne=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let te=0;te<ne.length;te++){let ie=ne[te],Ae=r.convert(ie.format,ie.colorSpace),ue=r.convert(ie.type),Se=v(ie.internalFormat,Ae,ue,ie.colorSpace),ze=ae(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Se,b.width,b.height):j(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let ne=i.get(b.depthTexture).__webglTexture,te=ae(b);if(b.depthTexture.format===Gi)j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(b.depthTexture.format===Us)j(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function _e(E){let b=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");He(b.__webglFramebuffer,E)}else if(z){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ue(b.__webglDepthbuffer[ne],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Ue(b.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(E,b,z){let ne=i.get(E);b!==void 0&&ge(ne.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&_e(E)}function P(E){let b=E.texture,z=i.get(E),ne=i.get(b);E.addEventListener("dispose",O),E.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++);let te=E.isWebGLCubeRenderTarget===!0,ie=E.isWebGLMultipleRenderTargets===!0,Ae=f(E)||o;if(te){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Se=0;Se<b.mipmaps.length;Se++)z.__webglFramebuffer[ue][Se]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ie)if(s.drawBuffers){let ue=E.texture;for(let Se=0,ze=ue.length;Se<ze;Se++){let qe=i.get(ue[Se]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&j(E)===!1){let ue=ie?b:[b];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){let ze=ue[Se];z.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Se]);let qe=r.convert(ze.format,ze.colorSpace),se=r.convert(ze.type),it=v(ze.internalFormat,qe,se,ze.colorSpace,E.isXRRenderTarget===!0),Ze=ae(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,it,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,z.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),H(n.TEXTURE_CUBE_MAP,b,Ae);for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)ge(z.__webglFramebuffer[ue][Se],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se);else ge(z.__webglFramebuffer[ue],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(b,Ae)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let ue=E.texture;for(let Se=0,ze=ue.length;Se<ze;Se++){let qe=ue[Se],se=i.get(qe);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),H(n.TEXTURE_2D,qe,Ae),ge(z.__webglFramebuffer,E,qe,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),_(qe,Ae)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,ne.__webglTexture),H(ue,b,Ae),o&&b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)ge(z.__webglFramebuffer[Se],E,b,n.COLOR_ATTACHMENT0,ue,Se);else ge(z.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,ue,0);_(b,Ae)&&y(ue),t.unbindTexture()}E.depthBuffer&&_e(E)}function le(E){let b=f(E)||o,z=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ne=0,te=z.length;ne<te;ne++){let ie=z[ne];if(_(ie,b)){let Ae=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ie).__webglTexture;t.bindTexture(Ae,ue),y(Ae),t.unbindTexture()}}}function Q(E){if(o&&E.samples>0&&j(E)===!1){let b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],z=E.width,ne=E.height,te=n.COLOR_BUFFER_BIT,ie=[],Ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(E),Se=E.isWebGLMultipleRenderTargets===!0;if(Se)for(let ze=0;ze<b.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ze=0;ze<b.length;ze++){ie.push(n.COLOR_ATTACHMENT0+ze),E.depthBuffer&&ie.push(Ae);let qe=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(qe===!1&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Se&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ze]),qe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ae]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ae])),Se){let se=i.get(b[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,z,ne,0,0,z,ne,te,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let ze=0;ze<b.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ze]);let qe=i.get(b[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function ae(E){return Math.min(s.maxSamples,E.samples)}function j(E){let b=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function de(E,b){let z=E.colorSpace,ne=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Gl||z!==ii&&z!==yn&&(gt.getTransfer(z)===bt?o===!1?e.has("EXT_sRGB")===!0&&ne===Ln?(E.format=Gl,E.minFilter=xn,E.generateMipmaps=!1):b=jo.sRGBToLinear(b):(ne!==Ln||te!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=V,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=Ve,this.setupRenderTarget=P,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=j}function Jx(n,e,t){let i=t.isWebGL2;function s(r,a=yn){let o,l=gt.getTransfer(a);if(r===wi)return n.UNSIGNED_BYTE;if(r===ed)return n.UNSIGNED_SHORT_4_4_4_4;if(r===td)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Pp)return n.BYTE;if(r===Lp)return n.SHORT;if(r===wc)return n.UNSIGNED_SHORT;if(r===Qu)return n.INT;if(r===Mi)return n.UNSIGNED_INT;if(r===bi)return n.FLOAT;if(r===Rr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ip)return n.ALPHA;if(r===Ln)return n.RGBA;if(r===Dp)return n.LUMINANCE;if(r===Up)return n.LUMINANCE_ALPHA;if(r===Gi)return n.DEPTH_COMPONENT;if(r===Us)return n.DEPTH_STENCIL;if(r===Gl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Np)return n.RED;if(r===nd)return n.RED_INTEGER;if(r===Fp)return n.RG;if(r===id)return n.RG_INTEGER;if(r===sd)return n.RGBA_INTEGER;if(r===il||r===sl||r===rl||r===ol)if(l===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ol)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mh||r===bh||r===Sh||r===Eh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Mh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Eh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===wh||r===Th)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===wh)return l===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Th)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===Fh||r===Oh||r===kh||r===zh||r===Bh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ah)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ih)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Oh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===al||r===Hh||r===Vh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===al)return l===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Gh||r===Wh||r===Xh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===al)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function jx(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,ud(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Wt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Wt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(f.envMap.value=_,f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),e.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qx(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",f));let R=y.program;i.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),R=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){let O=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,S=O.length;M<S;M++){let N=O[M];if(p(N,T,M,R)===!0){let $=N.__offset,J=Array.isArray(N.value)?N.value:[N.value],L=0;for(let k=0;k<J.length;k++){let V=J[k],D=x(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,$+L,N.__data)):V.isMatrix3?(N.__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,v,R){let T=_.value,A=y+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let O=R[A];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return R[A]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,R=16;for(let A=0,O=y.length;A<O;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,N=M.length;S<N;S++){let $=M[S],J=Array.isArray($.value)?$.value:[$.value];for(let L=0,k=J.length;L<k;L++){let V=J[L],D=x(V),F=v%R;F!==0&&R-F<D.boundary&&(v+=R-F),$.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=D.storage}}}let T=v%R;return T>0&&(v+=R-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function f(_){let y=_.target;y.removeEventListener("dispose",f);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}function Do(n,e,t,i,s,r){Es.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(mr.x=r*Es.x-s*Es.y,mr.y=s*Es.x+r*Es.y):mr.copy(Es),n.copy(e),n.x+=mr.x,n.y+=mr.y,n.applyMatrix4(yd)}function Bu(n,e,t,i,s,r,a){let o=oc.distanceSqToPoint(n);if(o<t){let l=new C;oc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}function Cc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function Hu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ty(n,e){let t=1-n;return t*t*e}function ny(n,e){return 2*(1-n)*n*e}function iy(n,e){return n*n*e}function Er(n,e,t,i){return ty(n,e)+ny(n,t)+iy(n,i)}function sy(n,e){let t=1-n;return t*t*t*e}function ry(n,e){let t=1-n;return 3*t*t*n*e}function oy(n,e){return 3*(1-n)*n*n*e}function ay(n,e){return n*n*n*e}function wr(n,e,t,i,s){return sy(n,e)+ry(n,t)+oy(n,i)+ay(n,s)}function _d(n,e,t,i,s){let r,a;if(s===Ey(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Vu(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Vu(r,n[r],n[r+1],a);return a&&wa(a,a.next)&&(zr(a),a=a.next),a}function Zi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wa(t,t.next)||At(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Or(n,e,t,i,s,r,a){if(!n)return;!a&&r&&yy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?hy(n,i,s,r):cy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),zr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=uy(Zi(n),e,t),Or(n,e,t,i,s,r,2)):a===2&&dy(n,e,t,i,s,r):Or(Zi(n),e,t,i,s,r,1);break}}}function cy(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Rs(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=uc(p,g,e,t,i),_=uc(x,f,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Rs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Rs(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Rs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Rs(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!wa(s,r)&&vd(s,i,i.next,r)&&kr(s,r)&&kr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),zr(i),zr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function dy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&My(a,o)){let l=Md(a,o);a=Zi(a,a.next),l=Zi(l,l.next),Or(a,e,t,i,s,r,0),Or(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fy(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=_d(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(vy(c));for(s.sort(py),r=0;r<s.length;r++)t=my(s[r],t);return t}function py(n,e){return n.x-e.x}function my(n,e){let t=gy(n,e);if(!t)return e;let i=Md(t,n);return Zi(i,i.next),Zi(t,t.next)}function gy(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Rs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),kr(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&xy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function xy(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function yy(n,e,t,i){let s=n;do s.z===0&&(s.z=uc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_y(s)}function _y(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function uc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function My(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!by(n,e)&&(kr(n,e)&&kr(e,n)&&Sy(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||wa(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wa(n,e){return n.x===e.x&&n.y===e.y}function vd(n,e,t,i){let s=zo(At(n,e,t)),r=zo(At(n,e,i)),a=zo(At(t,i,n)),o=zo(At(t,i,e));return!!(s!==r&&a!==o||s===0&&ko(n,t,e)||r===0&&ko(n,i,e)||a===0&&ko(t,n,i)||o===0&&ko(t,e,i))}function ko(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zo(n){return n>0?1:n<0?-1:0}function by(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function kr(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function Sy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Md(n,e){let t=new dc(n.i,n.x,n.y),i=new dc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vu(n,e,t,i){let s=new dc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ey(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Gu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Ty(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Bo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Kf,mh,jf,Zu,Ju,ei,Wn,Wt,tn,Si,Cs,Xn,gh,xh,Qf,Bi,ep,tp,yh,_h,np,ip,sp,rp,Ol,kl,op,ap,lp,cp,hp,up,dp,fp,pp,mp,gp,xp,Vo,yp,_p,vp,Mp,Ku,bp,Sp,Ei,Ep,wp,Tp,va,Ap,Rp,ju,Is,Ds,zl,Bl,Ma,Go,Pn,Hl,on,vh,nl,xn,Cp,Ar,wi,Pp,Lp,wc,Qu,Mi,bi,Rr,ed,td,Vi,Ip,Ln,Dp,Up,Gi,Us,Np,nd,Fp,id,sd,il,sl,rl,ol,Mh,bh,Sh,Eh,rd,wh,Th,Ah,Rh,Ch,Ph,Lh,Ih,Dh,Uh,Nh,Fh,Oh,kh,zh,Bh,al,Hh,Vh,Op,Gh,Wh,Xh,Wo,Xo,ll,qh,Yh,$h,od,Wi,kp,zp,ad,Bp,yn,Rt,ii,Tc,ba,qo,bt,Yo,$o,rs,Zh,Hp,Vp,Gp,ld,Wp,Xp,qp,Yp,Vl,Jh,Gl,ti,Zo,Ti,Qt,Kh,vr,Cr,Sa,oe,Ke,cl,jh,Qh,eu,lo,c0,gt,os,jo,h0,Qo,u0,_n,wt,Xl,si,ea,ql,an,C,dl,tu,vn,Zn,An,co,as,ls,cs,gi,xi,Ni,hr,ho,uo,Fi,d0,ur,pl,Ai,Jn,ml,fo,yi,gl,po,xl,ta,at,hs,Rn,f0,p0,_i,mo,un,nu,iu,Xi,na,m0,su,us,Kn,go,dr,g0,x0,ru,ou,au,y0,_0,Zt,Cn,jn,yl,Qn,ds,fs,lu,_l,vl,Ml,xo,ni,hd,vi,yo,Xe,en,v0,ri,Mn,It,_o,Ut,ia,sa,Qe,M0,gn,Sl,ps,dn,fr,Gt,xt,cu,Oi,vo,hu,ms,gs,xs,El,Mo,bo,So,Eo,uu,du,fu,wo,To,Te,oi,E0,w0,T0,In,ra,$t,ys,_s,Yl,oa,$l,wl,A0,R0,fn,ki,Ro,Pr,ai,P0,L0,I0,D0,U0,N0,F0,O0,k0,z0,B0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,em,tm,nm,im,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,bm,Sm,Em,wm,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,Fm,Om,km,zm,Bm,Hm,Vm,Gm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,jm,Qm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Mg,bg,Sg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ug,Ng,Fg,Og,kg,zg,Bg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,e1,t1,n1,i1,s1,r1,o1,a1,l1,Je,fe,Hn,Co,Lr,Ts,pu,Hi,Tl,mu,Al,Rl,Cl,zi,vs,gu,qi,aa,fd,pd,md,gd,xd,vu,Mu,bu,Su,Eu,Zl,Jl,Kl,Pl,Ls,fx,px,Sx,Ex,Tx,Ux,Ql,ec,Hx,tc,nc,Xx,qx,ic,nt,Kx,Sr,sc,Fs,rc,Yi,la,sn,Ir,Os,Ms,pr,bs,Ss,Es,mr,yd,Lo,gr,Io,Nu,Ll,Fu,ks,Dr,ws,Ou,Uo,ku,ey,xr,yr,ca,Ur,zu,oc,No,Fo,zs,$i,bn,Nr,ac,Oo,Il,Dl,Ul,li,ha,lc,ua,cc,da,fa,pa,ma,hc,Bs,Fr,ln,ga,Hs,ly,Tr,Br,wy,Ji,Hr,Vs,cn,xa,Gs,fc,pc,mc,Dn,Ki,gc,xc,yc,Vr,ji,_c,vc,Ry,Mc,Gr,Wr,Nl,Xu,qu,ya,Yu,_r,Fl,bc,Ws,Sc,Xs,Pc,Cy,Lc,Py,Ly,Iy,Dy,Uy,Ny,Fy,Ec,Et,L_,$u,Ho,_a,Ri=Kt(()=>{/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Kf=0,mh=1,jf=2,Zu=1,Ju=2,ei=3,Wn=0,Wt=1,tn=2,Si=0,Cs=1,Xn=2,gh=3,xh=4,Qf=5,Bi=100,ep=101,tp=102,yh=103,_h=104,np=200,ip=201,sp=202,rp=203,Ol=204,kl=205,op=206,ap=207,lp=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,mp=0,gp=1,xp=2,Vo=3,yp=4,_p=5,vp=6,Mp=7,Ku=0,bp=1,Sp=2,Ei=0,Ep=1,wp=2,Tp=3,va=4,Ap=5,Rp=6,ju=300,Is=301,Ds=302,zl=303,Bl=304,Ma=306,Go=1e3,Pn=1001,Hl=1002,on=1003,vh=1004,nl=1005,xn=1006,Cp=1007,Ar=1008,wi=1009,Pp=1010,Lp=1011,wc=1012,Qu=1013,Mi=1014,bi=1015,Rr=1016,ed=1017,td=1018,Vi=1020,Ip=1021,Ln=1023,Dp=1024,Up=1025,Gi=1026,Us=1027,Np=1028,nd=1029,Fp=1030,id=1031,sd=1033,il=33776,sl=33777,rl=33778,ol=33779,Mh=35840,bh=35841,Sh=35842,Eh=35843,rd=36196,wh=37492,Th=37496,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Lh=37812,Ih=37813,Dh=37814,Uh=37815,Nh=37816,Fh=37817,Oh=37818,kh=37819,zh=37820,Bh=37821,al=36492,Hh=36494,Vh=36495,Op=36283,Gh=36284,Wh=36285,Xh=36286,Wo=2300,Xo=2301,ll=2302,qh=2400,Yh=2401,$h=2402,od=3e3,Wi=3001,kp=3200,zp=3201,ad=0,Bp=1,yn="",Rt="srgb",ii="srgb-linear",Tc="display-p3",ba="display-p3-linear",qo="linear",bt="srgb",Yo="rec709",$o="p3",rs=7680,Zh=519,Hp=512,Vp=513,Gp=514,ld=515,Wp=516,Xp=517,qp=518,Yp=519,Vl=35044,Jh="300 es",Gl=1035,ti=2e3,Zo=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,vr=Math.PI/180,Cr=180/Math.PI;Sa={DEG2RAD:vr,RAD2DEG:Cr,generateUUID:Gn,clamp:Dt,euclideanModulo:Ac,mapLinear:$p,inverseLerp:Zp,lerp:Mr,damp:Jp,pingpong:Kp,smoothstep:jp,smootherstep:Qp,randInt:e0,randFloat:t0,randFloatSpread:n0,seededRandom:i0,degToRad:s0,radToDeg:r0,isPowerOfTwo:Wl,ceilPowerOfTwo:o0,floorPowerOfTwo:Jo,setQuaternionFromProperEuler:a0,normalize:mt,denormalize:Vn},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],_=s[1],y=s[4],v=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*x+o*_+l*R,r[3]=a*f+o*y+l*T,r[6]=a*m+o*v+l*A,r[1]=c*x+h*_+u*R,r[4]=c*f+h*y+u*T,r[7]=c*m+h*v+u*A,r[2]=d*x+p*_+g*R,r[5]=d*f+p*y+g*T,r[8]=d*m+p*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cl.makeScale(e,t)),this}rotate(e){return this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Ke;jh={};Qh=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),eu=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lo={[ii]:{transfer:qo,primaries:Yo,toReference:n=>n,fromReference:n=>n},[Rt]:{transfer:bt,primaries:Yo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ba]:{transfer:qo,primaries:$o,toReference:n=>n.applyMatrix3(eu),fromReference:n=>n.applyMatrix3(Qh)},[Tc]:{transfer:bt,primaries:$o,toReference:n=>n.convertSRGBToLinear().applyMatrix3(eu),fromReference:n=>n.applyMatrix3(Qh).convertLinearToSRGB()}},c0=new Set([ii,ba]),gt={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!c0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=lo[e].toReference,s=lo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return lo[n].primaries},getTransfer:function(n){return n===yn?qo:lo[n].transfer}};jo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=Ko("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ps(t[i]/255)*255):t[i]=Ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,Qo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Gn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}};u0=0,_n=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pn,s=Pn,r=xn,a=Ar,o=Ln,l=wi,c=n.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Gn(),this.name="",this.source=new Qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Wi?Rt:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Go:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Go:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Rt?Wi:od}set encoding(e){br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wi?Rt:yn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ju;_n.DEFAULT_ANISOTROPY=1;wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,R=(m+1)/2,T=(h+d)/4,A=(u+x)/4,O=(g+f)/4;return y>v&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=A/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=O/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=O/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends Ti{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Wi?Rt:yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new _n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ea=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ql=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let f=1-o,m=l*d+c*p+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,m*_);f=Math.sin(f*T)/R,o=Math.sin(o*T)/R}let v=o*_;if(l=l*f+d*v,c=c*f+p*v,h=h*f+g*v,u=u*f+x*v,f===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new C,tu=new an,vn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),ho.subVectors(this.max,hr),as.subVectors(e.a,hr),ls.subVectors(e.b,hr),cs.subVectors(e.c,hr),gi.subVectors(ls,as),xi.subVectors(cs,ls),Ni.subVectors(as,cs);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Ni.y,Ni.x,0];return!fl(t,as,ls,cs,ho)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,as,ls,cs,ho))?!1:(uo.crossVectors(gi,xi),t=[uo.x,uo.y,uo.z],fl(t,as,ls,cs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zn=[new C,new C,new C,new C,new C,new C,new C,new C],An=new C,co=new vn,as=new C,ls=new C,cs=new C,gi=new C,xi=new C,Ni=new C,hr=new C,ho=new C,uo=new C,Fi=new C;d0=new vn,ur=new C,pl=new C,Ai=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):d0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(pl)),this.expandByPoint(ur.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new C,ml=new C,fo=new C,yi=new C,gl=new C,po=new C,xl=new C,ta=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ml.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=yi.dot(this.direction),l=-yi.dot(fo),c=yi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(fo,d),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,s,r){gl.subVectors(t,e),po.subVectors(i,e),xl.crossVectors(gl,po);let a=this.direction.dot(xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let l=o*this.direction.dot(po.crossVectors(yi,po));if(l<0)return null;let c=o*this.direction.dot(gl.cross(yi));if(c<0||l+c>a)return null;let h=-o*yi.dot(xl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(i,un),_i.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(i,un)),_i.normalize(),mo.crossVectors(un,_i),s[0]=_i.x,s[4]=mo.x,s[8]=un.x,s[1]=_i.y,s[5]=mo.y,s[9]=un.y,s[2]=_i.z,s[6]=mo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],_=i[3],y=i[7],v=i[11],R=i[15],T=s[0],A=s[4],O=s[8],M=s[12],S=s[1],N=s[5],$=s[9],J=s[13],L=s[2],k=s[6],V=s[10],D=s[14],F=s[3],U=s[7],X=s[11],Z=s[15];return r[0]=a*T+o*S+l*L+c*F,r[4]=a*A+o*N+l*k+c*U,r[8]=a*O+o*$+l*V+c*X,r[12]=a*M+o*J+l*D+c*Z,r[1]=h*T+u*S+d*L+p*F,r[5]=h*A+u*N+d*k+p*U,r[9]=h*O+u*$+d*V+p*X,r[13]=h*M+u*J+d*D+p*Z,r[2]=g*T+x*S+f*L+m*F,r[6]=g*A+x*N+f*k+m*U,r[10]=g*O+x*$+f*V+m*X,r[14]=g*M+x*J+f*D+m*Z,r[3]=_*T+y*S+v*L+R*F,r[7]=_*A+y*N+v*k+R*U,r[11]=_*O+y*$+v*V+R*X,r[15]=_*M+y*J+v*D+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+f*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],_=u*f*c-x*d*c+x*l*p-o*f*p-u*l*m+o*d*m,y=g*d*c-h*f*c-g*l*p+a*f*p+h*l*m-a*d*m,v=h*x*c-g*u*c+g*o*p-a*x*p-h*o*m+a*u*m,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*f-a*u*f,T=t*_+i*y+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=_*A,e[1]=(x*d*r-u*f*r-x*s*p+i*f*p+u*s*m-i*d*m)*A,e[2]=(o*f*r-x*l*r+x*s*c-i*f*c-o*s*m+i*l*m)*A,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*A,e[4]=y*A,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*A,e[6]=(g*l*r-a*f*r-g*s*c+t*f*c+a*s*m-t*l*m)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*m-t*u*m)*A,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*m+t*o*m)*A,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*A,e[12]=R*A,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*f+t*u*f)*A,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*f-t*o*f)*A,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,f=a*u,m=o*u,_=l*c,y=l*h,v=l*u,R=i.x,T=i.y,A=i.z;return s[0]=(1-(x+m))*R,s[1]=(p+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(d+m))*T,s[6]=(f+_)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(f-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let c=1/r,h=1/a,u=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ti){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===ti)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,p=(i+s)*h,g,x;if(o===ti)g=(a+r)*u,x=-2*u;else if(o===Zo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new C,Rn=new at,f0=new C(0,0,0),p0=new C(1,1,1),_i=new C,mo=new C,un=new C,nu=new at,iu=new an,Xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m0=0,su=new C,us=new an,Kn=new at,go=new C,dr=new C,g0=new C,x0=new an,ru=new C(1,0,0),ou=new C(0,1,0),au=new C(0,0,1),y0={type:"added"},_0={type:"removed"},Zt=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Xi,i=new an,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ke}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(dr,go,this.up):Kn.lookAt(go,dr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Kn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(y0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new C(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Cn=new C,jn=new C,yl=new C,Qn=new C,ds=new C,fs=new C,lu=new C,_l=new C,vl=new C,Ml=new C,xo=!1,ni=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),jn.subVectors(i,t),yl.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(jn),l=Cn.dot(yl),c=jn.dot(jn),h=jn.dot(yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,i,s,r,a,o,l){return xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),xo=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),jn.subVectors(e,t),Cn.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Cn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),xo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,i),fs.subVectors(r,i),_l.subVectors(e,i);let l=ds.dot(_l),c=fs.dot(_l);if(l<=0&&c<=0)return t.copy(i);vl.subVectors(e,s);let h=ds.dot(vl),u=fs.dot(vl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ds,a);Ml.subVectors(e,r);let p=ds.dot(Ml),g=fs.dot(Ml);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(fs,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return lu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(lu,o);let m=1/(f+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},yo={h:0,s:0,l:0};Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Ac(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bl(a,r,e+1/3),this.g=bl(a,r,e),this.b=bl(a,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=hl(e.r),this.g=hl(e.g),this.b=hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return gt.fromWorkingColorSpace(en.copy(this),e),Math.round(Dt(en.r*255,0,255))*65536+Math.round(Dt(en.g*255,0,255))*256+Math.round(Dt(en.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Rt){gt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yo);let i=Mr(vi.h,yo.h,t),s=Mr(vi.s,yo.s,t),r=Mr(vi.l,yo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Xe;Xe.NAMES=hd;v0=0,ri=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Cs,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=kl,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ol&&(i.blendSrc=this.blendSrc),this.blendDst!==kl&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},It=new C,_o=new oe,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}},ia=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sa=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Qe=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},M0=0,gn=new at,Sl=new Zt,ps=new C,dn=new vn,fr=new vn,Gt=new C,xt=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?sa:ia)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(dn.min,fr.min),dn.expandByPoint(Gt),Gt.addVectors(dn.max,fr.max),dn.expandByPoint(Gt)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(e,c),Gt.add(ps)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<o;S++)c[S]=new C,h[S]=new C;let u=new C,d=new C,p=new C,g=new oe,x=new oe,f=new oe,m=new C,_=new C;function y(S,N,$){u.fromArray(s,S*3),d.fromArray(s,N*3),p.fromArray(s,$*3),g.fromArray(a,S*2),x.fromArray(a,N*2),f.fromArray(a,$*2),d.sub(u),p.sub(u),x.sub(g),f.sub(g);let J=1/(x.x*f.y-f.x*x.y);isFinite(J)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(J),_.copy(p).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(J),c[S].add(m),c[N].add(m),c[$].add(m),h[S].add(_),h[N].add(_),h[$].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let S=0,N=v.length;S<N;++S){let $=v[S],J=$.start,L=$.count;for(let k=J,V=J+L;k<V;k+=3)y(i[k+0],i[k+1],i[k+2])}let R=new C,T=new C,A=new C,O=new C;function M(S){A.fromArray(r,S*3),O.copy(A);let N=c[S];R.copy(N),R.sub(A.multiplyScalar(A.dot(N))).normalize(),T.crossVectors(O,N);let J=T.dot(h[S])<0?-1:1;l[S*4]=R.x,l[S*4+1]=R.y,l[S*4+2]=R.z,l[S*4+3]=J}for(let S=0,N=v.length;S<N;++S){let $=v[S],J=$.start,L=$.count;for(let k=J,V=J+L;k<V;k+=3)M(i[k+0]),M(i[k+1]),M(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new at,Oi=new ta,vo=new Ai,hu=new C,ms=new C,gs=new C,xs=new C,El=new C,Mo=new C,bo=new oe,So=new oe,Eo=new oe,uu=new C,du=new C,fu=new C,wo=new C,To=new C,Te=class extends Zt{constructor(e=new xt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,e),a?Mo.addScaledVector(El,h):Mo.addScaledVector(El.sub(t),h))}t.add(Mo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(vo.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(vo,hu)===null||Oi.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,R=y;v<R;v+=3){let T=o.getX(v),A=o.getX(v+1),O=o.getX(v+2);s=Ao(this,m,e,i,c,h,u,T,A,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);s=Ao(this,a,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,R=y;v<R;v+=3){let T=v,A=v+1,O=v+2;s=Ao(this,m,e,i,c,h,u,T,A,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let _=f,y=f+1,v=f+2;s=Ao(this,a,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};oi=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(x,f,m,_,y,v,R,T,A,O,M){let S=v/A,N=R/O,$=v/2,J=R/2,L=T/2,k=A+1,V=O+1,D=0,F=0,U=new C;for(let X=0;X<V;X++){let Z=X*N-J;for(let ee=0;ee<k;ee++){let H=ee*S-$;U[x]=H*_,U[f]=Z*y,U[m]=L,c.push(U.x,U.y,U.z),U[x]=0,U[f]=0,U[m]=T>0?1:-1,h.push(U.x,U.y,U.z),u.push(ee/A),u.push(1-X/O),D+=1}}for(let X=0;X<O;X++)for(let Z=0;Z<A;Z++){let ee=d+Z+k*X,H=d+Z+k*(X+1),q=d+(Z+1)+k*(X+1),he=d+(Z+1)+k*X;l.push(ee,H,he),l.push(H,q,he),F+=6}o.addGroup(p,F,M),p+=F,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};E0={clone:Ns,merge:rn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ra=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$t=class extends ra{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,_s=1,Yl=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ys,_s,e,t);s.layers=this.layers,this.add(s);let r=new $t(ys,_s,e,t);r.layers=this.layers,this.add(r);let a=new $t(ys,_s,e,t);a.layers=this.layers,this.add(a);let o=new $t(ys,_s,e,t);o.layers=this.layers,this.add(o);let l=new $t(ys,_s,e,t);l.layers=this.layers,this.add(l);let c=new $t(ys,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oa=class extends _n{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Wi?Rt:yn),this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Si});r.uniforms.tEquirect.value=t;let a=new Te(s,r),o=t.minFilter;return t.minFilter===Ar&&(t.minFilter=xn),new Yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wl=new C,A0=new C,R0=new Ke,fn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wl.subVectors(i,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R0.getNormalMatrix(e),s=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Ai,Ro=new C,Pr=class{constructor(e=new fn,t=new fn,i=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],f=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,f-p,v-m).normalize(),i[1].setComponents(l+r,d+c,f+p,v+m).normalize(),i[2].setComponents(l+a,d+h,f+g,v+_).normalize(),i[3].setComponents(l-a,d-h,f-g,v-_).normalize(),i[4].setComponents(l-o,d-u,f-x,v-y).normalize(),t===ti)i[5].setComponents(l+o,d+u,f+x,v+y).normalize();else if(t===Zo)i[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ai=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let _=m*d-a;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),f.push(y/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,v=_+c*(m+1),R=_+1+c*(m+1),T=_+1+c*m;p.push(y,v,T),p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`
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
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,o1=`uniform vec3 color;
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
}`,a1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:I0,alphamap_pars_fragment:D0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:k0,batching_vertex:z0,begin_vertex:B0,beginnormal_vertex:H0,bsdfs:V0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:$0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:j0,common:Q0,cube_uv_reflection_fragment:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_fragment:ym,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:Mm,lights_pars_begin:bm,lights_toon_fragment:Em,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Im,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:km,map_particle_fragment:zm,map_particle_pars_fragment:Bm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Vm,morphcolor_vertex:Gm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:og,dithering_fragment:ag,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:dg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:yg,specularmap_fragment:_g,specularmap_pars_fragment:vg,tonemapping_fragment:Mg,tonemapping_pars_fragment:bg,transmission_fragment:Sg,transmission_pars_fragment:Eg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Ig,cube_vert:Dg,cube_frag:Ug,depth_vert:Ng,depth_frag:Fg,distanceRGBA_vert:Og,distanceRGBA_frag:kg,equirect_vert:zg,equirect_frag:Bg,linedashed_vert:Hg,linedashed_frag:Vg,meshbasic_vert:Gg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:$g,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Kg,meshphong_frag:jg,meshphysical_vert:Qg,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:o1,sprite_vert:a1,sprite_frag:l1},fe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Hn={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Hn.physical={uniforms:rn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Co={r:0,b:0,g:0};Lr=class extends ra{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ts=4,pu=[.125,.215,.35,.446,.526,.582],Hi=20,Tl=new Lr,mu=new Xe,Al=null,Rl=0,Cl=0,zi=(1+Math.sqrt(5))/2,vs=1/zi,gu=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,zi,vs),new C(0,zi,-vs),new C(vs,0,zi),new C(-vs,0,zi),new C(zi,vs,0),new C(-zi,vs,0)],qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),e.scissorTest=!1,Po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Rr,format:Ln,colorSpace:ii,depthBuffer:!1},s=xu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(r)),this._blurMaterial=g1(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,i,s){let o=new $t(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(mu),h.toneMapping=Ei,h.autoClear=!1;let p=new Mn({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new Te(new oi,p),x=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,x=!0):(p.color.copy(mu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;Po(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Po(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Tl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gu[(s-1)%gu.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):Hi;f>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Hi}`);let m=[],_=0;for(let A=0;A<Hi;++A){let O=A/x,M=Math.exp(-O*O/2);m.push(M),A===0?_+=M:A<f&&(_+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],R=3*v*(s>y-Ts?s-y+Ts:0),T=4*(this._cubeSize-v);Po(t,R,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Tl)}};aa=class extends _n{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Gi,h!==Gi&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Gi&&(i=Mi),i===void 0&&h===Us&&(i=Vi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fd=new _n,pd=new aa(1,1);pd.compareFunction=ld;md=new ea,gd=new ql,xd=new oa,vu=[],Mu=[],bu=new Float32Array(16),Su=new Float32Array(9),Eu=new Float32Array(4);Zl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}},Jl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Pl=/(\w+)(\])?(\[|\.)?/g;Ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};fx=37297,px=0;Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;Ex=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ux=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ec(e),t.set(e,i)),i}},ec=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};Hx=0;tc=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`;ic=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sc=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=t.getContextAttributes(),f=null,m=null,_=[],y=[],v=new oe,R=null,T=new $t;T.layers.enable(1),T.viewport=new wt;let A=new $t;A.layers.enable(2),A.viewport=new wt;let O=[T,A],M=new ic;M.layers.enable(1),M.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=_[H];return q===void 0&&(q=new Sr,_[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=_[H];return q===void 0&&(q=new Sr,_[H]=q),q.getGripSpace()},this.getHand=function(H){let q=_[H];return q===void 0&&(q=new Sr,_[H]=q),q.getHandSpace()};function $(H){let q=y.indexOf(H.inputSource);if(q===-1)return;let he=_[q];he!==void 0&&(he.update(H.inputSource,H.frame,c||a),he.dispatchEvent({type:H.type,data:H.inputSource}))}function J(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",L);for(let H=0;H<_.length;H++){let q=y[H];q!==null&&(y[H]=null,_[H].disconnect(q))}S=null,N=null,e.setRenderTarget(f),p=null,d=null,u=null,s=null,m=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",J),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(v),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new si(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let q=null,he=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?Us:Gi,he=x.stencil?Vi:Mi);let ge={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new si(d.textureWidth,d.textureHeight,{format:Ln,type:wi,depthTexture:new aa(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ue=e.properties.get(m);Ue.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(H){for(let q=0;q<H.removed.length;q++){let he=H.removed[q],be=y.indexOf(he);be>=0&&(y[be]=null,_[be].disconnect(he))}for(let q=0;q<H.added.length;q++){let he=H.added[q],be=y.indexOf(he);if(be===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=y.length){y.push(he),be=Ue;break}else if(y[Ue]===null){y[Ue]=he,be=Ue;break}if(be===-1)break}let ge=_[be];ge&&ge.connect(he)}}let k=new C,V=new C;function D(H,q,he){k.setFromMatrixPosition(q.matrixWorld),V.setFromMatrixPosition(he.matrixWorld);let be=k.distanceTo(V),ge=q.projectionMatrix.elements,Ue=he.projectionMatrix.elements,He=ge[14]/(ge[10]-1),_e=ge[14]/(ge[10]+1),Ve=(ge[9]+1)/ge[5],P=(ge[9]-1)/ge[5],le=(ge[8]-1)/ge[0],Q=(Ue[8]+1)/Ue[0],ae=He*le,j=He*Q,Ne=be/(-le+Q),de=Ne*-le;q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(de),H.translateZ(Ne),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let E=He+Ne,b=_e+Ne,z=ae-de,ne=j+(be-de),te=Ve*_e/b*E,ie=P*_e/b*E;H.projectionMatrix.makePerspective(z,ne,te,ie,E,b),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function F(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;M.near=A.near=T.near=H.near,M.far=A.far=T.far=H.far,(S!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,N=M.far);let q=H.parent,he=M.cameras;F(M,q);for(let be=0;be<he.length;be++)F(he[be],q);he.length===2?D(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),U(H,M,q)};function U(H,q,he){he===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Cr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)};let X=null;function Z(H,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let be=!1;he.length!==M.cameras.length&&(M.cameras.length=0,be=!0);for(let ge=0;ge<he.length;ge++){let Ue=he[ge],He=null;if(p!==null)He=p.getViewport(Ue);else{let Ve=u.getViewSubImage(d,Ue);He=Ve.viewport,ge===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let _e=O[ge];_e===void 0&&(_e=new $t,_e.layers.enable(ge),_e.viewport=new wt,O[ge]=_e),_e.matrix.fromArray(Ue.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ue.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(He.x,He.y,He.width,He.height),ge===0&&(M.matrix.copy(_e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),be===!0&&M.cameras.push(_e)}}for(let he=0;he<_.length;he++){let be=y[he],ge=_[he];be!==null&&ge!==void 0&&ge.update(be,q,c||a)}X&&X(H,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let ee=new dd;ee.setAnimationLoop(Z),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}};Fs=class{constructor(e={}){let{canvas:t=l0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this._useLegacyLights=!1,this.toneMapping=Ei,this.toneMappingExposure=1;let y=this,v=!1,R=0,T=0,A=null,O=-1,M=null,S=new wt,N=new wt,$=null,J=new Xe(0),L=0,k=t.width,V=t.height,D=1,F=null,U=null,X=new wt(0,0,k,V),Z=new wt(0,0,k,V),ee=!1,H=new Pr,q=!1,he=!1,be=null,ge=new at,Ue=new oe,He=new C,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return A===null?D:1}let P=i;function le(w,B){for(let W=0;W<w.length;W++){let Y=w[W],G=t.getContext(Y,B);if(G!==null)return G}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let B=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&B.shift(),P=le(B,w),P===null)throw le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,ae,j,Ne,de,E,b,z,ne,te,ie,Ae,ue,Se,ze,qe,se,it,Ze,xe,Fe,Ee,We,tt;function ut(){Q=new y1(P),ae=new d1(P,Q,e),Q.init(ae),Ee=new Jx(P,Q,ae),j=new $x(P,Q,ae),Ne=new M1(P),de=new Fx,E=new Zx(P,Q,j,de,ae,Ee,Ne),b=new p1(y),z=new x1(y),ne=new C0(P,ae),We=new h1(P,Q,ne,ae),te=new _1(P,ne,Ne,We),ie=new w1(P,te,ne,Ne),Ze=new E1(P,ae,E),qe=new f1(de),Ae=new Nx(y,b,z,Q,ae,We,qe),ue=new jx(y,de),Se=new kx,ze=new Wx(Q,ae),it=new c1(y,b,z,j,ie,d,l),se=new Yx(y,ie,ae),tt=new Qx(P,Ne,ae,j),xe=new u1(P,Q,Ne,ae),Fe=new v1(P,Q,Ne,ae),Ne.programs=Ae.programs,y.capabilities=ae,y.extensions=Q,y.properties=de,y.renderLists=Se,y.shadowMap=se,y.state=j,y.info=Ne}ut();let Ye=new sc(y,P);this.xr=Ye,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(k,V,!1))},this.getSize=function(w){return w.set(k,V)},this.setSize=function(w,B,W=!0){if(Ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,V=B,t.width=Math.floor(w*D),t.height=Math.floor(B*D),W===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(k*D,V*D).floor()},this.setDrawingBufferSize=function(w,B,W){k=w,V=B,D=W,t.width=Math.floor(w*W),t.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(X)},this.setViewport=function(w,B,W,Y){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,B,W,Y),j.viewport(S.copy(X).multiplyScalar(D).floor())},this.getScissor=function(w){return w.copy(Z)},this.setScissor=function(w,B,W,Y){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,B,W,Y),j.scissor(N.copy(Z).multiplyScalar(D).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){j.setScissorTest(ee=w)},this.setOpaqueSort=function(w){F=w},this.setTransparentSort=function(w){U=w},this.getClearColor=function(w){return w.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(w=!0,B=!0,W=!0){let Y=0;if(w){let G=!1;if(A!==null){let ve=A.texture.format;G=ve===sd||ve===id||ve===nd}if(G){let ve=A.texture.type,Le=ve===wi||ve===Mi||ve===wc||ve===Vi||ve===ed||ve===td,K=it.getClearColor(),re=it.getClearAlpha(),Me=K.r,Re=K.g,Ce=K.b;Le?(p[0]=Me,p[1]=Re,p[2]=Ce,p[3]=re,P.clearBufferuiv(P.COLOR,0,p)):(g[0]=Me,g[1]=Re,g[2]=Ce,g[3]=re,P.clearBufferiv(P.COLOR,0,g))}else Y|=P.COLOR_BUFFER_BIT}B&&(Y|=P.DEPTH_BUFFER_BIT),W&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Se.dispose(),ze.dispose(),de.dispose(),b.dispose(),z.dispose(),ie.dispose(),We.dispose(),tt.dispose(),Ae.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Pt),Ye.removeEventListener("sessionend",lt),be&&(be.dispose(),be=null),Lt.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let w=Ne.autoReset,B=se.enabled,W=se.autoUpdate,Y=se.needsUpdate,G=se.type;ut(),Ne.autoReset=w,se.enabled=B,se.autoUpdate=W,se.needsUpdate=Y,se.type=G}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function me(w){let B=w.target;B.removeEventListener("dispose",me),Be(B)}function Be(w){Oe(w),de.remove(w)}function Oe(w){let B=de.get(w).programs;B!==void 0&&(B.forEach(function(W){Ae.releaseProgram(W)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,Y,G,ve){B===null&&(B=_e);let Le=G.isMesh&&G.matrixWorld.determinant()<0,K=$r(w,B,W,Y,G);j.setMaterial(Y,Le);let re=W.index,Me=1;if(Y.wireframe===!0){if(re=te.getWireframeAttribute(W),re===void 0)return;Me=2}let Re=W.drawRange,Ce=W.attributes.position,ke=Re.start*Me,yt=(Re.start+Re.count)*Me;ve!==null&&(ke=Math.max(ke,ve.start*Me),yt=Math.min(yt,(ve.start+ve.count)*Me)),re!==null?(ke=Math.max(ke,0),yt=Math.min(yt,re.count)):Ce!=null&&(ke=Math.max(ke,0),yt=Math.min(yt,Ce.count));let st=yt-ke;if(st<0||st===1/0)return;We.setup(G,Y,K,W,re);let _t,et=xe;if(re!==null&&(_t=ne.get(re),et=Fe,et.setIndex(_t)),G.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*Ve()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(G.isLine){let Ge=Y.linewidth;Ge===void 0&&(Ge=1),j.setLineWidth(Ge*Ve()),G.isLineSegments?et.setMode(P.LINES):G.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else G.isPoints?et.setMode(P.POINTS):G.isSprite&&et.setMode(P.TRIANGLES);if(G.isBatchedMesh)et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)et.renderInstances(ke,st,G.count);else if(W.isInstancedBufferGeometry){let Ge=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kn=Math.min(W.instanceCount,Ge);et.renderInstances(ke,st,kn)}else et.render(ke,st)};function ot(w,B,W){w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1?(w.side=Wt,w.needsUpdate=!0,On(w,B,W),w.side=Wn,w.needsUpdate=!0,On(w,B,W),w.side=tn):On(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),f=ze.get(W),f.init(),_.push(f),W.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights(y._useLegacyLights);let Y=new Set;return w.traverse(function(G){let ve=G.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let K=ve[Le];ot(K,W,G),Y.add(K)}else ot(ve,W,G),Y.add(ve)}),_.pop(),f=null,Y},this.compileAsync=function(w,B,W=null){let Y=this.compile(w,B,W);return new Promise(G=>{function ve(){if(Y.forEach(function(Le){de.get(Le).currentProgram.isReady()&&Y.delete(Le)}),Y.size===0){G(w);return}setTimeout(ve,10)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let dt=null;function Ct(w){dt&&dt(w)}function Pt(){Lt.stop()}function lt(){Lt.start()}let Lt=new dd;Lt.setAnimationLoop(Ct),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(w){dt=w,Ye.setAnimationLoop(w),w===null?Lt.stop():Lt.start()},Ye.addEventListener("sessionstart",Pt),Ye.addEventListener("sessionend",lt),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(B),B=Ye.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,A),f=ze.get(w,_.length),f.init(),_.push(f),ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H.setFromProjectionMatrix(ge),he=this.localClippingEnabled,q=qe.init(this.clippingPlanes,he),x=Se.get(w,m.length),x.init(),m.push(x),hn(w,B,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(F,U),this.info.render.frame++,q===!0&&qe.beginShadows();let W=f.state.shadowsArray;if(se.render(W,w,B),q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(x,w),f.setupLights(y._useLegacyLights),B.isArrayCamera){let Y=B.cameras;for(let G=0,ve=Y.length;G<ve;G++){let Le=Y[G];Pi(x,w,Le,Le.viewport)}}else Pi(x,w,B);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,B),We.resetDefaultState(),O=-1,M=null,_.pop(),_.length>0?f=_[_.length-1]:f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function hn(w,B,W,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||H.intersectsSprite(w)){Y&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ge);let Le=ie.update(w),K=w.material;K.visible&&x.push(w,Le,K,W,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||H.intersectsObject(w))){let Le=ie.update(w),K=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),He.copy(Le.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(ge)),Array.isArray(K)){let re=Le.groups;for(let Me=0,Re=re.length;Me<Re;Me++){let Ce=re[Me],ke=K[Ce.materialIndex];ke&&ke.visible&&x.push(w,Le,ke,W,He.z,Ce)}}else K.visible&&x.push(w,Le,K,W,He.z,null)}}let ve=w.children;for(let Le=0,K=ve.length;Le<K;Le++)hn(ve[Le],B,W,Y)}function Pi(w,B,W,Y){let G=w.opaque,ve=w.transmissive,Le=w.transparent;f.setupLightsView(W),q===!0&&qe.setGlobalState(y.clippingPlanes,W),ve.length>0&&Nn(G,ve,B,W),Y&&j.viewport(S.copy(Y)),G.length>0&&Tn(G,B,W),ve.length>0&&Tn(ve,B,W),Le.length>0&&Tn(Le,B,W),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Nn(w,B,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ve=ae.isWebGL2;be===null&&(be=new si(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Rr:wi,minFilter:Ar,samples:ve?4:0})),y.getDrawingBufferSize(Ue),ve?be.setSize(Ue.x,Ue.y):be.setSize(Jo(Ue.x),Jo(Ue.y));let Le=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(J),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let K=y.toneMapping;y.toneMapping=Ei,Tn(w,W,Y),E.updateMultisampleRenderTarget(be),E.updateRenderTargetMipmap(be);let re=!1;for(let Me=0,Re=B.length;Me<Re;Me++){let Ce=B[Me],ke=Ce.object,yt=Ce.geometry,st=Ce.material,_t=Ce.group;if(st.side===tn&&ke.layers.test(Y.layers)){let et=st.side;st.side=Wt,st.needsUpdate=!0,Fn(ke,W,Y,yt,st,_t),st.side=et,st.needsUpdate=!0,re=!0}}re===!0&&(E.updateMultisampleRenderTarget(be),E.updateRenderTargetMipmap(be)),y.setRenderTarget(Le),y.setClearColor(J,L),y.toneMapping=K}function Tn(w,B,W){let Y=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ve=w.length;G<ve;G++){let Le=w[G],K=Le.object,re=Le.geometry,Me=Y===null?Le.material:Y,Re=Le.group;K.layers.test(W.layers)&&Fn(K,B,W,re,Me,Re)}}function Fn(w,B,W,Y,G,ve){w.onBeforeRender(y,B,W,Y,G,ve),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(y,B,W,Y,w,ve),G.transparent===!0&&G.side===tn&&G.forceSinglePass===!1?(G.side=Wt,G.needsUpdate=!0,y.renderBufferDirect(W,B,Y,G,w,ve),G.side=Wn,G.needsUpdate=!0,y.renderBufferDirect(W,B,Y,G,w,ve),G.side=tn):y.renderBufferDirect(W,B,Y,G,w,ve),w.onAfterRender(y,B,W,Y,G,ve)}function On(w,B,W){B.isScene!==!0&&(B=_e);let Y=de.get(w),G=f.state.lights,ve=f.state.shadowsArray,Le=G.state.version,K=Ae.getParameters(w,G.state,ve,B,W),re=Ae.getProgramCacheKey(K),Me=Y.programs;Y.environment=w.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||Y.environment),Me===void 0&&(w.addEventListener("dispose",me),Me=new Map,Y.programs=Me);let Re=Me.get(re);if(Re!==void 0){if(Y.currentProgram===Re&&Y.lightsStateVersion===Le)return Li(w,K),Re}else K.uniforms=Ae.getUniforms(w),w.onBuild(W,K,y),w.onBeforeCompile(K,y),Re=Ae.acquireProgram(K,re),Me.set(re,Re),Y.uniforms=K.uniforms;let Ce=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=qe.uniform),Li(w,K),Y.needsLights=ui(w),Y.lightsStateVersion=Le,Y.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.lightProbe.value=G.state.probe,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.directionalShadowMap.value=G.state.directionalShadowMap,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotShadowMap.value=G.state.spotShadowMap,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMap.value=G.state.pointShadowMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=Re,Y.uniformsList=null,Re}function hi(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ls.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Li(w,B){let W=de.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function $r(w,B,W,Y,G){B.isScene!==!0&&(B=_e),E.resetTextureUnits();let ve=B.fog,Le=Y.isMeshStandardMaterial?B.environment:null,K=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ii,re=(Y.isMeshStandardMaterial?z:b).get(Y.envMap||Le),Me=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Re=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ce=!!W.morphAttributes.position,ke=!!W.morphAttributes.normal,yt=!!W.morphAttributes.color,st=Ei;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=y.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=_t!==void 0?_t.length:0,Ge=de.get(Y),kn=f.state.lights;if(q===!0&&(he===!0||w!==M)){let Vt=w===M&&Y.id===O;qe.setState(Y,w,Vt)}let ft=!1;Y.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==kn.state.version||Ge.outputColorSpace!==K||G.isBatchedMesh&&Ge.batching===!1||!G.isBatchedMesh&&Ge.batching===!0||G.isInstancedMesh&&Ge.instancing===!1||!G.isInstancedMesh&&Ge.instancing===!0||G.isSkinnedMesh&&Ge.skinning===!1||!G.isSkinnedMesh&&Ge.skinning===!0||G.isInstancedMesh&&Ge.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ge.instancingColor===!1&&G.instanceColor!==null||Ge.envMap!==re||Y.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==qe.numPlanes||Ge.numIntersection!==qe.numIntersection)||Ge.vertexAlphas!==Me||Ge.vertexTangents!==Re||Ge.morphTargets!==Ce||Ge.morphNormals!==ke||Ge.morphColors!==yt||Ge.toneMapping!==st||ae.isWebGL2===!0&&Ge.morphTargetsCount!==et)&&(ft=!0):(ft=!0,Ge.__version=Y.version);let nn=Ge.currentProgram;ft===!0&&(nn=On(Y,B,G));let Tt=!1,Pe=!1,Ie=!1,Mt=nn.getUniforms(),Ft=Ge.uniforms;if(j.useProgram(nn.program)&&(Tt=!0,Pe=!0,Ie=!0),Y.id!==O&&(O=Y.id,Pe=!0),Tt||M!==w){Mt.setValue(P,"projectionMatrix",w.projectionMatrix),Mt.setValue(P,"viewMatrix",w.matrixWorldInverse);let Vt=Mt.map.cameraPosition;Vt!==void 0&&Vt.setValue(P,He.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Pe=!0,Ie=!0)}if(G.isSkinnedMesh){Mt.setOptional(P,G,"bindMatrix"),Mt.setOptional(P,G,"bindMatrixInverse");let Vt=G.skeleton;Vt&&(ae.floatVertexTextures?(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(P,"boneTexture",Vt.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Mt.setOptional(P,G,"batchingTexture"),Mt.setValue(P,"batchingTexture",G._matricesTexture,E));let di=W.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0&&ae.isWebGL2===!0)&&Ze.update(G,W,nn),(Pe||Ge.receiveShadow!==G.receiveShadow)&&(Ge.receiveShadow=G.receiveShadow,Mt.setValue(P,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ft.envMap.value=re,Ft.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),Pe&&(Mt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Zr(Ft,Ie),ve&&Y.fog===!0&&ue.refreshFogUniforms(Ft,ve),ue.refreshMaterialUniforms(Ft,Y,D,V,be),Ls.upload(P,hi(Ge),Ft,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ls.upload(P,hi(Ge),Ft,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(P,"center",G.center),Mt.setValue(P,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(P,"normalMatrix",G.normalMatrix),Mt.setValue(P,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Vt=Y.uniformsGroups;for(let Ii=0,Jt=Vt.length;Ii<Jt;Ii++)if(ae.isWebGL2){let zn=Vt[Ii];tt.update(zn,nn),tt.bind(zn,nn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return nn}function Zr(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function ui(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,B,W){de.get(w.texture).__webglTexture=B,de.get(w.depthTexture).__webglTexture=W;let Y=de.get(w);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,B){let W=de.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,W=0){A=w,R=B,T=W;let Y=!0,G=null,ve=!1,Le=!1;if(w){let re=de.get(w);re.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1):re.__webglFramebuffer===void 0?E.setupRenderTarget(w):re.__hasExternalTextures&&E.rebindTextures(w,de.get(w.texture).__webglTexture,de.get(w.depthTexture).__webglTexture);let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(Le=!0);let Re=de.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[B])?G=Re[B][W]:G=Re[B],ve=!0):ae.isWebGL2&&w.samples>0&&E.useMultisampledRTT(w)===!1?G=de.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[W]:G=Re,S.copy(w.viewport),N.copy(w.scissor),$=w.scissorTest}else S.copy(X).multiplyScalar(D).floor(),N.copy(Z).multiplyScalar(D).floor(),$=ee;if(j.bindFramebuffer(P.FRAMEBUFFER,G)&&ae.drawBuffers&&Y&&j.drawBuffers(w,G),j.viewport(S),j.scissor(N),j.setScissorTest($),ve){let re=de.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,re.__webglTexture,W)}else if(Le){let re=de.get(w.texture),Me=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,re.__webglTexture,W||0,Me)}O=-1},this.readRenderTargetPixels=function(w,B,W,Y,G,ve,Le){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(K=K[Le]),K){j.bindFramebuffer(P.FRAMEBUFFER,K);try{let re=w.texture,Me=re.format,Re=re.type;if(Me!==Ln&&Ee.convert(Me)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ce=Re===Rr&&(Q.has("EXT_color_buffer_half_float")||ae.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Re!==wi&&Ee.convert(Re)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Re===bi&&(ae.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Ce){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&W>=0&&W<=w.height-G&&P.readPixels(B,W,Y,G,Ee.convert(Me),Ee.convert(Re),ve)}finally{let re=A!==null?de.get(A).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,re)}}},this.copyFramebufferToTexture=function(w,B,W=0){let Y=Math.pow(2,-W),G=Math.floor(B.image.width*Y),ve=Math.floor(B.image.height*Y);E.setTexture2D(B,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,w.x,w.y,G,ve),j.unbindTexture()},this.copyTextureToTexture=function(w,B,W,Y=0){let G=B.image.width,ve=B.image.height,Le=Ee.convert(W.format),K=Ee.convert(W.type);E.setTexture2D(W,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment),B.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Y,w.x,w.y,G,ve,Le,K,B.image.data):B.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Y,w.x,w.y,B.mipmaps[0].width,B.mipmaps[0].height,Le,B.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,Y,w.x,w.y,Le,K,B.image),Y===0&&W.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W,Y,G=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=w.max.x-w.min.x+1,Le=w.max.y-w.min.y+1,K=w.max.z-w.min.z+1,re=Ee.convert(Y.format),Me=Ee.convert(Y.type),Re;if(Y.isData3DTexture)E.setTexture3D(Y,0),Re=P.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)E.setTexture2DArray(Y,0),Re=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ce=P.getParameter(P.UNPACK_ROW_LENGTH),ke=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yt=P.getParameter(P.UNPACK_SKIP_PIXELS),st=P.getParameter(P.UNPACK_SKIP_ROWS),_t=P.getParameter(P.UNPACK_SKIP_IMAGES),et=W.isCompressedTexture?W.mipmaps[G]:W.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,w.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,w.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,w.min.z),W.isDataTexture||W.isData3DTexture?P.texSubImage3D(Re,G,B.x,B.y,B.z,ve,Le,K,re,Me,et.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Re,G,B.x,B.y,B.z,ve,Le,K,re,et.data)):P.texSubImage3D(Re,G,B.x,B.y,B.z,ve,Le,K,re,Me,et),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ke),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yt),P.pixelStorei(P.UNPACK_SKIP_ROWS,st),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_t),G===0&&Y.generateMipmaps&&P.generateMipmap(Re),j.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,j.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Tc?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===ba?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Rt?Wi:od}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wi?Rt:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},rc=class extends Fs{};rc.prototype.isWebGL1Renderer=!0;Yi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new C,Ir=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Os=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr=new C,bs=new C,Ss=new C,Es=new oe,mr=new oe,yd=new at,Lo=new C,gr=new C,Io=new C,Nu=new oe,Ll=new oe,Fu=new oe,ks=class extends Zt{constructor(e=new Os){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new la(t,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Ir(i,3,0,!1)),Ms.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=Ms,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),yd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Do(Lo.set(-.5,-.5,0),Ss,a,bs,s,r),Do(gr.set(.5,-.5,0),Ss,a,bs,s,r),Do(Io.set(.5,.5,0),Ss,a,bs,s,r),Nu.set(0,0),Ll.set(1,0),Fu.set(1,1);let o=e.ray.intersectTriangle(Lo,gr,Io,!1,pr);if(o===null&&(Do(gr.set(-.5,.5,0),Ss,a,bs,s,r),Ll.set(0,1),o=e.ray.intersectTriangle(Lo,Io,gr,!1,pr),o===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:ni.getInterpolation(pr,Lo,gr,Io,Nu,Ll,Fu,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Dr=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new at,Ou=new at,Uo=[],ku=new vn,ey=new at,xr=new Te,yr=new Ai,ca=class extends Te{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ey)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),ku.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),yr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Ou.multiplyMatrices(i,ws),xr.matrixWorld=Ou,xr.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new at,oc=new ta,No=new Ai,Fo=new C,zs=class extends Zt{constructor(e=new xt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;zu.copy(s).invert(),oc.copy(e.ray).applyMatrix4(zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let f=c.getX(g);Fo.fromBufferAttribute(u,f),Bu(Fo,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Fo.fromBufferAttribute(u,g),Bu(Fo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$i=class extends _n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],a=[],o=new C,l=new at;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ac=class extends Nr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Oo=new C,Il=new Cc,Dl=new Cc,Ul=new Cc,li=class extends bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),c=Oo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Il.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,f),Dl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,f),Ul.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Dl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ul.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Il.calc(l),Dl.calc(l),Ul.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ha=class extends bn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends bn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y),wr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends bn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends bn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends bn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends bn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Hu(o,l.x,c.x,h.x,u.x),Hu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:li,CubicBezierCurve:ha,CubicBezierCurve3:lc,EllipseCurve:Nr,LineCurve:ua,LineCurve3:cc,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),hc=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},Bs=class extends hc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ua(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new da(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ha(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new pa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Nr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fr=class n extends xt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new oe,p=new C,g=new C,x=new C,f=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),R=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*R,a.push(u.x,u.y,u.z),d.x=_/t,d.y=T/(e.length-1),o.push(d.x,d.y);let A=l[3*T+0]*v,O=l[3*T+1],M=l[3*T+0]*R;c.push(A,O,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,R=v,T=v+e.length,A=v+e.length+1,O=v+1;r.push(R,T,O),r.push(A,O,T)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ln=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],f=i/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function _(){let v=new C,R=new C,T=0,A=(t-e)/i;for(let O=0;O<=r;O++){let M=[],S=O/r,N=S*(t-e)+e;for(let $=0;$<=s;$++){let J=$/s,L=J*l+o,k=Math.sin(L),V=Math.cos(L);R.x=N*k,R.y=-S*i+f,R.z=N*V,u.push(R.x,R.y,R.z),v.set(k,A,V).normalize(),d.push(v.x,v.y,v.z),p.push(J,1-S),M.push(g++)}x.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){let S=x[M][O],N=x[M+1][O],$=x[M+1][O+1],J=x[M][O+1];h.push(S,N,J),h.push(N,$,J),T+=6}c.addGroup(m,T,0),m+=T}function y(v){let R=g,T=new oe,A=new C,O=0,M=v===!0?e:t,S=v===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,f*S,0),d.push(0,S,0),p.push(.5,.5),g++;let N=g;for(let $=0;$<=s;$++){let L=$/s*l+o,k=Math.cos(L),V=Math.sin(L);A.x=M*V,A.y=f*S,A.z=M*k,u.push(A.x,A.y,A.z),d.push(0,S,0),T.x=k*.5+.5,T.y=V*.5*S+.5,p.push(T.x,T.y),g++}for(let $=0;$<s;$++){let J=R+$,L=N+$;v===!0?h.push(L,L+1,J):h.push(L+1,L,J),O+=3}c.addGroup(m,O,v===!0?1:2),m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class n extends ln{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class extends Bs{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Bs().fromJSON(s))}return this}},ly={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_d(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(i&&(r=fy(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Or(r,a,t,o,l,p,0),a}};Tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Gu(e),Wu(i,e);let a=e.length;t.forEach(Gu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wu(i,t[l]);let o=ly.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Br=class n extends xt{constructor(e=new Hs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:wy,y,v=!1,R,T,A,O;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,R=m.computeFrenetFrames(h,!1),T=new C,A=new C,O=new C),d||(f=0,p=0,g=0,x=0);let M=o.extractPoints(c),S=M.shape,N=M.holes;if(!Tr.isClockWise(S)){S=S.reverse();for(let P=0,le=N.length;P<le;P++){let Q=N[P];Tr.isClockWise(Q)&&(N[P]=Q.reverse())}}let J=Tr.triangulateShape(S,N),L=S;for(let P=0,le=N.length;P<le;P++){let Q=N[P];S=S.concat(Q)}function k(P,le,Q){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(le,Q)}let V=S.length,D=J.length;function F(P,le,Q){let ae,j,Ne,de=P.x-le.x,E=P.y-le.y,b=Q.x-P.x,z=Q.y-P.y,ne=de*de+E*E,te=de*z-E*b;if(Math.abs(te)>Number.EPSILON){let ie=Math.sqrt(ne),Ae=Math.sqrt(b*b+z*z),ue=le.x-E/ie,Se=le.y+de/ie,ze=Q.x-z/Ae,qe=Q.y+b/Ae,se=((ze-ue)*z-(qe-Se)*b)/(de*z-E*b);ae=ue+de*se-P.x,j=Se+E*se-P.y;let it=ae*ae+j*j;if(it<=2)return new oe(ae,j);Ne=Math.sqrt(it/2)}else{let ie=!1;de>Number.EPSILON?b>Number.EPSILON&&(ie=!0):de<-Number.EPSILON?b<-Number.EPSILON&&(ie=!0):Math.sign(E)===Math.sign(z)&&(ie=!0),ie?(ae=-E,j=de,Ne=Math.sqrt(ne)):(ae=de,j=E,Ne=Math.sqrt(ne/2))}return new oe(ae/Ne,j/Ne)}let U=[];for(let P=0,le=L.length,Q=le-1,ae=P+1;P<le;P++,Q++,ae++)Q===le&&(Q=0),ae===le&&(ae=0),U[P]=F(L[P],L[Q],L[ae]);let X=[],Z,ee=U.concat();for(let P=0,le=N.length;P<le;P++){let Q=N[P];Z=[];for(let ae=0,j=Q.length,Ne=j-1,de=ae+1;ae<j;ae++,Ne++,de++)Ne===j&&(Ne=0),de===j&&(de=0),Z[ae]=F(Q[ae],Q[Ne],Q[de]);X.push(Z),ee=ee.concat(Z)}for(let P=0;P<f;P++){let le=P/f,Q=p*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+x;for(let j=0,Ne=L.length;j<Ne;j++){let de=k(L[j],U[j],ae);ge(de.x,de.y,-Q)}for(let j=0,Ne=N.length;j<Ne;j++){let de=N[j];Z=X[j];for(let E=0,b=de.length;E<b;E++){let z=k(de[E],Z[E],ae);ge(z.x,z.y,-Q)}}}let H=g+x;for(let P=0;P<V;P++){let le=d?k(S[P],ee[P],H):S[P];v?(A.copy(R.normals[0]).multiplyScalar(le.x),T.copy(R.binormals[0]).multiplyScalar(le.y),O.copy(y[0]).add(A).add(T),ge(O.x,O.y,O.z)):ge(le.x,le.y,0)}for(let P=1;P<=h;P++)for(let le=0;le<V;le++){let Q=d?k(S[le],ee[le],H):S[le];v?(A.copy(R.normals[P]).multiplyScalar(Q.x),T.copy(R.binormals[P]).multiplyScalar(Q.y),O.copy(y[P]).add(A).add(T),ge(O.x,O.y,O.z)):ge(Q.x,Q.y,u/h*P)}for(let P=f-1;P>=0;P--){let le=P/f,Q=p*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+x;for(let j=0,Ne=L.length;j<Ne;j++){let de=k(L[j],U[j],ae);ge(de.x,de.y,u+Q)}for(let j=0,Ne=N.length;j<Ne;j++){let de=N[j];Z=X[j];for(let E=0,b=de.length;E<b;E++){let z=k(de[E],Z[E],ae);v?ge(z.x,z.y+y[h-1].y,y[h-1].x+Q):ge(z.x,z.y,u+Q)}}}q(),he();function q(){let P=s.length/3;if(d){let le=0,Q=V*le;for(let ae=0;ae<D;ae++){let j=J[ae];Ue(j[2]+Q,j[1]+Q,j[0]+Q)}le=h+f*2,Q=V*le;for(let ae=0;ae<D;ae++){let j=J[ae];Ue(j[0]+Q,j[1]+Q,j[2]+Q)}}else{for(let le=0;le<D;le++){let Q=J[le];Ue(Q[2],Q[1],Q[0])}for(let le=0;le<D;le++){let Q=J[le];Ue(Q[0]+V*h,Q[1]+V*h,Q[2]+V*h)}}i.addGroup(P,s.length/3-P,0)}function he(){let P=s.length/3,le=0;be(L,le),le+=L.length;for(let Q=0,ae=N.length;Q<ae;Q++){let j=N[Q];be(j,le),le+=j.length}i.addGroup(P,s.length/3-P,1)}function be(P,le){let Q=P.length;for(;--Q>=0;){let ae=Q,j=Q-1;j<0&&(j=P.length-1);for(let Ne=0,de=h+f*2;Ne<de;Ne++){let E=V*Ne,b=V*(Ne+1),z=le+ae+E,ne=le+j+E,te=le+j+b,ie=le+ae+b;He(z,ne,te,ie)}}}function ge(P,le,Q){l.push(P),l.push(le),l.push(Q)}function Ue(P,le,Q){_e(P),_e(le),_e(Q);let ae=s.length/3,j=_.generateTopUV(i,s,ae-3,ae-2,ae-1);Ve(j[0]),Ve(j[1]),Ve(j[2])}function He(P,le,Q,ae){_e(P),_e(le),_e(ae),_e(le),_e(Q),_e(ae);let j=s.length/3,Ne=_.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);Ve(Ne[0]),Ve(Ne[1]),Ve(Ne[3]),Ve(Ne[1]),Ve(Ne[2]),Ve(Ne[3])}function _e(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Ve(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ty(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ma[s.type]().fromJSON(s)),new n(i,e.options)}},wy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(d,1-g),new oe(x,1-m)]:[new oe(o,1-l),new oe(h,1-u),new oe(p,1-g),new oe(f,1-m)]}};Ji=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(T+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],R=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&p.push(y,v,T),(m!==i-1||l<Math.PI)&&p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hr=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,_=(s+1)*p+g;a.push(x,f,_),a.push(f,m,_)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vs=class n extends xt{constructor(e=new fa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new oe,h=new C,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),_(),m()}function f(y){h=e.getPointAt(y/t,h);let v=a.normals[y],R=a.binormals[y];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,O=Math.sin(A),M=-Math.cos(A);l.x=M*v.x+O*R.x,l.y=M*v.y+O*R.y,l.z=M*v.z+O*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let R=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),A=(s+1)*y+v,O=(s+1)*(y-1)+v;g.push(R,T,O),g.push(T,A,O)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cn=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,o=2*t-i;break;case $h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=e,l=2*i-t;break;case $h:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*x+.5*g,v=p*f-p*x;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+_*a[c+R]+y*a[l+R]+v*a[u+R];return r}},pc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},mc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ay(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Xo;Ki=class extends Dn{};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Wo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;gc=class extends Dn{};gc.prototype.ValueTypeName="color";xc=class extends Dn{};xc.prototype.ValueTypeName="number";yc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends Dn{InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.DefaultInterpolation=Xo;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;ji=class extends Dn{};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Wo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;_c=class extends Dn{};_c.prototype.ValueTypeName="vector";vc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Ry=new vc,Mc=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";Gr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Wr=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nl=new at,Xu=new C,qu=new C,ya=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xu),qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qu),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yu=new at,_r=new C,Fl=new C,bc=class extends ya{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),i.position.copy(_r),Fl.copy(i.position),Fl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fl),i.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},Ws=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sc=class extends ya{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pc="\\[\\]\\.:\\/",Cy=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Py="[^"+Pc.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Iy=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Ny=new RegExp("^"+Ly+Iy+Dy+Uy+"$"),Fy=["material","materials","bones","map"],Ec=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Ec;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];L_=new Float32Array(1),$u=new C,Ho=new C,_a=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){$u.subVectors(e,this.start),Ho.subVectors(this.end,this.start);let i=Ho.dot(Ho),r=Ho.dot($u)/i;return t&&(r=Dt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Ta(n,e,t,i,s){let r=n+e;if(e>0&&r>i){let a=Math.max(0,n-i),o=e-Math.max(0,i-n);return i+s-(s-Math.min(s,a))*Math.exp(-o/s)}return e<0&&r<t?-Ta(-n,-e,-i,-t,s):r}function Xr(n,e,t,i=!1){let s=Qi(n.value,e,t);i?(n.value=s,n.velocity=0,n.target=null):s!==n.value&&(n.target=s,n.velocity=0)}function Sd(n,e,t,i,s,r=!1){if(r){Xr(n,t,i,!0);return}if(e=Qi(e,0,.05),n.target!==null){let l=Math.sqrt(120),c=n.value-n.target,h=n.velocity,u=Math.cos(l*e),d=Math.sin(l*e),p=Math.exp(-10*e);n.value=n.target+p*(c*u+(h+10*c)/l*d),n.velocity=p*(h*u-(10*h+220*c)/l*d),Math.abs(n.value-n.target)<5e-5&&Math.abs(n.velocity)<5e-4&&(n.value=n.target,n.velocity=0,n.target=null)}else if(Math.abs(n.velocity)>1e-4){let a=Math.exp(-9*e),o=n.velocity*(1-a)/9;n.value=Ta(n.value,o,t,i,s),n.velocity*=a,(n.value<t||n.value>i)&&(n.target=Qi(n.value,t,i),n.velocity*=.35)}}function wd(n,e,{reduced:t=()=>!1}={}){let i=n.position.clone().set(0,0,0),s=n.position.clone(),r=bd(0),a=bd(1.3),o=!1,l=1,c=null;function h(){s.copy(n.position).sub(i),l=Math.max(1,s.length()),r.value=Math.atan2(s.x,s.z),a.value=Math.acos(Qi(s.y/l,-1,1)),r.velocity=a.velocity=0,r.target=a.target=null}function u(){let y=Math.sin(a.value);n.position.set(l*y*Math.sin(r.value),l*Math.cos(a.value),l*y*Math.cos(r.value)).add(i),n.lookAt(i)}function d(y=!1,v=null){if(!c||v&&v.pointerId!==c.id)return;let R=c.id;(y||v&&v.timeStamp-c.at>80)&&(r.velocity=a.velocity=0),c=null,Xr(r,_.minAzimuthAngle,_.maxAzimuthAngle,t()),Xr(a,_.minPolarAngle,_.maxPolarAngle,t()),e.hasPointerCapture(R)&&e.releasePointerCapture(R),e.style.cursor=o?"grab":"default"}function p(y){!o||c||y.isPrimary===!1||y.pointerType==="mouse"&&y.button!==0||(h(),c={id:y.pointerId,x:y.clientX,y:y.clientY,at:y.timeStamp},e.setPointerCapture(y.pointerId),e.style.cursor="grabbing",y.preventDefault())}function g(y){if(!c||y.pointerId!==c.id)return;let v=Qi((y.timeStamp-c.at)/1e3,.008,.06),R=2*Math.PI/Math.max(1,e.clientHeight)*_.rotateSpeed,T=r.value,A=a.value;r.value=Ta(T,-(y.clientX-c.x)*R,_.minAzimuthAngle,_.maxAzimuthAngle,.16),a.value=Ta(A,-(y.clientY-c.y)*R,_.minPolarAngle,_.maxPolarAngle,.075),r.velocity=Qi(r.velocity*.5+(r.value-T)/v*.5,-2,2),a.velocity=Qi(a.velocity*.5+(a.value-A)/v*.5,-2,2),c.x=y.clientX,c.y=y.clientY,c.at=y.timeStamp,u(),y.preventDefault()}let x=y=>d(!1,y),f=y=>d(!0,y),m=()=>{e.ownerDocument.hidden&&(d(!0),Xr(r,_.minAzimuthAngle,_.maxAzimuthAngle,!0),Xr(a,_.minPolarAngle,_.maxPolarAngle,!0))},_={target:i,minAzimuthAngle:-.6,maxAzimuthAngle:.6,minPolarAngle:.85,maxPolarAngle:1.48,rotateSpeed:.72,get enabled(){return o},set enabled(y){o=!!y,o||d(!0),h()},get dragging(){return c!==null},sync:h,update(y=1/60){if(!o){h();return}c||(Sd(r,y,_.minAzimuthAngle,_.maxAzimuthAngle,.16,t()),Sd(a,y,_.minPolarAngle,_.maxPolarAngle,.075,t())),u()},dispose(){d(!0),e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",g),e.removeEventListener("pointerup",x),e.removeEventListener("pointercancel",f),e.removeEventListener("lostpointercapture",f),e.ownerDocument.removeEventListener("visibilitychange",m)}};return e.addEventListener("pointerdown",p),e.addEventListener("pointermove",g),e.addEventListener("pointerup",x),e.addEventListener("pointercancel",f),e.addEventListener("lostpointercapture",f),e.ownerDocument.addEventListener("visibilitychange",m),h(),_}var Qi,bd,Ed,Dc=Kt(()=>{Qi=(n,e,t)=>Math.max(e,Math.min(t,n));bd=n=>({value:n,velocity:0,target:null});Ed=(n,e,t=15,i=7)=>n<=0?0:e/t*Math.exp(-i*n)*Math.sin(t*n)});function Oy(n){let e=oo[n],t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.fillStyle=e.paper,i.fillRect(0,0,1024,1024);let s=73,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<11e3;o++)i.fillStyle=o%2?"#fff8e813":"#442a160a",i.fillRect(r()*1024,r()*1024,1+r()*3,1);if(n==="newspaper"){i.fillStyle="#57584d99";for(let o=0;o<3;o++)for(let l=0;l<40;l++){let c=30+o*330,h=24+l*24,u=c;for(;u<c+285;){let d=8+r()*30;i.fillRect(u,h,Math.min(d,c+285-u),7.5),u+=d+4}l%19===0&&i.fillRect(c,h-9,275,5)}}let a=new $i(t);return a.colorSpace=Rt,a}function ky(n,e,{start:t,end:i,topLeft:s,topRight:r,back:a=!1,phase:o=0},l=()=>0){let u=[],d=[],p=[],g=[];for(let f=0;f<=36;f++)for(let m=0;m<=72;m++){let _=m/72,y=f/36,v=t+(i-t)*_,R=Sa.smoothstep(y,.18,.9),T=.13*Math.sin(2*v+.6)-.13*Math.exp(-Math.pow((v-.35)/.45,2)),A=Math.pow(y,10),O=Math.pow(Math.abs(2*_-1),6),M=e*(a?.86+.15*Math.sin(Math.PI*_):Sa.lerp(s,r,_)+.045*Math.sin(Math.PI*_)),S=y<=.16?e*y:e*.16+(M-e*.16)*(y-.16)/.84,N=S/e,$=n*(.12+.88*Math.pow(N,.94))*(1+T*Sa.smoothstep(N,.16,.9)+(.1*A+.06*O*Math.pow(y,5))*R),J=S-e*.045*A*(.65+.35*Math.sin(v+o)),L=Math.max($,l(J)+n*.06*R*(1+Math.sin(v*2+.6)));u.push(Math.sin(v)*L,J,Math.cos(v)*L),d.push(_,y);let k=1-.12*R*Math.exp(-Math.pow((v-.35)/.3,2));if(p.push(k,k,k),f<36&&m<72){let V=f*73+m,D=V+72+1;g.push(V,V+1,D,V+1,D+1,D)}}let x=new xt;return x.setAttribute("position",new Qe(u,3)),x.setAttribute("uv",new Qe(d,2)),x.setAttribute("color",new Qe(p,3)),x.setIndex(g),x.computeVertexNormals(),x}function Aa(n,e,t){let i=new li(n.map(o=>new C(...o))),s=[],r=[];for(let o=0;o<=36;o++){let l=o/36,c=i.getPoint(l),h=i.getTangent(l),u=new C(-h.y,h.x,0).normalize().multiplyScalar(e/2);if(s.push(c.x+u.x,c.y+u.y,c.z,c.x-u.x,c.y-u.y,c.z),o<36){let d=o*2;r.push(d,d+1,d+2,d+1,d+3,d+2)}}let a=new xt;return a.setAttribute("position",new Qe(s,3)),a.setIndex(r),a.computeVertexNormals(),new Te(a,t)}function Td(n,{radius:e=55,height:t=120,clearance:i=()=>0}={}){let s=ao(n),r=oo[s],a=new nt,o=Oy(s),l=new cn({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.18,roughness:.98,envMapIntensity:.7,side:Wn,flatShading:!1,vertexColors:!0}),c=new cn({map:s==="newspaper"?o:null,color:s==="newspaper"?"#ffffff":r.inside,emissiveMap:s==="newspaper"?o:null,emissive:s==="newspaper"?"#ffffff":r.inside,emissiveIntensity:.16,roughness:1,envMapIntensity:.6,side:Wt,flatShading:!1,vertexColors:!0}),h=[{start:.43*Math.PI,end:1.57*Math.PI,back:!0,scale:1},{start:-.64*Math.PI,end:.15*Math.PI,topLeft:1.02,topRight:.25,scale:1.035,phase:.4},{start:-.25*Math.PI,end:.65*Math.PI,topLeft:.25,topRight:1.02,scale:1.13,phase:1.4}];for(let _ of h){let y=ky(e*_.scale,t,_,i);a.add(new Te(y,l),new Te(y,c))}let u=new cn({color:r.ribbon,roughness:.7,envMapIntensity:.45,side:tn}),d=t*.16,p=Math.max(e*.3,i(d)+1),g=new Te(new ln(p,p,3.4,64,1,!0),u);g.position.y=d,a.add(g);let x=new nt;x.position.set(0,d,p+1.8);let f=Math.max(.65,Math.min(1.1,e/55));x.scale.setScalar(f),x.add(Aa([[0,0,0],[-8,10,3],[-17,10,2],[-15,1,1],[-7,-1,2],[0,0,0]],2.6,u)),x.add(Aa([[0,0,0],[9,9,2],[18,7,3],[14,-1,1],[6,-1,2],[0,0,0]],2.6,u)),x.add(Aa([[0,-1,0],[-3,-9,3],[-8,-20,2]],3.1,u),Aa([[1,-1,0],[6,-9,4],[8,-17,2]],3.1,u));let m=new Te(new Ji(2.5,12,8),u);return m.scale.set(1.15,.8,.7),x.add(m),a.add(x),a}var Ad=Kt(()=>{Ri();Ka()});function Rd(n,e,t=3){let s=new Float64Array(Math.ceil(e/2)+3);for(let r=0;r<n.length;r+=9){let a=1/0,o=-1/0,l=0;for(let c=0;c<9;c+=3)a=Math.min(a,n[r+c+1]),o=Math.max(o,n[r+c+1]),l=Math.max(l,Math.hypot(n[r+c],n[r+c+2]));if(!(a>e+4||o<0))for(let c=Math.max(0,Math.floor((a-4)/2));c<=Math.min(s.length-1,Math.ceil((o+4)/2));c++)s[c]=Math.max(s[c],l)}for(let r=1;r<s.length;r++)s[r]=Math.max(s[r],s[r-1]-2);for(let r=s.length-2;r>=0;r--)s[r]=Math.max(s[r],s[r+1]-2);return r=>{let a=Math.max(0,Math.min(s.length-1.001,r/2)),o=Math.floor(a);return s[o]*(1-(a-o))+s[o+1]*(a-o)+t}}var Cd=Kt(()=>{});function Ys(n){let e=new Mn;return e.color.setScalar(n),e}var Ra,Pd=Kt(()=>{Ri();Ra=class extends Yi{constructor(e=null){super();let t=new oi;t.deleteAttribute("uv");let i=new cn({side:Wt}),s=new cn,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Ws(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Te(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Te(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Te(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Te(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Te(t,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Te(t,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new Te(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new Te(t,Ys(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Te(t,Ys(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let f=new Te(t,Ys(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Te(t,Ys(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Te(t,Ys(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new Te(t,Ys(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function Id(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ld(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let g=Ld(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ld(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Ut(a,t,i);return s!==void 0&&(l.gpuType=s),l}var Dd=Kt(()=>{Ri()});var Ud=Kt(()=>{});var Pa,zy,By,Nd,Uc,Fd,Ca,La,Un,qr,Nc,Ia,Od=Kt(()=>{Ri();Pa=0,zy=1,By=new C,Nd=new _a,Uc=new fn,Fd=new C,Ca=new ni,La=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Ia,this.unassigned=new Ia,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.vertices.push(new Nc(e[t]));this.compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(i){let s=i.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let a=0,o=r.count;a<o;a++){let l=new C;l.fromBufferAttribute(r,a).applyMatrix4(i.matrixWorld),t.push(l)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let i=0,s=t.length;i<s;i++)if(t[i].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let i=this.faces,s=-1/0,r=1/0;for(let a=0,o=i.length;a<o;a++){let l=i[a],c=l.distanceToPoint(e.origin),h=l.normal.dot(e.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?e.at(s,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,By)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,i=e.outside;for(;i.next!==null&&i.next.face===e;)i=i.next;return this.assigned.removeSubList(t,i),t.prev=i.next=null,e.outside=null,t}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i!==void 0)if(t===void 0)this.unassigned.appendChain(i);else{let s=i;do{let r=s.next;t.distanceToPoint(s.point)>this.tolerance?this.addVertexToFace(s,t):this.unassigned.append(s),s=r}while(s!==null)}return this}resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let i=t.next,s=this.tolerance,r=null;for(let a=0;a<e.length;a++){let o=e[a];if(o.mark===Pa){let l=o.distanceToPoint(t.point);if(l>s&&(s=l,r=o),s>1e3*this.tolerance)break}}r!==null&&this.addVertexToFace(t,r),t=i}while(t!==null)}return this}computeExtremes(){let e=new C,t=new C,i=[],s=[];for(let r=0;r<3;r++)i[r]=s[r]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let r=0,a=this.vertices.length;r<a;r++){let o=this.vertices[r],l=o.point;for(let c=0;c<3;c++)l.getComponent(c)<e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),i[c]=o);for(let c=0;c<3;c++)l.getComponent(c)>t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),s[c]=o)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:i,max:s}}computeInitialHull(){let e=this.vertices,t=this.computeExtremes(),i=t.min,s=t.max,r=0,a=0;for(let d=0;d<3;d++){let p=s[d].point.getComponent(d)-i[d].point.getComponent(d);p>r&&(r=p,a=d)}let o=i[a],l=s[a],c,h;r=0,Nd.set(o.point,l.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==o&&g!==l){Nd.closestPointToPoint(g.point,!0,Fd);let x=Fd.distanceToSquared(g.point);x>r&&(r=x,c=g)}}r=-1,Uc.setFromCoplanarPoints(o.point,l.point,c.point);for(let d=0,p=this.vertices.length;d<p;d++){let g=e[d];if(g!==o&&g!==l&&g!==c){let x=Math.abs(Uc.distanceToPoint(g.point));x>r&&(r=x,h=g)}}let u=[];if(Uc.distanceToPoint(h.point)<0){u.push(Un.create(o,l,c),Un.create(h,l,o),Un.create(h,c,l),Un.create(h,o,c));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge(p)),u[d+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(Un.create(o,c,l),Un.create(h,o,l),Un.create(h,l,c),Un.create(h,c,o));for(let d=0;d<3;d++){let p=(d+1)%3;u[d+1].getEdge(2).setTwin(u[0].getEdge((3-d)%3)),u[d+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let d=0;d<4;d++)this.faces.push(u[d]);for(let d=0,p=e.length;d<p;d++){let g=e[d];if(g!==o&&g!==l&&g!==c&&g!==h){r=this.tolerance;let x=null;for(let f=0;f<4;f++){let m=this.faces[f].distanceToPoint(g.point);m>r&&(r=m,x=this.faces[f])}x!==null&&this.addVertexToFace(g,x)}}return this}reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let i=this.faces[t];i.mark===Pa&&e.push(i)}return this.faces=e,this}nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,i=this.assigned.first().face,s=i.outside;do{let r=i.distanceToPoint(s.point);r>t&&(t=r,e=s),s=s.next}while(s!==null&&s.face===i);return e}}computeHorizon(e,t,i,s){this.deleteFaceVertices(i),i.mark=zy;let r;t===null?r=t=i.getEdge(0):r=t.next;do{let a=r.twin,o=a.face;o.mark===Pa&&(o.distanceToPoint(e)>this.tolerance?this.computeHorizon(e,a,o,s):s.push(r)),r=r.next}while(r!==t);return this}addAdjoiningFace(e,t){let i=Un.create(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setTwin(t.twin),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i=null,s=null;for(let r=0;r<t.length;r++){let a=t[r],o=this.addAdjoiningFace(e,a);i===null?i=o:o.next.setTwin(s),this.newFaces.push(o.face),s=o}return i.next.setTwin(s),this}addVertexToHull(e){let t=[];return this.unassigned.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t),this.resolveUnassignedPoints(this.newFaces),this}cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}compute(){let e;for(this.computeInitialHull();(e=this.nextVertexToAdd())!==void 0;)this.addVertexToHull(e);return this.reindexFaces(),this.cleanup(),this}},Un=class n{constructor(){this.normal=new C,this.midpoint=new C,this.area=0,this.constant=0,this.outside=null,this.mark=Pa,this.edge=null}static create(e,t,i){let s=new n,r=new qr(e,s),a=new qr(t,s),o=new qr(i,s);return r.next=o.prev=a,a.next=r.prev=o,o.next=a.prev=r,s.edge=r,s.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),i=this.edge.next.head();return Ca.set(e.point,t.point,i.point),Ca.getNormal(this.normal),Ca.getMidpoint(this.midpoint),this.area=Ca.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},qr=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},Nc=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Ia=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}}});var Da,kd=Kt(()=>{Ri();Od();Da=class extends xt{constructor(e=[]){super();let t=[],i=[],r=new La().setFromPoints(e).faces;for(let a=0;a<r.length;a++){let o=r[a],l=o.edge;do{let c=l.head().point;t.push(c.x,c.y,c.z),i.push(o.normal.x,o.normal.y,o.normal.z),l=l.next}while(l!==o.edge)}this.setAttribute("position",new Qe(t,3)),this.setAttribute("normal",new Qe(i,3))}}});var zd=Kt(()=>{});function Nt(n,e=.52){let t=n+e;return Fc.has(t)||Fc.set(t,new xa({color:n,roughness:e,clearcoat:.16,clearcoatRoughness:.5,envMapIntensity:.72,emissive:n,emissiveIntensity:.08,side:tn})),Fc.get(t)}function Oc(n){let e=JSON.stringify(n);if(Zs.has(e))return Zs.get(e);let t=26,i=12,s=[],r=[];for(let h of[!1,!0])for(let u=0;u<=t;u++)for(let d=0;d<=i;d++)s.push(...ss(n,u/t,d/i*2-1,h));let a=(t+1)*(i+1),o=(h,u,d)=>h*(i+1)+u+(d?a:0),l=(h,u,d,p)=>r.push(h,u,d,h,d,p);for(let h=0;h<t;h++)for(let u=0;u<i;u++)l(o(h,u),o(h+1,u),o(h+1,u+1),o(h,u+1)),l(o(h,u,1),o(h,u+1,1),o(h+1,u+1,1),o(h+1,u,1));for(let h=0;h<t;h++)l(o(h,0),o(h,0,1),o(h+1,0,1),o(h+1,0)),l(o(h,i),o(h+1,i),o(h+1,i,1),o(h,i,1));for(let h=0;h<i;h++)l(o(0,h),o(0,h+1),o(0,h+1,1),o(0,h,1)),l(o(t,h),o(t,h,1),o(t,h+1,1),o(t,h+1));let c=new xt;return c.setAttribute("position",new Qe(s,3)),c.setIndex(r),c.computeVertexNormals(),Zs.set(e,c),c}function Gy(){let n=new nt,e=Bt(new Te(Hd,Nt(mn.yellow)));e.scale.set(8.5,8.5,7),e.position.z=1.2,n.add(e);let t=new ca(new Ji(.95,8,6),Nt("#d98d12"),64),i=new at;for(let s=0;s<64;s++){let r=8.1*Math.sqrt((s+.5)/64),a=s*2.39996;i.setPosition(r*Math.cos(a),r*Math.sin(a),1.3+7*Math.sqrt(Math.max(0,1-(r/8.5)**2))),t.setMatrixAt(s,i)}return n.add(t),n}function Wy(n){let e=new nt;for(let t of ro(n)){if(t.piece==="center"){let s=Gy();s.position.z=t.z,e.add(Sn(s))}if(!t.tiers)continue;let i=new nt;if(i.position.z=t.z,i.scale.setScalar(t.scale),t.core){let s=[[0,0],...t.core,[0,t.core.at(-1)[1]]],r=Bt(new Te(new Fr(s.map(([a,o])=>new oe(a,o)),48).rotateX(Math.PI/2),Nt(mn[t.color]||$s)));r.userData.disposable=!0,i.add(r)}for(let s of t.tiers)for(let r=0;r<s.n;r++){let a=new nt;a.rotation.z=r/s.n*es+En(s.phase);let o=Bt(new Te(Oc(s.petal),Nt(mn[t.color]||$s)));o.position.set(s.r,0,s.h),o.rotation.y=-En(s.tilt),o.userData.petal=t.role==="bloom",a.add(o),i.add(a)}e.add(Sn(i))}return e}function Yy(){let n=[];for(let[s,r,a]of[[4,2,2],[22,15,6.3],[46,.6,.6]])for(let o=0;o<48;o++)n.push([s+r*Math.cos(o*es/48),a*Math.sin(o*es/48)]);n.sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let e=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),t=s=>{let r=[];for(let a of s){for(;r.length>1&&e(r.at(-2),r.at(-1),a)<=0;)r.pop();r.push(a)}return r.slice(0,-1)},i=new Hs(t(n).concat(t([...n].reverse())).map(([s,r])=>new oe(s,r)));return new Br(i,{depth:ht,bevelEnabled:!1})}function Jy(n){let e=`connector|${n}`;if(Zs.has(e))return Zs.get(e);let t=pi(n).x,i=En(n),s=we.collarD/2,r=[];for(let[c,h]of[[-t,we.inputTop],[0,we.printTop]])for(let u of[0,h])for(let d=0;d<24;d++)r.push([c+s*Math.cos(d*es/24),s*Math.sin(d*es/24),u]);let a=c=>(c[0]+t)*Math.sin(i)+(c[2]-we.mouthZ)*Math.cos(i)-.01,o=r.filter(c=>a(c)>=0);for(let c=0;c<r.length;c++)for(let h=c+1;h<r.length;h++){let u=r[c],d=r[h],p=a(u),g=a(d);p*g<0&&o.push(u.map((x,f)=>x+(d[f]-x)*p/(p-g)))}let l=new Da(o.map(c=>new C(...is(c,n))));return Zs.set(e,l),l}function Gd(n,e,t){let i=new C(n.dir.x,n.dir.y,n.dir.z),s=new C(n.out.x,n.out.y,n.out.z),r=new an().setFromRotationMatrix(new at().makeBasis(s,i.clone().cross(s),i)),a=En(n.bend+(n.kink||0)),o=r.clone().multiply(new an().setFromAxisAngle(new C(0,1,0),a)),l=new nt;if(l.position.set(n.socket.x,n.socket.y,n.socket.z),l.quaternion.copy(r),n.loose){if(n.slim){let f=0,m=l,_=0,y=we.collarD/2;for(let v of so(n)){if(v.piece==="stem"){let R=v.length,T=we.shaftD/2,A=[[0,0],[y,0],[y,we.socketH],[T,we.socketH+we.shoulder],[T,R-we.topH-we.shoulder],[y,R-we.topH],[y,R],[0,R]],O=new Fr(A.map(([S,N])=>new oe(S,N)),24).rotateX(Math.PI/2),M=Bt(new Te(O,Nt(qn,.5)));M.position.z=v.start-_,M.userData.disposable=!0,m.add(Sn(M))}else if(v.piece==="leaf"){let R=new nt;R.position.z=v.start-_,R.rotation.z=En(n.collarLeaf);for(let T of[$y,Zy])R.add(Bt(new Te(T,Nt($s))));m.add(Sn(R))}else if(v.piece==="bend"){let R=En(v.angle),T=ct.arc/R,A=new li(Array.from({length:13},(N,$)=>{let J=R*$/12;return new C(T*(1-Math.cos(J)),0,v.start-_+ct.straight+T*Math.sin(J))})),O=new ln(y,y,ct.straight,20).rotateX(Math.PI/2).translate(0,0,v.start-_+ct.straight/2),M=Sn(new nt);for(let N of[O,new Vs(A,16,y,16)]){let $=Bt(new Te(N,Nt(qn,.5)));$.userData.disposable=!0,M.add($)}m.add(M);let S=new nt;S.position.set(T*(1-Math.cos(R)),0,v.start-_+ct.straight+T*Math.sin(R)),S.rotation.y=R,m.add(S),m=S,_=v.end}f=v.end}if(n.bend){let v=Bt(new Te(Jy(n.bend),Nt(qn,.5)));v.position.z=f-_,m.add(Sn(v))}}else{let f=new ln(rt.stemD/2,rt.stemD/2,n.length,20).rotateX(Math.PI/2).translate(0,0,n.length/2),m=Bt(new Te(f,Nt(qn,.5)));m.userData.disposable=!0,l.add(Sn(m))}return{stem:l,turn:o}}l.add(Bt(new Te(qy,Nt(Hy,.8))));let c=(f,m,_=1)=>{let y=Bt(new Te(Xy,Nt(qn,.5)));y.position.z=m,y.scale.z=_,f.add(y)},h=rt.boss;if(c(l,h),h+=rt.segment,e){let f=Bt(new Te(Bd,Nt(t%2?$s:"#327f53")));f.position.z=h+ht,f.rotation.z=En((n.leafTurn||[0,0])[0]),l.add(f),h+=ht}let u=a?20/a:0,d=[];for(let f=0;f<=8;f++)d.push(a?new C(u-u*Math.cos(a*f/8),0,h+10+u*Math.sin(a*f/8)):new C(0,0,h+10+20*f/8));d.unshift(new C(0,0,h));let p=Bt(new Te(new Vs(new li(d),16,rt.stemD/2,20),Nt(qn,.5)));p.userData.disposable=!0,l.add(p);let g=new nt;g.position.copy(d[d.length-1]),g.rotation.y=a;let x=0;if(e&&n.segments>=4){let f=Bt(new Te(Bd,Nt(t%2?"#327f53":$s)));f.position.z=ht,f.rotation.z=Math.PI/2+En((n.leafTurn||[0,0])[1]),g.add(f),x=ht}for(let f of ah(n.segments,n.bend,e)){let m=Math.max(f.start,2),_=f.start+f.units;_>m&&c(g,x+(m-2)*rt.segment,_-m)}return l.add(g),{stem:l,turn:o}}function Wd(n,e,t,i){let s=new nt,r=new C(n.out.x,n.out.y,n.out.z),a=new C(n.dir.x,n.dir.y,n.dir.z);s.position.set(n.socket.x,n.socket.y,n.socket.z),s.quaternion.setFromRotationMatrix(new at().makeBasis(r,a.clone().cross(r),a)),n.loose||s.add(Bt(new Te(Ky,Nt(qn,.5))));let o=En(n.bend),l=o?n.len/o:0,c=n.loose?0:$n.foot,h=f=>o?new C(l-l*Math.cos(o*f/n.len),0,c+l*Math.sin(o*f/n.len)):new C(0,0,c+f),u=f=>new C(Math.cos(o*f/n.len),0,-Math.sin(o*f/n.len)),d=f=>new C(Math.sin(o*f/n.len),0,Math.cos(o*f/n.len)),p=e==="lavender"?s:Sn(new nt);p!==s?s.add(p):Sn(s);let g=(f,m)=>{let _=Bt(new Te(new Vs(new li(f),24,m,8),Nt(qn,.5)));_.userData.disposable=!0,p.add(_)};g(Array.from({length:13},(f,m)=>h(n.len*m/12)),1.9);let x=(f,m,_,y,v)=>{let R=Bt(new Te(Hd,Nt(v)));R.position.copy(f),R.scale.set(m,_,y),p.add(R)};if(e==="lavender"){let f=Math.min(70,n.len-25);for(let m=0;m<16;m++){let _=n.len-f+m*f/16;x(h(_).addScaledVector(u(_),m%2?2.6:-2.6),2.1,2,3.1,m%3?t:Vy(t,"#ffffff",.25))}x(h(n.len),1.8,2,2.5,t)}else{let f=d(n.len),m=u(n.len),_=h(n.len).addScaledVector(f,St.hubH-St.socket),y=Bt(new Te(jy,Nt(qn,.5)));y.position.copy(_).addScaledVector(f,-St.hubH/2),y.quaternion.setFromUnitVectors(new C(0,1,0),f),s.add(Sn(y));for(let v=0;v<St.fins;v++){p=Sn(new nt),s.add(p);let R=m.clone().applyAxisAngle(f,2*Math.PI*v/St.fins),T=_.clone().addScaledVector(R,St.root);for(let[A,O]of St.twigs){let M=En(A),S=f.clone().multiplyScalar(Math.cos(M)).addScaledVector(R,Math.sin(M)),N=R.clone().multiplyScalar(Math.cos(M)).addScaledVector(f,-Math.sin(M)),$=T.clone().addScaledVector(S,O);g([T,$],1.1);for(let[J,L]of St.florets)x($.clone().addScaledVector(N,J).addScaledVector(S,L),St.floret,St.floret,St.floret,t)}}}return s}function Xd(n,e){if(n.thin)return Wd(n,"sprig",mn.white,e);let t=new nt,{stem:i,turn:s}=Gd(n,!1,e);t.add(i);let r=new nt;if(r.position.set(n.x,n.y,n.z),r.quaternion.copy(s),n.slim){let a=Bt(new Te(new ln(4,4,we.foliageHubH,20).rotateX(Math.PI/2).translate(0,0,we.foliageHubH/2),Nt(qn)));a.userData.disposable=!0,r.add(a)}for(let[a,o,l,c]of n.foliageLeaves||(n.slim?we.foliageLeaves:lr.foliage.leaves)){let h=new nt;h.position.z=6,h.rotation.set(0,0,En(c));let u=Bt(new Te(Oc({len:a,width:o,cup:.15,pointed:!0,thick:1.8}),Nt(e%2?$s:"#327f53")));u.rotation.y=-En(90-l),h.add(u),r.add(h)}return t.add(Sn(r)),t}function qd(n,e,t){let i=new nt;i.userData.fid=n.id;let s=new C(e.x,e.y,e.z);if(e.thin)i.add(Wd(e,"lavender",mn[n.color],t));else{let{stem:r,turn:a}=Gd(e,Yt[n.species].leaves,t);i.add(r);let o=Wy(n);o.position.copy(s),o.quaternion.copy(a),o.userData.rest=o.quaternion.clone(),o.userData.base=s.clone(),i.add(o),i.userData.head=o}return i.userData.anchor=s,i}var Sn,es,En,d2,qn,$s,Hy,Vy,Fc,Zs,Hd,Bt,Xy,qy,Bd,$y,Vd,Zy,Ky,jy,Yd=Kt(()=>{Ud();Ri();kd();cr();zd();Sn=n=>(n.userData.printed=!0,n),es=Math.PI*2,En=n=>n*Math.PI/180,d2=matchMedia("(prefers-reduced-motion: reduce)").matches,qn="#245b3d",$s="#246c46",Hy="#17352a",Vy=(n,e,t)=>`#${new Xe(n).lerp(new Xe(e),t).getHexString()}`,Fc=new Map;Zs=new Map;Hd=new Ji(1,28,20),Bt=n=>(n.castShadow=!0,n.receiveShadow=!0,n);Xy=new ln(rt.stemD/2,rt.stemD/2,rt.segment-.6,20).rotateX(Math.PI/2).translate(0,0,rt.segment/2),qy=new ln(rt.stemD/2,rt.stemD/2,rt.boss,20).rotateX(Math.PI/2).translate(0,0,rt.boss/2),Bd=Oc({len:44,width:15,cup:.12,pointed:!0,thick:ht});$y=Yy(),Vd=new Hs().absarc(0,0,5.5,0,es,!1);Vd.holes.push(new Bs().absarc(0,0,2.7,0,es,!0));Zy=new Br(Vd,{depth:ht,bevelEnabled:!1});Ky=new ln(5,5,$n.foot,20).rotateX(Math.PI/2).translate(0,0,$n.foot/2),jy=new ln(St.hubD/2,St.hubD/2,St.hubH,24)});function js(n){if(n>=ci)return{x:0,y:68,z:0,rx:1.12,ry:-.08,rz:-.025,turn:1,light:0,gather:1,press:0};let e=Js(n/kc),t=1-e,i=Ht((e-.17)/.67),s=u=>t*t*t*wn[0][u]+3*t*t*e*wn[1][u]+3*t*e*e*wn[2][u]+e*e*e*wn[3][u],r=u=>3*t*t*(wn[1][u]-wn[0][u])+6*t*e*(wn[2][u]-wn[1][u])+3*e*e*(wn[3][u]-wn[2][u]),a=Math.max(0,n-kc),o=1-Ht((a-.5)/.25),l=u=>Ed(a,3*(wn[3][u]-wn[2][u])/kc)*o,c=Math.sin(a*15)*Math.exp(-a*7)*o,h=Math.atan2(r(0),Math.abs(r(2))+400)*.65*Math.sin(Math.PI*e);return{x:s(0)+l(0),y:s(1)+l(1),z:s(2)+l(2),rx:1.12-1.085*(1-i)-.08*c,ry:-.08+Math.sin(e*Math.PI*2)*.25*(1-e),rz:-.025+h+.035*c,turn:i,light:1-Ht((e-.48)/.42),gather:Ht((e-.46)/.43),press:.065*Math.max(0,c)}}function zc(n,e=0,t=!1){let i=Ht(e);return{cover:Ks-.38*i-(t?0:.012*(1+Math.sin(n*1.5))),light:1+.7*i}}function Bc(n,e=Ks,t=68){let i=Ht(n/1.05),s=Ht((n-.08)/1.22);return{flat:i,hinge:s,y:t+(-40-t)*i,rx:1.12*(1-i),cover:e+(-Math.PI-e)*s,reveal:Ht((n-.95)/1.9),note:Ht((n-2.25)/.9)}}function Hc(n,e,t){let i=.96+(t<2?0:e*.61803398875%1*.55),s=Js((n-i)/1.45),r=s<.8?1.055*$d(s/.8):1+.055*(1-Ht((s-.8)/.2));return{scale:Math.max(.001,r),lift:s===1?0:-65*(1-$d(s)),visible:s>0,settled:s===1}}function Jd(n){let e=(n+.2)%5.8;return e<1.1?Math.sin(e*25)*Math.sin(Math.PI*e/1.1)*Math.exp(-e*2)*.024:0}var Js,Ht,$d,ci,kc,Ua,Ks,wn,Zd,Kd=Kt(()=>{Dc();Js=n=>Math.max(0,Math.min(1,n)),Ht=n=>(n=Js(n),n*n*(3-2*n)),$d=n=>1-(1-Js(n))**3,ci=3.2,kc=2.45,Ua=3.8,Ks=-.14,wn=[[180,210,-6500],[-850,300,-3500],[170,205,-140],[0,68,0]];Zd=(n,e=!1)=>e?0:3.2*Math.sin(n*Math.PI*2/5.4)*Ht(n/.6)});var ef={};lf(ef,{createGiftScene:()=>e_});function Wc(n,e=1024,t=720){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let s=new $i(i);return s.colorSpace=Rt,s}function Qy(n,e,t,i,s,r,a=12){let o=[],l="";for(let c of e.split(`
`)){for(let h of c.split(/\s+/)){let u=l?`${l} ${h}`:h;n.measureText(u).width>s&&l?(o.push(l),l=h):l=u}o.push(l),l=""}o.slice(0,a).forEach((c,h)=>n.fillText(c,t,i+h*r))}function Vc(n,e=!1,t=!1){return Wc((i,s,r)=>{i.fillStyle=e?"#f4e6d4":"#ecddc8",i.fillRect(0,0,s,r);let a=41;for(let o=0;o<12e3;o++){a=a*16807%2147483647;let l=a%s;a=a*16807%2147483647,i.fillStyle=o%2?"#6c48290a":"#ffffff22",i.fillRect(l,a%r,1,1)}if(i.strokeStyle="#b694623e",i.lineWidth=1.6,i.strokeRect(37,36,s-74,r-72),i.textAlign="center",i.fillStyle="#806540",t){for(let o=0;o<3;o++)i.beginPath(),i.ellipse(s/2,r/2,178+o*8,178+o*8,0,0,Gc),i.strokeStyle=o===1?"#ba925755":"#ba925725",i.stroke();return}if(e){i.fillStyle="#876658",i.font="17px Figtree, sans-serif",i.fillText(n.to?`FOR ${n.to.toUpperCase()}`:"",s/2,125),i.font='36px "Cormorant Garamond", Georgia, serif',Qy(i,n.message,s/2,230,s-190,46,7),i.font='italic 29px "Cormorant Garamond", Georgia, serif',i.fillText(n.from?`\u2014 ${n.from}`:"",s/2,r-103);return}i.strokeStyle="#a58451",i.lineWidth=2.4,i.beginPath(),i.moveTo(509,302),i.bezierCurveTo(492,270,515,243,506,203),i.moveTo(509,274),i.bezierCurveTo(475,279,466,250,470,241),i.bezierCurveTo(491,237,506,251,509,274),i.stroke();for(let o=0;o<5;o++)i.save(),i.translate(510,209),i.rotate(o*1.24),i.beginPath(),i.ellipse(0,-13,13,24,0,0,Gc),i.stroke(),i.restore();i.font='italic 98px "Cormorant Garamond", Georgia, serif',i.fillText("for you",s/2,436),i.font="23px Figtree, sans-serif",i.fillStyle="#947b5d",i.fillText(n.to,s/2,511)})}function jd(n=!1){return Wc((e,t,i)=>{let s=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);s.addColorStop(0,"#fff8e8"),s.addColorStop(.07,"#fff3d6ce"),s.addColorStop(.23,"#ffcb8e50"),s.addColorStop(.55,"#efb5b414"),s.addColorStop(1,"#efb5b400"),e.fillStyle=s,e.fillRect(0,0,t,i),n&&(e.strokeStyle="#fff6dcaa",e.lineWidth=1,e.beginPath(),e.moveTo(t/2,19),e.lineTo(t/2,i-19),e.moveTo(19,i/2),e.lineTo(t-19,i/2),e.stroke())},128,128)}function Qd(n,e,t,i,s,r){n.updateMatrixWorld(!0);let a=new Map;n.traverse(l=>{if(!l.isMesh)return;let c=l.material;if(!e.has(c.uuid)){let h=c.clone();h.clippingPlanes=[t],h.clipShadows=!1,h.envMapIntensity=.8,h.emissiveIntensity=.13,h.onBeforeCompile=u=>{u.uniforms.giftFloor=i,u.uniforms.giftSwayTime=s.time,u.uniforms.giftSwayAmount=s.amount,u.vertexShader=`varying float vGiftY; attribute float giftPhase; uniform float giftFloor, giftSwayTime, giftSwayAmount;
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
#include <opaque_fragment>`)},h.customProgramCacheKey=()=>"petal-gift-light-sway-v2",e.set(c.uuid,h)}a.has(c.uuid)||a.set(c.uuid,[]);for(let h=0;h<(l.isInstancedMesh?l.count:1);h++){let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let p of Object.keys(u.attributes))["position","normal"].includes(p)||u.deleteAttribute(p);u.setAttribute("giftPhase",new Ut(new Float32Array(u.attributes.position.count).fill(r*2.3999632297),1));let d=l.matrixWorld;if(l.isInstancedMesh){let p=new at;l.getMatrixAt(h,p),d=d.clone().multiply(p)}u.applyMatrix4(d),a.get(c.uuid).push(u)}});let o=new nt;for(let[l,c]of a){let h=Id(c);if(!h)throw new Error("The flowers could not be prepared.");o.add(new Te(h,e.get(l))),c.forEach(u=>u.dispose())}return n.traverse(l=>{l.userData.disposable&&l.geometry.dispose()}),o}function e_(n,e,{control:t,onPhase:i,onReady:s,onNote:r}){let a=new Fs({antialias:!0,alpha:!0});a.setPixelRatio(Math.min(devicePixelRatio,1.7)),a.setClearColor(0,0),a.toneMapping=va,a.toneMappingExposure=.88,a.localClippingEnabled=!0,n.append(a.domElement),a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label","A glowing card unfolds, and your bouquet rises in three dimensions.");let o=new Yi,l=e.message.trim().length>0,c=new qi(a),h=c.fromScene(new Ra(a),.04);o.environment=h.texture,c.dispose(),o.add(new Wr("#f4e5f9","#2d132b",.75));let u=new Xs("#ffead1",1.65);u.position.set(-180,280,300),o.add(u);let d=new Xs("#dfafd9",.85);d.position.set(180,140,-140),o.add(d);let p=new $t(36,1,5,1e4),g=matchMedia("(prefers-reduced-motion: reduce)"),x=wd(p,a.domElement,{reduced:()=>g.matches}),f=new nt;o.add(f);let m=new cn({color:"#dfccb5",roughness:.88,envMapIntensity:.35}),_=new Te(new oi(170,2.2,120),m);_.position.z=60,f.add(_);let y=(K,re=!1)=>{let Me=new Te(new ai(170,120),new cn({map:K,roughness:.9,envMapIntensity:.35}));return Me.rotation.x=re?Math.PI/2:-Math.PI/2,Me.position.set(0,re?-1.13:1.13,60),Me};f.add(y(Vc(e,!0,!0)));let v=new nt;v.position.y=2.8,f.add(v);let R=_.clone();v.add(R),v.add(y(Vc(e))),v.add(y(Vc(e,!0),!0));let T=new Te(new ln(1.6,1.6,170,12),m);T.rotation.z=Math.PI/2,T.position.y=1.2,f.add(T);let A=jd(),O=jd(!0),M=new nt;o.add(M);for(let[K,re]of[[130,.38],[44,.8],[12,1.2]]){let Me=new ks(new Os({map:A,color:"#ffe6bb",transparent:!0,opacity:re,blending:Xn,depthWrite:!1,depthTest:!1}));Me.scale.set(K,K,1),Me.userData.glow=re,Me.userData.size=K,M.add(Me)}let S=new Os({map:A,color:"#ffd2aa",transparent:!0,blending:Xn,depthWrite:!1,depthTest:!1,opacity:.58}),N=new ks(S);N.position.set(0,5,118),N.scale.set(250,106,1),f.add(N);let $=new ks(S.clone());$.scale.set(360,205,1),$.position.copy(N.position),f.add($);let J=Wc((K,re,Me)=>{let Re=K.createLinearGradient(0,0,0,Me);Re.addColorStop(0,"#ffe9bd00"),Re.addColorStop(.5,"#ffe9bddd"),Re.addColorStop(1,"#ffe9bd00"),K.fillStyle=Re,K.fillRect(0,0,re,Me),K.globalCompositeOperation="destination-in";let Ce=K.createLinearGradient(0,0,re,0);Ce.addColorStop(0,"#fff0"),Ce.addColorStop(.13,"#fff"),Ce.addColorStop(.87,"#fff"),Ce.addColorStop(1,"#fff0"),K.fillStyle=Ce,K.fillRect(0,0,re,Me)},512,32),L=new Te(new ai(158,16),new Mn({map:J,transparent:!0,blending:Xn,depthWrite:!1,side:tn,opacity:.7}));L.position.set(0,6,120.2),f.add(L);let k=new Ws("#ffd6a1",2200,300,2);k.position.set(0,9,75),f.add(k);let V=new nt;V.position.set(0,3,60),f.add(V);let D=new Te(new ai(185,185),new Mn({map:A,color:"#f5c2bc",transparent:!0,opacity:.62,blending:Xn,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.y=.5,V.add(D);let F=new Te(new Hr(34,.36,8,100),new Mn({color:"#f8d6a9",transparent:!0,opacity:.3}));F.rotation.x=Math.PI/2,F.position.y=.7,V.add(F);let U=new ga(88,240,48,1,!0);U.rotateX(Math.PI),U.translate(0,120,0);let X=new In({transparent:!0,depthWrite:!1,blending:Xn,side:tn,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform float opacity; varying vec2 vUv; void main(){float a=sin(vUv.y*3.14159)*pow(vUv.y,.7);float side=pow(sin(vUv.x*3.14159),2.0);gl_FragColor=vec4(.95,.68,.62,a*side*opacity);}"}),Z=new Te(U,X);V.add(Z);let ee=new Te(new ai(650,650),new Mn({map:A,color:"#b96a9d",transparent:!0,opacity:.1,depthWrite:!1,blending:Xn}));ee.rotation.x=-Math.PI/2,ee.position.y=-45,o.add(ee);let H=new fn(new C(0,1,0),0),q=new nt;q.rotation.x=-Math.PI/2,V.add(q),q.visible=!1;let he=new Map,be=[],ge={value:0},Ue={time:{value:0},amount:{value:0}},He=new nt;for(let K of[...f.children])K!==V&&He.add(K);f.add(He);let _e=null,Ve=89,P=()=>(Ve=Ve*16807%2147483647)/2147483647,le=540,Q=390,ae=new Float32Array(le*3),j=new Float32Array(le*4),Ne=Array.from({length:le},(K,re)=>({a:P()*Gc,r:P(),b:P(),c:P(),color:new Xe(re%6===0?"#f5c9e3":re%11===0?"#d9daff":"#fff4d6")})),de=new xt;de.setAttribute("position",new Ut(ae,3)),de.setAttribute("color",new Ut(j,4));let E=new zs(de,new Ur({map:O,size:6,sizeAttenuation:!1,toneMapped:!1,vertexColors:!0,transparent:!0,blending:Xn,depthWrite:!1}));E.frustumCulled=!1,de.setDrawRange(90,le-90),o.add(E);let b=new xt;b.setAttribute("position",de.attributes.position),b.setAttribute("color",de.attributes.color),b.setDrawRange(0,90);let z=new zs(b,E.material.clone());z.material.size=1,z.frustumCulled=!1,o.add(z);let ne=new xt;ne.setAttribute("position",de.attributes.position),ne.setAttribute("color",de.attributes.color),ne.setIndex(Array.from({length:34},(K,re)=>90+re*9));let te=new zs(ne,E.material.clone());te.material.size=13,te.frustumCulled=!1,o.add(te);let ie=new C,Ae=new Xi,ue=new C,Se=new C,ze=new C,qe=new an,se=new an,it=new an,Ze=new Xi,xe="arrival",Fe=performance.now(),Ee=null,We=0,tt=!1,ut=!1,Ye=!1,ce=0,I=!1,pe=!1,me=0,Be=0,Oe=0,ot=0,dt=Ks,Ct=68,Pt=null,lt=null,Lt=0,hn=0,Pi=0,Nn=1,Tn=1,Fn=!1,On=0,hi=K=>{xe!==K&&(xe=K,i(K))};function Li(K=On,re=!1){let Me=Fn?850:610;re&&(p.position.set(0,Fn?230:180,Me),x.target.set(0,Fn?75:65,20),p.lookAt(x.target),x.sync(),x.update()),p.setViewOffset(Nn,Tn,Fn||!l?0:Nn*.12*K,Fn?60+(l?40:-20)*K:40*(1-K),Nn,Tn),p.updateProjectionMatrix()}let $r=()=>{Nn=n.clientWidth,Tn=n.clientHeight,Fn=Nn<=900,a.setSize(Nn,Tn),p.aspect=Nn/Math.max(1,Tn),Li(On,!0)};new ResizeObserver($r).observe(n),$r();function Zr(K=!1){if(!tt){K&&(Ye=!0);return}if(!(!K&&xe!=="waiting")){if(xe==="opening"||xe==="open"){K&&ui();return}dt=v.rotation.x,Ct=f.position.y,se.copy(f.quaternion),I=pe=!1,a.domElement.style.cursor="default",Ee=performance.now(),ut=!1,hi("opening"),x.enabled=!1,(K||g.matches)&&ui()}}function ui(){if(!tt){Ye=!0;return}Ee=performance.now()-Ua*1e3,On=1,M.visible=!1,f.scale.setScalar(1),f.position.set(0,-40,0),f.rotation.set(0,0,0),v.rotation.x=-Math.PI,q.visible=!0,_e&&(_e.visible=!0,_e.scale.setScalar(1),_e.position.y=.4);for(let K of be)K.visible=!0,K.scale.setScalar(1),K.position.z=0;Li(1),x.enabled=!0,ut||(ut=!0,r()),hi("open")}function w(){if(Fe=performance.now(),Ee=null,We=0,ut=!1,Ye=!1,On=0,ce=Pi=Lt=me=Be=Oe=ot=0,I=pe=!1,a.domElement.style.cursor="default",q.visible=!1,_e&&(_e.visible=!1),f.scale.setScalar(1),x.enabled=!1,Li(0,!0),hi(g.matches?"waiting":"arrival"),g.matches){let K=js(ci);f.position.set(K.x,K.y,K.z),f.rotation.set(K.rx,K.ry,K.rz),v.rotation.x=Ks}}function B(K,re){for(let[Tt,Pe]of K.entries()){let Ie=Qd(qd(Pe,re.at.get(Pe.id),Tt),he,H,ge,Ue,Tt);be.push(Ie),q.add(Ie)}for(let[Tt,Pe]of(re.fillers||[]).entries()){let Ie=Qd(Xd(Pe,Tt),he,H,ge,Ue,K.length+Tt);be.push(Ie),q.add(Ie)}q.updateMatrixWorld(!0);let Me=f.rotation.clone(),Re=f.position.clone();f.rotation.set(0,0,0),f.position.set(0,0,0),f.updateMatrixWorld(!0);let Ce=new vn().setFromObject(q),ke=Ce.getSize(new C),yt=Ce.min.y-V.position.y,st=Math.min(...K.map(Tt=>re.at.get(Tt.id).z)),_t=Math.max(0,Math.min((re.vase?.profile.at(-1)[1]??st*.7)-50,st-yt-48,ke.y*.55)),et=Math.min(1.1,208/(ke.y-_t),205/ke.x);q.scale.setScalar(et),q.position.y=-(yt+_t)*et;let Ge=Math.max(30,Math.min(94,(ke.y-_t)*et*.42)),kn=Math.min(Ge*1.65+30,Math.max(65,(st-yt-_t)*et+22));q.traverse(Tt=>{if(!Tt.isMesh)return;let Pe=Tt.geometry.attributes.position;for(let Ie=0;Ie<Pe.count;Ie++){let Mt=(Pe.getZ(Ie)-yt-_t)*et;if(Mt>=Ge*1.15)continue;let Ft=.12+.88*Ht(Math.max(0,Mt)/(Ge*1.15));Pe.setXY(Ie,Pe.getX(Ie)*Ft,Pe.getY(Ie)*Ft)}Pe.needsUpdate=!0,Tt.geometry.computeVertexNormals(),Tt.geometry.computeBoundingSphere()}),q.position.y+=30;let ft=[];q.traverse(Tt=>{if(!Tt.isMesh)return;let Pe=Tt.geometry.attributes.position;for(let Ie=0;Ie<Pe.count;Ie++)ft.push(Pe.getX(Ie)*et,Pe.getZ(Ie)*et+q.position.y,-Pe.getY(Ie)*et)});let nn=Rd(ft,kn,3);_e=Td(e.wrap,{radius:Math.max(9,Math.min(63,ke.x*et*.3)),height:kn,clearance:nn}),_e.traverse(Tt=>{Tt.isMesh&&(Tt.material.clippingPlanes=[H])}),_e.visible=!1,V.add(_e),f.rotation.copy(Me),f.position.copy(Re),f.updateMatrixWorld(!0),tt=!0,s(),Ye&&Zr(!0)}function W(){if(t.hidden=xe!=="waiting"||!tt,t.hidden)return;let K=1/0,re=1/0,Me=-1/0,Re=-1/0;for(let Ce of[f,v]){Ce.updateWorldMatrix(!0,!1);for(let ke of[-85,85])for(let yt of[0,120]){ze.set(ke,3,yt).applyMatrix4(Ce.matrixWorld).project(p);let st=(ze.x+1)*Nn/2,_t=(1-ze.y)*Tn/2;K=Math.min(K,st),Me=Math.max(Me,st),re=Math.min(re,_t),Re=Math.max(Re,_t)}}lt={left:K,top:re,right:Me,bottom:Re},Object.assign(t.style,{left:`${K-6}px`,top:`${re-6}px`,width:`${Math.max(44,Me-K+12)}px`,height:`${Math.max(44,Re-re+12)}px`})}function Y(K){Lt=0;let re=I;if(I=!1,Oe=ot=0,Pt&&lt&&xe==="waiting"){let Me=n.getBoundingClientRect(),Re=Pt.x-Me.left,Ce=Pt.y-Me.top,ke=lt,yt=Math.max(ke.left-Re,0,Re-ke.right),st=Math.max(ke.top-Ce,0,Ce-ke.bottom);Lt=1-Ht(Math.hypot(yt,st)/200),I=yt===0&&st===0;let _t=.25+.75*Lt;Oe=Math.max(-1,Math.min(1,(Re-(ke.left+ke.right)/2)/Math.max(160,(ke.right-ke.left)*.6)))*_t,ot=Math.max(-1,Math.min(1,(Ce-(ke.top+ke.bottom)/2)/Math.max(160,(ke.bottom-ke.top)*.7)))*_t}I&&!re&&(hn=K),a.domElement.style.cursor=xe==="open"?x.dragging?"grabbing":"grab":"default"}let G=K=>{Pt=K.pointerType==="touch"?null:{x:K.clientX,y:K.clientY}},ve=K=>{K.relatedTarget||(Pt=null)};window.addEventListener("pointermove",G),window.addEventListener("pointerout",ve),g.addEventListener("change",()=>{g.matches&&(xe==="opening"?ui():xe==="arrival"&&(Fe=performance.now()-ci*1e3,hi("waiting")))}),document.addEventListener("visibilitychange",()=>{document.hidden&&xe==="opening"&&ui()}),i(g.matches?"waiting":"arrival"),g.matches&&(xe="waiting",Fe-=ci*1e3);let Le=performance.now();return a.setAnimationLoop(()=>{let K=performance.now(),re=(K-Fe)/1e3,Me=Math.min(.05,(K-Le)/1e3);Le=K,Y(re);let Re=xe==="waiting"&&!g.matches?pe?1:Lt*.75+(I?.25:0):0;ce+=(Re-ce)*(g.matches?1:1-Math.exp(-Me*5)),Pi+=((I?1:0)-Pi)*(1-Math.exp(-Me*9));let Ce=g.matches?1:1-Math.exp(-Me*4);if(me+=((g.matches?0:Oe)-me)*Ce,Be+=((g.matches?0:ot)-Be)*Ce,xe==="arrival"){let Pe=js(re);f.position.set(Pe.x,Pe.y,Pe.z),f.rotation.set(Pe.rx,Pe.ry,Pe.rz),v.rotation.x=Ks,f.scale.set(1+Pe.press*.5,1-Pe.press,1-Pe.press*.6),re>=ci&&(We=re,hi("waiting"))}if(xe==="waiting"){let Pe=js(ci),Ie=re-We;f.scale.setScalar(1),f.position.set(0,Pe.y+Zd(Ie,g.matches),0),f.rotation.set(Pe.rx,Pe.ry,Pe.rz+(g.matches?0:Jd(re-hn)*Pi*1.35)),Ze.set(Be*.022,me*.028,0,"YXZ"),f.quaternion.premultiply(qe.setFromEuler(Ze)),v.rotation.x=zc(Ie,ce,g.matches).cover}let ke=Ee===null?-1:(K-Ee)/1e3;if(Ue.time.value=Math.max(0,ke-Ua),Ue.amount.value=xe==="open"&&!g.matches?.85*Ht(Ue.time.value/1.8):0,xe==="opening"){let Pe=Bc(ke,dt,Ct);if(On=Pe.flat,f.position.set(0,Pe.y,0),f.quaternion.slerpQuaternions(se,it,Pe.flat),v.rotation.x=Pe.cover,Li(Pe.flat),q.visible=Pe.reveal>0,_e){let Ie=Hc(ke,0,1);_e.visible=Ie.visible,_e.scale.setScalar(Ie.scale),_e.position.y=.4+q.position.y*(1-Ie.scale)+Ie.lift*q.scale.x}be.forEach((Ie,Mt)=>{let Ft=Hc(ke,0,1);Ie.visible=Ft.visible,Ie.position.z=Ft.lift,Ie.scale.setScalar(Ft.scale)}),Pe.note>.1&&!ut&&(ut=!0,r()),ke>=Ua&&ui()}let yt=xe==="open"?1:xe==="opening"?Ht((ke-2.1)/1.7):0;He.scale.set(1-.16*yt,1,1-.16*yt),He.position.y=-4*yt,W(),V.getWorldPosition(ue);let st=js(re);M.visible=xe==="arrival"&&!g.matches,H.constant=-ue.y+.15,ge.value=ue.y;let _t=xe==="waiting"||xe==="arrival",et=g.matches?0:.07*Math.sin(re*1.4),Ge=zc(re,ce,g.matches).light,kn=Math.sin(Math.max(0,-v.rotation.x))*120;L.position.y=2.8+kn*.5,L.scale.y=Math.max(.6,kn/16),L.material.opacity=_t?.95:xe==="opening"?.95*(1-Ht(ke/.6)):0;let ft=xe==="arrival"?.12+.88*st.gather:1;S.opacity=_t?(.92+et)*Ge*ft:.15,N.position.y=3+kn*.35,$.position.copy(N.position),$.material.opacity=_t?(.36+et)*Ge*ft:.06,k.intensity=_t?2200*Ge:850,N.getWorldPosition(Se),M.position.copy(ue).lerp(Se,st.gather),M.children.forEach(Pe=>{Pe.scale.setScalar(Pe.userData.size*(1-.7*st.gather)),Pe.material.opacity=Pe.userData.glow*st.light*(1+.06*Math.sin(re*7))}),D.material.opacity=ke>.9?.4+.3*Math.exp(-Math.max(0,ke-1.3)*1.3):.28,F.material.opacity=xe==="open"?.18:xe==="opening"?.5:.17,F.scale.setScalar(1+(g.matches?0:.018*Math.sin(re*.8))),X.uniforms.opacity.value=xe==="opening"?.19*Bc(ke).reveal:xe==="open"?.008:0,E.visible=z.visible=te.visible=!g.matches;let nn=Math.max(0,re-ci),Tt=Math.min(re,ci);for(let Pe=0;Pe<le;Pe++){let Ie=Ne[Pe],Mt,Ft,di,Vt;if(Pe<90)Mt=Math.cos(Ie.a)*(110+Ie.r*450),Ft=-140+Ie.b*550+Math.sin(re*.13+Ie.a)*6,di=-120-Ie.c*420,Vt=.16+.12*(1+Math.sin(re*.6+Ie.a))/2;else if(Pe<Q){let Jt=(Pe-90)*.006,zn=js(Math.max(0,Tt-Jt)),ka=1-zn.z/(Fn?850:610),$c=(5+Jt*16+nn*4)*Math.sqrt(Ie.r)*ka,Zc=Ie.a+nn*.12,za=ie.set(0,5,60).applyEuler(Ae.set(zn.rx,zn.ry,zn.rz));Mt=zn.x+za.x+Math.cos(Zc)*$c+Math.sin(re*.8+Ie.a)*nn*3*ka,Ft=zn.y+za.y+Math.sin(Zc)*$c-(Jt*Jt*3+nn*(5+Ie.b*6))*ka,di=zn.z+za.z+Ie.c*Jt*22;let of=.45+.55*(.5+.5*Math.sin(re*(5+Ie.b*3)+Ie.a*5))**2;Vt=re<Jt||xe==="open"?0:1.45*of*(1-Jt/3)*(1-Ht((nn-.5)/3.5))}else{let Jt=ke-1.02-Ie.c*.25;Mt=ue.x+Math.cos(Ie.a)*Ie.r*80*Math.max(0,Jt),di=ue.z+Math.sin(Ie.a)*Ie.r*75*Math.max(0,Jt),Ft=ue.y+Math.max(0,Jt)*(145+Ie.b*80)-50*Math.max(0,Jt)**2,Vt=Jt<0?0:.75*(1-Ht(Jt/(1.8+Ie.b*.9)))}let Ii=Math.max(1,Vt);ae.set([Mt,Ft,di],Pe*3),j.set([Ie.color.r*Ii,Ie.color.g*Ii,Ie.color.b*Ii,Js(Vt)],Pe*4)}de.attributes.position.needsUpdate=!0,de.attributes.color.needsUpdate=!0,xe==="open"&&x.update(Me),a.render(o,p)}),{open:Zr,replay:w,attachBouquet:B,finishOpen:ui,peek:K=>{pe=K},stop:()=>{a.setAnimationLoop(null),x.enabled=!1,x.dispose(),t.hidden=!0,window.removeEventListener("pointermove",G),window.removeEventListener("pointerout",ve)},capture:()=>{let K={...p.view};p.clearViewOffset(),a.render(o,p);let re=a.domElement.toDataURL("image/png");return K.enabled&&p.setViewOffset(K.fullWidth,K.fullHeight,K.offsetX,K.offsetY,K.width,K.height),re}}}var Gc,tf=Kt(()=>{Ri();Dc();Ad();Cd();Pd();Dd();Yd();Kd();Gc=Math.PI*2});cr();cr();var fh={12:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0]],vase:{profile:[[50.82,0],[50.35,6],[48.17,12.64],[47.02,19.28],[46.22,25.92],[45.83,32.56],[46.22,39.19],[47.01,45.83],[48.12,52.47],[49.4,59.11],[50.71,65.75],[51.9,72.39],[52.96,79.03],[54.01,85.67],[55.04,92.31],[56.05,98.94],[57,105.58],[57.88,112.22],[58.72,118.86],[59.52,125.5],[60.26,132.14],[60.94,138.78],[61.53,145.42],[62.15,152.06],[62.73,158.69],[63.17,165.33],[63.41,171.97],[63.36,178.61],[62.9,185.25],[61.88,191.89],[59.81,198.53],[55.99,205.17],[51.59,211.81],[45.39,218.44],[42.03,225.08],[42.59,231.72],[45.67,238.36],[48.8,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,258],r:105.60145689572413,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:338.4,x:3.692699517396758,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8168434185078598,-.34266584249581566,.4640548997985325],az:.1263958558390621,kink:15,angle:45,length:256.2,bendAt:256.2,x:9.333837865680664,y:-20.397474385951575,sx:.10426578438305169,sy:.013249395373738383},{thin:!1,r:2.4,domeRoute:!0,aim:[.39121737786653826,-.880590881749583,.2674110361124275],az:-1.4145196567109244,kink:30,angle:45,length:239.39999999999998,bendAt:239.39999999999998,x:10.068753428010748,y:13.612307736227251,sx:.027443767185589045,sy:-.1741781954448559},{thin:!1,r:2.4,domeRoute:!0,aim:[.06056168241008959,-.6900038808417707,.7212675835270534],az:-1.4832506115148612,kink:0,angle:45,length:294.6,x:5.840538169819613,y:-35.48152169567159,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8998959671121721,.328674165208144,.2866366018148726],az:.6119822489192912,kink:30,angle:50,length:247.2,bendAt:247.2,x:8.599622873234594,y:-7.494230069829108,sx:.11503419699824534,sy:.080739455904866},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3692363173402382,.8514531495062905,.3724138506458073],az:2.765372509840099,kink:30,angle:45,length:249.6,bendAt:249.6,x:2.3916867926742924,y:29.2380613554633,sx:-.0650361324111562,sy:.025691642796474286},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44260499505174206,.40545907938184605,.79981482438254],az:3.1853655112298096,kink:30,angle:0,length:295.2,bendAt:295.2,x:-11.984429303396148,y:21.591824735996116,sx:-.03488731963493314,sy:-.0015280937751943637},{thin:!1,r:2.4,domeRoute:!0,aim:[.2975261025476868,.9319917051574909,.20704994523161774],az:.9999864038661663,kink:0,angle:70,length:274.2,x:-31.83749823080451,y:-25.22156433420998,sx:.1755585784060942,sy:.27340810987992903},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8317216912558228,-.14713398537253006,.5353415906157019],az:-2.9665012230297223,kink:15,angle:45,length:264,bendAt:264,x:-21.73013460140514,y:-3.8441239902721724,sx:-.06885767406272562,sy:-.012181122741952521},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8861375913900862,.365746277626092,.28458712115630586],az:3.0119495967516534,kink:30,angle:50,length:246.6,bendAt:246.6,x:-1.429849637417277,y:11.375779248773517,sx:-.1393614304325459,sy:.018169147658588323},{thin:!1,r:2.4,domeRoute:!0,aim:[.4748268261241484,.6193433582171597,.6252625767029071],az:1.4403155119158007,kink:30,angle:0,length:277.2,bendAt:277.2,x:19.18533296321904,y:-.8646770358259559,sx:.013675205102220122,sy:.104210791361523},{thin:!1,r:2.4,domeRoute:!0,aim:[-.44100749684240476,-.8491929457421029,.29048877539527534],az:-2.31158387451137,kink:30,angle:45,length:238.2,bendAt:238.2,x:-3.700676822681956,y:-30.77731612339391,sx:-.023566954622885463,sy:-.025769338208397937}],fillers:[{thin:!0,r:2.3,angle:0,az:2.356194490192345,length:291,x:41.912393155380734,y:-13.198537733693989,sx:-.04944572291201267,sy:.04944572291201268,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.049163864626845,length:276,x:17.418003481776566,y:36.23451745470985,sx:-.043051244205961466,sy:-.05510307977692118,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.076941809873252,length:300,x:-17.720363918950987,y:-33.93601654009623,sx:-.033901191143370306,sy:.061159367783224686,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.7699111843077517,length:225,x:22.54441688337363,y:28.554847688441562,sx:-.17196187065695445,sy:-.12493761222763454,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5714624341758798,-.8206095492729147,.005536602557711888],length:320,x:-4.059253794274422,y:-.9190560725202488,sx:-.07027041735119578,sy:-.12171193312134058,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.8247344779639629,-.5654674091561676,.007723343817334059],length:320,x:36.657990315186176,y:-8.461041713856552,sx:-.06483501103535086,sy:-.026195044810593544,kind:"foliage"}]},18:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0]],vase:{profile:[[62.72,0],[62.26,6],[60.1,12.64],[58.96,19.28],[58.17,25.92],[57.79,32.56],[58.17,39.19],[58.95,45.83],[60.05,52.47],[61.31,59.11],[62.61,65.75],[63.79,72.39],[64.84,79.03],[65.88,85.67],[66.9,92.31],[67.89,98.94],[68.83,105.58],[69.71,112.22],[70.54,118.86],[71.33,125.5],[72.06,132.14],[72.73,138.78],[73.31,145.42],[73.92,152.06],[74.5,158.69],[74.94,165.33],[75.17,171.97],[75.12,178.61],[74.67,185.25],[73.66,191.89],[71.62,198.53],[67.84,205.17],[63.49,211.81],[57.35,218.44],[54.03,225.08],[54.59,231.72],[57.63,238.36],[60.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,264],r:113.58660366119983,stretch:1.25},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06536960665585384,0,.9978611198587001],az:0,kink:0,angle:0,length:359.4,x:4.173935333793122,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.2754929870347211,.9239540566463347,.26535356658893505],az:1.0192222675830325,kink:0,angle:65,length:280.2,x:-9.408072565655644,y:14.177266704174649,sx:.09240036407995286,sy:.1501778174154077},{thin:!1,r:2.4,domeRoute:!0,aim:[.7925596599424305,.6063769946187078,.06446802175592703],az:.9148863836395931,kink:0,angle:60,length:271.2,x:-8.737012035708773,y:-38.17473490897942,sx:.22197839198039304,sy:.28844397190025167},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2331071791657247,.7948687190010276,.5602184953882404],az:.8088652801233989,kink:0,angle:55,length:302.4,x:-20.55717285601117,y:36.59712872566015,sx:.024106500424936075,sy:.025265327608371434},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5776055366944485,.8092870089186658,.10689425230290592],az:1.9288727229031124,kink:0,angle:60,length:279.59999999999997,x:-.6522834857731681,y:-56.83192966163514,sx:-.14160039975072303,sy:.3783999444411121},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8358412904831415,-.49782350548261517,.231389486607489],az:-2.0808191031903567,kink:15,angle:55,length:247.79999999999998,bendAt:247.79999999999998,x:-28.830974937122775,y:5.900350600306858,sx:-.06861163140890712,sy:-.12265467889262598},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4720552763634564,.33055690298140505,.817249013427831],az:2.5306986454904887,kink:30,angle:0,length:317.4,bendAt:317.4,x:-7.569323700061496,y:5.300422059109881,sx:-.057279537016540975,sy:.04011001954317378},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9979526834584393,.06241381935904548,-.013962690683264207],az:2.8173327564435318,kink:0,angle:70,length:270.59999999999997,x:38.0381003883907,y:-31.151095083005753,sx:-.38297112155464175,sy:.1287257208866229},{thin:!1,r:2.4,domeRoute:!0,aim:[.40150877045229966,-.8519182325422474,.3361934447784133],az:-1.130371465231048,kink:15,angle:50,length:259.8,bendAt:259.8,x:11.043609354004982,y:-23.432245704502442,sx:.04480843916265547,sy:-.09507420286591557},{thin:!1,r:2.4,domeRoute:!0,aim:[-.11264300471225382,-.9830783744362657,.1444592094853925],az:-2.208479483590472,kink:30,angle:45,length:249.6,bendAt:249.6,x:34.16457770716291,y:-1.3874296901442023,sx:-.1484338137593574,sy:-.20032936862732215},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3839219025468373,-.7637545651958283,.518924789239585],az:-1.7747839051529277,kink:0,angle:55,length:297,x:-16.05653733973782,y:-24.213373510460304,sx:-.014165482193641318,sy:-.068476989878386},{thin:!1,r:2.4,domeRoute:!0,aim:[.9576790608883152,-.22014207174222825,.18544078457856605],az:.2976534767809615,kink:30,angle:45,length:235.79999999999995,bendAt:235.79999999999995,x:40.1290530357383,y:-11.677327678406787,sx:.02379169812416766,sy:.02556198822987786},{thin:!1,r:2.4,domeRoute:!0,aim:[.07274812704032838,-.5833729790165078,.8089398478042291],az:-1.446734167932972,kink:30,angle:0,length:313.8,bendAt:313.8,x:4.145971128647023,y:-33.24687007947922,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8362950611179261,.2873868562293661,.4669254390332208],az:.3310002874471393,kink:0,angle:60,length:293.4,x:36.883217589719024,y:12.674655684996727,sx:.03302519099731218,sy:.01134887225616843},{thin:!1,r:2.4,domeRoute:!0,aim:[.36806594710691204,.4854262059226212,.7930251302347615],az:.922047176398402,kink:30,angle:0,length:313.8,bendAt:313.8,x:6.820564729152029,y:8.995346852231915,sx:.042249091098368816,sy:.055720492908308016},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8378377643330028,.35426105281720116,.4153636805431165],az:3.2651621388292207,kink:0,angle:60,length:289.2,x:-7.788787025096923,y:23.880946999127186,sx:-.13946921098002074,sy:-.01732239612338628},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7397812084548779,-.14765420426916095,.6564464940714371],az:-2.159191537486168,kink:0,angle:55,length:319.2,x:-24.839889939854388,y:19.639990344378305,sx:-.05833566971561001,sy:-.0874291136270632},{thin:!1,r:2.4,domeRoute:!0,aim:[.6715285582926578,-.427152078581919,.605467172653093],az:.4806636759992393,kink:0,angle:50,length:310.8,x:20.501856777878512,y:-35.95907617776821,sx:.06200328290889206,sy:.03233190277578733}],fillers:[{thin:!0,r:2.3,angle:0,az:.7853981633974483,length:276,x:-39.15112809513977,y:-31.151128095139768,sx:.04944572291201268,sy:.04944572291201267,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.0019663134302466,length:180,x:40.5871950925665,y:35.12998501430257,sx:-.06924628901655502,sy:.009731931258429706,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:3.12413936106985,length:270,x:49.74374435068886,y:-.8808680606985173,sx:-.0699161617513533,sy:.0012203911429016297,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.340707511102648,length:255,x:-8.201188085214891,y:50.62520889422424,sx:.04110194880022458,sy:-.05657197922476098,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[.7236952938918826,-.6900695337116038,.008316263691785215],length:260,x:17.404337349397604,y:33.56768590352281,sx:-3904600693304393e-32,sy:-.2125565616700221,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9098970276222531,.4147880146570517,.006188862662065018],length:320,x:32.65572492005252,y:-46.64286148669147,sx:-.034976071914910874,sy:.2846500646828918,kind:"foliage"}]},24:{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1]],vase:{profile:[[60.68,0],[60.22,6],[58.07,12.64],[56.94,19.28],[56.15,25.92],[55.77,32.56],[56.15,39.19],[56.93,45.83],[58.02,52.47],[59.28,59.11],[60.57,65.75],[61.74,72.39],[62.78,79.03],[63.82,85.67],[64.84,92.31],[65.82,98.94],[66.76,105.58],[67.63,112.22],[68.45,118.86],[69.24,125.5],[69.97,132.14],[70.64,138.78],[71.22,145.42],[71.83,152.06],[72.4,158.69],[72.83,165.33],[73.07,171.97],[73.02,178.61],[72.57,185.25],[71.57,191.89],[69.53,198.53],[65.77,205.17],[61.44,211.81],[55.33,218.44],[52.03,225.08],[52.58,231.72],[55.61,238.36],[58.7,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,270],r:135.06294952980085,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:386.4,x:5.254714036668908,y:0,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9699925125393438,.031850363943585175,.24103958167544212],az:2.846969378902059,kink:30,angle:45,length:282.6,bendAt:252.6,x:27.095269325415956,y:-22.232605949012417,sx:-.27438998687799343,sy:.08326494673667996},{thin:!1,r:2.4,domeRoute:!0,aim:[-.812532879290335,.5441710950514964,.20896923070780785],az:2.289678455640168,kink:30,angle:45,length:278.4,bendAt:278.4,x:11.92213109996041,y:-40.63269215551926,sx:-.23969035506880468,sy:.2739030213757865},{thin:!1,r:2.4,domeRoute:!0,aim:[.7094118539806704,.2591025600926985,.6554393067135336],az:-.9588140778756054,kink:15,angle:45,length:306,bendAt:276,x:35.25218827468662,y:24.709571681336755,sx:.02006167057790343,sy:-.028583028452553148},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6147413504483785,-.7619218988675366,.20388254480212714],az:-2.511487362166148,kink:30,angle:45,length:283.2,bendAt:283.2,x:49.3303906441761,y:13.192919872790384,sx:-.32643924023423476,sy:-.23806430559388086},{thin:!1,r:2.4,domeRoute:!0,aim:[.6869755295954081,-.6712134495894571,.27845489190770195],az:-1.2973922413530805,kink:30,angle:45,length:270,bendAt:240,x:37.20227018193597,y:2.233843838048969,sx:.001630897287374326,sy:-.14053137156123852},{thin:!1,r:2.4,domeRoute:!0,aim:[-.34955796053304156,.3202210785076062,.8804928694245092],az:2.3999673478323618,kink:30,angle:0,length:354.59999999999997,bendAt:294.59999999999997,x:-4.418477980814359,y:4.0476543066589485,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.23272811783567943,-.9564315203456438,.17628491160046084],az:-1.5939048426900582,kink:30,angle:45,length:278.4,bendAt:278.4,x:19.144410970678262,y:46.986215650883295,sx:-.009335615534767997,sy:-.4039183549248389},{thin:!1,r:2.4,domeRoute:!0,aim:[-.497658380157246,.7451457573623388,.4439526291668655],az:1.897830192324428,kink:15,angle:45,length:294,bendAt:249,x:-14.886926640285374,y:-3.4105028332556486,sx:-.056642489028831795,sy:.16698153359692816},{thin:!1,r:2.4,domeRoute:!0,aim:[.9590904849241809,.1455752556150575,.2428029791425755],az:-.11116447697141821,kink:30,angle:45,length:280.2,bendAt:250.2,x:-15.990512997166661,y:16.443058872803064,sx:.247789048129515,sy:-.027659367831496504},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7635136962247351,.3278094743824657,.5564061324089936],az:1.6888514173123343,kink:15,angle:45,length:297,bendAt:252,x:-42.05268972477603,y:-3.0325584920969533,sx:-.008236053974390848,sy:.06944009247915782},{thin:!1,r:2.4,domeRoute:!0,aim:[-.054987742987539216,.9836225602790176,.1716479158955529],az:1.364842107870796,kink:30,angle:45,length:277.8,bendAt:277.8,x:-27.295591912285513,y:-43.187563126252826,sx:.08262389068191012,sy:.39548765322217694},{thin:!1,r:2.4,domeRoute:!0,aim:[.044036134189065414,-.5017215882804132,.8639075568248389],az:-2.00684938711316,kink:15,angle:0,length:343.2,bendAt:313.2,x:7.973176997965537,y:-20.416004752353423,sx:-.014749316267534448,sy:-.03165308533991628},{thin:!1,r:2.4,domeRoute:!0,aim:[.3329477325139947,-.7390054092812264,.5856763717846883],az:-2.1946952127393664,kink:15,angle:45,length:299.4,bendAt:269.4,x:33.88850588484398,y:-27.371766854563568,sx:-.040851520135023106,sy:-.056753082129879714},{thin:!1,r:2.4,domeRoute:!0,aim:[.2860343717562892,.5060585229519206,.8136885826418515],az:.5327443008787495,kink:30,angle:0,length:338.4,bendAt:338.4,x:11.286572022592743,y:32.73010424461084,sx:.030081326602833348,sy:.01773623217341975},{thin:!1,r:2.4,domeRoute:!0,aim:[.27492159506992697,.8341145593970717,.47819558589141775],az:.46701413612206366,kink:15,angle:45,length:282.6,bendAt:237.60000000000002,x:-15.424050020219298,y:37.29674694716834,sx:.09384931310431227,sy:.04732025676844457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6336174544130181,-.11208876989684027,.7654835263584582],az:-3.490099998628021,kink:30,angle:0,length:334.2,bendAt:334.2,x:-26.732884520869213,y:-17.353296262825022,sx:-.06572305635480549,sy:.023879675290215563},{thin:!1,r:2.4,domeRoute:!0,aim:[.5289926261605818,-.3364865083228898,.779065870889234],az:-1.090132650795657,kink:30,angle:0,length:349.8,bendAt:319.8,x:-8.06911254943789,y:46.8413842970544,sx:.09827929938837422,sy:-.18847140690489952},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7848397234153667,-.43001556188298856,.44622104957940795],az:-2.902160704292948,kink:15,angle:45,length:287.4,bendAt:257.4,x:-8.268806255091881,y:-17.479345892702263,sx:-.13653160456529156,sy:-.03332937403660287},{thin:!1,r:2.4,domeRoute:!0,aim:[-.13706545667548636,-.903288704502714,.4065495995621549],az:-1.7213880138598627,kink:30,angle:45,length:288.6,bendAt:243.6,x:-6.897671757996889,y:-45.457032993494465,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[-.19173001843296933,.7131558248851825,.6742761818899049],az:1.3098346970367052,kink:30,angle:0,length:326.4,bendAt:326.4,x:-28.059683508660953,y:10.675890435779905,sx:.03626090453641193,sy:.13578244739673143},{thin:!1,r:2.4,domeRoute:!0,aim:[.7328073230096553,.6176933737320924,.2853915264875398],az:.4385663344411342,kink:30,angle:65,length:269.4,bendAt:239.4,x:19.00465122595505,y:12.203061530004753,sx:.08036338476236536,sy:.06773940256836332},{thin:!1,r:2.4,domeRoute:!0,aim:[.852299963485936,-.20855055794293484,.4796784725454781],az:-1.0253743861423565,kink:15,angle:45,length:289.2,bendAt:244.2,x:33.91958341627462,y:15.651204935027202,sx:.05452585506987251,sy:-.08985450127668577},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3583625573010198,-.6871943207227568,.6319337331485496],az:-3.0986825574491146,kink:30,angle:0,length:327,bendAt:282,x:27.139507323531458,y:-32.53608988186129,sx:-.1404114672966847,sy:-.006028770225921993}],fillers:[{thin:!0,r:2.3,angle:0,az:6.021385919380437,length:297,x:-44.35825212087561,y:19.656401134169577,sx:.06754411360629559,sy:-.018098390694282904,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:5.88175957922089,length:300,x:-25.806616000671966,y:35.260133997682104,sx:.12936852045180844,sy:-.05491367894209003,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.8151424220741028,length:282,x:-16.627414939781712,y:-47.44196699898469,sx:-.033999905140362115,sy:.13636617127899167,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.817108735504349,length:300,x:29.234411376915606,y:36.82915375543803,sx:.022218210748823523,sy:-.21139215458503366,kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5636036481189575,.8259967031831317,.008965163556787673],length:290,x:-49.4898220174083,y:-24.103594214783545,sx:.2027896775405011,sy:.20277376094930727,kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.42790700170978946,-.9037246669188844,.01331631668628674],length:320,x:52.93745409930676,y:5.2183283451115265,sx:-.19707901216267415,sy:-.0796250894754062,kind:"foliage"}]},30:{flowers:[["rose",45,1.25,"half",0],["rose",55,1,"open",0],["rose",65,1,"open",1],["rose",45,1.25,"half",1],["rose",60,1,"open",2],["rose",55,1,"open",0],["rose",45,1.25,"half",2],["rose",65,1,"open",1],["rose",50,1,"open",2],["rose",60,1,"open",0],["rose",45,1.25,"half",0],["rose",55,1,"open",1],["rose",45,1.25,"half",1],["rose",45,1.25,"half",2],["rose",45,1.25,"half",0],["rose",45,1.25,"half",1],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",2],["rose",50,1,"open",2],["rose",40,1.25,"bud",2],["rose",50,1,"open",0],["rose",45,1.25,"half",0],["rose",40,1.25,"bud",0],["rose",40,1.25,"bud",1],["rose",45,1.25,"half",1],["rose",50,1,"open",1],["rose",40,1.25,"bud",2],["rose",45,1.25,"half",2],["rose",50,1,"open",2]],vase:{profile:[[51.8,0],[51.5,6],[52,12.64],[52,19.28],[52,25.92],[52,32.56],[52,39.19],[52,45.83],[52,52.47],[52,59.11],[52,65.75],[52.88,72.39],[53.93,79.03],[54.98,85.67],[56.01,92.31],[57.01,98.94],[57.96,105.58],[58.84,112.22],[59.68,118.86],[60.48,125.5],[61.22,132.14],[61.89,138.78],[62.48,145.42],[63.1,152.06],[63.67,158.69],[64.12,165.33],[64.36,171.97],[64.31,178.61],[63.85,185.25],[63.85,190],[43,215],[43,220],[50,245]],wall:.8,floor:4,flutes:0,fluteDepth:.03,color:"slate"},dome:{c:[0,0,276],r:149.216,stretch:1.18},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.6283789697122536,-.692103016133025,.35515248201714206],az:-1.8808164765365036,kink:60,angle:0,length:268.2,bendAt:223.2,x:39.304593140497474,y:18.204310429923055,sx:-.05379345187917942,sy:-.1679210191151953,clock:[.7216477360601982,-.6879972613531604,-.07670927851141307]},{thin:!1,r:2.4,domeRoute:!0,aim:[.36641766052641966,-.7264413040074548,.5813958461206049],az:-1.8890323482528315,kink:45,angle:0,length:297,bendAt:297,x:31.092815832849258,y:7.169702624478248,sx:-.05517123837640439,sy:-.16747339663892097,clock:[.5444392176440408,-.8316561361624386,-.10924289210062224]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.029874019886621597,.763850901211292,.6447009722766912],az:1.6098861574240668,kink:30,angle:0,length:334.635,bendAt:334.635,x:-2.743127033874497,y:-36.220954104791986,sx:.015396560823456635,sy:.2709266211766165,clock:[-.037342640795777954,.9646721984870232,-.26079316832426913],collarLeafZ:270,collarLeaf:345},{thin:!1,r:2.4,domeRoute:!0,aim:[-.07179922320170767,.9863190312791572,.1483901616825598],az:.5962657303515877,kink:60,angle:0,length:271.79999999999995,bendAt:226.79999999999998,x:-44.55024590003746,y:4.861440536256904,sx:.14082096850567002,sy:.10154633069442777,clock:[-.10850043765823679,.9904303831571503,-.0852954345035628]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5712903538005745,.24415390601103062,.7835918592187973],az:-.11972014023068484,kink:30,angle:0,length:350.906,bendAt:320.906,x:-24.473191624916414,y:25.485771395584507,sx:.2113576984530235,sy:-.025530340966249798,clock:[.815778594990652,.556354690693978,-.1580339903245059]},{thin:!1,r:2.4,domeRoute:!0,aim:[.32830597530618133,.8883502710414142,.3210124335892661],az:.43139813736182386,kink:15,angle:50,length:283.2,bendAt:223.2,x:-33.72827940629496,y:16.52048792499987,sx:.1930659886339201,sy:.08888072385250113,clock:[.2722785534387287,.9523840467896041,-.13721886443915346]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3967777391929629,-.9107240394036961,.11466974201216354],az:-2.767070296731085,kink:60,angle:0,length:273.6,bendAt:228.6,x:37.55563564611661,y:-12.539740849127746,sx:-.19217504722500706,sy:-.08300415836623828,clock:[-.35857753109966634,-.9221885778075212,-.14488057548135763]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5990166200994986,-.48629645604976246,.6361563060113563],az:-3.245081197568842,kink:60,angle:0,length:308.381,bendAt:308.381,x:27.46123997538046,y:-33.71011995300028,sx:-.18839312347930798,sy:.026957138177099847,clock:[-.6845102528183712,-.720774614324011,-.10922302473655832]},{thin:!1,r:2.4,domeRoute:!0,aim:[.695839298302589,-.3682253964807454,.616617975998396],az:-1.5339170371714006,kink:45,angle:0,length:311.4,bendAt:281.4,x:31.27255206436662,y:29.358322694263286,sx:.006501339830222039,sy:-.17620708472185603,clock:[.9379443824447956,-.34043091718084917,-.06608423463774657]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6550731688908592,.5726782571231914,.49286789022782934],az:1.3760068778615107,kink:45,angle:0,length:294.474,bendAt:249.474,x:-17.50916544832216,y:-20.126421209149694,sx:-.01518746151701359,sy:.10941624554702944,clock:[-.7884926154923614,.609967159804224,-.07886354845163594]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9233483558412499,-.18396040177120923,.3370257918104129],az:-.7202556213587746,kink:60,angle:0,length:304.2,bendAt:259.2,x:-3.1072276490973394,y:38.95394861713655,sx:.1597654086046525,sy:-.14019738272296792,clock:[.9755828526710488,-.1333017779691001,-.1745529534682687]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8834231090025125,-.3067909513085454,.3541792239467648],az:-3.854544868895207,kink:60,angle:0,length:274.2,bendAt:229.2,x:2.182841233822259,y:-42.943655633515505,sx:-.13337976218290393,sy:.11533014855533381,clock:[-.9159425849966458,-.39390389010336024,-.0767392099979026]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2792221735718284,-.5724902951284406,.7709019650834824],az:-3.33357887130917,kink:45,angle:0,length:294.486,bendAt:264.486,x:14.948436340426277,y:11.357224388402244,sx:-.04369670325623852,sy:-.004264921915406845,clock:[-.4001191145837723,-.916214037648272,-.021366594509867696]},{thin:!1,r:2.4,domeRoute:!0,aim:[.6297136244721991,-.7375047373050952,.24402359231563772],az:-1.3876739174521133,kink:30,angle:45,length:273.6,bendAt:228.6,x:7.262658085895843,y:-5.763177850457453,sx:.006359095118168715,sy:-.03433689052861167,clock:[.6528093712931411,-.7569223252993731,-.03014163590855173]},{thin:!1,r:2.4,domeRoute:!0,aim:[.9359923036548509,.30412233497987234,.1772794767176265],az:.3141592653589793,kink:30,angle:45,length:255.493,bendAt:225.493,x:-30.20066668372493,y:-11.755228829085778,sx:.17035574882227653,sy:.060582601292293384,clock:[.9358045231558262,.30422955892553205,-.17808500755839315]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.265210915273253,.6908980552157864,.6725496618978911],az:.890117918517108,kink:30,angle:0,length:315.877,bendAt:285.877,x:-39.35417770896122,y:-23.912527940130996,sx:.10406081307772612,sy:.10252038455659647,clock:[-.46968669590981055,.8818442375422122,-.04177497335629882]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10269084405179964,0,.9947133207854055],az:-1.0471975511965976,kink:15,angle:0,length:370.79999999999995,bendAt:250.79999999999998,x:-30.150209725304467,y:1.6830310486680333,sx:.017051988686610422,sy:-.03433519251969918,clock:[.9430245193299547,.3326784330083665,-.005460416980936935]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.4227019230022359,.3844043814100944,.820704792140837],az:3.4508069076731758,kink:45,angle:0,length:328.538,bendAt:328.538,x:26.32588654569653,y:37.77921314426236,sx:-.14551059879495984,sy:-.07436073199296357,clock:[-.5952370070947217,.803122815316917,-.026203986382754382]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8755211336312237,.4585981358363607,.1521528651472306],az:3.444484846486615,kink:30,angle:50,length:254.4,bendAt:224.4,x:-1.922911393261714,y:20.598621818380366,sx:-.10031965854157641,sy:-.031350699846800556,clock:[-.875456490077842,.4777753262444839,-.07284690530531808]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6793812773200949,.7258173617170646,.10784357865443764],az:2.8467593651524137,kink:60,angle:0,length:284.4,bendAt:224.4,x:45.88844471806141,y:-2.4546599095733703,sx:-.24268366768551916,sy:.05070274959323563,clock:[-.6457751008474895,.7384593159606377,-.19404215468903105]},{thin:!1,r:2.4,domeRoute:!0,aim:[.10654030341605822,-.34812989884180656,.9313725018919167],az:-.7502123256772427,kink:15,angle:0,length:366.76,bendAt:306.76,x:-24.713222067240327,y:17.455349627759873,sx:.08877791499819067,sy:-.1176001132440656,clock:[.11349435325461173,-.9855086773619269,-.12606220140733243]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.09258250984140948,-.9687021605495155,.23031413985720853],az:-2.975077611217875,kink:30,angle:50,length:303.59999999999997,bendAt:258.59999999999997,x:33.53745623353435,y:-27.62183698624488,sx:-.13830024587199108,sy:-.023503201289287765,clock:[-.05853165119161271,-.9977930175084991,-.03135506370695287]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8092059648684546,-.5622734691564253,.17039440220885108],az:-3.31973234393057,kink:30,angle:45,length:263.371,bendAt:263.371,x:14.615797668132153,y:-36.2520674859696,sx:-.17370467582434237,sy:.031232580644576926,clock:[-.7936684914627756,-.5965800852794114,-.11909041736097849]},{thin:!1,r:2.4,domeRoute:!0,aim:[.30616400996373316,.3993469527490264,.8641675823201159],az:1.4403155119158007,kink:15,angle:0,length:351.83,bendAt:351.83,x:12.78153742993512,y:-20.385551288467365,sx:.0492174597787219,sy:.1303130266294394,clock:[.7227128946791552,.6796132431243392,-.1257454239107497]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.2977918722103731,-.0990456872524808,.9494787794796283],az:-3.3441006856553885,kink:15,angle:0,length:365.4,bendAt:365.4,x:24.847556704848927,y:-20.503510097034148,sx:-.1564919361088063,sy:.017808999003889322,clock:[-.7864003141448793,-.6074161834527164,-.11233933412910807]},{thin:!1,r:2.4,domeRoute:!0,aim:[.12486575804509528,-.9915561216934843,.034999999999999996],az:-2.7545235818147837,kink:30,angle:55,length:237.6,bendAt:237.6,x:40.39395283886032,y:-22.13424188355384,sx:-.1299726648019193,sy:-.053007182243794346,clock:[.13430763166019202,-.9903193426374429,-.035057947401027724]},{thin:!1,r:2.4,domeRoute:!0,aim:[.7207084731607649,.5241723948327461,.45367675409875546],az:-.41838240869470644,kink:60,angle:0,length:306.59999999999997,bendAt:261.59999999999997,x:-14.744642869023124,y:41.19597132284708,sx:.12841881319517023,sy:-.057099340069644296,clock:[.7629473453429516,.6435543512566215,-.06123026386364647]},{thin:!1,r:2.4,domeRoute:!0,aim:[.4362405500876872,-.35174693156229564,.8282320197841315],az:-1.9875761361606892,kink:30,angle:0,length:357.878,bendAt:297.878,x:18.721483645732096,y:31.391282114372896,sx:-.010546215645679164,sy:-.15429962275333745,clock:[.8685525625532304,-.4910749304886463,-.06679714610511667]},{thin:!1,r:2.4,domeRoute:!0,aim:[.5607971633712673,-.02256407600422272,.8276456995773106],az:1.2687829135578452,kink:30,angle:0,length:364.2,bendAt:244.2,x:-25.937264794611153,y:-34.39365873973468,sx:.03173631852012214,sy:.10152810074500043,clock:[.98077427218425,-.1948290895066733,-.011110936209670144]},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9153060480218792,.09717749362242985,.390859787120435],az:3.2976188771088464,kink:60,angle:0,length:281.4,bendAt:236.39999999999998,x:-24.272090104271612,y:8.060025513568696,sx:-.03449657230989995,sy:-.005426475906481397,clock:[-.99339506554575,.1096920245632116,-.03367348358247124]}],fillers:[{thin:!0,r:2.3,angle:0,az:-1.9198621771937625,length:300,x:-4.823979990990994,y:-9.2893037423997,sx:-.020978466914626293,sy:-.07183762296740948,clock:[-.3410774626128422,-.9371113344212649,-.07408448823324236],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:-.17453292519943295,length:300,x:-2.413962842956325,y:-3.334092779187382,sx:.11958634659941429,sy:-.0006653756453744405,clock:[.9778482290837915,-.17329258528274832,-.11739898110168606],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.3962634015954636,length:290.602,x:.8993685011695001,y:5.773244090820219,sx:.023554387601910722,sy:.06773430450912667,clock:[.17326161113141444,.9823407439885297,-.07061923823016197],kind:"sprig"},{thin:!0,r:2.3,angle:0,az:2.9670597283903604,length:297.085,x:-12.423399587225063,y:.40928219111647013,sx:-.07594171720992626,sy:-.0009608738711588394,clock:[-.9821316045937097,.17316047289688738,-.07370862828944302],kind:"sprig"},{thin:!1,r:2.4,angle:70,aim:[-.5455373829306704,.8380719216036383,.004941461801908246],length:270,x:-35.08621616335677,y:30.790216804550816,sx:.06992701884050655,sy:-18218916477618336e-23,foliageLeaves:[[56,20,20,105],[52,18,28,225],[48,17,34,345]],kind:"foliage"},{thin:!1,r:2.4,angle:70,aim:[.9971674390495042,-.07505561369189831,.004873741148824558],length:258,x:10.603023496432314,y:37.15198667624717,sx:.12791973208256405,sy:-.169755218043237,foliageLeaves:[[56,20,20,30],[52,18,28,150],[48,17,34,270]],kind:"foliage"}]},"30-earlier":{flowers:[["rose",40,.75,"bud",0],["rose",55,1,"half",0],["rose",65,1,"open",0],["rose",45,.75,"bud",1],["rose",60,1,"open",1],["rose",55,1,"half",1],["rose",40,.75,"bud",2],["rose",65,1,"open",2],["rose",50,1,"half",2],["rose",60,1,"open",0],["rose",45,.75,"bud",0],["rose",55,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",40,.75,"bud",2],["rose",40,.75,"bud",0],["rose",45,.75,"bud",1],["rose",50,1,"half",1],["rose",40,.75,"bud",2],["rose",50,1,"half",2],["rose",45,.75,"bud",0],["rose",40,.75,"bud",1],["rose",40,.75,"bud",2],["rose",45,.75,"bud",0],["rose",50,1,"half",0],["rose",40,.75,"bud",1],["rose",45,.75,"bud",2],["rose",50,1,"half",1]],vase:{profile:[[68.72,0],[68.26,6],[66.1,12.64],[64.96,19.28],[64.17,25.92],[63.79,32.56],[64.17,39.19],[64.95,45.83],[66.05,52.47],[67.31,59.11],[68.61,65.75],[69.79,72.39],[70.84,79.03],[71.88,85.67],[72.9,92.31],[73.89,98.94],[74.83,105.58],[75.71,112.22],[76.54,118.86],[77.33,125.5],[78.06,132.14],[78.73,138.78],[79.31,145.42],[79.92,152.06],[80.5,158.69],[80.94,165.33],[81.17,171.97],[81.12,178.61],[80.67,185.25],[79.66,191.89],[77.62,198.53],[73.84,205.17],[69.49,211.81],[63.35,218.44],[60.03,225.08],[60.59,231.72],[63.63,238.36],[66.73,245]],wall:.8,floor:4,flutes:0,color:"slate"},dome:{c:[0,0,276],r:144.2997201463557,stretch:1.2},stems:[{thin:!1,r:2.4,domeRoute:!0,aim:[.06276533702105734,0,.9980283124584359],az:0,kink:0,angle:0,length:401.232,x:4.581402624308867,y:-3.132655628166681,sx:.003032214419412666,sy:.009628387610218479},{thin:!1,r:2.4,domeRoute:!0,aim:[.23718435029067356,-.9459773835050544,.2210664467397126],az:-.8015325033934216,kink:30,angle:50,length:267.825,bendAt:237.825,x:-4.456870087404614,y:-34.00142604599549,sx:.051076746368531746,sy:-.0918589475837136},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3054675024109672,-.9403047101941041,.15005551291967775],az:-1.8849017053682127,kink:30,angle:45,length:283.463,bendAt:283.463,x:12.112954213449617,y:37.28667636123393,sx:-.12483026368194243,sy:-.38425850209422546},{thin:!1,r:2.4,domeRoute:!0,aim:[.3089796319956862,-.7158523241501342,.6261685372331175],az:-1.686926579492873,kink:0,angle:45,length:344.937,x:32.046390266743074,y:-11.424009824683418,sx:-.01718732891527292,sy:-.14010202427169877},{thin:!1,r:2.4,domeRoute:!0,aim:[.8983589755158773,-.38430311621697805,.21274930311515228],az:-.14242651605400297,kink:30,angle:45,length:281.525,bendAt:251.525,x:-1.0792422311855878,y:-17.208136195980753,sx:.21040431547595245,sy:-.030171442426204786},{thin:!1,r:2.4,domeRoute:!0,aim:[.4664252491519362,.8626291147826958,.1957511105531119],az:.5515209698374696,kink:30,angle:50,length:268.477,bendAt:238.477,x:-9.899853888244705,y:27.55732051259097,sx:.15018272268129118,sy:.09239239110336751},{thin:!1,r:2.4,domeRoute:!0,aim:[-.33879721097141996,.2869890654218437,.8960210523008284],az:2.4387950002510657,kink:30,angle:0,length:367.188,bendAt:337.188,x:-16.27674352132736,y:13.787738682686035,sx:0,sy:0},{thin:!1,r:2.4,domeRoute:!0,aim:[.8516956607615233,.5034676862820593,.1453780943257354],az:.7956755030087759,kink:30,angle:45,length:287.077,bendAt:257.077,x:-19.075387476525222,y:-42.617187074387935,sx:.2547072395711121,sy:.25999721833484746},{thin:!1,r:2.4,domeRoute:!0,aim:[.6417739002348128,-.6670948523767204,.3782997738697157],az:-1.851938978743104,kink:30,angle:45,length:296.161,bendAt:251.161,x:40.83074748755107,y:-28.851435976371178,sx:-.009688893901048826,sy:-.0335497463011272},{thin:!1,r:2.4,domeRoute:!0,aim:[-.42186114613485526,.8897231487719649,.1744301921144569],az:2.2753493033644605,kink:30,angle:45,length:282.811,bendAt:252.811,x:25.88244806358614,y:-3.3886355435333244,sx:-.1855090100575854,sy:.21866087366326525},{thin:!1,r:2.4,domeRoute:!0,aim:[.2820026758823784,.7462712044103246,.6029542107516471],az:.42410294665494175,kink:15,angle:45,length:316.591,bendAt:316.591,x:-32.10553589967916,y:31.363666460480786,sx:.15572290597386476,sy:.07509748721851749},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9310171812910628,-.32278645186636956,.17034058421986287],az:-3.331456815711162,kink:30,angle:45,length:282.625,bendAt:252.625,x:32.89525472096739,y:-38.31909300642,sx:-.319080850382113,sy:.061320632086694415,collarLeafZ:120,collarLeaf:315},{thin:!1,r:2.4,domeRoute:!0,aim:[-.023163907952466565,-.4443679587633218,.8955448344962349],az:-.8374787882769592,kink:15,angle:0,length:361.968,bendAt:331.968,x:-19.248372172655635,y:-8.413391960968367,sx:.04908141301241789,sy:-.05732048078060686},{thin:!1,r:2.4,domeRoute:!0,aim:[-.7286910610585813,-.39024067668631557,.5627801984724814],az:-2.388122223411402,kink:15,angle:45,length:313.233,bendAt:253.233,x:-17.590308674894732,y:.7168012562793449,sx:-.07665450395806013,sy:-.07190957720447541},{thin:!1,r:2.4,domeRoute:!0,aim:[.3144132513517518,.40039947790722663,.8607116622110104],az:.905114898124328,kink:30,angle:0,length:359.869,bendAt:329.869,x:16.78976892127797,y:21.38146112277473,sx:0,sy:0,collarLeafZ:120,collarLeaf:30},{thin:!1,r:2.4,domeRoute:!0,aim:[.8128728467291754,-.22673100450461264,.5364986362021211],az:-.2720120866801681,kink:15,angle:45,length:302.9,bendAt:242.9,x:50.34847141281384,y:-14.043474996898718,sx:0,sy:0,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[-.5620126287756797,-.09456866264180284,.8217046751374796],az:-3.2366858512815897,kink:30,angle:0,length:360.122,bendAt:330.122,x:-6.465295638847912,y:-7.524772355077783,sx:-.06961088596103314,sy:.006639546995323547},{thin:!1,r:2.4,domeRoute:!0,aim:[.4990873579827145,-.34231696251106186,.7960721740389086],az:.44600710399429744,kink:30,angle:0,length:357.205,bendAt:312.205,x:1.0569922414161546,y:-26.054900959015256,sx:.06402605662587181,sy:.03070381048401383},{thin:!1,r:2.4,domeRoute:!0,aim:[-.48876601980257023,.7176050471480377,.496135842480682],az:2.168729759521379,kink:0,angle:50,length:334.027,x:-.9999010309649405,y:2.06837273007513,sx:-.12310729926548487,sy:.17877984337075775},{thin:!1,r:2.4,domeRoute:!0,aim:[-.01878184619133183,.9382221147258308,.3455235240805394],az:1.06721342761435,kink:30,angle:45,length:284.349,bendAt:239.349,x:-7.7156493762232845,y:46.61613676594555,sx:.016851602048695832,sy:.03058567720826739},{thin:!1,r:2.4,domeRoute:!0,aim:[-.15608696110457287,.6501569033323507,.7435945545943892],az:2.0682123983839524,kink:0,angle:45,length:371.085,x:28.570156731989226,y:-24.65485175151907,sx:-.11299875206271917,sy:.21506583354561457},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6226468083529937,-.7120277678457827,.32454184609135106],az:-1.5039278166091252,kink:30,angle:45,length:290.275,bendAt:245.275,x:-38.92993779554997,y:-21.508582446861915,sx:.00467241787967021,sy:-.06977053489647911},{thin:!1,r:2.4,domeRoute:!0,aim:[-.12746086756859437,-.8709487519561879,.47455452658743014],az:-2.2397106802945017,kink:15,angle:50,length:300.017,bendAt:255.017,x:19.768922802506548,y:-21.289149431098846,sx:-.08715424386852909,sy:-.1102536348359993,collarLeafZ:120,collarLeaf:75},{thin:!1,r:2.4,domeRoute:!0,aim:[-.3345068216344235,-.6058381581333696,.7218485384272815],az:-1.5516814379341226,kink:0,angle:50,length:355.347,x:-27.349938874851347,y:-37.886564674555096,sx:-.00456875842265838,sy:-.03930185339894828,collarLeafZ:120,collarLeaf:90},{thin:!1,r:2.4,domeRoute:!0,aim:[.6868857106917964,.229360064531579,.689624521928778],az:.5840715464860923,kink:0,angle:50,length:357.18,x:16.8592348719597,y:-7.227548123339396,sx:.11612060413836334,sy:.07354159424568651},{thin:!1,r:2.4,domeRoute:!0,aim:[.6907310755290194,.5674100615549436,.44825930369010697],az:.9494912356195016,kink:15,angle:45,length:295.06,bendAt:250.06,x:32.23268330736561,y:19.780560296305552,sx:.04655644548830129,sy:.05819227607940983},{thin:!1,r:2.4,domeRoute:!0,aim:[.9515811481427411,.1045985182463425,.28905443860977525],az:-.1523181592997822,kink:30,angle:45,length:286.763,bendAt:256.763,x:21.43181784303053,y:13.469100752994951,sx:.1389136529310018,sy:-.02132424085894012},{thin:!1,r:2.4,domeRoute:!0,aim:[-.6928498593456847,.3033791689394285,.6541560610880912],az:2.7288704844624254,kink:0,angle:45,length:350.817,x:-26.642814133260906,y:11.666127518001785,sx:-.09627887900796232,sy:.042157771854698614},{thin:!1,r:2.4,domeRoute:!0,aim:[-.9110227590066745,.05799453684136667,.4082574754593259],az:3.0780197224379755,kink:15,angle:45,length:291.354,bendAt:246.354,x:-28.54626314692694,y:1.817218388224341,sx:-.1048919164806083,sy:.006677284463594423},{thin:!1,r:2.4,domeRoute:!0,aim:[-.8024564901365585,.5397802878619977,.2543635631794272],az:2.811251757766103,kink:30,angle:45,length:284.649,bendAt:254.649,x:-3.21677161240524,y:18.866569150043656,sx:-.16969698069112676,sy:.05820486523572629}],fillers:[{thin:!0,r:2.3,angle:0,az:4.97418836818384,length:180,x:-54.93587944901817,y:-6.91117679605396,sx:.018098390694282936,sy:-.06754411360629559,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:.12217304763960307,length:294,x:31.759939759036143,y:44.75993975903614,sx:0,sy:0,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:4.956735075663896,length:300,x:-37.82516692136413,y:49.11745541040586,sx:.016916826898615504,sy:-.06784968678089347,kind:"sprig"},{thin:!0,r:2.3,angle:0,az:1.413716694115407,length:294,x:17.73495888673657,y:-58.71153477595822,sx:.010938963418351882,sy:.06906589685159406,kind:"sprig"}]}};cr();Ba();var __=mi.profile.at(-1)[1],v_=mi.profile.at(-1)[0]-mi.wall;var $f=n=>JSON.stringify(n.map(({species:e,mm:t,width:i,stage:s,form:r})=>[e,t,i,s,r])),Zf=n=>Object.values(fh).find(e=>e.flowers.length===n.length&&$f(n)===JSON.stringify(e.flowers)),ph=n=>!!Zf(n);Ka();var Qa=64e3,ja=(n,e)=>typeof n=="string"?n.slice(0,e):"";function el(n){if(!n||n.v!==1||!Array.isArray(n.flowers)||!n.flowers.length||n.flowers.length>Ot.flowers)throw new Error("This card\u2019s bouquet is incomplete.");let e=new Set,t=n.flowers.map(s=>{if(!s||!Number.isSafeInteger(s.id)||s.id<1||s.id>1e9||e.has(s.id)||!Object.hasOwn(Yt,s.species)||!Object.hasOwn(mn,s.color)||!or.includes(s.stage)||!Number.isInteger(s.form)||s.form<0||s.form>2||!Number.isFinite(s.width)||s.width<Ot.minWidth||s.width>Ot.maxWidth||s.species!=="lavender"&&(!Number.isFinite(s.mm)||s.mm<Ot.minMm||s.mm>Ot.maxMm))throw new Error("This card contains a bouquet we couldn\u2019t read.");return e.add(s.id),{id:s.id,species:s.species,color:s.color,stage:s.stage,form:s.form,width:s.width,mm:s.species==="lavender"?null:s.mm}}),i=n.loose===!0;return{v:1,wrap:ao(n.wrap),to:ja(n.to,60),from:ja(n.from,60),message:ja(n.message,400),flowers:t,loose:i,rounded:i&&n.rounded===!0&&ph(t)}}async function Jf(n){let e=n.getReader(),t=[],i=0;try{for(;;){let{done:a,value:o}=await e.read();if(a)break;if(i+=o.byteLength,i>Qa)throw new Error("This card\u2019s link is too large.");t.push(o)}}finally{await e.cancel().catch(()=>{})}let s=new Uint8Array(i),r=0;for(let a of t)s.set(a,r),r+=a.byteLength;return s}async function tl(n){let e=/^#?g1([jz])\.([A-Za-z0-9_-]+)$/.exec(n);if(!e||e[2].length>Qa*1.4)throw new Error("This card\u2019s link is incomplete.");let t;try{t=Uint8Array.from(atob(e[2].replaceAll("-","+").replaceAll("_","/")),i=>i.charCodeAt(0))}catch{throw new Error("This card\u2019s link is incomplete.")}if(e[1]==="z"){if(!globalThis.DecompressionStream)throw new Error("Try opening this card in a newer browser.");t=await Jf(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate")))}if(t.byteLength>Qa)throw new Error("This card\u2019s link is too large.");try{return el(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t)))}catch(i){throw new Error(i instanceof SyntaxError?"This card\u2019s link is incomplete.":i.message)}}var $e=n=>document.getElementById(n),pn=null,vt=null,Ci=null,Na=!1,Fa="loading",nf=!1,Xc=!1,ts=window.PETAL_GIFT,sf=!ts&&new URLSearchParams(location.search).has("preview"),Yr=null,qc=null;$e("edit-card").hidden=!sf;var Xt=null,Oa=!1;async function t_(n){try{if(n&&!Xt){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("Sound unavailable");let t=new e,i=t.createGain();i.gain.value=.45,i.connect(t.destination),Xt={context:t,gain:i,voices:new Set}}if(n)await Xt.context.resume(),Xt.gain.gain.setTargetAtTime(.45,Xt.context.currentTime,.02);else if(Xt){Xt.gain.gain.setTargetAtTime(0,Xt.context.currentTime,.015);for(let e of Xt.voices)try{e.stop()}catch{}Xt.voices.clear()}Oa=n,$e("sound").setAttribute("aria-pressed",String(n)),$e("sound").querySelector("span").textContent=n?"Sound on":"Sound off",$e("sound").setAttribute("aria-label",n?"Mute sound":"Turn on sound")}catch{$e("sound").querySelector("span").textContent="Sound unavailable",$e("sound").disabled=!0}}function n_(){if(!Oa||!Xt||document.hidden)return;let{context:n,gain:e,voices:t}=Xt;[523.25,659.25,783.99,1046.5].forEach((i,s)=>{let r=n.createOscillator(),a=n.createGain(),o=n.currentTime+s*.14;r.type="sine",r.frequency.value=i,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(s===3?.022:.043,o+.016),a.gain.exponentialRampToValueAtTime(1e-4,o+1.7),r.connect(a),a.connect(e),r.start(o),r.stop(o+1.8),t.add(r),r.onended=()=>{t.delete(r),r.disconnect(),a.disconnect()}})}$e("sound").addEventListener("click",()=>t_(!Oa));document.addEventListener("visibilitychange",()=>{document.hidden&&Xt?Xt.gain.gain.setTargetAtTime(0,Xt.context.currentTime,.03):Oa&&Xt&&Xt.gain.gain.setTargetAtTime(.45,Xt.context.currentTime,.03)});function Yc(){$e("personal-note").hidden=!1,requestAnimationFrame(()=>{document.body.dataset.note="true"})}function i_(n){Fa=n,document.body.dataset.phase=n,$e("open-card").disabled=!Na||n!=="waiting",$e("skip").hidden=!["arrival","opening"].includes(n),(n==="arrival"||n==="waiting")&&(delete document.body.dataset.note,$e("personal-note").hidden=!0,$e("gift-status").textContent=n==="arrival"?"Card arriving.":"Card ready to open.",n==="waiting"&&Na&&Xc&&(Xc=!1,requestAnimationFrame(()=>$e("open-card").focus({preventScroll:!0})))),n==="opening"&&(n_(),$e("gift-status").textContent="Card opening."),n==="open"&&(Yc(),$e("gift-status").textContent=vt.message.trim()?"Card open. Flowers and note.":"Card open. Flowers.")}function Qs(n,e=!1){if(clearTimeout(qc),Ci?.terminate(),Ci=null,Yr&&URL.revokeObjectURL(Yr),pn?.stop(),Fa="fallback",$e("open-card").hidden=!0,$e("skip").hidden=!0,e||!vt){document.body.dataset.phase="error",$e("gift-error").hidden=!1,$e("gift-error-text").textContent=/newer browser|too large/.test(n.message)?n.message:ts?"This gift file is incomplete. Ask the sender for another copy.":"This link is incomplete. Ask the sender for the full link.";return}document.body.dataset.phase="fallback",Yc(),$e("keep").hidden=!0,$e("gift-status").textContent="The 3D view could not load. Your note is available.",$e("keep-status").textContent=vt.message.trim()?"The flowers couldn\u2019t load. Your message is still here.":"The flowers couldn\u2019t load in this browser. Retry or try another browser.",$e("retry-gift").hidden=!1}$e("retry-gift").addEventListener("click",()=>location.reload());$e("open-card").addEventListener("click",()=>pn?.open());$e("open-card").addEventListener("focus",()=>pn?.peek($e("open-card").matches(":focus-visible")));$e("open-card").addEventListener("blur",()=>pn?.peek(!1));$e("skip").addEventListener("click",()=>{pn&&Na?pn.open(!0):nf=!0});$e("replay").addEventListener("click",n=>{$e("keep-status").textContent="",Xc=n.detail===0,pn?.replay()});function rf(n,e,t){let i=[],s="";for(let r of e.split(`
`)){for(let a of r.split(/\s+/))if(n.measureText(a).width>t){s&&(i.push(s),s="");for(let o of a)n.measureText(s+o).width>t?(i.push(s),s=o):s+=o}else n.measureText(s?s+" "+a:a).width>t?(i.push(s),s=a):s=s?s+" "+a:a;i.push(s),s=""}return i}$e("keep").addEventListener("click",async()=>{if(!(!pn||Fa!=="open")){$e("keep").disabled=!0;try{let n=new Image;n.src=pn.capture(),await n.decode();let e=document.createElement("canvas");e.width=1080,e.height=1600;let t=e.getContext("2d"),i=t.createRadialGradient(540,610,70,540,690,1e3);i.addColorStop(0,"#251825"),i.addColorStop(1,"#09080f"),t.fillStyle=i,t.fillRect(0,0,1080,1600);let s=n.width<n.height,r=s?n.width:Math.min(n.width,n.height*.96),a=s?Math.min(n.height*.76,n.width*1.5):n.height,o=(n.width-r)/2,l=s?n.height*.13:0,c=Math.min(1080/r,1020/a);t.drawImage(n,o,l,r,a,(1080-r*c)/2,145+(1020-a*c)/2,r*c,a*c),t.textAlign="center",t.fillStyle="#d9b990",t.font="22px Figtree, sans-serif",vt.to&&s_(t,`FOR ${vt.to.toUpperCase()}`);let h=40,u;do{if(t.font=`500 ${h}px "Cormorant Garamond", Georgia, serif`,u=rf(t,vt.message,880),u.length*h*1.3<=235)break;h-=2}while(h>20);t.fillStyle="#f4e6de";let d=h*1.3,p=1220+Math.max(0,(235-u.length*d)/2);u.forEach((m,_)=>t.fillText(m,540,p+_*d)),t.font='italic 30px "Cormorant Garamond", Georgia, serif',t.fillStyle="#d9b2bb",t.fillText(vt.from?`\u2014 ${vt.from}`:"",540,1510,920),t.font="15px Figtree, sans-serif",t.fillStyle="#8c7b8e",t.fillText("Petal",540,1560);let g=await new Promise(m=>e.toBlob(m,"image/png"));if(!g)throw new Error("Image unavailable");let x=URL.createObjectURL(g),f=document.createElement("a");f.href=x,f.download="petal-keepsake.png",document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(x),1e3),$e("keep-status").textContent="Image saved."}catch{$e("keep-status").textContent="The image couldn\u2019t be saved. Try again."}finally{$e("keep").disabled=!1}}});function s_(n,e){rf(n,e,900).slice(0,2).forEach((t,i)=>n.fillText(t,540,85+i*28))}async function r_(){try{vt=ts?.packet?await tl(ts.packet):location.hash?await tl(location.hash):el({v:1,flowers:oh(),loose:!0,rounded:!0,to:"",from:"",message:""})}catch(n){Qs(n,!0);return}document.body.dataset.hasMessage=String(vt.message.trim().length>0),$e("gift-note").textContent=vt.message,$e("gift-signature").textContent=vt.from?`\u2014 ${vt.from}`:"",$e("note-heading").textContent=vt.to?`FOR ${vt.to.toUpperCase()}`:"Note",$e("note-heading").classList.toggle("sr",!vt.to),document.title=vt.to?`For ${vt.to} \xB7 Petal`:"A card for you \xB7 Petal";try{let{createGiftScene:n}=await Promise.resolve().then(()=>(tf(),ef));await document.fonts.ready,pn=n($e("gift-stage"),vt,{control:$e("open-card"),onPhase:i_,onNote:Yc,onReady:()=>{Na=!0,$e("open-card").disabled=Fa!=="waiting",nf&&pn.open(!0)}});let e=ts?.poses;if(!e&&sf)try{let t=JSON.parse(sessionStorage.getItem("petal:export"))?.poses;Array.isArray(t?.at)&&t.at.length===vt.flowers.length&&vt.flowers.every(i=>t.at.some(([s])=>s===i.id))&&(e=t)}catch{}if(e){pn.attachBouquet(vt.flowers,{...e,at:new Map(e.at)});return}Ci=ts?new Worker(Yr=URL.createObjectURL(new Blob([ts.worker],{type:"text/javascript"}))):new Worker(new URL("./gift-worker.js",document.baseURI),{type:"module"}),qc=setTimeout(()=>Qs(new Error("The bouquet took too long to load.")),6e4),Ci.onmessage=({data:t})=>{if(clearTimeout(qc),Ci.terminate(),Ci=null,Yr&&URL.revokeObjectURL(Yr),t.error){Qs(new Error(t.error));return}try{pn.attachBouquet(vt.flowers,t.result)}catch(i){Qs(i)}},Ci.onerror=()=>Qs(new Error("The flowers could not be prepared.")),Ci.postMessage({flowers:vt.flowers,loose:vt.loose,rounded:vt.rounded})}catch(n){Qs(n)}}r_();})();
