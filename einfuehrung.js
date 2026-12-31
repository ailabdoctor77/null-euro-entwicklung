/* ================= Spiel-Einfuehrung fuer alle, die zum ersten Mal starten ================= */
const EINF_=[
 ['🎮','Steuerung','Links laufen, rechts unten Rennen, Sprung, Ducken und Schlag. Mit Controller geht es auch.'],
 ['📱','Handy','Aufträge und Nachrichten, Kontakte, Erfolge und das Schuldenbuch. Neue Jobs starten erst, wenn du sie annimmst.'],
 ['🏙️','Die Stadt','Fahr los, erledige Aufträge, besuche Läden, Friseur und Tätowierer. Dein Level schaltet Neues frei.'],
 ['💶','Geld verdienen','Verkaufe an Kunden im Hof und über Bestellungen. Vom Gewinn kaufst du Ausbauten und stellst dein Team ein.'],
 ['🌱','Dein Keller','Dein Geschäft liegt unter dem Haus. Aus Samen werden Pflanzen: eintopfen, gießen, ernten, trocknen und in Tütchen packen.'],
 ['🧾','Wandtafel','Zeigt dir alles auf einen Blick: Töpfe, Trockenplätze, Schrank, Keller-Stufe und was noch fehlt.'],
 ['🛠️','Ausbauen','Bessere Lampen, mehr Töpfe, größere Trockenanlage. Mit jeder Keller-Stufe wird aus dem Loch ein Labor.'],
 ['👥','Team','Helfer pflanzen, gießen, ernten und packen für dich. So läuft der Keller auch, wenn du unterwegs bist.'],
 ['💾','Speichern','Das Spiel speichert selbst. Im Menü findest du deinen Spielcode, damit nie etwas verloren geht.']];
function introZeigen(){if(document.getElementById('upd'))return;
 const d=document.createElement('div');d.id='upd';
 d.innerHTML='<div class="uk"><div class="ut">WILLKOMMEN ZU</div><div class="uv" style="font-size:52px;line-height:1">NULL EURO</div><div class="us">So funktioniert das Spiel</div></div><div class="ul" style="max-height:46vh;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y"></div><button class="ub">Los geht’s</button>';
 const l=d.querySelector('.ul');
 EINF_.forEach((x,i)=>{const r=document.createElement('div');r.className='ui';r.style.animationDelay=(.3+i*.1)+'s';r.innerHTML='<span class="uic"></span><span class="utx"><b></b><small></small></span>';r.querySelector('.uic').textContent=x[0];r.querySelector('b').textContent=x[1];r.querySelector('small').textContent=x[2];l.append(r)});
 d.querySelector('.ub').onclick=()=>{d.classList.add('weg');setTimeout(()=>d.remove(),400);try{piep(660,.1,.1)}catch(e){}};
 document.body.append(d);try{[392,523,659,784].forEach((f,i)=>setTimeout(()=>piep(f,.25,.1),i*110))}catch(e){}}
/* Meldung nach 3 Sekunden: Erststart = Einfuehrung, nach einem Update = Neuigkeiten, sonst nichts */
neuZeigen=function(dt){if(neuT<0||!laeuft)return;if(!neuT)neuT=performance.now();if(dlg||sz||performance.now()-neuT<3000)return;neuT=-1;
 try{const alt=localStorage.getItem('nulleuro_neu'),ein=localStorage.getItem('nulleuro_ein');
  if(!alt&&!ein){localStorage.setItem('nulleuro_neu','3.0');localStorage.setItem('nulleuro_ein','1');introZeigen();return}
  if(!ein)localStorage.setItem('nulleuro_ein','1');
  if(alt==='3.0')return;localStorage.setItem('nulleuro_neu','3.0')}catch(e){return}
 updZeigen()};
/* Im Menue jederzeit nochmal ansehen */
(function(){const bau=()=>{const n=document.getElementById('neu');if(!n||document.getElementById('einfBtn'))return!!n;const b=document.createElement('button');b.id='einfBtn';b.className=n.className;b.textContent='Spiel-Einführung ansehen';b.style.marginBottom='10px';b.onclick=()=>{try{if(typeof pause==='function'&&pausiert)pause(false)}catch(e){}introZeigen()};n.parentNode.insertBefore(b,n);return true};
 if(!bau())document.addEventListener('DOMContentLoaded',bau);setTimeout(bau,1500)})();
window.introZeigen=introZeigen;
