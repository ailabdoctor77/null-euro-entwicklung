/* ================= Wegfinder: NPCs laufen um Hindernisse herum ================= */
/* Raster-A* auf Basis von stoss(): jede Zelle wird mit der Kollision des Spiels geprueft.
   Gilt fuer tGeh (Kellerhelfer, Packer, Lieferant, Team) und laufe (Polizei, Zeugen, Kunden). */
const WF={cs:.25,max:160,r:.30,budget:3,such:0,fehl:0,erf:0};
(function(){const rf=()=>{WF.budget=3;requestAnimationFrame(rf)};try{requestAnimationFrame(rf)}catch(e){}})();
/* Gerade Strecke frei? (in .15 m Schritten) */
function wfFrei(x0,z0,x1,z1,r=.24){const d=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.ceil(d/.15));for(let i=1;i<=n;i++)if(stoss(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,r))return false;return true}
/* Weg als Liste von Punkten [{x,z}...] oder null */
function wfWeg(x0,z0,x1,z1){return wfWeg_(x0,z0,x1,z1,3.5)||wfWeg_(x0,z0,x1,z1,9)}
function wfWeg_(x0,z0,x1,z1,pad){
 const cs=WF.cs,ox=Math.min(x0,x1)-pad,oz=Math.min(z0,z1)-pad,W=Math.ceil((Math.abs(x1-x0)+2*pad)/cs),H=Math.ceil((Math.abs(z1-z0)+2*pad)/cs);
 if(W>WF.max||H>WF.max)return null;WF.such++;
 const blk=new Int8Array(W*H),cx=i=>ox+(i+.5)*cs,cz=j=>oz+(j+.5)*cs,B=(i,j)=>{if(i<0||j<0||i>=W||j>=H)return true;const k=j*W+i;let v=blk[k];if(!v){v=stoss(cx(i),cz(j),WF.r)?2:1;blk[k]=v}return v===2};
 const cell=(x,z)=>[Math.max(0,Math.min(W-1,Math.floor((x-ox)/cs))),Math.max(0,Math.min(H-1,Math.floor((z-oz)/cs)))];
 /* naechste freie Zelle zu einem Punkt (falls Start/Ziel selbst in einer Sperrzelle liegt) */
 const frei=(i,j)=>{if(!B(i,j))return[i,j];for(let r=1;r<=8;r++){let b=null,bd=1e9;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==r)continue;if(!B(i+a,j+c)){const d=a*a+c*c;if(d<bd){bd=d;b=[i+a,j+c]}}}if(b)return b}return null};
 let s=cell(x0,z0),g=cell(x1,z1);s=frei(s[0],s[1]);g=frei(g[0],g[1]);if(!s||!g)return null;
 const N=W*H,gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),done=new Uint8Array(N),hp=[],
  push=(k,f)=>{hp.push([f,k]);let i=hp.length-1;while(i>0){const p=(i-1)>>1;if(hp[p][0]<=hp[i][0])break;[hp[p],hp[i]]=[hp[i],hp[p]];i=p}},
  pop=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let a=2*i+1,b=a+1,m=i;if(a<hp.length&&hp[a][0]<hp[m][0])m=a;if(b<hp.length&&hp[b][0]<hp[m][0])m=b;if(m===i)break;[hp[m],hp[i]]=[hp[i],hp[m]];i=m}}return t[1]},
  hh=(i,j)=>{const a=Math.abs(i-g[0]),b=Math.abs(j-g[1]);return(a+b+(1.414-2)*Math.min(a,b))};
 const sk=s[1]*W+s[0],gk=g[1]*W+g[0];gs[sk]=0;push(sk,hh(s[0],s[1]));let it=0,ok=false;
 while(hp.length&&it++<30000){const k=pop();if(done[k])continue;done[k]=1;if(k===gk){ok=true;break}const i=k%W,j=(k-i)/W;
  for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){if(!a&&!c)continue;const ni=i+a,nj=j+c;if(B(ni,nj))continue;if(a&&c&&(B(i+a,j)||B(i,j+c)))continue;const nk=nj*W+ni,t=gs[k]+(a&&c?1.414:1);if(t<gs[nk]){gs[nk]=t;from[nk]=k;push(nk,t+hh(ni,nj))}}}
 if(!ok){WF.fehl++;return null}
 let P=[];for(let k=gk;k>=0;k=from[k]){const i=k%W,j=(k-i)/W;P.push({x:cx(i),z:cz(j)})}P.reverse();
 /* glaetten: soweit wie moeglich geradeaus */
 const Q=[];let a=0;P[0]={x:x0,z:z0};while(a<P.length-1){let b=P.length-1;while(b>a+1&&!wfFrei(P[a].x,P[a].z,P[b].x,P[b].z,.27))b--;Q.push(P[b]);a=b}
 /* exaktes Ziel anhaengen, wenn es erreichbar ist */
 if(!Q.length)Q.push({x:P[P.length-1].x,z:P[P.length-1].z});const L=Q[Q.length-1];if(Math.hypot(L.x-x1,L.z-z1)>.05&&wfFrei(L.x,L.z,x1,z1,.2))Q.push({x:x1,z:z1});WF.erf++;return Q}
/* Zwischenziel fuer einen Laeufer: gibt {x,z} zurueck (entweder das Ziel selbst oder der naechste Punkt des Umwegs) */
function wfZiel(n,x,z){
 const w=n._wf;if(!w||Math.hypot(w.tx-x,w.tz-z)>.35||raum_()!==w.ra){n._wf=null}
 const d=Math.hypot(x-n.x,z-n.z);
 /* Haengenbleiben erkennen: wenig Fortschritt in einer halben Sekunde */
 n._wfT=(n._wfT||0);const now=performance.now();
 if(!n._wfP||now-n._wfP.t>600){const p=n._wfP;n._wfP={x:n.x,z:n.z,t:now};if(p&&d>.4&&Math.hypot(n.x-p.x,n.z-p.z)<.08&&(n.tempo||0)>.3){n._wf=null;n._wfFest=(n._wfFest||0)+1}else if(p&&Math.hypot(n.x-p.x,n.z-p.z)>.3)n._wfFest=0}
 if(!n._wf){
  if(d<.4||(wfFrei(n.x,n.z,x,z)&&!n._wfFest)){return{x,z}}
  if(WF.budget<=0)return n._wfGer||{x,z};WF.budget--;
  const P=wfWeg(n.x,n.z,x,z);if(!P){n._wfGer=null;return{x,z}}
  n._wf={tx:x,tz:z,P,i:0,ra:raum_()};n._wfFest=0}
 const W=n._wf;n._wfN=(n._wfN||0)+1;
 if(n._wfN%3===1){for(let j=W.P.length-1;j>W.i;j--)if(wfFrei(n.x,n.z,W.P[j].x,W.P[j].z,.24)){W.i=j;break}}
 while(W.i<W.P.length-1&&Math.hypot(W.P[W.i].x-n.x,W.P[W.i].z-n.z)<.12)W.i++;
 const p=W.P[W.i];if(W.i>=W.P.length-1&&Math.hypot(p.x-n.x,p.z-n.z)<.2){n._wf=null;return{x,z}}
 return p}
const raum_=()=>{try{return held.x>500?raum():'aussen'}catch(e){return'?'}};
/* tGeh: bisheriges Laufen, aber mit Umweg */
const tGeh0=tGeh;
tGeh=function(n,x,z,v,dt){const p=wfZiel(n,x,z);if(p.x===x&&p.z===z)return tGeh0(n,x,z,v,dt);
 tGeh0(n,p.x,p.z,v,dt);return false};
/* laufe: Polizei, Zeugen, Kunden */
const laufe0=laufe;
laufe=function(c,zx,zz,v,dt){const p=wfZiel(c,zx,zz);return laufe0(c,p.x,p.z,v,dt)};
/* Passanten auf festen Runden: in der Naehe gehen sie um Hindernisse herum statt hindurch */
const runde0=runde;
runde=function(o,dt,v){if(o.art!=='mann'||Math.hypot(o.x-held.x,o.z-held.z)>45){o._sub=null;return runde0(o,dt,v)}
 const z=o.weg[o.ziel],l=Math.hypot(z[0]-o.x,z[1]-o.z),weiter=()=>{o.ziel=(o.ziel+1)%o.weg.length;o._sub=null};
 if(l<.3)return weiter();
 let s=o._sub;
 if(!s||s.i!==o.ziel||Math.hypot(s.x-o.x,s.z-o.z)<.2){s=null;for(let d=Math.min(2.5,l);d<=Math.min(l,8)+.01;d+=.5){const x=o.x+(z[0]-o.x)*d/l,n=o.z+(z[1]-o.z)*d/l;if(!stoss(x,n,.3)){s={x,z:n,i:o.ziel,t:0};break}}if(!s)return weiter();o._sub=s}
 if((s.t+=dt)>8)return weiter();
 const p=wfZiel(o,s.x,s.z),dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz)||1,w=Math.atan2(dx,dz);o.h+=winkel(w-o.h)*Math.min(1,dt*7);schieb(o,dx/d*Math.min(d,v*dt),dz/d*Math.min(d,v*dt),.22)};
