/* Echtzeit: 1 Spielminute = 3 echte Sekunden */
function echtZ(min){const s=Math.max(0,Math.round((min||0)*3));if(s<60)return'ca. '+Math.max(1,s)+' Sek.';if(s<3600)return'ca. '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' Min.';const h=Math.floor(s/3600),m=Math.round(s%3600/60);return'ca. '+h+' Std.'+(m?' '+m+' Min.':'')}
/* ---- Version 1.9: Erfolge, Tagesbonus, Stadtuhr ---- */
const ERF=[
 ['erste','Erster Auftrag','Schließ deinen ersten Auftrag ab',50,()=>(S.fertig||0)>=1],
 ['f10','Gefragt','10 Aufträge geschafft',300,()=>(S.fertig||0)>=10],
 ['f30','Profi','30 Aufträge geschafft',1000,()=>(S.fertig||0)>=30],
 ['a5','Nebenjobber','5 Nebenaufträge erledigt',500,()=>(S.aufN||0)>=5],
 ['story','Das Viertel gehört dir','Alle Story-Kapitel geschafft',5000,()=>typeof MIS!=='undefined'&&S.st&&S.st.n>=MIS.length],
 ['h5','Nachtschicht','Den Tresor in Halle 5 geknackt',600,()=>(S.h5||0)>=1],
 ['g10','Fünfstellig','10.000 € auf einmal in der Tasche',500,()=>(S.geld||0)>=1e4],
 ['g100','Sechsstellig','100.000 € auf einmal in der Tasche',3000,()=>(S.geld||0)>=1e5],
 ['tre','Sparfuchs','10.000 € im Tresor',1000,()=>(S.tre||0)>=1e4],
 ['l5','Aufsteiger','Level 5 erreicht',400,()=>level()>=5],
 ['l10','Bekannt im Viertel','Level 10 erreicht',1500,()=>level()>=10],['l15','Pate des Viertels','Level 21 erreicht',3000,()=>level()>=21],['l30','Don','Level 31 erreicht',6000,()=>level()>=31],['l50','Capo dei Capi','Level 41 erreicht',12000,()=>level()>=41],
 ['t3','Kleines Team','3 Leute im Team',300,()=>crew().length>=3],
 ['t6','Großes Team','6 Leute im Team',800,()=>crew().length>=6],
 ['s1','Erster Stammkunde','Ein Kunde kauft nur noch bei dir',200,()=>stammN()>=1],
 ['s5','Beliebt','5 Stammkunden',800,()=>stammN()>=5],
 ['k1','Renoviert','Den Keller zum ersten Mal renoviert',500,()=>(S.kst||0)>=1],
 ['k4','Luxus-Keller','Höchste Keller-Stufe',3000,()=>(S.kst||0)>=4],
 ['kam','Trocken und edel','Trockenkammer eingebaut',300,()=>hatA('kammer')],
 ['sb','Ehrenmann','Schulden pünktlich zurückgezahlt',200,()=>(S.sb||[]).some(x=>x.ok&&!x.zuspaet)],
 ['tg7','Treue Woche','7 Tage in Folge gespielt',700,()=>S.tgb&&S.tgb.n>=7]];
const stammN=()=>{try{return Object.keys(KUNDEN).filter(n=>S.kd&&S.kd[n]&&S.kd[n].stamm).length}catch(e){return 0}};
let erfQ=[],erfAn=0;
function erfToast(t1,t2){erfQ.push([t1,t2]);if(!erfAn)erfNext()}
function erfNext(){const q=erfQ.shift();if(!q){erfAn=0;return}erfAn=1;const d=document.createElement('div');d.className='erft_';d.innerHTML='<span class="eti">🏆</span><span class="ett"><small>ERFOLG FREIGESCHALTET</small><b></b><em></em></span>';d.querySelector('b').textContent=q[0];d.querySelector('em').textContent=q[1];const g=$('geld'),r=g&&g.getBoundingClientRect();d.style.top=Math.round(r&&r.width?r.bottom+8:70)+'px';document.body.append(d);[784,988,1175].forEach((f,i)=>setTimeout(()=>piep(f,.18,.1),i*100));if(O.vib&&navigator.vibrate)navigator.vibrate(40);setTimeout(()=>d.classList.add('weg'),3600);setTimeout(()=>{d.remove();erfNext()},4100)}
function erfPruef(){if(!laeuft||typeof S==='undefined'||!S)return;const erst=!S.erf;S.erf=S.erf||{};const neu=[];for(const e of ERF){if(S.erf[e[0]])continue;let ok=0;try{ok=e[4]()}catch(x){}if(ok)neu.push(e)}if(!neu.length)return;let g=0;for(const e of neu){S.erf[e[0]]=1;g+=e[3]}S.geld+=g;if(erst&&neu.length>1)erfToast(neu.length+' Erfolge schon geschafft','+ '+euro(g)+' · alle in der App „Erfolge“');else for(const e of neu)erfToast(e[1],'+ '+euro(e[3]));speichern()}
function handyErf(h,kopf){const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},z=E('button','hback','‹');z.onclick=handyZurueck;kopf.append(z,E('strong','','Erfolge'));const l=E('div','hl');h.append(l);S.erf=S.erf||{};const n=ERF.filter(e=>S.erf[e[0]]).length;l.append(E('p','gesT',n+' von '+ERF.length+' geschafft'));const bar=E('div','erfbar'),f=E('i');f.style.width=Math.round(n/ERF.length*100)+'%';bar.append(f);l.append(bar);
 for(const e of [...ERF].sort((a,b)=>(S.erf[b[0]]?1:0)-(S.erf[a[0]]?1:0))){const r=E('div','erfz'+(S.erf[e[0]]?' ja':''));r.append(E('span','erfi',S.erf[e[0]]?'🏆':'🔒'));const t=E('span','erft');t.append(E('b','',e[1]),E('small','',e[2]));r.append(t,E('em','',S.erf[e[0]]?'erhalten':'+ '+euro(e[3])));l.append(r)}
 const f2=E('div','hf'),w=E('button','','Weglegen');w.onclick=handyZu;f2.append(w);h.append(f2)}
/* Tagesbonus (echte Tage) */
const TGB=[100,150,200,300,400,500,800];let tgbT=0;
function tagesBonus(){if(!laeuft||dlg||sz||tgbT<0)return;if(!tgbT){tgbT=performance.now();return}if(performance.now()-tgbT<9000||document.getElementById('upd'))return;tgbT=-1;if((S.fertig||0)<1||level()<2)return;const k=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),heute=k(new Date()),gestern=k(new Date(Date.now()-864e5));S.tgb=S.tgb||{d:'',n:0};if(S.tgb.d===heute)return;S.tgb.n=S.tgb.d===gestern?S.tgb.n+1:1;S.tgb.d=heute;const n=S.tgb.n,g=TGB[Math.min(n,7)-1]*(level()>=8?2:1);S.geld+=g;speichern();const st=Array.from({length:7},(_,i)=>i<Math.min(n,7)?'▰':'▱').join('');dialog('🎁 Tagesbonus','Tag '+n+' in Folge  '+st+'\n+ '+euro(g)+'\n'+(n<7?'Komm morgen wieder, dann gibt es mehr.':'Volle Woche! Jeden weiteren Tag gibt es den Höchstbonus.'),[['Einsacken',null]])}
/* Stadtuhr */
let uhrEl=null,phAlt=null;const phase=()=>{const h=Math.floor((S.uhr||0)%1440/60);return h>=22||h<4?'nacht':h<10?'morgen':h<18?'tag':'abend'};
function stadtUhr(){if(!laeuft||!S)return;if(!uhrEl){uhrEl=document.createElement('div');uhrEl.id='suhr';document.body.append(uhrEl)}const p=phase(),n_=$('lvn'),g=n_&&n_.getBoundingClientRect().width?n_:$('geld');uhrEl.textContent=({nacht:'🌙 ',morgen:'🌅 ',tag:'☀️ ',abend:'🌆 '})[p]+uhr()+(p==='nacht'?' · +15 %':'');const r=g&&g.getBoundingClientRect();if(r&&r.width){uhrEl.style.top=Math.round(r.top+r.height/2-10)+'px';uhrEl.style.right=Math.round(innerWidth-r.left+6)+'px';uhrEl.style.display=document.body.classList.contains('ruhig')&&innerHeight<innerWidth?'none':''}
 if(phAlt&&phAlt!==p&&!dlg){if(p==='nacht')melde('🌙 Es ist Nacht. Hof-Kunden zahlen jetzt 15 % mehr',3.5);else if(p==='morgen')melde('🌅 Ein neuer Morgen in Sundern',2.5)}phAlt=p}
setInterval(()=>{try{erfPruef();tagesBonus();stadtUhr()}catch(e){}},1000);
