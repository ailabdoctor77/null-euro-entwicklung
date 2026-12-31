/* Handy: von unten nach oben wischen schliesst es */
(()=>{const h=document.getElementById('handy');if(!h)return;let y0=null;
h.addEventListener('touchstart',e=>{const t=e.touches[0],r=h.getBoundingClientRect();y0=t.clientY>r.bottom-r.height*.25?t.clientY:null},{passive:true});
h.addEventListener('touchend',e=>{if(y0===null)return;const t=e.changedTouches[0];if(y0-t.clientY>60&&typeof handyZu==='function')handyZu();y0=null},{passive:true});
let m0=null;h.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){const r=h.getBoundingClientRect();m0=e.clientY>r.bottom-r.height*.25?e.clientY:null}});
h.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0!==null&&m0-e.clientY>60&&typeof handyZu==='function')handyZu();m0=null});})();
