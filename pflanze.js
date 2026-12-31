/* ================= Pflanzen, Trocknen, Baggys: Modelle ================= */
/* Aussehen je Sorte: Blatt jung, Blatt reif, Bluete, Haerchen, Reif (Kristalle), Hoehe, Dicke, Blattbreite */
const PSORT={
 ww:{j:[.50,.68,.30],r:[.36,.56,.27],b:[.52,.66,.38],h:[.92,.66,.38],f:.95,H:.92,D:1.0,B:1.0},
 pm:{j:[.44,.62,.32],r:[.30,.42,.30],b:[.46,.38,.52],h:[.95,.52,.22],f:.60,H:1.0,D:1.1,B:.92},
 cu:{j:[.56,.70,.24],r:[.44,.60,.22],b:[.62,.66,.24],h:[1.0,.50,.12],f:.45,H:.96,D:.95,B:.95},
 db:{j:[.46,.66,.42],r:[.32,.52,.38],b:[.50,.66,.54],h:[.90,.74,.52],f:1.0,H:.86,D:1.15,B:1.05},
 bz:{j:[.40,.62,.44],r:[.26,.44,.42],b:[.36,.50,.66],h:[.94,.60,.30],f:.70,H:1.04,D:.95,B:.82},
 pp:{j:[.46,.58,.34],r:[.36,.27,.44],b:[.56,.28,.60],h:[1.0,.56,.24],f:.72,H:.90,D:1.22,B:1.0},
 nn:{j:[.56,.60,.30],r:[.44,.36,.24],b:[.76,.40,.32],h:[1.0,.72,.34],f:.85,H:1.02,D:1.24,B:1.04},
 ez:{j:[.50,.68,.30],r:[.36,.56,.27],b:[.52,.66,.38],h:[.92,.66,.38],f:.95,H:.92,D:1.1,B:1.0}};
const pfS=k=>PSORT[k]?k:'ww',pfRnd=s=>{s=(s*7919+17)%2147483647||5;return()=>(s=(s*16807)%2147483647)/2147483647};
const pV={ad:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],mi:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),no:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},kr:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]},pw_=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const pt_=(V,p,n,u,v,c,m)=>V.push(p[0],p[1],p[2],n[0],n[1],n[2],u,v,c[0],c[1],c[2],m);
/* Stiel als rundes Rohr durch mehrere Punkte */
function pfStiel(V,P,r0,r1,c,seg=5){const R=[];for(let i=0;i<P.length;i++){const d=pV.no(pV.ad(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)],-1)),a=pV.no(pV.kr(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=pV.kr(d,a),r=r0+(r1-r0)*i/(P.length-1);R.push([...Array(seg)].map((_,k)=>{const w=k/seg*TAU,n=[0,1,2].map(q=>a[q]*Math.cos(w)+b[q]*Math.sin(w));return[pV.ad(P[i],n,r),n]}))}
 for(let i=0;i+1<R.length;i++)for(let k=0;k<seg;k++){const A=R[i][k],B=R[i][(k+1)%seg],C=R[i+1][(k+1)%seg],D=R[i+1][k];for(const q of[A,B,C,A,C,D])pt_(V,q[0],q[1],0,0,c,7)}}
/* Blattfinger: gebogener Streifen, Zacken und Adern macht der Shader */
function pfFinger(V,p,f,q,up,L,w,haeng,c,m=40){let a=p,d=f,vo=null;const n=3;for(let i=0;i<=n;i++){const v=i/n,nn=pV.no(pV.kr(q,d)),l=pV.ad(a,q,w),r=pV.ad(a,q,-w);if(nn[1]<0&&haeng<.8)for(let k=0;k<3;k++)nn[k]*=-1;if(vo){const[A,B,N,v0]=vo;for(const[P,M,u,t]of[[A,N,0,v0],[B,N,1,v0],[r,nn,1,v],[A,N,0,v0],[r,nn,1,v],[l,nn,0,v]])pt_(V,P,M,u,t,c,m)}vo=[l,r,nn,v];d=pV.no(pV.ad(d,up,-haeng*(.30+.25*i)));a=pV.ad(a,d,L/n)}}
/* ganzes Blatt. rollen: trocknet, zieht sich zusammen */
function pfBlatt(V,p,dir,L,k,c,haeng,r,rollen=0){const d=pV.no(dir);let s=pV.kr(d,[0,1,0]);if(Math.hypot(...s)<.05)s=[1,0,0];s=pV.no(s);const up=pV.no(pV.kr(s,d)),sp=.40*(1-rollen*.72);for(let i=0;i<k;i++){const w=(i-(k-1)/2),W=w*sp*(1+.05*Math.abs(w)),l=L*Math.pow(1-Math.abs(w)/(k/2+.9),.62)*(1-.35*rollen),f=pV.no([0,1,2].map(q=>d[q]*Math.cos(W)+s[q]*Math.sin(W)-up[q]*.05*Math.abs(w))),q=pV.no(pV.kr(f,up)),h=.88+.24*r();pfFinger(V,p,f,q,up,l,l*.115*(1-.45*rollen),haeng*(.8+.4*r()),c.map(x=>x*h))}}
/* Kelch: kleiner Tropfen, aus vielen davon besteht die Bluete */
function pfKelch(V,p,d,nb,g,c,fr,seg=4){const a=pV.no(pV.kr(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=pV.kr(d,a),ring=(h,R)=>[...Array(seg)].map((_,k)=>{const w=k/seg*TAU,n=[0,1,2].map(q=>a[q]*Math.cos(w)+b[q]*Math.sin(w));return[pV.ad(pV.ad(p,d,h*g),n,R*g),pV.no(pV.ad(pV.ad(nb,n,.62),d,.18))]}),A=ring(-.35,.42),B=ring(.25,.50),s=[pV.ad(p,d,.95*g),pV.no(pV.ad(nb,d,.35))];
 for(let k=0;k<seg;k++){const j=(k+1)%seg;for(const[q,u]of[[A[k],0],[A[j],0],[B[j],.55],[A[k],0],[B[j],.55],[B[k],.55],[B[k],.55],[B[j],.55],[s,1]])pt_(V,q[0],q[1],u,fr,c,41)}}
/* Bluete: Kern, Kelche im goldenen Winkel, Haerchen, Zuckerblaetter */
function pfBluete(V,p,dir,L,R,n,c,hc,fr,r,bl){const d=pV.no(dir),a=pV.no(pV.kr(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=pV.kr(d,a),g=R*.41;n=Math.round(n*2.15);{/* fester Kern, damit man nicht durchsieht */const Q=[0,.18,.5,.82,1].map(t=>[pV.ad(p,d,t*L),R*.74*Math.pow(Math.sin(Math.PI*(.13+.80*Math.min(1,t*.96+.02))),.62)*(1-.32*t)*(t>.99?.3:1)]);for(let j=0;j<4;j++)for(let k=0;k<5;k++){const E=(q,k)=>{const w=k/5*TAU,o=[0,1,2].map(i=>a[i]*Math.cos(w)+b[i]*Math.sin(w));return[pV.ad(Q[q][0],o,Q[q][1]),o]};for(const e of[E(j,k),E(j,k+1),E(j+1,k+1),E(j,k),E(j+1,k+1),E(j+1,k)])pt_(V,e[0],e[1],.30,fr*.4,c,41)}}
 for(let i=0;i<n;i++){const t=(i+.5)/n,w=i*2.39996+r()*.9,pr=Math.pow(Math.sin(Math.PI*(.13+.80*t)),.62)*(1-.32*t),o=[0,1,2].map(q=>a[q]*Math.cos(w)+b[q]*Math.sin(w)),P=pV.ad(pV.ad(p,d,t*L),o,R*pr*(.66+.22*r())),k=pV.no([0,1,2].map(q=>o[q]+d[q]*(.35+t*1.2)+(r()-.5)*.7)),h=.70+.55*r();pfKelch(V,P,k,o,g*(.72+.6*r()),c.map(x=>x*h),fr,3);
   if(hc&&i%4===1){const e=pV.no([o[0]+(r()-.5)*.9,o[1]+(r()-.2)*.9,o[2]+(r()-.5)*.9]),q=pV.no(pV.kr(e,d)),A=pV.ad(P,k,g*.7),M=pV.ad(A,e,g*.95),E=pV.ad(M,pV.no(pV.ad(e,d,.8)),g*.7),W=g*.055;for(const[x,y]of[[A,M],[M,E]])for(const[z,s]of[[x,-1],[x,1],[y,1],[x,-1],[y,1],[y,-1]])pt_(V,pV.ad(z,q,W*s),o,0,0,hc,11)}
   if(bl&&i%8===4){const f=pV.no(pV.ad(o,d,.55));pfFinger(V,P,f,pV.no(pV.kr(f,d)),d,R*1.7,R*.17,.15,bl.map(x=>x*h))}}}
/* Pflanze: waechst stufenlos, o={g,seed,welk,pf,ab} */
function pfNetz(so,o){const V=[],z=PSORT[so],r=pfRnd(o.seed*31+7),g=o.g,H=(.035+.655*Math.pow(g,.72))*z.H,HE=.69*z.H,N=8,rf=pw_(.72,1,g),bl=pw_(.56,.98,g),w=o.welk||0,ab=o.ab||0,nei=(r()-.5)*.05,St=y=>[Math.sin(y*5+o.seed)*.012*y+nei*y,y,Math.cos(y*4+o.seed*2)*.012*y];
 const stC=pV.mi([.52,.66,.36],so==='pp'||so==='pm'?[.42,.30,.36]:[.46,.54,.28],g),Q=[];for(let i=0;i<=6;i++)Q.push(St(H*(ab>=1?.18:1)*i/6));pfStiel(V,Q,.0032+.0055*g,.002+.002*g,stC,6);
 if(g<.14){const k=1-pw_(.09,.14,g);for(const s of[-1,1])pfFinger(V,St(H*.8),pV.no([s,.45-w*.6,.1]),[0,0,1],[0,1,0],.028*k+.004,.010*k,.1+w*.4,[.52,.72,.32],44)}
 for(let j=0;j<N;j++){const y=HE*(j+1.1)/(N+1.4),alt=Math.max(0,Math.min(1,(H-y)/(.30*z.H)));const r1=[...Array(10)].map(()=>r());if(H<y||alt<=0)continue;if(ab>=1)continue;const al=pw_(0,1,alt),jun=pV.mi(z.j,z.r,Math.max(rf,alt*.55)),un=j<3&&g>.42&&!o.pf?pw_(.42,.62,g):0;
  for(let s=0;s<2;s++){const wi=j*Math.PI/2+s*Math.PI+(r1[s]-.5)*.5+o.seed,dx=Math.sin(wi),dz=Math.cos(wi),teil=(j*2+s)/(N*2);if(teil>1-ab)continue;
   /* Faecherblatt am langen Stiel */
   if(!(o.pf&&j<2&&g>.4)){const l=(.075+.085*al)*z.H*(1-.42*j/N),A=St(y),hi=.42-w*.75-.25*al,B=pV.ad(A,pV.no([dx,hi,dz]),l),c=un?pV.mi(jun,[.80,.70,.26],un*(.65+.35*r1[2])):jun;pfStiel(V,[A,pV.ad(pV.mi(A,B,.5),[0,.012,0]),B],.0022,.0014,pV.mi(stC,[.55,.30,.30],.25),3);pfBlatt(V,B,[dx,.12-w*1.1-.18*al,dz],(.055+.155*al)*(1-.38*j/N)*z.B,alt<.25?3:alt<.5?5:7,c,.16+w*.9+.10*al,r)}
   /* Seitentrieb */
   const sl=pw_(.35,1,alt)*(.25-.018*j)*z.H*pw_(.22,.75,g);if(sl>.02){const wi2=wi+.35,e=[Math.sin(wi2),0,Math.cos(wi2)],A=St(y+.004),M=pV.ad(pV.ad(A,e,sl*.62),[0,1,0],sl*(.26-w*.25)),E=pV.ad(pV.ad(A,e,sl*.90),[0,1,0],sl*(.70-w*.75));pfStiel(V,[A,M,E],.0042*(.4+.6*g),.0022,stC,4);const d=pV.no(pV.ad(E,M,-1));
     for(const[P,f,q]of[[M,1.25,0],[pV.mi(M,E,.55),-1.25,1]]){const a=wi2+f;pfBlatt(V,P,[Math.sin(a),.35-w,Math.cos(a)],(.085+.03*r1[4+q])*(1-.03*j)*z.B,5,jun,.2+w*.8,r)}
     if(bl>.02){const c=pV.mi(z.j,z.b,Math.min(1,bl*1.3)),L=(.035+.075*bl)*z.H*(1-.02*j),hc=bl>.35?pV.mi([.94,.94,.86],z.h,pw_(.45,.95,bl)):[.94,.94,.86];pfBluete(V,pV.ad(E,d,-.012),pV.no([d[0]*.6,1-w*.8,d[2]*.6]),L,(.012+.019*bl)*z.D,Math.round(7+7*bl),c,hc,z.f*bl,r,jun)}else pfBlatt(V,E,[d[0],.9-w,d[2]],.07*z.B,3,z.j,.1+w*.6,r)}}}
 if(ab<.94){const T=St(H);if(bl>.02){const c=pV.mi(z.j,z.b,Math.min(1,bl*1.3)),hc=pV.mi([.94,.94,.86],z.h,pw_(.45,.95,bl));pfBluete(V,St(H-.05-.09*bl),[nei,1,0],(.06+.20*bl)*z.H,(.015+.026*bl)*z.D,Math.round(12+30*bl),c,hc,z.f*bl,r,pV.mi(z.j,z.r,rf))}else for(let s=0;s<4;s++){const a=s*TAU/4+o.seed+.6;pfBlatt(V,T,[Math.sin(a),1.0-w*1.4,Math.cos(a)],(.030+.045*Math.min(1,g*3))*z.B,g<.12?1:g<.3?3:5,z.j,.08+w*.7,r)}}
 return V}
/* Zweige kopfueber an der Leine, t: 0 frisch bis 1 trocken */
function pfBund(so,t,seed=3,n=5){const V=[],z=PSORT[so],r=pfRnd(seed*13+3),e=pw_(0,1,t),bc=pV.mi(z.b,[z.b[0]*.80+.05,z.b[1]*.74+.03,z.b[2]*.70+.02],e),lc=pV.mi(z.r,pV.mi(z.r,[.50,.44,.24],.62),e),sc=pV.mi([.48,.60,.32],[.50,.42,.27],e),hc=pV.mi(z.h,[.80,.40,.12],e*.6);
 pfStiel(V,[[0,.02,0],[0,-.012,0],[0,-.03,0]],.013,.013,[.78,.66,.42],7);
 for(let i=0;i<n;i++){const w=i/n*TAU+seed,sp=(.13-.055*e)*(.8+.4*r()),L=(.44+.10*r())*(1-.07*e),d=[Math.sin(w)*sp,-L,Math.cos(w)*sp],P=k=>[d[0]*Math.pow(k,1.3),d[1]*k,d[2]*Math.pow(k,1.3)];pfStiel(V,[[0,.045,0],P(.25),P(.6),P(.93)],.0048*(1-.25*e),.0026,sc,4);
  /* grosse Spitze unten, kleinere Blueten darueber */
  pfBluete(V,P(.70),pV.no([d[0]*.5,-1,d[2]*.5]),.155*(1-.16*e),.030*z.D*(1-.24*e),18,bc,hc,Math.min(1.25,z.f*(1+.3*e)),r,lc);
  for(let k=0;k<3;k++){const q=P(.30+k*.13),a=w+k*2.3+r();pfBluete(V,q,pV.no([Math.sin(a)*.75,-1,Math.cos(a)*.75]),.066*(1-.18*e),.018*z.D*(1-.22*e),8,bc,hc,Math.min(1.25,z.f*(1+.3*e)),r,null);
   if(e<.94-.12*k){pfBlatt(V,q,[Math.sin(a+1.6),-.55-.9*e,Math.cos(a+1.6)],(.115-.02*k)*(1-.45*e)*z.B,5,lc,.35+.5*e,r,e)}}}
 return V}
/* einzelne getrocknete Bluete */
function pfNug(V,p,dir,so,g,seed){const z=PSORT[so],r=pfRnd(seed),bc=[z.b[0]*.80+.05,z.b[1]*.74+.03,z.b[2]*.70+.02];pfBluete(V,p,dir,g*2.1,g*.80,15,bc,pV.mi(z.h,[.80,.40,.12],.5),Math.min(1.2,z.f*1.25),r,null)}
/* ---- Baggy: Blueten innen, Folie extra und durchsichtig ---- */
const MARKEN={farbe:{gold:['Gold',[.93,.70,.20]],rot:['Rot',[.86,.16,.14]],lila:['Lila',[.50,.24,.78]],blau:['Blau',[.14,.42,.86]],gruen:['Grün',[.16,.62,.32]],schwarz:['Schwarz',[.13,.13,.15]]},logo:{krone:['Krone',0],flamme:['Flamme',1],diamant:['Diamant',2],stern:['Stern',3],blitz:['Blitz',4],herz:['Herz',5]}};
const marke_=()=>S.marke_||(S.marke_={farbe:'gold',logo:'krone',n:'Vito’s'});
function pfBeutel(so,fuell=1,ohne){const I=[],F=[],B=.054,H=.148,n=fuell*6,LO=[[-.024,.006,0],[.024,.008,.3],[.000,.004,-.4],[-.026,.036,.2],[.025,.034,.7],[.001,.032,.1]];
 for(let i=0;i<Math.round(n);i++){const q=LO[i];pfNug(I,[q[0],q[1],(i%2-.5)*.006],pV.no([Math.sin(q[2]*3),1,Math.cos(i)*.3]),so,.0185+.002*((i*3)%3),i*17+5)}
 const r=pfRnd(9),NX=10,NY=14,falt=(x,y)=>.0014*Math.sin(x*190+y*60)+.0011*Math.sin(y*230-x*120)+.0008*Math.sin(x*420+y*310),di=(u,v)=>{const q=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.62);return q*(.0035+(.0165*fuell+.002)*Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,v*1.02+.06))),.75)*(1-.80*pw_(.45,.85,v)))},pos=(i,j,s)=>{const u=i/NX,v=j/NY,x=(u-.5)*2*B*(1-.05*Math.sin(Math.PI*v)*fuell),y=v*H-.004;return[x,y,s*(di(u,v)+(u>0&&u<1?falt(x,y)*(v<.82?1:.3):0))]};
 for(const s of[1,-1]){const nn=(i,j)=>{const a=pos(Math.min(NX,i+1),j,s),b=pos(Math.max(0,i-1),j,s),c=pos(i,Math.min(NY,j+1),s),d=pos(i,Math.max(0,j-1),s),n=pV.no(pV.kr(pV.ad(a,b,-1),pV.ad(c,d,-1)));return n[2]*s<0?n.map(x=>-x):n};for(let i=0;i<NX;i++)for(let j=0;j<NY;j++)for(const[a,b]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]])pt_(F,pos(a,b,s),nn(a,b),a/NX,b/NY,[.9,.93,.95],42)}
 if(!ohne){const M=marke_(),c=(MARKEN.farbe[M.farbe]||MARKEN.farbe.gold)[1],id=(MARKEN.logo[M.logo]||MARKEN.logo.krone)[1],y=.088,R=.0215,K=16;/* Zip in Markenfarbe, Sticker leicht gewoelbt */
  for(const[y0,h]of[[.1285,.0022],[.1325,.0022]])for(const s of[1,-1])for(let i=0;i<NX;i++){const a=(i/NX-.5)*2*B,b=((i+1)/NX-.5)*2*B,z=s*(.0022+.0030);for(const[x,yy]of[[a,y0],[b,y0],[b,y0+h],[a,y0],[b,y0+h],[a,y0+h]])pt_(I,[x,yy,z],[0,.3,s],0,0,c,7)}
  for(let k=0;k<K;k++){const a=k/K*TAU,b=(k+1)/K*TAU,zz=(x,yy)=>.0035+di(.5+x/(2*B),(yy+.004)/H)+.0012;for(const[q,w]of[[0,0],[1,a],[1,b]]){const x=Math.cos(w)*R*q,yy=y+Math.sin(w)*R*q;pt_(I,[x,yy,zz(x,yy)],[0,0,1],id*2+.5+.5*Math.cos(w)*q,.5+.5*Math.sin(w)*q,c,43)}}}
 const N=netzVAO(I);N.folie=netzVAO(F);N.pf=1;return N}
/* ---- Ablage: Netze werden erst gebaut, wenn man sie sieht ---- */
const pfLager=new Map(),pfAlt={},pfBild_=()=>Math.floor(performance.now()/90);let pfT=0,pfNeu=-1;
/* hoechstens ein neues Netz auf einmal, sonst ruckelt es: solange das alte weiter zeigen */
const pfSacht=(i,k,bau)=>{const a=pfAlt[i];if(a&&a!==k&&!pfLager.has(k)&&pfLager.has(a)&&pfNeu===pfBild_())return pfHol(a);pfAlt[i]=k;return pfHol(k,bau)};
function pfHol(k,bau){const s=pfLager.get(k);if(s){s.t=++pfT;return k}pfNeu=pfBild_();const V=bau(),n=V.a?V:netzVAO(V);n.pf=1;G.ding[k]=n;pfLager.set(k,{t:++pfT,n});if(pfLager.size>130){let a=null;for(const[q,x]of pfLager)if(!a||x.t<a[1].t)a=[q,x];pfLager.delete(a[0]);delete G.ding[a[0]];for(const n of[a[1].n,a[1].n.folie])if(n){G.gl.deleteVertexArray(n.a);G.gl.deleteBuffer(n.b)}}return k}
const pfPflanze=(i,b,ab=0)=>{const g=Math.max(1,Math.round((b.g||0)*24)),w=b.w<=0?2:b.w<.14?1:0,a=Math.round(ab*8),so=pfS(b.s);return pfSacht('p'+i,['pf',i,so,g,w,b.pf?1:0,a].join('_'),()=>pfNetz(so,{g:Math.max(.012,g/24),seed:i+1,welk:w*.42,pf:b.pf,ab:a/8}))};
const pfZweig=(so,t,i=0)=>{const q=Math.round(Math.min(1,t)*7);so=pfS(so);return pfSacht('b'+i,['bu',so,q,i%4].join('_'),()=>pfBund(so,q/7,i%4+2))};
/* Topf aus Stoff mit Erde; Naesse 0 trocken bis 3 */
function pfTopf(nass){const V=[],N={v:V},S_=[.17,.17,.18],r=pfRnd(4),K=22,P=(w,y,R)=>[Math.sin(w)*R,y,Math.cos(w)*R],pr=[[0,.128],[.02,.140],[.13,.158],[.235,.166],[.27,.170],[.278,.166],[.272,.158],[.25,.156]];for(let i=0;i<K;i++){const a=i/K*TAU,b=(i+1)/K*TAU;for(let j=0;j+1<pr.length;j++){const[y0,R0]=pr[j],[y1,R1]=pr[j+1],f=w=>1+.012*Math.sin(w*9+j),A=P(a,y0,R0*f(a)),B=P(b,y0,R0*f(b)),C=P(b,y1,R1*f(b)),D=P(a,y1,R1*f(a)),in_=j>4?-1:1,n=w=>pV.no([Math.sin(w)*in_,j===4||j===5?1.2:.1,Math.cos(w)*in_]),c=S_.map(x=>x*(j===3?1.35:j===4?1.6:1));for(const[q,w]of[[A,a],[B,b],[C,b],[A,a],[C,b],[D,a]])pt_(V,q,n(w),0,0,c,7)}}
 const e=[[.46,.36,.27],[.36,.27,.20],[.27,.195,.14],[.21,.15,.11]][nass],ho=(x,z)=>.252+.007*Math.sin(x*70)*Math.cos(z*62)+.004*Math.sin(x*160+z*130);for(let i=0;i<K;i++)for(let j=0;j<4;j++){const a=i/K*TAU,b=(i+1)/K*TAU,R=j/4*.158,Q=(j+1)/4*.158,E=(w,s)=>{const x=Math.sin(w)*s,z=Math.cos(w)*s;return[x,ho(x,z)+(s<.05?.008:0),z]},n=q=>pV.no([-(ho(q[0]+.004,q[2])-ho(q[0]-.004,q[2]))/.008,1,-(ho(q[0],q[2]+.004)-ho(q[0],q[2]-.004))/.008]);for(const q of[E(a,R),E(a,Q),E(b,Q),E(a,R),E(b,Q),E(b,R)])pt_(V,q,n(q),0,0,e.map(x=>x*(.88+.24*r())),nass>1?45:7)}
 for(let i=0;i<26;i++){const w=r()*TAU,R=.03+.115*r(),x=Math.sin(w)*R,z=Math.cos(w)*R;pfKelch(V,[x,.256,z],pV.no([r()-.5,.8,r()-.5]),[0,1,0],.006+.007*r(),(i%9===0?[.55,.52,.46]:e).map(q=>q*(.85+.3*r())),0);for(let k=V.length-12*36;k<V.length;k+=12)V[k+11]=nass>1?45:7}
 return V}
const pfTopfN=b=>{const n=b.g===undefined?0:b.w>.66?3:b.w>.33?2:b.w>.05?1:0;const gr=hatA('gtopf');return pfHol((gr?'tg_':'tn_')+n,()=>{const V=pfTopf(n);if(gr)for(let i=0;i<V.length;i+=12){V[i]*=1.32;V[i+2]*=1.32}return V})};
function pfRing(){const V=[],Q=[];for(let i=0;i<=16;i++){const a=i/16*TAU;Q.push([Math.sin(a)*.105,.272,Math.cos(a)*.105])}pfStiel(V,Q,.006,.006,[.10,.10,.11],5);pfStiel(V,[[.105,.272,0],[.16,.30,0],[.19,.24,0],[.20,.02,0]],.006,.006,[.10,.10,.11],5);return V}
/* Tueten neu bauen (Start und wenn sich die Marke aendert) */
function pfTueten(){for(const k of Object.keys(PSORT)){const a=G.ding['beutel_'+k];if(a&&a.folie)for(const n of[a,a.folie]){G.gl.deleteVertexArray(n.a);G.gl.deleteBuffer(n.b)}const N=packNetz(k)||pfBeutel(k);G.ding['beutel_'+k]=N}G.ding.beutel=G.ding['beutel_'+pfS(pfTueten.k)]}
function pfStart(){pfTueten();const dreh=V=>{for(let i=0;i<V.length;i+=12){const y=V[i+1],z=V[i+2];V[i+1]=-z*.9+.05;V[i+2]=-y*.9-.18;const a=V[i+4],b=V[i+5];V[i+4]=-b;V[i+5]=-a}return V};
 {const V=[];pfStiel(V,[[0,-.012,0],[0,.012,0]],.004,.003,[.30,.62,.26],6);G.ding.dtropf=netzVAO(V)}Object.defineProperty(G.ding,'nug',{configurable:true,get(){return G.ding[pfHauf(S.trocken?S.trocken.s:'ww',1)]}});
 /* Bund in der Hand: richtige Sorte, frisch oder trocken */Object.defineProperty(G.ding,'bund',{configurable:true,get(){const t=S.trocken,e=S.ernte||t||{},so=pfS(e.s),d=t?1:0;return G.ding[pfHol('bh_'+so+d,()=>dreh(pfBund(so,d,3)))]}})}
