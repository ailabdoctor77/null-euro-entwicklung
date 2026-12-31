/* ---- Nebenraum: begehbare Erweiterung links am Keller, Töpfe an den Wänden ---- */
const NEBT=[[-2.2,-1.55,0,.82],[-1.2,-1.55,0,.82],[-.2,-1.55,0,.82],[.8,-1.55,0,.82],[1.8,-1.55,0,.82],[-2.2,1.55,0,-.82],[-1.2,1.55,0,-.82],[-.2,1.55,0,-.82],[.8,1.55,0,-.82],[-2.55,-.6,.82,0],[-2.55,.15,.82,0],[-2.55,.9,.82,0]];
RAEUME.neben=()=>{const B=Bau(6,4,2.5,747,601.5),BET=[.8,.8,.78],SOCK=[.3,.3,.32];
 B.schale([[.75,.74,.72],11],[[.8,.8,.77],11],[BET,11],[[.8,.8,.77],11],[[.62,.55,.51],10],[[1,1,.98],11]);
 /* Durchbruch zum Keller: Rahmen aus Beton */
 B.box(2.75,0,-.99,3.25,2.4,-.85,[.42,.4,.42],6);B.box(2.75,0,.95,3.25,2.4,1.09,[.42,.4,.42],6);B.box(2.75,2.28,-.99,3.25,2.4,1.09,[.42,.4,.42],6);
 /* Rundweg am Boden */
 for(const z of[-.72,.72])B.box(-1.75,0,z-.03,2.6,.003,z+.03,[.62,.50,.16],33,{ohne:'hrl'});B.box(-1.78,0,-.72,-1.72,.003,.72,[.62,.50,.16],33,{ohne:'hrl'});
 /* Pflanztische an den Wänden, Töpfe oben drauf */
 const TISCH=(x0,z0,x1,z1)=>{B.box(x0,.5,z0,x1,.56,z1,[.62,.5,.38],6);B.box(x0,.56,z0,x1,.6,z0+.03,SCHWARZ,33);B.box(x0,.56,z1-.03,x1,.6,z1,SCHWARZ,33);for(const x of[x0+.05,x1-.12])for(const z of[z0+.04,z1-.1])B.box(x,0,z,x+.07,.5,z+.06,[.5,.4,.3],6);B.box(x0+.05,.14,z0+.06,x1-.05,.17,z1-.06,[.5,.4,.3],6);B.k(x0-.03,z0-.02,x1+.03,z1+.02,.9)};
 TISCH(-2.97,-1.97,2.25,-1.13);TISCH(-2.97,1.13,1.25,1.97);TISCH(-2.97,-1.0,-2.13,1.0);
 B.box(-2.6,.66,-1.97,2.2,.7,-1.93,[.2,.45,.9],7);B.box(-2.6,.66,1.93,1.2,.7,1.97,[.2,.45,.9],7);B.box(-2.97,.66,-.95,-2.93,.7,.95,[.2,.45,.9],7);
 for(const[x,z]of NEBT){const wx=z<-1?[x,-1.95]:z>1?[x,1.95]:[-2.95,z];B.box(Math.min(wx[0],x)-.01,.64,Math.min(wx[1],z)-.01,Math.max(wx[0],x)+.01,.66,Math.max(wx[1],z)+.01,[.2,.45,.9],7)}
 /* Pflanzenlampen über jeder Reihe */
 for(const[x0,x1,z]of[[-2.6,2.2,-1.55],[-2.6,1.2,1.55]]){B.box(x0,2.28,z-.32,x1,2.31,z+.32,[.78,.79,.8],7);for(const k of[-.18,0,.18])B.box(x0+.05,2.26,z+k-.02,x1-.05,2.28,z+k+.02,[3.0,1.5,3.3],28,{em:1});for(let x=x0+.8;x<x1;x+=1.6)B.lampe(x,2.15,z,[2.3,1.46,2.4],.6)}
 B.box(-2.88,2.28,-1.0,-2.3,2.31,1.4,[.78,.79,.8],7);for(const k of[-.12,.12])B.box(-2.6+k-.02,2.26,-.95,-2.6+k+.02,2.28,1.35,[3.0,1.5,3.3],28,{em:1});B.lampe(-2.5,2.15,.2,[2.3,1.46,2.4],.6);
 /* Wassertank in der Ecke */
 B.dreh(2.62,0,-1.6,[[0,0],[.28,0],[.28,1.1],[.24,1.16],[0,1.16]],16,[.2,.35,.6],7);B.k(2.32,-1.92,2.92,-1.28,1.2);
 B.lampe(.6,2.3,0,[1.6,1.4,1.5],.35);B.punkte={mitte:[0,0]};return B.fertig()};
/* Licht selbst berechnen (fuer neu gebaute Raeume) */
function lichtBacken(name,amb=[.07,.05,.09],extra=[]){try{const B=RAEUME[name](),ox=B.ox,oz=B.oz,L=B.lampen.map(l=>[l[0]-ox,l[1],l[2]-oz,l[3],l[4],l[5]]).concat(extra);
 const hell=(p,n)=>{let f=amb.slice();for(const l of L){const dx=l[0]-p[0],dy=l[1]-p[1],dz=l[2]-p[2],d=Math.hypot(dx,dy,dz)||1,c=Math.max(0,(n[0]*dx+n[1]*dy+n[2]*dz)/d)*.7+.3,a=c/(1+.55*d*d);for(let k=0;k<3;k++)f[k]+=l[3+k]*a*.3}return f.map(v=>Math.max(0,Math.min(1,Math.sqrt(Math.min(2.4,v)/8)*1.15)))};
 const S=1024,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d'),im=x.createImageData(S,S),D=im.data;for(let i=3;i<D.length;i+=4)D[i]=255;
 for(const F of B.flick){const a=F.a,b=F.b,d=F.d,n=F.n;for(let j=0;j<F.ph;j++)for(let i=0;i<F.pw;i++){const u=i/Math.max(1,F.pw-1),v=j/Math.max(1,F.ph-1),p=[0,1,2].map(k=>a[k]+(b[k]-a[k])*u+(d[k]-a[k])*v),c=hell(p,n),o=((F.py+j)*S+F.px+i)*4;D[o]=c[0]*255;D[o+1]=c[1]*255;D[o+2]=c[2]*255}}
 x.putImageData(im,0,0);const lj=cv.toDataURL('image/png');let s='';for(const[p,n]of B.ek){const c=hell(p,n);for(const v of c)s+=String.fromCharCode(Math.round(v*255))}cv.width=cv.height=1;return[lj,btoa(s)]}catch(e){console.warn('Licht',name,e);return null}}
{const k=lichtBacken('keller');if(k){LICHTK.keller=k;LICHTK.keller2=k}const n=lichtBacken('neben',[.07,.05,.09],[[3.6,2.3,0,1.4,.9,1.5]]);if(n)LICHTK.neben=n}
/* Erweiterung: begehbar über den Durchbruch */
const DZ0=600.65,DZ1=602.45;function nebIn(x,z,m){if(typeof hatA!=='function'||!hatA('neben')||!G.raeume||!G.raeume.neben)return false;const N=G.raeume.neben,re=N.ox+N.W/2;if(x>N.ox-N.W/2+m&&x<re-m&&Math.abs(z-N.oz)<N.D/2-m)return true;const mz=m*.55;return x>=re-m-.02&&x<re+m+.6&&z>DZ0+mz&&z<DZ1-mz}
