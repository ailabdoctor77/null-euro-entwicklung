/* ---- Bau-Modus einfach: 3D-Ansicht von oben, antippen und hinstellen ---- */
(()=>{
const B={an:false,sel:null,orig:null,ok:null,gh:null,drag:false,ov:null,cx:null,sheet:null};
const kamera0=kamera;
const KAM=()=>innerWidth<innerHeight?{auge:[KX-.4+2.5,13.5,KZ-1],ziel:[KX-.4,0,KZ-1],innen:'keller',fov:1.15}:{auge:[KX-2.2,10.5,KZ+3.6],ziel:[KX-2.2,0,KZ-1.2],innen:'keller',fov:1};
kamera=function(dt){if(B.an)return KAM();return kamera0(dt)};
const GP=()=>S.gpos||(S.gpos={});
const klon=a=>a?a.slice():a;
const proj=(x,y,z)=>{const V=G.V;if(!V)return null;const M=V.M,cw=M[3]*x+M[7]*y+M[11]*z+M[15];if(cw<=.01)return null;
 const nx=(M[0]*x+M[4]*y+M[8]*z+M[12])/cw,ny=(M[1]*x+M[5]*y+M[9]*z+M[13])/cw,r=B.ov.getBoundingClientRect();return[(nx+1)/2*r.width,(1-ny)/2*r.height,cw]};
const boden=(px,py)=>{const V=G.V,k=KAM(),r=B.ov.getBoundingClientRect(),asp=r.width/r.height,nx=px/r.width*2-1,ny=1-py/r.height*2;
 const d=[0,1,2].map(i=>V.f[i]+V.r[i]*nx*asp*V.t+V.u[i]*ny*V.t);if(d[1]>=-.01)return null;const t=-k.auge[1]/d[1];return[k.auge[0]+d[0]*t-KX,k.auge[2]+d[2]*t-KZ]};
const nTopf=()=>Math.min(16,beet().length);
const geraete=()=>Object.keys(GERA).filter(k=>hatA(k));
const platz=()=>geraete().filter(k=>gpos_()[k]);
const nameK=k=>geraetName(k);
function punkte(){const l=[];for(let i=0;i<nTopf();i++){const t=TOPF(i);l.push({t:'t',i,x:t.x-KX,z:t.z-KZ,y:.5,n:String(i+1)})}
 for(const k of platz()){const w=gerW(k);l.push({t:'g',k,x:w.x-KX,z:w.z-KZ,y:.9,n:nameK(k).slice(0,9)})}return l}
const gleich=(a,b)=>a&&b&&a.t===b.t&&(a.t==='t'?a.i===b.i:a.k===b.k);
function merke(p){B.orig=p.t==='t'?klon(TP_()[p.i]):klon(GP()[p.k])}
function setze(p,v){if(p.t==='t'){if(v)TP_()[p.i]=v;else delete TP_()[p.i];tpSolids()}else{if(v)GP()[p.k]=v;else delete GP()[p.k];gerNeu()}}
function waehle(p){B.sel=p;B.gh=null;B.ok=null;merke(p);sheet()}
function bewege(lx,lz){const p=B.sel;if(!p)return;if(p.t==='t'){lx=Math.round(lx*10/3)*.3;lz=Math.round(lz*10/3)*.3;const o=platzPruef(p.i,lx,lz);B.gh=[lx,lz];B.ok=!!o;if(o){setze(p,o);B.neu=1}}
 else{lx=Math.round(lx*4)/4;lz=Math.round(lz*4)/4;const o=gerPruef(p.k,lx,lz);B.gh=[lx,lz];B.ok=!!o;if(o){const alt=GP()[p.k];setze(p,[lx,lz,alt?alt[2]:GERA[p.k][3]]);B.neu=1}}}
function fertigPlatz(){if(B.neu){try{speichern()}catch(_){}piep(880,.08,.1);B.neu=0}}
function zurueck(){if(!B.sel)return;setze(B.sel,klon(B.orig));B.gh=null;B.ok=null;try{speichern()}catch(_){}sheet()}
function decke(weg){try{const R=G.raeume.keller,g=G.gl;if(!R||!R.b1)return;g.bindBuffer(g.ARRAY_BUFFER,R.b1);
 if(weg){if(B.dk)return;const n=R.n*16,buf=new Float32Array(n);g.getBufferSubData(g.ARRAY_BUFFER,0,buf);B.dk=new Float32Array(buf);let c=0;for(let i=0;i<R.n;i++){const o=i*16;if(buf[o+4]<-.9&&Math.abs(buf[o+1]-R.H)<.06){buf[o+1]=-60;c++}}g.bufferSubData(g.ARRAY_BUFFER,0,buf);B.dkn=c}
 else if(B.dk){g.bufferSubData(g.ARRAY_BUFFER,0,B.dk);B.dk=null}}catch(e){B.dk=null}}
function oeffnen(){if(raum()!=='keller')return melde('Der Bau-Modus geht nur im Keller',2.5);if(B.an)return;B.an=true;B.sel=null;B.gh=null;decke(true);
 document.body.classList.add('bau3');
 const ov=B.ov=document.createElement('canvas');ov.id='bau3c';document.body.append(ov);B.cx=ov.getContext('2d');
 const sh=B.sheet=document.createElement('div');sh.id='bau3s';document.body.append(sh);
 const gr=()=>{const D=devicePixelRatio||1;ov.width=innerWidth*D;ov.height=innerHeight*D;ov.style.width=innerWidth+'px';ov.style.height=innerHeight+'px'};gr();B.gr=gr;addEventListener('resize',gr);
 const pos=e=>{const r=ov.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const treffer=(px,py)=>{let best=null,bd=40;for(const p of punkte()){const q=proj(p.x+KX,p.y,p.z+KZ);if(!q)continue;const d=Math.hypot(q[0]-px,q[1]-py);if(d<bd){bd=d;best=p}}return best};
 ov.addEventListener('pointerdown',e=>{const[px,py]=pos(e),h=treffer(px,py);try{ov.setPointerCapture(e.pointerId)}catch(_){}
  if(h&&!gleich(h,B.sel)){fertigPlatz();waehle(h);B.drag=false;return}
  if(h&&gleich(h,B.sel)){B.drag=true;return}
  if(B.sel){const b=boden(px,py);if(b){B.drag=true;bewege(b[0],b[1])}}});
 ov.addEventListener('pointermove',e=>{if(!B.drag||!B.sel)return;const[px,py]=pos(e),b=boden(px,py);if(b)bewege(b[0],b[1])});
 ov.addEventListener('pointerup',()=>{B.drag=false;fertigPlatz();sheet()});
 sheet();B.raf=requestAnimationFrame(mal)}
function schliessen(){if(!B.an)return;fertigPlatz();B.an=false;decke(false);B.sel=null;document.body.classList.remove('bau3');cancelAnimationFrame(B.raf);removeEventListener('resize',B.gr);B.ov.remove();B.sheet.remove();try{speichern()}catch(_){}}
function sheet(){const sh=B.sheet;if(!sh)return;const lager=geraete().filter(k=>!gpos_()[k]);
 let h='<div class="b3h">'+(B.sel?(B.sel.t==='t'?'Topf '+(B.sel.i+1):nameK(B.sel.k))+' – tippe dahin, wo er hin soll':'Tippe ein Gerät oder einen Topf an')+'</div>';
 if(lager.length)h+='<div class="b3l">📦 Im Lager: '+lager.map(k=>'<button data-l="'+k+'">'+nameK(k)+'</button>').join('')+'</div>';
 h+='<div class="b3b">';if(B.sel){h+='<button data-a="z">↩ Zurück</button>';if(B.sel.t==='g')h+='<button data-a="d">↻ Drehen</button><button data-a="l">📦 Lager</button>'}h+='<button class="fer" data-a="f">Fertig</button></div>';sh.innerHTML=h;
 sh.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(b.dataset.l){const k=b.dataset.l;fertigPlatz();waehle({t:'g',k,x:0,z:0});B.orig=undefined;B.sel={t:'g',k};bewege(-2,-1);fertigPlatz();sheet();return}
  if(a==='f')schliessen();else if(a==='z')zurueck();else if(a==='d'){const g=GP()[B.sel.k];if(g){g[2]=((g[2]||0)+Math.PI/2)%(Math.PI*2);gerNeu();try{speichern()}catch(_){}}}
  else if(a==='l'){const k=B.sel.k;delete GP()[k];gerNeu();try{speichern()}catch(_){}melde(nameK(k)+' liegt im Lager',2);B.sel=null;B.gh=null;sheet()}})}
function ring(cx,x,z,r,fill,line){cx.beginPath();for(let a=0;a<=16;a++){const q=proj(x+KX+Math.cos(a/16*6.2832)*r,.04,z+KZ+Math.sin(a/16*6.2832)*r);if(!q)return;a?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(line){cx.strokeStyle=line;cx.lineWidth=3;cx.stroke()}}
function mal(){if(!B.an)return;if(raum()!=='keller'){schliessen();return}B.raf=requestAnimationFrame(mal);const cx=B.cx,D=devicePixelRatio||1;cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,innerWidth,innerHeight);
 for(const[a,b]of WEGP())ring(cx,a,b,.85,'rgba(255,90,90,.13)',null);
 cx.font='bold 11px system-ui';cx.textAlign='center';cx.textBaseline='middle';
 for(const p of punkte()){const q=proj(p.x+KX,p.y,p.z+KZ);if(!q)continue;const s=gleich(p,B.sel);
  if(s)ring(cx,p.x,p.z,p.t==='t'?.4:.65,'rgba(255,210,90,.28)','#ffd25a');
  cx.fillStyle=s?'#ffd25a':'rgba(255,255,255,.88)';cx.beginPath();cx.arc(q[0],q[1],p.t==='t'?9:7,0,7);cx.fill();
  if(p.t==='t'){cx.fillStyle='#111';cx.fillText(p.n,q[0],q[1])}else{cx.fillStyle='#fff';cx.strokeStyle='rgba(0,0,0,.8)';cx.lineWidth=3;cx.strokeText(p.n,q[0],q[1]-16);cx.fillText(p.n,q[0],q[1]-16)}}
 if(B.sel&&B.gh){const r=B.sel.t==='t'?.34:.6;ring(cx,B.gh[0],B.gh[1],r,B.ok?'rgba(80,230,120,.45)':'rgba(255,70,70,.5)',B.ok?'#5fe383':'#ff5050');const q=proj(B.gh[0]+KX,1.3,B.gh[1]+KZ);if(q&&!B.ok){cx.font='bold 13px system-ui';cx.fillStyle='#ff8a8a';cx.strokeStyle='#000';cx.lineWidth=3;cx.strokeText('Hier geht es nicht',q[0],q[1]);cx.fillText('Hier geht es nicht',q[0],q[1])}}}
baumOeffnen=oeffnen;baum2=oeffnen;window.bau3=B;
const st=document.createElement('style');st.textContent='#bau3c{position:fixed;left:0;top:0;z-index:84;touch-action:none}#bau3s{position:fixed;left:0;right:0;bottom:0;z-index:86;background:rgba(14,10,22,.93);padding:10px 10px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;align-items:center;border-top:2px solid #3a2a4a}#bau3s .b3h{color:#fff;font:700 14px system-ui;text-align:center}#bau3s .b3l{color:#b9b9c9;font:600 12px system-ui;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}#bau3s button{min-height:40px;padding:4px 11px;border-radius:12px;border:1px solid #4a3a5a;background:#231a30;color:#fff;font:700 13px system-ui}#bau3s .b3b{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#bau3s .fer{background:linear-gradient(90deg,#5fd36b,#2e9e4a);color:#05200c;border:0}body.bau3 #hud,body.bau3 #stick,body.bau3 #knob,body.bau3 #akt,body.bau3 #msg~#hknopf,body.bau3 #tbtn,body.bau3 #map,body.bau3 #mapk,body.bau3 #nav,body.bau3 #hilfe,body.bau3 #pause,body.bau3 #wchip,body.bau3 #topf{display:none!important}';document.head.append(st);
})();
