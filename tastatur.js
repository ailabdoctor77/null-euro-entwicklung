/* Tastatur-Steuerung (iPad mit Tastatur, Computer). Ergänzt WASD, E, Leertaste, Shift, B, Esc aus dem Spiel. */
(function(){const PE=(id,typ)=>{const b=document.getElementById(id);if(!b)return false;try{b.dispatchEvent(new PointerEvent(typ,{bubbles:true,cancelable:true,pointerId:77,pointerType:'mouse',isPrimary:true}))}catch(e){}if(typ==='pointerup')try{b.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:77}))}catch(e){}return true};
 const tipp=id=>{const b=document.getElementById(id);if(!b)return;PE(id,'pointerdown');setTimeout(()=>PE(id,'pointerup'),60);if(id==='mapk'&&b.onclick)b.onclick()};
 const halt={f:'hau'},kam={arrowleft:0,arrowright:0,arrowup:0,arrowdown:0},gehalten={};let erst=0,hilfe=null;
 const tippt=e=>{const t=e.target;return t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)};
 function zeigeHilfe(){if(hilfe){hilfe.remove();hilfe=null;return}hilfe=document.createElement('div');hilfe.id='tasthilfe';const L=[['W A S D','Laufen / Fahren'],['Maus/Pfeile ← →','Kamera drehen'],['Pfeile ↑ ↓','Kamera hoch/runter'],['Shift','Rennen'],['Leertaste','Springen / Bremsen'],['E','Aktion (Reden, Ernten, Einsteigen …)'],['F','Schlag / Feuer / Nitro'],['C','Ducken'],['Q','Zielen an/aus'],['R','Nachladen'],['X','Waffe wechseln'],['B','Board'],['H','Handy'],['I','Tasche'],['M','Karte'],['Enter / 1–4','Antwort im Dialog'],['Esc','Pause / Handy zu'],['?','Diese Hilfe']];hilfe.innerHTML='<div class="th"><b>⌨️ Tastatur</b>'+L.map(x=>'<div><kbd>'+x[0]+'</kbd><span>'+x[1]+'</span></div>').join('')+'<small>Tippen oder ? zum Schließen</small></div>';hilfe.onclick=()=>{hilfe.remove();hilfe=null};document.body.append(hilfe)}
 addEventListener('keydown',e=>{if(tippt(e))return;const k=e.key.toLowerCase();if(!erst&&typeof laeuft!=='undefined'&&laeuft){erst=1;try{melde('⌨️ Tastatur erkannt · ? zeigt alle Tasten',3)}catch(_){}}
  if(k==='?'||k==='ß'&&e.shiftKey||k==='f1'){e.preventDefault();zeigeHilfe();return}
  if(k in kam){kam[k]=1;e.preventDefault();return}
  if(k===' '||k==='tab')e.preventDefault();
  if(typeof laeuft==='undefined'||!laeuft)return;
  const D=document.getElementById('dlg');if(typeof dlg!=='undefined'&&dlg&&D){const bs=[...D.querySelectorAll('button')].filter(b=>b.offsetParent!==null);if(k==='enter'&&bs[0]){e.preventDefault();bs[0].click();return}if(/^[1-9]$/.test(k)&&bs[+k-1]){bs[+k-1].click();return}}
  if(k==='escape'&&typeof handyAuf!=='undefined'&&handyAuf!==null){e.stopImmediatePropagation();try{handyZu()}catch(_){}return}
  if(e.repeat)return;
  if(halt[k]){if(!gehalten[k]){gehalten[k]=1;PE(halt[k],'pointerdown')}return}
  const M={c:'duck',q:'zielk',r:'ladek',x:'wchip',h:'hknopf',i:'tbtn',m:'mapk'};if(M[k]){if(k==='h'&&typeof handyAuf!=='undefined'&&handyAuf!==null){try{handyZu()}catch(_){}return}tipp(M[k])}},true);
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k in kam){kam[k]=0;return}if(halt[k]&&gehalten[k]){gehalten[k]=0;PE(halt[k],'pointerup')}},true);
 addEventListener('blur',()=>{for(const k in kam)kam[k]=0;for(const k in gehalten)if(gehalten[k]){gehalten[k]=0;PE(halt[k],'pointerup')}});
 let tz=performance.now();(function lauf(){const n=performance.now(),dt=Math.min(.05,(n-tz)/1000);tz=n;try{if(typeof laeuft!=='undefined'&&laeuft&&!(typeof dlg!=='undefined'&&dlg)){const h=(kam.arrowleft?1:0)-(kam.arrowright?1:0),v=(kam.arrowup?1:0)-(kam.arrowdown?1:0);if(h)yaw+=h*dt*2.4;if(v)pitch=Math.max(-.6,Math.min(.9,pitch+v*dt*1.4))}}catch(_){}requestAnimationFrame(lauf)})();
 /* Maus/Trackpad: bei gedrückter rechter Taste oder Ctrl Kamera drehen */
 let md=0,mx=0,my=0;addEventListener('mousedown',e=>{if(e.button===2||e.ctrlKey){md=1;mx=e.clientX;my=e.clientY}});addEventListener('mouseup',()=>{md=0});addEventListener('mousemove',e=>{if(!md||typeof laeuft==='undefined'||!laeuft)return;try{yaw-=(e.clientX-mx)*.006;pitch=Math.max(-.6,Math.min(.9,pitch+(e.clientY-my)*.004))}catch(_){}mx=e.clientX;my=e.clientY});addEventListener('contextmenu',e=>{if(typeof laeuft!=='undefined'&&laeuft)e.preventDefault()});
})();
