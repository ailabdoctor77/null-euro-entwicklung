/* Block B: Leisten unter der Map, Waffenauswahl, Emotes */
(()=>{
const ol=document.getElementById('ol'),mk=document.getElementById('mapk');if(!ol||!mk)return;
const st=document.createElement('style');st.textContent=`#vital{display:none!important}
#vit2{width:176px;margin-top:6px;pointer-events:none}
#vit2 .vb{display:flex;align-items:center;gap:5px;margin-top:4px}
#vit2 .vb b{font:700 11px system-ui;width:14px;text-align:center;color:#fff;text-shadow:0 1px 2px #000}
#vit2 .vb i{flex:1;height:10px;border-radius:5px;background:#0a0e15c8;overflow:hidden;box-shadow:0 0 0 1px #ffffff22}
#vit2 .vb u{display:block;height:100%;width:100%;border-radius:5px;transition:width .15s}
#vit2 .hp u{background:linear-gradient(#ff6a6a,#c4182a)}#vit2 .au u{background:linear-gradient(#6fc8ff,#1f6fe0)}
#vit2 .vb.lo u{animation:vblink .6s infinite alternate}@keyframes vblink{to{opacity:.45}}
#wsel{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;pointer-events:auto}
#wsel button,#emo button{min-width:38px;height:38px;border-radius:10px;border:1px solid #ffffff33;background:#0a0e15c0;color:#fff;font:700 18px system-ui;padding:0 6px}
#wsel button.an{background:#ffb02e;color:#1a1200;border-color:#ffb02e}
#emo{display:none;gap:5px;flex-wrap:wrap;margin-top:6px;pointer-events:auto}#emo.an{display:flex}@media(orientation:landscape){#ol.drin #vit2{margin-left:58px}}#emt{min-width:38px;height:38px;border-radius:10px;border:1px solid #ffffff33;background:#0a0e15c0;color:#fff;font:700 18px system-ui;margin-top:6px;pointer-events:auto}`;
document.head.append(st);
const v=document.createElement('div');v.id='vit2';
v.innerHTML='<div class="vb hp"><b>❤</b><i><u></u></i></div><div class="vb au"><b>⚡</b><i><u></u></i></div><div id="wsel"></div><button id="emt" aria-label="Emotes">😀</button><div id="emo"></div>';
mk.after(v);
const bh=v.querySelector('.hp'),ba=v.querySelector('.au'),ws=v.querySelector('#wsel'),em=v.querySelector('#emo');
const IK={pistole:'🔫',schlaeger:'🏏',eisen:'🔧',stock:'🥖',spray:'🧴',flinte:'💥',brand:'🔥',messer:'🔪',machete:'🗡️',lampe:'🔦'};
let sig='';
function waffen(){return tasche().map(t=>t.k).filter(k=>WAFFEN[k]&&k!=='dietrich')}
function bau(){const l=waffen(),s=l.join(',')+'|'+(S.hand||'');if(s===sig)return;sig=s;ws.innerHTML='';if(!l.length)return;
 const f=document.createElement('button');f.textContent='✊';f.title='Hände frei';f.className=S.hand?'':'an';f.onclick=()=>{if(S.hand){S.hand=null;speichern()}sig='';};ws.append(f);
 for(const k of l){const b=document.createElement('button');b.textContent=IK[k]||'🗡️';b.title=WAFFEN[k].n;b.className=S.hand===k?'an':'';b.onclick=()=>{if(S.hand!==k)zieh(k);sig='';melde(WAFFEN[k].n,1.2)};ws.append(b)}}
/* Emotes */
const T_=(f,w)=>Math.sin(f*w);
Object.assign(CLIP,{
 e_winken:a=>({...CLIP.steh(a),sR:-2.75,eR:-.9+.5*T_(a.uhr,9),iR:.2,aR:.1,kp:-.05,ky:.25}),
 e_jubel:a=>{const u=a.uhr*7;return{...CLIP.steh(a),sL:-2.9,sR:-2.9,eL:-.25,eR:-.25,iL:.35,iR:.35,lean:-.1+.04*T_(u,1),kp:-.25,rx:.04*T_(u,1)}},
 e_tanz:a=>{const u=a.uhr*6;return{...CLIP.steh(a),hL:.25*T_(u,1),hR:-.25*T_(u,1),kL:.15+.15*Math.max(0,T_(u,1)),kR:.15+.15*Math.max(0,-T_(u,1)),sL:-1.3+.5*T_(u,1),sR:-1.3-.5*T_(u,1),eL:-1.2,eR:-1.2,twist:.35*T_(u,.5),roll:.1*T_(u,1),lean:.04}},
 e_bogen:a=>{const k=Math.min(1,a.uhr*0);return{...CLIP.steh(a),lean:.85,kp:.3,sL:.15,sR:.15}},
 e_daumen:a=>({...CLIP.steh(a),sR:-1.5,eR:-1.5,iR:.4,kp:-.1,ky:-.2})
});
const EL=[['👋','e_winken',2.6],['🙌','e_jubel',2.6],['💃','e_tanz',4],['🙇','e_bogen',1.8],['🫡','e_daumen',2]];
for(const[ic,c,d]of EL){const b=document.createElement('button');b.textContent=ic;b.onclick=()=>{emote(c,d);em.classList.remove('an')};em.append(b)}
v.querySelector('#emt').onclick=()=>em.classList.toggle('an');
function emote(c,d){if(auto||sz||dlg||imKampf()||held.tat||held.brett||raum()==='bunker'){melde('Gerade nicht',1.2);return}tat(c,d,null)}
window.emote=emote;
setInterval(()=>{try{if(typeof hp!=='function')return;const h=Math.max(0,Math.min(100,hp())),a=Math.max(0,Math.min(100,ausd()));bh.querySelector('u').style.width=h+'%';ba.querySelector('u').style.width=a+'%';bh.classList.toggle('lo',h<25);ba.classList.toggle('lo',a<15);bau()}catch(e){}},120);
})();
/* Karte: Gebaeude mit eigener Farbe, Dachform, Schatten und Details */
(()=>{if(typeof karteBau!=='function')return;const kb0=karteBau;
const PAL=[['#7a4036','#8c4c40'],['#59616f','#6a7384'],['#8c7a58','#9d8b68'],['#3e5675','#4c6890'],['#3d5a45','#4c6e56'],['#63466e','#775583'],['#6e5a46','#80694f']];
const hs=(a,b)=>{let h=Math.imul(Math.round(a*10)^0x9e37,2654435761)^Math.imul(Math.round(b*10)+7,40503);h^=h>>>13;h=Math.imul(h,1274126177);return(h^(h>>>16))>>>0};
karteBau=function(){kb0();try{const g=KARTE.getContext('2d');g.setTransform(KS_,0,0,KS_,-KARX*KS_,-KARZ*KS_);
 for(const s of SOLID){if(s[0]>172)continue;const w=s[2]-s[0],d=s[3]-s[1];if(w<4||d<4)continue;const h=hs(s[0],s[1]),P=PAL[h%PAL.length],x=s[0],y=s[1];
  g.fillStyle='rgba(0,0,0,.38)';g.fillRect(x+1,y+1.2,w,d);
  g.fillStyle=P[0];g.fillRect(x,y,w,d);
  const i=Math.min(1.4,Math.min(w,d)*.18);g.fillStyle=P[1];g.fillRect(x+i,y+i,w-2*i,d-2*i);
  if(w>9&&d>9){g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.5;g.beginPath();if(w>=d){g.moveTo(x+i,y+d/2);g.lineTo(x+w-i,y+d/2)}else{g.moveTo(x+w/2,y+i);g.lineTo(x+w/2,y+d-i)}g.stroke();g.fillStyle='rgba(255,255,255,.10)';if(w>=d)g.fillRect(x+i,y+i,w-2*i,d/2-i);else g.fillRect(x+i,y+i,w/2-i,d-2*i)}
  if(w>12&&d>12){const n=1+h%3;g.fillStyle='rgba(20,24,32,.55)';for(let k=0;k<n;k++){const u=((h>>(k*5+3))%100)/100,v=((h>>(k*3+1))%100)/100;g.fillRect(x+i+2+u*(w-2*i-6),y+i+2+v*(d-2*i-6),2.4,2.4)}}
  g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=.5;g.beginPath();g.moveTo(x,y+d);g.lineTo(x,y);g.lineTo(x+w,y);g.stroke();
  g.strokeStyle='rgba(0,0,0,.45)';g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w,y+d);g.lineTo(x,y+d);g.stroke()}
}catch(e){}};
try{KARTE=null}catch(e){}})();
