/* ================= Helfer im Keller: macht alles vom Samen bis zum Trocknen ================= */
/* m.z: was er von dir bekommen hat. sam = Samen je Sorte, due = Duenger, bund = Ernte in der Hand */
const gZ=m=>{const z=m.z&&typeof m.z==='object'?m.z:(m.z={});z.sam=z.sam||{};z.due=z.due||{};return z},gSam=m=>SK_.reduce((a,k)=>a+(gZ(m).sam[k]||0),0),gDue=m=>DK_.reduce((a,k)=>a+(gZ(m).due[k]||0),0),gFrei=()=>leinPl().find(k=>!leine()[k]),gGaertner=()=>crew().find(m=>m.job==='garten'&&imDienst(m)),
 GART={ernten:'erntet',giessen:'gießt',pflegen:'pflegt',duengen:'düngt',pflanzen:'pflanzt',haengen:'hängt die Ernte auf',abnehmen:'nimmt Trockenes ab',packen:'verpackt',lagern:'räumt ins Lager'};
function gSag(m,k,t){if(m[k]>S.uhr)return;m[k]=S.uhr+720;sende(tDat(m).n,[t],1)}
/* naechste Arbeit, nach Wichtigkeit */
const gVergeben=(m,A)=>crew().some(x=>x!==m&&x.job==='garten'&&tNPC[x.id]&&tNPC[x.id].ga&&tNPC[x.id].ga.A.i===A&&A!==undefined),gTrocken=m=>leinPl().find(k=>leine()[k]&&leine()[k].t>=TROCKEN&&!crew().some(x=>x!==m&&tNPC[x.id]&&tNPC[x.id].ga&&tNPC[x.id].ga.A.a==='abnehmen'&&tNPC[x.id].ga.A.k===k));
function gAufgabe(m,weg=-1){const z=gZ(m),B=beet(),da=i=>i!==weg&&!(sz&&topfNah()===i)&&!gVergeben(m,i);if(z.pk)return{a:'lagern'};if(z.tr)return sz&&S.trocken?null:{a:'packen'};if(m.job==='packer'){const k=gTrocken(m);return k!==undefined&&!(sz&&S.trocken)?{a:'abnehmen',k}:null}if(z.bund){const k=gFrei();if(k!==undefined)return{a:'haengen',k}}
 const f=t=>{for(let i=0;i<Math.min(B.length,16);i++)if(da(i)&&B[i]&&t(B[i]))return i;return-1};let i=f(b=>b.g!==undefined&&b.g<1&&b.w<.12);if(i>=0)return{a:'giessen',i};
 if(!packerDa()){const k=gTrocken(m);if(k!==undefined&&!(sz&&S.trocken))return{a:'abnehmen',k}}
 if(!z.bund){i=f(b=>b.g>=1);if(i>=0){if(gFrei()!==undefined)return{a:'ernten',i};if(leinMax()<28)gSag(m,'gL','Alle Trockenplätze sind belegt. Mit mehr Plätzen ginge es schneller, Chef.')}}
 i=f(b=>b.g!==undefined&&b.g<1&&b.w<.45);if(i>=0)return{a:'giessen',i};i=f(b=>b.g>.3&&b.g<1&&!b.pf);if(i>=0)return{a:'pflegen',i};if(gDue(m)>0){i=f(b=>b.g>.05&&b.g<1&&!b.du);if(i>=0)return{a:'duengen',i}}
 i=f(b=>b.g===undefined);if(i>=0){{const fe=sortFrei().filter(k=>sortFehlt(k)>0&&!(gZ(m).sam[k]>0));if(fe.length&&(jSk(m).e<2||jEk(m).aus))gSag(m,'gF','Von '+fe.map(k=>sorte(k).n).join(', ')+' ist zu wenig im Schrank, aber mir fehlen die Samen. Gib mir welche unter Zubehör.')}if(gSam(m)>0)return{a:'pflanzen',i};gSag(m,'gS','Mir fehlen Samen, Chef. Gib mir welche unter Zubehör, dann pflanze ich nach.')}return null}
/* Tempo ab Stufe 3: mehrere Pflanzen in einem Durchgang */
function gMehr(m,A){const L=[0,0,0,1,2,4][Math.min(5,jSk(m).t||0)];if(!L||A.i===undefined||!['giessen','pflegen','duengen'].includes(A.a))return;const B=beet(),t0=TOPF(A.i),ok=b=>b&&b.g!==undefined&&b.g<1&&(A.a==='giessen'?b.w<.6:A.a==='pflegen'?b.g>.3&&!b.pf:b.g>.05&&!b.du&&gDue(m)>0);
 const l=B.map((b,i)=>[i,b]).filter(([i,b])=>i<16&&i!==A.i&&ok(b)&&!gVergeben(m,i)).map(([i])=>[i,Math.hypot(TOPF(i).x-t0.x,TOPF(i).z-t0.z)]).filter(q=>q[1]<2.6).sort((a,b)=>a[1]-b[1]).slice(0,L);
 for(const[i]of l){gTu(m,{a:A.a,i});const t=TOPF(i);if(A.a==='giessen')for(let q=0;q<4;q++)kTeile.push({n:'tropfen',x:t.x+(Math.random()-.5)*.1,y:t.y+.5,z:t.z+(Math.random()-.5)*.1,vx:0,vy:-.6,vz:0,t:.3,h:0})}}
/* Arbeit wirkt */
function gTu(m,A){const z=gZ(m),b=A.i!==undefined?beet()[A.i]:null,weiter=()=>{m.gn=(m.gn||0)+1;if(m.gn%4===0)teamXp(m,1);speichern();return true};
 if(A.a==='haengen'){const k=leine()[A.k]?gFrei():A.k;if(k===undefined||!z.bund)return false;leine()[k]={...z.bund,t:0};z.bund=null;return weiter()}
 if(A.a==='abnehmen'){const l=leine()[A.k];if(!l||l.t<TROCKEN||z.tr)return false;z.tr={q:l.q,n:l.n,s:pfS(l.s)};leine()[A.k]=null;return weiter()}
 if(A.a==='packen'){if(!z.tr)return false;z.pk={...z.tr,n:z.tr.n+(hatA('packm')?1:0)};z.tr=null;return weiter()}
 if(A.a==='lagern'){if(!z.pk)return false;vorDazu(z.pk.s,z.pk.n,z.pk.q);z.pk=null;return weiter()}
 if(!b)return false;
 if(A.a==='giessen'){if(b.g===undefined)return false;b.w=1}else if(A.a==='pflegen'){if(b.g===undefined)return false;b.pf=1}
 else if(A.a==='duengen'){const k=['b','t','s'].find(k=>z.due[k]>0);if(!k||b.du||b.g===undefined)return false;z.due[k]--;b.du=k==='s'?1:k}
 else if(A.a==='pflanzen'){if(b.g!==undefined)return false;const k=sortWahl(SK_.filter(k=>z.sam[k]>0));if(!k)return false;z.sam[k]--;beet()[A.i]={g:.001,w:.9,gut:0,ges:0,s:k}}
 else if(A.a==='ernten'){if(!(b.g>=1)||z.bund)return false;const q=Math.min(98,guete(b)+jGut(m)),s=pfS(b.s||'ww');z.bund={q,n:ernteN(b),s};resteDazu(z.bund.n);albumErnte(s,q);if(!S.best||q>=S.best.q)S.best={s,q};if(hatA('samk'))z.sam[s]=(z.sam[s]||0)+1+(Math.random()<.5);beet()[A.i]={}}
 return weiter()}
/* waehrend du weg bist oder Zeit uebersprungen wird */
function gZeit(m,min){if(raum()==='keller'&&min<3)return;m.gt=Math.min(40,(m.gt||0)+min);const je=Math.max(1.1,2.8-.25*tWert(m,'t'))/jTempo(m);let n=0;while(m.gt>je&&n++<40){m.gt-=je;const A=gAufgabe(m);if(!A){m.gt=0;break}gTu(m,A)}}
/* Wege um die Tische */
const gOrt=A=>A.a==='haengen'||A.a==='abnehmen'?leinSt(A.k):A.a==='packen'?{x:KB+2.86,z:hatA('packm')?KZ-1.72:BANK.z,h:Math.PI/2}:A.a==='lagern'?{x:KX+2.6,z:KZ+2.98,h:0}:topfStand(A.i);
function gWeg(n,p){if(true)return[p];const s=q=>q.x>KX+.6?0:q.z<KZ-.6?-1:1,a=s(n),b=s(p),H=q=>q<0?KZ-2.0:KZ+.55;if(a===b||a>=0&&b>=0&&(!hatA('raum')||n.z>KZ+.45&&p.z>KZ+.45))return[p];if(!a)return[{x:KX+.88,z:H(b)},p];if(!b)return[{x:KX+.88,z:H(a)},p];const g=[KX+.88,KX-5.2].sort((x,y)=>Math.abs(x-n.x)+Math.abs(x-p.x)-Math.abs(y-n.x)-Math.abs(y-p.x))[0];return[{x:g,z:H(a)},{x:g,z:H(b)},p]}
const gTrag=z=>z.pk?'beutel_'+z.pk.s:z.tr||z.bund?'bund':null;
function gLauf(m,n,dt){n.y=0;if(raum()!=='keller'){n.da=0;n.ga=null;return}if(!n.da||n.x<500||n.z<KZ-6.3||n.z>KZ+4.3||n.x<KX-10.3||n.x>KX+6.3){const e=topfStand(0);n.x=e.x;n.z=e.z;n.ga=null}n.da=1;const z=gZ(m);
 if(!n.ga){n.griffL=n.griffR=null;n.ding=gTrag(z);if((n.gp=(n.gp||0)-dt)>0){n.anim=n.ding?'tragb':'steh';return}const A=gAufgabe(m);if(!A&&typeof jrStop==='function'){const s_=jrStop(n);if(s_){n.ga={A:{a:'runde'},s:s_,w:gWeg(n,s_),t:0,st:0};return}}if(!A){n.gp=1.2;n.tempo=0;n.anim='arme';const d=weit(n,held);if(d<3.5)n.h+=winkel(Math.atan2(held.x-n.x,held.z-n.z)-n.h)*Math.min(1,dt*5);return}const s=gOrt(A);n.ga={A,s,w:gWeg(n,s),t:0,st:0}}
 const g=n.ga,A=g.A;if(g.w.length){g.st+=dt;if(g.st>14){n.x=g.s.x;n.z=g.s.z;g.w=[]}else{const p=g.w[0];if(tGeh(n,p.x,p.z,2.0*Math.min(1.4,jTempo(m)),dt)||Math.hypot(p.x-n.x,p.z-n.z)<(g.w.length>1?.22:.12))g.w.shift();if(n.ding==='bund')n.anim='tragb'}n.griffL=n.griffR=null;return}if(A.a==='runde'){try{jrWeiter()}catch(e){}n.ga=null;n.gp=.5;return}
 n.tempo=0;n.geht=0;n.h+=winkel(g.s.h-n.h)*Math.min(1,dt*9);const D=({giessen:1.1,pflegen:1.4,duengen:1.0,pflanzen:1.3,ernten:1.7,haengen:.9,abnehmen:.9,packen:hatA('packm')?1.3:2.4,lagern:.8})[A.a],v=g.t,sn=Math.sin,Z=zeit;g.t+=dt*(.85+.06*tWert(m,'t'))*jTempo(m);n.anim='arbeit';
 if(A.a==='packen'){const x=KB+3.50,y=BANK.y+.10,Z0=hatA('packm')?KZ-1.98:KZ-1.40;n.ding=null;n.griffL=[x-.06,y+.10+.03*sn(Z*6),Z0+.16];n.griffR=[x-.04,y+.12+.04*Math.abs(sn(Z*7)),Z0-.12];if(Math.floor(v*3)!==Math.floor(g.t*3)&&weit(n,held)<7)rausch(3900,.08,.16,3)}
 else if(A.a==='lagern'){n.anim='geben';n.at=Math.min(1,g.t/D);n.griffR=[n.x+.10,1.12,KZ+3.52]}
 else if(A.a==='haengen'||A.a==='abnehmen'){const l=LEINE(A.k),q=-1,ab=A.a==='abnehmen';n.anim='hochh';n.ding=(g.t<D*.55)!==ab?'bund':null;n.griffL=[l.x-.09*q,l.y-.10,l.z+.07*q];n.griffR=[l.x+.09*q,l.y-.08+.02*sn(Z*8),l.z+.07*q];if(v<D*.55&&g.t>=D*.55){gTu(m,A);if(weit(n,held)<7)rausch(900,.08,.2)}}
 else{const t=TOPF(A.i),b=beet()[A.i]||{},H=t.y+.25+.62*(b.g||0),y=t.y+.30;n.ding={giessen:'kanne',pflegen:'schere',ernten:'schere',duengen:'duengerf'}[A.a]||null;
  if(A.a==='giessen'){n.griffR=[t.x+.24,y+.26+.02*sn(Z*3),t.z+.30];n.griffL=[t.x+.06,y+.10,t.z+.34];if(g.t>.3&&g.t<D-.3)for(let q=0;q<2;q++)kTeile.push({n:'tropfen',x:t.x+.10+(Math.random()-.5)*.05,y:y+.16,z:t.z+.12+(Math.random()-.5)*.05,vx:-.05,vy:-.5,vz:-.1,t:.2,h:0})}
  else if(A.a==='pflanzen'){n.griffL=[t.x-.06,y+.04+.02*sn(Z*7),t.z+.10];n.griffR=[t.x+.07,y+.05+.03*Math.abs(sn(Z*5)),t.z+.09]}
  else if(A.a==='duengen'){n.griffR=[t.x+.18,y+.24,t.z+.22];n.griffL=[t.x-.05,y+.05,t.z+.26]}
  else{const e=A.a==='ernten'?y+.50-.36*g.t/D:H*.94;n.griffL=[t.x-.09,e+.05,t.z+.13];n.griffR=[t.x+.12-.05*Math.abs(sn(Z*6)),e+.02*sn(Z*6),t.z+.15];if(Math.floor(v*2.4)!==Math.floor(g.t*2.4)){kWurf(A.a==='ernten'?'blaettchen':'gelbblatt',t.x,e,t.z+.16,2,.5,1.2);if(weit(n,held)<7)rausch(3200,.05,.18,4)}}}
 if(g.t>=D){if(A.a!=='haengen'&&A.a!=='abnehmen'){gTu(m,A);gMehr(m,A)}n.ga=null;n.gp=.12;n.griffL=n.griffR=null;n.ding=gTrag(z)}}
/* ---- Fach Zubehoer ---- */
function gFach(m,neu){lagerAbgleich();const T=tDat(m),z=gZ(m),L=[];for(const k of SK_)if(samen()[k]>0||z.sam[k]>0)L.push({k:'s'+k,q:k,a:'sam',n:'Samen '+sorte(k).n,f:sorte(k).f,ich:samen()[k]||0,er:z.sam[k]||0});for(const k of DK_)if(dVor(k)>0||z.due[k]>0)L.push({k:'d'+k,q:k,a:'due',n:'Dünger '+DUNG[k].n,f:DUNG[k].f,ich:dVor(k),er:z.due[k]||0});
 const c=L.find(x=>x.k===gFach.k)||L[0];if(c)gFach.k=c.k;const gib=n=>()=>{n=Math.min(n,c.ich);if(n<1)return;if(c.a==='sam'){samen()[c.q]-=n;S.samen=Math.max(0,(S.samen||0)-n);z.sam[c.q]=(z.sam[c.q]||0)+n;m.gS=0}else{dDazu(c.q,-n);z.due[c.q]=(z.due[c.q]||0)+n}piep(760,.06,.08);rausch(3000,.1,.2);speichern();neu()},zur=()=>{if(c.a==='sam'){samenDazu(c.q,z.sam[c.q]);z.sam[c.q]=0}else{dDazu(c.q,z.due[c.q]);z.due[c.q]=0}speichern();neu()};
 const tasten=c?[...(c.ich>0?[{t:'Alles geben',ja:1,f:gib(999)},...(c.ich>3?[{t:'3 geben',f:gib(3)}]:[])]:[]),...(c.er>0?[{t:'Zurücknehmen',f:zur}]:[])]:[];
 return{l:L.map(x=>({n:x.n,s:'du '+x.ich+', '+T.n+' '+x.er,farbe:x.f,an:x===c,f:()=>{gFach.k=x.k;neu()}})),leer:'Keine Samen und kein Dünger da.',tasten,text:m.job!=='garten'?'Zubehör braucht '+T.n+' nur für die Aufgabe „Pflanzen“.':!c?'Bestell Samen und Dünger im Handy unter „Bestellen“ und gib sie '+T.n+'.':T.n+' hat '+gSam(m)+' Samen und '+gDue(m)+' Dünger. Damit macht '+(T.frau?'sie':'er')+' alles: pflanzen, gießen, ernten, trocknen, verpacken. Die Ware landet im Lagerregal.'}}
