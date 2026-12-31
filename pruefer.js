/* ---- 4.1: Vollbild ab dem ersten Tipp und Fehler-Bot (Optionen, Fehler-Bot) ----
   Steht als erste Datei in index.html, damit auch Fehler beim Laden bemerkt werden. */
const PR_STAND='4.2';
const prOpt=k=>{try{if(typeof O!=='undefined')return O[k]}catch(e){}try{return(JSON.parse(localStorage.getItem('nulleuro_opt'))||{})[k]}catch(e){}};
const prSpielt=()=>{try{return laeuft}catch(e){return false}};

/* ---------- Vollbild: Browser erlauben es nur direkt nach einem Tipp ---------- */
const VB={geht:!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),wart:false,an:0,weg:0,grund:'',hin:null};
const vbDrin=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),vbApp=()=>navigator.standalone===true||matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches&&!vbDrin();
const vbWill=()=>String(prOpt('voll')??'1')!=='0';
function vbHinweis(){const zeigen=VB.geht&&vbWill()&&!vbDrin()&&!vbApp()&&!VB.grund&&!prSpielt();if(zeigen&&!VB.hin){VB.hin=document.createElement('div');VB.hin.id='vbhin';VB.hin.textContent='Tippen für Vollbild';VB.hin.style.cssText='position:fixed;z-index:10000;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));padding:8px 13px;border-radius:999px;background:#0009;color:#fff;font:600 13px/1.2 system-ui;pointer-events:none';document.body.append(VB.hin)}else if(!zeigen&&VB.hin){VB.hin.remove();VB.hin=null}}
function vbAn(){if(!VB.geht||VB.wart||!vbWill()||vbDrin()||vbApp())return;const d=document.documentElement;VB.wart=true;
 const gut=()=>{VB.wart=false;VB.grund='';vbHinweis()},nein=e=>{VB.wart=false;VB.grund=String(e&&e.message||e||'abgelehnt').slice(0,120);vbHinweis()};
 try{const p=d.requestFullscreen?d.requestFullscreen({navigationUI:'hide'}):d.webkitRequestFullscreen();if(p&&p.then)p.then(gut,nein);else setTimeout(()=>vbDrin()?gut():nein('keine Antwort'),800)}catch(e){nein(e)}}
/* Aus den Optionen: sofort umschalten */
function vollSetz(){if(!vbWill()){if(vbDrin())try{const p=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(p&&p.catch)p.catch(()=>{})}catch(e){}}else if(navigator.userActivation?navigator.userActivation.isActive:false)vbAn();vbHinweis()}
for(const n of['pointerup','click'])addEventListener(n,vbAn,true);
addEventListener('keydown',e=>{if(e.key!=='Escape')vbAn()},true);
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{vbDrin()?VB.an++:VB.weg++;vbHinweis()});
vbHinweis();

/* ---------- Fehler-Bot: misst nebenbei mit, aendert nie etwas am Spiel oder am Spielstand ---------- */
const BOT=(()=>{
const K='nulleuro_bot',neu=()=>({v:1,ab:Date.now(),sitz:0,sek:0,err:{},auf:{},raum:{},haeng:[],lade:[],spur:[],tabs:{},absturz:[],log:[],suche:0,mem:null,offen:null});
let D=null;try{D=JSON.parse(localStorage.getItem(K))}catch(e){}if(!D||D.v!==1)D=neu();D.log=D.log||[];D.suche=D.suche||0;
const an=()=>String(prOpt('bot')||'0')==='1',T0=performance.now(),zeit_=()=>Math.round((Date.now()-D.ab)/1000);
let fertig=false,zuletzt=0,rAlt='',gezaehlt=false,gpu='';
const sicher=(f,o)=>{try{return f()}catch(e){return o}};
/* Der eigene Spielername gehoert nicht in den Bericht */
const sauber=t=>{t=String(t);const n=sicher(()=>VITO_G,'');return n&&n.length>1&&n!=='Vito'?t.split(n).join('Spieler'):t};
const wo=()=>{if(!prSpielt())return'Ladebildschirm';return sicher(()=>{const r=raum(),p=Math.round(held.x)+'/'+Math.round(held.z);return(r||'draußen')+' ('+p+'), '+(auto?'im Auto':'zu Fuß')+', Schritt '+S.schritt+(pausiert?', Pause':'')+(sz?', Szene':'')+(dlg?', Dialog':'')},'?')};
const stapel=e=>String(e&&e.stack||'').split('\n').map(z=>z.trim()).filter(z=>/:\d+/.test(z)).slice(0,5).map(z=>z.replace(/^at /,'').replace(/https?:\/\/[^\s)]*\/([^\/\s)]+)/g,'$1').slice(0,110));
const prot=(art,t)=>{if(!an())return;t=sauber(t).replace(/\s+/g,' ').slice(0,110);const l=D.log[D.log.length-1];if(l&&l[1]===art&&l[2]===t){l[3]=(l[3]||1)+1;return}D.log.push([zeit_(),art,t]);if(D.log.length>200)D.log.shift()};
const spur=t=>{prot('Schritt',t);if(!an())return;D.spur.push([zeit_(),sauber(t).replace(/\s+/g,' ').slice(0,60)]);if(D.spur.length>30)D.spur.shift()};
function rein(L,k,x){k=sauber(k).slice(0,240);let f=L[k];if(!f){if(Object.keys(L).length>=40){L._mehr=L._mehr||{n:0,t:zeit_()};L._mehr.n++;return}f=L[k]={n:0,t:zeit_(),...x,o:wo(),sp:D.spur.slice(-4).map(s=>s[1])}}f.n++;f.z=zeit_();if(f.n===1){prot(L===D.err?'FEHLER':'AUFFÄLLIG',k);sichern()}}
const fehler=(w,e)=>{if(an())rein(D.err,w+': '+String(e&&e.message||e),{st:stapel(e)})},auff=(t,x)=>{if(an())rein(D.auf,t,x)};
function sichern(){if(!an())return;zuletzt=performance.now();try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
function sitzung(){if(gezaehlt||!an())return;gezaehlt=true;D.sitz++;if(D.offen){D.absturz.push(D.offen);D.absturz=D.absturz.slice(-8)}D.offen={t:zeit_(),o:wo()};sichern()}

/* Fehler im Code, abgewiesene Versprechen, fehlende Dateien, Konsole */
addEventListener('error',e=>{const s=e.target;if(s&&s!==window&&s.tagName){fehler('Datei fehlt',s.tagName.toLowerCase()+' '+String(s.src||s.href||'').split('/').pop().slice(0,60))}else if(!fertig)fehler('Laden',e.error||e.message+' ('+String(e.filename||'').split('/').pop()+':'+e.lineno+')')},true);
addEventListener('unhandledrejection',e=>{if(!fertig)fehler('Laden',e.reason)});
let drin=false;for(const n of['error','warn']){const alt=console[n];console[n]=function(...a){if(!drin){drin=true;try{fehler('Konsole '+n,a.map(x=>x&&x.message||(typeof x==='object'?sicher(()=>JSON.stringify(x),'Objekt'):String(x))).join(' ').slice(0,200))}catch(e){}drin=false}return alt.apply(console,a)}}

/* Ladezeit je Schritt */
const lade={t:[],da:0};let lm=null;
function ladeSchau(){const e=document.getElementById('lt');if(!e)return;const los=()=>{const t=e.textContent;if(!t||lade.t.length&&lade.t[lade.t.length-1][0]===t)return;const j=performance.now();lade.t.push([t,j]);if(t==='Fertig!'&&!lade.da){lade.da=j;lm.disconnect();if(an()){D.lade.push({ges:Math.round(j),st:lade.t.map((s,i)=>[s[0],Math.round((lade.t[i+1]?lade.t[i+1][1]:j)-s[1])]).filter(s=>s[1]>300)});D.lade=D.lade.slice(-5);sichern()}}else if(/startet nicht/.test(t))fehler('Start',t)};lm=new MutationObserver(los);lm.observe(e,{childList:true,characterData:true,subtree:true});los()}

/* Bildrate, Rechenzeit und Haenger je Ort */
let letzt=0,tS=0;
function bildZeit(dauer){const j=performance.now(),ms=j-letzt;letzt=j;if(!an()||!prSpielt()||document.hidden||ms>6e4)return;const r=sicher(()=>raum()||(auto?'Stadt im Auto':'Stadt zu Fuß'),'?'),q=D.raum[r]||(D.raum[r]={n:0,ms:0,l:0,b:0,max:0,h:[0,0,0,0,0],s60:0,q:{}});
 if(r!==rAlt){rAlt=r;spur('Ort: '+r)}if(ms>4000){return}
 q.n++;q.ms+=ms;q.l+=tS;q.b+=dauer;q.max=Math.max(q.max,ms);q.h[ms<22?0:ms<40?1:ms<70?2:ms<200?3:4]++;if(sicher(()=>nimm60,true))q.s60++;const st=sicher(()=>STUFE_[stufeA].n,'?');q.q[st]=(q.q[st]||0)+1;D.sek+=ms/1000;
 if(ms>200){D.haeng.push({ms:Math.round(ms),t:zeit_(),o:wo(),l:Math.round(tS),b:Math.round(dauer),sp:D.spur.slice(-1).map(s=>s[1])[0]||''});D.haeng.sort((a,b)=>b.ms-a.ms);D.haeng=D.haeng.slice(0,12)}tS=0}

/* Pruefungen im Hintergrund */
const zahlen=(o,p,t,z)=>{if(t>6||z.n>6000)return;for(const k in o){z.n++;const v=o[k];if(typeof v==='number'){if(!isFinite(v))auff('Kaputte Zahl im Spielstand: '+p+k+' = '+v)}else if(v&&typeof v==='object')zahlen(v,p+k+'.',t+1,z)}};
const dauer={},seit=(k,ja,sek,f)=>{if(!ja){delete dauer[k];return}const j=performance.now(),d=dauer[k]||(dauer[k]={a:j,m:0});if(!d.m&&j-d.a>=sek*1000){d.m=1;f()}};
const sichtbar=e=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return false;for(let x=e;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||+c.opacity<.05||c.display==='none')return false}return true};
const nam=e=>(e.id?'#'+e.id:'')+' „'+(e.getAttribute('aria-label')||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,28)+'“';
const rollt=e=>{for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement)if(/auto|scroll/.test(getComputedStyle(x).overflow+getComputedStyle(x).overflowX+getComputedStyle(x).overflowY))return true;return false};
function oberflaeche(){for(const id of['hud','pm','spf','upd']){const w=document.getElementById(id);if(!w||!sichtbar(w))continue;
  const t=w.innerText||'',m=t.match(/.{0,25}(\bundefined\b|\bNaN\b|\[object Object\]|\bInfinity\b).{0,25}/);if(m)auff('Kaputter Text auf dem Bildschirm: „'+m[0].trim()+'“');
  for(const b of w.querySelectorAll('button')){if(!sichtbar(b)||rollt(b))continue;const r=b.getBoundingClientRect();if(r.width<2||r.height<2)continue;if(r.left<-8||r.top<-8||r.right>innerWidth+8||r.bottom>innerHeight+8)auff('Knopf ragt aus dem Bild: '+nam(b)+' bei '+innerWidth+'×'+innerHeight)}}}
let px=0,pz=0,glT=0,uiT=0,alt=null;
/* Verlauf: schreibt jede Aenderung mit */
function mitschreiben(){const n={Geld:S.geld,Schritt:S.schritt,Ruf:S.ruf,Fahndung:S.sterne,Tüten:S.beutel||0,Fenster:sicher(()=>dlg?(document.querySelector('#dlg h2,#dlg b')?.textContent||'offen').trim().slice(0,40):'zu','?'),Auto:sicher(()=>auto?'eingestiegen':'zu Fuß','?')};
 if(alt)for(const k in n)if(n[k]!==alt[k]&&n[k]!==undefined)prot('Spiel',k+': '+alt[k]+' → '+n[k]);alt=n}
const wer=p=>p.name||p.art||'Person',stand=new WeakMap();
/* Leute und Autos: laufen sie durch Waende, stecken sie fest, sind sie kaputt? */
function figuren(){const t=performance.now();
 for(const p of sicher(()=>zielLeute(),[])){if(!isFinite(p.x)||!isFinite(p.z)){auff('Figur ohne gültige Position: '+wer(p));continue}const m=stand.get(p),weg=m?Math.hypot(p.x-m.x,p.z-m.z):0,drin=weg>.15&&sicher(()=>stoss(p.x,p.z,.02),false),k=drin?(m.k||0)+1:0;if(k===3)auff(wer(p)+' läuft durch ein Hindernis bei '+Math.round(p.x)+'/'+Math.round(p.z));stand.set(p,{x:p.x,z:p.z,k})}
 for(const a of sicher(()=>verkehr,[])){if(!isFinite(a.x)||!isFinite(a.z)){auff('Verkehrsauto ohne gültige Position');continue}const m=stand.get(a),nah=Math.hypot(a.x-held.x,a.z-held.z)<14;if(!m||nah||Math.hypot(a.x-m.x,a.z-m.z)>1)stand.set(a,{x:a.x,z:a.z,seit:t});else if(t-m.seit>45e3){auff('Verkehrsauto steht seit über 45 s bei '+Math.round(a.x)+'/'+Math.round(a.z));m.seit=t}}}
/* Spielstand, Orte, Oberflaeche und Speicher durchsuchen */
function suchen(){D.suche++;
 for(const k of['beutel','ruf','keller','sterne','bq','offen'])if(S[k]<0)auff('Wert im Spielstand unter null: '+k);
 if(S.hunger<0||S.hunger>100.5)auff('Hunger außerhalb von 0 bis 100');
 for(const t of S.tasche||[])if(!t||!t.k||t.n<0)auff('Kaputter Eintrag im Inventar');
 sicher(()=>{JSON.parse(JSON.stringify(S))},0)===0&&auff('Spielstand lässt sich nicht speichern');
 for(const[n,o]of sicher(()=>Object.entries(ORTE),[])){if(!o||!(o.x<500))continue;let frei=!stoss(o.x,o.z,.3);for(let r=.5;!frei&&r<=2;r+=.5)for(let w=0;!frei&&w<8;w++)frei=!stoss(o.x+Math.sin(w*.785)*r,o.z+Math.cos(w*.785)*r,.3);if(!frei)auff('Ort nicht erreichbar, ringsum Hindernisse: '+n)}
 for(const i of document.images)if(i.complete&&!i.naturalWidth&&i.getAttribute('src')&&sichtbar(i))auff('Bild lädt nicht: '+(i.id||i.alt||'ohne Namen'));
 const K=[...document.querySelectorAll('#hud button')].filter(b=>sichtbar(b)&&b.getBoundingClientRect().width>2);
 K.forEach((a,i)=>{const A=a.getBoundingClientRect();if(a.scrollWidth>a.clientWidth+6&&a.textContent.trim())auff('Text im Knopf abgeschnitten: '+nam(a));for(const b of K.slice(i+1)){if(a.contains(b)||b.contains(a))continue;const B=b.getBoundingClientRect(),w=Math.min(A.right,B.right)-Math.max(A.left,B.left),h=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);if(w>0&&h>0&&w*h>.4*Math.min(A.width*A.height,B.width*B.height))auff('Knöpfe überlappen: '+nam(a)+' und '+nam(b))}});
 if(D.mem&&D.mem.j>D.mem.a*2+300)auff('Arbeitsspeicher wächst stark')}
function pruefen(){if(!an())return;sitzung();if(D.offen)D.offen={t:zeit_(),o:wo()};
 if(performance.memory){const m=Math.round(performance.memory.usedJSHeapSize/1048576);if(!D.mem)D.mem={a:m,max:m,j:m};D.mem.j=m;D.mem.max=Math.max(D.mem.max,m)}
 if(prSpielt()&&!document.hidden){
  sicher(mitschreiben);if(!pausiert&&!sz)sicher(figuren);if(glT%5===0)sicher(suchen);
  sicher(()=>zahlen(S,'',0,{n:0}));
  if(![held.x,held.z,held.h,held.y].every(isFinite))auff('Spieler hat keine gültige Position');if(S.geld<0)auff('Geld ist unter null');
  const frei=!pausiert&&!dlg&&!sz,fuss=frei&&!auto&&!sicher(()=>ringen,0);
  seit('wand',fuss&&sicher(()=>stoss(held.x,held.z,.1),false),6,()=>auff('Spieler steckt in einem Hindernis'));
  const will=Math.hypot(J.x,J.y)>.6||Math.hypot(PT.x,PT.y)>.6||taste.w||taste.s,weg=Math.hypot(held.x-px,held.z-pz);px=held.x;pz=held.z;
  seit('fest',fuss&&will&&weg<.15,8,()=>auff('Spieler will laufen, kommt aber nicht vom Fleck (Wand oder Hänger)'));
  seit('dlg',!!dlg&&!sz&&!pausiert&&![...document.querySelectorAll('#dlg button,#handy button')].some(sichtbar),8,()=>auff('Fenster offen, aber kein Knopf zum Weitermachen'));
  seit('szene',!!sz&&!pausiert&&!dlg,120,()=>auff('Szene läuft seit über 2 Minuten'));
  const g=sicher(()=>JSON.parse(localStorage.getItem('nulleuro1')),null);seit('save',frei&&!spSperre&&!window.FIGUR&&(!g||Date.now()-g.at>6e4),30,()=>auff(g?'Speichern hängt, letzter Stand ist zu alt':'Es ist kein Spielstand gespeichert'));
  seit('online',spWStand==='fehler',20,()=>auff('Online-Speichern klappt gerade nicht'));
  const n=document.getElementsByTagName('*').length;if(n>5000)auff('Sehr viele Elemente auf der Seite (über 5000)');if(passanten.length>200||verkehr.length>200)auff('Zu viele Figuren oder Autos auf einmal');
  if(++glT%5===0&&G.gl){if(G.gl.isContextLost())auff('Grafik-Verbindung verloren');else{const e=G.gl.getError();if(e)auff('Grafikfehler WebGL '+e)}}
 }
 if(++uiT%3===0)sicher(oberflaeche);if(performance.now()-zuletzt>1e4)sichern()}

/* Nach dem Laden an das Spiel haengen */
addEventListener('load',()=>{fertig=true;
 const f0=fehlerMerken;fehlerMerken=function(w,e){sicher(()=>w==='Prüfer'||w==='Hänger-Uhr'?auff(w+': '+String(e)):fehler(w,e));return f0(w,e)};
 const me=document.getElementById('msg');if(me)new MutationObserver(()=>{if(me.textContent)sicher(()=>prot('Meldung',me.textContent))}).observe(me,{childList:true,characterData:true,subtree:true});
 const s0=schritt;schritt=function(dt){const a=performance.now();try{return s0(dt)}finally{tS=performance.now()-a}};
 const b0=bild;bild=function(dt){const a=performance.now();try{return b0(dt)}finally{bildZeit(performance.now()-a)}};
 document.getElementById('c').addEventListener('webglcontextlost',()=>{auff('Grafik-Verbindung verloren, Spiel startet neu');sichern()});
 setInterval(()=>{try{pruefen()}catch(e){rein(D.auf,'Der Bot selbst hat einen Fehler: '+e.message,{})}},2000)});
document.addEventListener('visibilitychange',()=>{letzt=performance.now()});
addEventListener('pagehide',()=>{if(an()){D.offen=null;sichern()}});addEventListener('pageshow',e=>{if(e.persisted){letzt=performance.now();if(an())D.offen={t:zeit_(),o:wo()}}});
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button');if(!b||!an())return;if(b.dataset.t)D.tabs[b.textContent.trim()]=1;spur('Tipp: '+(b.getAttribute('aria-label')||b.textContent||b.id||'Knopf').trim())},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ladeSchau);else ladeSchau();sitzung();

/* ---------- Bericht ---------- */
const dau=s=>s>=3600?Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min':s>=60?Math.floor(s/60)+' min '+Math.round(s%60)+' s':Math.round(s)+' s',eig=L=>Object.entries(L).filter(x=>x[0]!=='_mehr').sort((a,b)=>b[1].n-a[1].n);
const karte=()=>gpu||(gpu=sicher(()=>{const g=G.gl,x=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER))},'unbekannt'));
function langsam(){return Object.entries(D.raum).filter(([,q])=>q.ms>8000).map(([r,q])=>[r,q,q.n/q.ms*1000]).filter(([,q,f])=>f<(q.s60/q.n>.5?45:25))}
function bericht(){const z=[],p=(...a)=>z.push(...a),E=eig(D.err),A=eig(D.auf),L=langsam();
 p('# Null Euro: Bericht vom Fehler-Bot','Stand '+PR_STAND+', erstellt '+new Date().toLocaleString('de-DE'),'Gemessen: '+dau(D.sek)+' Spielzeit in '+D.sitz+(D.sitz===1?' Sitzung':' Sitzungen')+(an()?'':' (Bot ist aus)'),'Ergebnis: '+E.length+' Fehler, '+A.length+' Auffälligkeiten, '+D.absturz.length+' Abstürze, '+L.length+' zu langsame Orte');
 p('','## Gerät',navigator.userAgent,'Bildschirm '+innerWidth+'×'+innerHeight+' (Dichte '+devicePixelRatio+'), Touch: '+(navigator.maxTouchPoints>0?'ja':'nein')+', Kerne: '+(navigator.hardwareConcurrency||'?')+', RAM: '+(navigator.deviceMemory?navigator.deviceMemory+' GB':'?'),'Grafikchip: '+karte(),'Vollbild: '+(vbDrin()?'an':vbApp()?'als App':!VB.geht?'kann dieser Browser nicht':VB.grund?'abgelehnt ('+VB.grund+')':'aus')+', '+VB.weg+'x verloren','Einstellungen: '+sicher(()=>['grafik','bild','drinMax','regen','einfach','lenkart','hud'].map(k=>k+'='+O[k]).join(', '),'?'));
 const liste=(t,l,m)=>{p('','## '+t);if(!l.length){p('keine');return}l.forEach(([k,f],i)=>{p((i+1)+'. '+f.n+'x '+k,'   Ort: '+f.o+', zuerst nach '+dau(f.t)+(f.n>1?', zuletzt nach '+dau(f.z):''));if(f.st&&f.st.length)p('   Code: '+f.st.join(' < '));if(f.sp&&f.sp.length)p('   Davor: '+f.sp.join(' > '))});if(m)p('Dazu '+m.n+' weitere Meldungen, Liste war voll')};
 liste('Fehler',E,D.err._mehr);liste('Auffälligkeiten',A,D.auf._mehr);
 p('','## Abstürze');if(D.absturz.length)for(const a of D.absturz)p('- Seite ohne normales Ende geschlossen: '+a.o+', nach '+dau(a.t));else p('keine');
 p('','## Leistung je Ort');const R=Object.entries(D.raum).sort((a,b)=>b[1].ms-a[1].ms);if(!R.length)p('noch nichts gemessen');for(const[r,q]of R){const s=Object.entries(q.q).sort((a,b)=>b[1]-a[1])[0];p('- '+r+': '+(q.n/q.ms*1000).toFixed(0)+' Bilder/s (Ziel '+(q.s60/q.n>.5?60:30)+'), Spiellogik '+(q.l/q.n).toFixed(1)+' ms, Zeichnen '+(q.b/q.n).toFixed(1)+' ms, längstes Bild '+Math.round(q.max)+' ms, über 70 ms: '+(q.h[3]+q.h[4])+'x, Qualität '+(s?s[0]:'?')+', '+dau(q.ms/1000)+(L.some(x=>x[0]===r)?' ZU LANGSAM':''))}
 p('','## Längste Hänger (über 200 ms)');if(D.haeng.length)for(const h of D.haeng.slice(0,8))p('- '+h.ms+' ms: '+h.o+' (Logik '+h.l+' ms, Zeichnen '+h.b+' ms), davor: '+(h.sp||'nichts'));else p('keine');
 p('','## Laden');if(D.lade.length)for(const l of D.lade)p('- '+(l.ges/1000).toFixed(1)+' s: '+l.st.map(s=>s[0]+' '+(s[1]/1000).toFixed(1)+' s').join(', '));else p('noch nicht gemessen, startet mit dem nächsten Laden');
 p('','## Speicher');if(D.mem)p('Arbeitsspeicher: Anfang '+D.mem.a+' MB, jetzt '+D.mem.j+' MB, höchstens '+D.mem.max+' MB');p('Spielstand: '+Math.round(sicher(()=>localStorage.getItem('nulleuro1').length,0)/1024)+' KB, Online: '+sicher(()=>spWStand,'?'));
 const fz=sicher(()=>RN.filter(r=>!D.raum[r]),[]),tz=['Karte','Aufträge','Ruf','Controller','Optionen'].filter(t=>!D.tabs[t]);p('','## Noch nicht geprüft','Orte: '+(fz.join(', ')||'alle besucht'),'Pause-Reiter: '+(tz.join(', ')||'alle geöffnet'));
 const alt=sicher(()=>FEHL,[]);if(alt.length){p('','## Fehlerliste des Spiels (auch von früher)');for(const f of alt)p('- '+f.n+'x '+sauber(f.k)+' | '+(f.o||''))}
 p('','## Protokoll (neueste '+Math.min(80,D.log.length)+' von '+D.log.length+', '+D.suche+' Suchläufe)');for(const[t,a,x,n]of D.log.slice(-80))p(dau(t)+' | '+a+' | '+x+(n?' ('+n+'x)':''));if(!D.log.length)p('leer');return z.join('\n')}

/* Fenster mit dem Bericht zum Kopieren */
function fenster(){let f=document.getElementById('spf');if(f)f.remove();f=el_('div');f.id='spf';f.setAttribute('role','dialog');f.setAttribute('aria-label','Bericht');const k=el_('div','spk'),t=el_('textarea'),m=el_('p','spm'),r=el_('div','spr'),ja=el_('button','ja','Kopieren'),zu=el_('button','','Zu');t.readOnly=true;t.value=bericht();t.style.font='500 13px/1.4 ui-monospace,Menlo,monospace';t.style.height='min(300px,42vh)';t.setAttribute('aria-label','Bericht');for(const n of['keydown','keyup'])t.addEventListener(n,e=>e.stopPropagation());m.setAttribute('role','status');
 ja.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(e){try{t.focus();t.select();t.setSelectionRange(0,t.value.length);ok=document.execCommand('copy')}catch(x){}}m.textContent=ok?'Kopiert. Füg den Bericht jetzt im Chat ein.':'Tipp lange auf den Text und wähl „Kopieren“.';m.className='spm'+(ok?' gut':'')};
 zu.onclick=()=>f.remove();r.append(ja,zu);k.append(el_('h2','','Bericht vom Fehler-Bot'),t,m,r);f.append(k);document.body.append(f);ja.onclick()}
/* Seite in den Optionen */
function seite(R){const k=el_('div','okarte'),z=el_('div','oz'),s=el_('span','','Fehler-Bot'),b=el_('button','schalter'+(an()?' an':'')),i=el_('div','oz'),w=el_('b','owert');s.append(el_('small','','Sucht beim Spielen ständig nach Fehlern und schreibt alles mit'));b.append(el_('i'));b.setAttribute('role','switch');b.setAttribute('aria-label','Fehler-Bot');b.setAttribute('aria-checked',an());z.append(s,b);z.onclick=()=>{if(an()){D.offen=null;sichern();O.bot='0';gezaehlt=false}else{O.bot='1';sitzung()}piep(620,.05,.06);optionen();optBild()};
 w.textContent=!D.sek&&!eig(D.err).length&&!eig(D.auf).length?'noch nichts':eig(D.err).length+' Fehler, '+eig(D.auf).length+' Auffälligkeiten';i.append(el_('span','','Gefunden in '+dau(D.sek)),w);const j=el_('div','oz');j.append(el_('span','','Protokoll'),el_('b','owert',D.log.length+' Einträge'));k.append(z,i,j);R.append(k);
 const u=el_('div','spb'),c=el_('button','ja','Bericht kopieren'),l=el_('button','','Neu anfangen');c.onclick=fenster;l.onclick=()=>{if(!l.dataset.s){l.dataset.s=1;l.textContent='Messung löschen?';return}D=neu();gezaehlt=false;try{localStorage.removeItem(K)}catch(e){}sitzung();optBild()};u.append(c,l);R.append(u);
 document.getElementById('otip').textContent='Der Bot ändert nichts am Spiel. Er prüft, was du spielst: Orte ohne Besuch stehen im Bericht unter „Noch nicht geprüft“. Spielername und Spielcode kommen nicht in den Bericht.'}
return{seite,bericht,fenster,fehler,auff,pruefen,get daten(){return D}}})();
