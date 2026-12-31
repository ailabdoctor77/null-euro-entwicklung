/* ---- 3.5: Offene Enden fertig: Hof-Vorlieben, Hof-Effekte, Kevin sichtbar ---- */
let w32=0;function init32(){if(w32||typeof laeuft==='undefined'||!laeuft||typeof hofVerkauf!=='function')return;w32=1;
 /* Hof-Kunden haben Lieblings-Effekte und nehmen gern eine passende Mischung */
 const hv=hofVerkauf;hofVerkauf=function(p){try{if(p&&p.w&&typeof EFF!=='undefined'){if(!p.eff){const l=Object.keys(EFF).slice(0,11);p.eff=[wahl(l)];let b;do b=wahl(l);while(b===p.eff[0]);p.eff.push(b)}
   const st=hofWare(),pass=Object.keys(st).filter(k=>SORTE[k]&&SORTE[k].mix&&st[k].n>0&&SORTE[k].eff.some(e=>p.eff.includes(e)));const cur=SORTE[p.w.s];if(pass.length&&!(cur&&cur.mix&&cur.eff.some(e=>p.eff.includes(e)))&&Math.random()<.6){p.w.s=pass.sort((a,b)=>SORTE[b].eff.filter(e=>p.eff.includes(e)).length-SORTE[a].eff.filter(e=>p.eff.includes(e)).length)[0];p.lieb30=1}}}catch(e){}
  window._hofL=0;const r=hv.apply(this,arguments);
  setTimeout(()=>{try{const d=Math.round(window._hofL||0);window._hofL=0;if(d<=0)return;let bon=0;const so=SORTE[p.w&&p.w.s];if(so&&so.mix&&p.eff){const tr=so.eff.filter(e=>p.eff.includes(e)).length;if(tr){bon=Math.round(d*.15*tr);geld(bon)}}
   const y=(p.y||0)+2.05;fxBurst('fxGold',p.x,1.2,p.z,10,{v:.6,up:1.3,t:1});fxText('+ '+(d+bon)+' €'+(bon?' ❤️':''),p.x,y,p.z,bon?'#ff9ad8':'#7dff9a');if(bon)setTimeout(()=>fxText('mag '+so.eff.filter(e=>p.eff.includes(e)).map(e=>EFF[e][0]).join(' + '),p.x,y-.25,p.z,'#ffd1ef'),250)}catch(e){}},window.TEST?5:1150);return r};
 try{const tb=tagBuch;tagBuch=function(k,n){if(k==='hof')window._hofL=(window._hofL||0)+n;return tb.apply(this,arguments)}}catch(e){}
 /* Kevin steht an der Mischstation, wenn er eingestellt ist */
 const tw=teamWesen;let kev=null;teamWesen=function(R){const l=tw.apply(this,arguments);try{if(R==='keller'&&hatA('mischer')&&gerDa('misch')){const w=gerW('misch'),fx=Math.sin(w.h),fz=Math.cos(w.h);if(!kev)kev=stLeute('Kevin',w.x,w.z,0,{fest:'arme',grund:'arme',wer:'Kevin'});kev.x=w.x+fx*.75+fz*.45;kev.z=w.z+fz*.75-fx*.45;kev.h=Math.atan2(w.x-kev.x,w.z-kev.z);const an=!!S.mauto;kev.fest=an?'rede':'arme';kev.grund=kev.fest;if(Math.abs(kev.x-held.x)<15)l.push(kev);if(an&&Math.random()<.02)fxBurst('fxPink',w.x,1.2,w.z,3,{v:.3,up:.9,t:.8})}}catch(e){}return l}}
setInterval(()=>{try{init32()}catch(e){}},1000);
