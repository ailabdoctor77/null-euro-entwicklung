/* Vito Esposito aus Neapel: Name, Sprueche, Nachrichten von Mama */
const VITO='Vito',VITO_G='Vito Esposito';
const VSPR={schmerz:['Mannaggia!','Au! Madonna …','Che dolore!','Bist du bescheuert?!'],polizei:['Mannaggia, die Bullen!','Andiamo, weg hier!','Nicht schon wieder.'],geld:['Bravo, Vito.','Madonna, so viel?','Das schick ich Mama. Vielleicht.','Allora, geht doch.'],crash:['Porca miseria!','Mein schönes Auto!','Mama darf das nie erfahren.'],auto:['Andiamo.','Allora, los geht’s.','In Neapel parkt man auch so.'],regen:['Schon wieder Regen. In Neapel scheint die Sonne.','Che tempo schifoso.','Warum bin ich nicht ans Meer gezogen?'],hunger:['Ich brauch was Richtiges zu essen.','Mamas Pasta wär jetzt was.'],nacht:['Die Stadt schläft nie. Ich auch nicht.','Wie zu Hause. Nur kälter.']};
let vT=12,vAlt=[],vMerk={};
function vitoSagt(k,p=1){if(!+O.blasen||blase||dlg||sz||tn||held.x>500||zeit<vT||Math.random()>p)return;const l=VSPR[k].filter(t=>!vAlt.includes(t)),t=wahl(l.length?l:VSPR[k]);vAlt=vAlt.concat(t).slice(-8);vT=zeit+38+Math.random()*20;blase={p:held,t:2.8};$('blase').textContent=t}
function vitoLauf(dt){const m=vMerk;if(m.hp===undefined){Object.assign(m,{hp:hp(),st:S.sterne,geld:S.geld,auto:!!auto,regen:REGEN>.5,hu:S.hunger<22,t:0});return}
 if(hp()<m.hp-9)vitoSagt('schmerz',.55);if(S.sterne&&!m.st)vitoSagt('polizei',.8);if(S.geld-m.geld>=60)vitoSagt('geld',.6);if(auto&&!m.auto)vitoSagt('auto',.3);if(REGEN>.5&&!m.regen)vitoSagt('regen',.8);if(S.hunger<22&&!m.hu)vitoSagt('hunger',.9);
 const kn=auto&&auto.sch?(auto.sch.k||0)+(auto.sch.m||0):0;if(auto&&m.auto&&kn-(m.kn||0)>.12)vitoSagt('crash',.8);
 Object.assign(m,{hp:hp(),st:S.sterne,geld:S.geld,auto:!!auto,regen:REGEN>.5,hu:S.hunger<22,kn});if((m.t+=dt)>70){m.t=0;const h=(S.uhr/60)%24;if((h>21||h<4)&&!S.sterne)vitoSagt('nacht',.3)}
 mamaLauf(dt)}
/* Mama schreibt aus Neapel. Alle paar Spieltage, nie waehrend Aerger */
const MAMA=[
 ['Vito, amore, bist du gut angekommen?','Hat dein Cousin dir die Arbeit gegeben? Er geht nicht ans Telefon.'],
 ['Ich hab mit Nonna gebetet. Iss was Ordentliches, nicht nur diesen Döner!','Im Kühlschrank steht noch meine Pasta.'],
 ['Tante Carmela sagt, dein Cousin ist mit dem Geld weg. Stimmt das?','Sag mir die Wahrheit, Vito.'],
 {g:30,t:['Ich hab dir 30 Euro geschickt. Kein Wort zu Papa.','Kauf dir warme Socken!']},
 ['Hier sind 19 Grad und alle sitzen am Lungomare.','Und bei dir? Regen, oder?'],
 ['Der Sohn von Signora Russo ist jetzt Zahnarzt.','Ich sag ja nur.'],
 ['Hast du eine Freundin? Isst sie genug?','Ich frag für Nonna.'],
 ['Du klingst am Telefon so müde. Du machst doch nichts Dummes?','Ich kenn dich, Vito Esposito.'],
 ['Napoli hat gewonnen! Die ganze Straße hupt.','Papa weint. Er sagt, es ist der Wind.'],
 ['Ich bin stolz auf dich. Egal was die Leute reden.','Komm bald nach Hause, wenigstens zum Essen.']];
const MAMAA=['Ach amore, ich freu mich so, von dir zu hören.','Iss was Anständiges, hörst du?','Papa fragt, ob du dich warm anziehst.','Ich hab dir eine Kerze angezündet.','Pass auf dich auf, Vito. Und auf die Leute da.','Sag deinem Cousin einen schönen Gruß.'];function mamaLauf(dt){if(S.schritt<3||(S.mama||0)>=MAMA.length||S.sterne||post.length||imKampf()||S.offen&&S.schritt<8)return;S.mIn=(S.mIn??75)-dt;if(S.mIn>0)return;const n=S.mama||0,m=MAMA[n];S.mama=n+1;S.mIn=420+Math.random()*180;sende('Mama',m.t||m,0,{});if(m.g)geld(m.g);else speichern()}
