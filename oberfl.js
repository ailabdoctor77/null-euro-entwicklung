/* Oberflaechen: werden beim Start auf der Grafikkarte berechnet (Farbe, Glanz, Relief, Hoehe) */
const FS_OB=`in vec2 q;layout(location=0)out vec4 o;uniform int was,art;
float AL_R,AL_H,AL_O;vec3 AL_C;
uint hu(uvec3 p){p=p*uvec3(1664525u,22695477u,1103515245u)+1013904223u;p.x+=p.y*p.z;p.y+=p.z*p.x;p.z+=p.x*p.y;p^=p>>16u;p.x+=p.y*p.z;return p.x;}
float hf_(ivec2 p,int per,int s){p=((p%per)+per)%per;return float(hu(uvec3(p.x,p.y,s))>>8u)/16777216.;}
float hv(ivec2 p,ivec2 per,int s){p=((p%per)+per)%per;return float(hu(uvec3(p.x,p.y,s))>>8u)/16777216.;}
float vn(vec2 u,ivec2 per,int s){vec2 p=u*vec2(per);ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hv(i,per,s),hv(i+ivec2(1,0),per,s),f.x),mix(hv(i+ivec2(0,1),per,s),hv(i+ivec2(1,1),per,s),f.x),f.y);}
float vn(vec2 u,int per,int s){return vn(u,ivec2(per),s);}
float fb(vec2 u,int per,int s,int n){float a=.5,r=0.,g=0.;for(int i=0;i<n;i++){r+=a*vn(u,per,s+i);g+=a;a*=.5;per*=2;}return r/g;}
/* Zellen: Abstand, Rand, Nummer */
vec3 vo(vec2 u,int per,int s){vec2 p=u*float(per);ivec2 i=ivec2(floor(p));vec2 f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 k=ivec2(x,y);vec2 z=vec2(k)+vec2(hf_(i+k,per,s),hf_(i+k,per,s+1))-f;float d=length(z);if(d<a){b=a;a=d;id=hf_(i+k,per,s+2);}else if(d<b)b=d;}return vec3(a,b-a,id);}
float ka(float a,float b,float x){return smoothstep(a,b,x);}
/* Rechteck: positiv innen */
float re(vec2 p,vec4 r){vec2 a=min(p-r.xy,r.xy+r.zw-p);return min(a.x,a.y);}
float ho(float d,float w){return clamp(d/w,0.,1.);}
void stoff(vec2 u){vec3 c=vec3(.5);float H=.5,R=.2,O=1.;
 if(art==3){/* Asphalt, 4 m */
  vec3 a=vo(u,230,11),b=vo(u+.013,110,17);float st=ka(.55,.15,a.x),gr=ka(.42,.12,b.x)*step(.45,b.z);float n=fb(u,5,31,5),w=fb(u,40,37,3);
  float ton=mix(a.z,b.z,gr);c=mix(vec3(.205,.203,.205),mix(vec3(.30,.295,.29),vec3(.50,.485,.46),ton*ton),max(st*.62,gr*.85));c=mix(c,vec3(.44,.40,.35),.35*gr*step(.86,b.z));c*=.80+.38*n;c*=.93+.14*w;H=.35+.22*st+.30*gr+.12*w;
  vec2 v=u+.10*(vec2(fb(u,10,51,5),fb(u,10,57,5))-.5);vec3 r=vo(v,3,61);float ri=ka(.016,.002,r.y)*ka(.50,.60,fb(u,3,71,2));float ha=ka(.010,.0,abs(fb(u,6,81,4)-.5))*ka(.56,.64,fb(u,4,87,2));ri=max(ri,ha*.8);c*=1.-.55*ri;H-=.30*ri;R=.30+.25*gr;O=1.-.5*ri;}
 else if(art==4){/* Gehwegplatten, 4 x 4 Stueck */
  vec2 p=u*4.;ivec2 i=ivec2(floor(p));vec2 f=fract(p);float n1=hf_(i,4,3),n2=hf_(i,4,5),n3=hf_(i,4,7);vec2 e=min(f,1.-f);float w=.004*(fb(u,64,9,2)-.5);float d=min(e.x,e.y)+w;float fu=ka(.011,.006,d),fa=ka(.030,.010,d);
  float fe=fb(u,90,21,3),g=fb(u,7,23,4);vec3 po=vo(u,150,29);float lo=ka(.30,.12,po.x)*step(.62,po.z);c=mix(vec3(.60,.585,.555),vec3(.69,.675,.65),n1);c=mix(c,vec3(.55,.545,.55),.6*step(.78,n2));c*=.86+.26*fe;c*=.88+.22*g;c*=1.-.20*lo;c=mix(c,c*vec3(.84,.82,.78),fa*.8);
  float k=n3>.80?ka(.012,.0,abs(f.x-f.y*(.3+.7*n1)-.2+.09*(fb(u,18,41,3)-.5)*2.)):0.;c*=1.-.55*k;vec2 ec=min(f,1.-f);float ab=n2<.22?ka(.115,.095,ec.x+ec.y+.05*(fb(u,40,43,2)-.5)):0.;c=mix(c,vec3(.40,.385,.36),ab*.6);
  c=mix(c,mix(vec3(.17,.16,.145),vec3(.18,.21,.10),ka(.52,.68,fb(u,11,47,3))),fu);H=.62+.10*(n1-.5)+.08*fe-.10*lo-.10*fa-.40*fu-.14*k-.2*ab;R=.22+.12*n2;O=1.-.55*fu-.18*fa;}
 else if(art==6){/* Ziegel 8 x 24 */
  vec2 p=u*vec2(8.,24.);float z=floor(p.y);p.x+=mod(z,2.)*.5;ivec2 i=ivec2(floor(p));vec2 f=fract(p);ivec2 per=ivec2(8,24);float a=hv(i,per,3),b=hv(i,per,5),d_=hv(i,per,9);float un=(fb(u,48,13,3)-.5)*.10;vec2 e=min(f,1.-f)*vec2(.277,.096)*100.+un*4.;float d=min(e.x,e.y);float m=ka(.72,.38,d),ba=ka(1.6,.6,d);
  float fe=fb(u,110,15,3),g=fb(u,20,19,3);c=mix(vec3(.50,.235,.165),vec3(.66,.35,.245),a);c=mix(c,vec3(.36,.18,.15),step(.84,b)*.8);c=mix(c,vec3(.70,.46,.34),step(.88,d_)*.6);c*=.78+.42*fe;c*=.90+.20*g;vec3 mo=vec3(.60,.57,.52)*(.74+.42*fe)*(.8+.3*g);c=mix(c,mo,m);c=mix(c,c+.13,ka(.62,.80,fb(u,6,25,4))*.5*(1.-m*.5));H=mix(.60+.10*(a-.5)+.16*fe-.10*ba,.26+.10*fe,m);R=.10;O=mix(1.,.72,m);}
 else if(art==5){/* Dachbahn mit Kies */
  vec3 a=vo(u,190,7);float n=fb(u,6,9,4),s=abs(fract(u.y*4.)-.5)*2.,na=ka(.965,.985,s);c=mix(vec3(.38),vec3(.60),a.z*ka(.5,.2,a.x))*(.75+.45*n);c*=1.-.35*na;c=mix(c,vec3(.33,.36,.24),.5*ka(.60,.75,fb(u,9,13,4)));H=.4+.2*ka(.5,.1,a.x)+.25*ka(.93,.965,s);O=1.-.3*na;R=.12;}
 else if(art==7){/* Dielen, 10 Bretter */
  float y=u.y*10.;int i=int(floor(y));float f=fract(y),a=hf_(ivec2(i,0),10,3),b=hf_(ivec2(i,1),10,3);float e=min(f,1.-f);float fu=ka(.035,.016,e);vec2 v=vec2(u.x+a,u.y);float ma=vn(vec2(v.x,u.y+.02*vn(v,ivec2(5,20),5)),ivec2(5,130),7)*.6+vn(v,ivec2(9,300),9)*.4;vec2 k=vec2(fract(u.x+a)-.5,f-.5)*vec2(20.,1.6);float as=step(.55,b)*ka(.55,.10,length(k));c=mix(vec3(.52,.37,.24),vec3(.74,.57,.39),a);c*=.70+.52*ma;c=mix(c,vec3(.25,.15,.09),as*.8);c*=.92+.16*fb(u,60,15,2);float st=ka(.004,.0015,abs(fract(u.x+b)-.5));c*=1.-.75*max(fu,st);H=.55+.12*ma-.42*max(fu,st)-.05*as;R=.38-.15*ma;O=1.-.5*max(fu,st);}
 else if(art==17){/* Rasen 2 m */
  float g=fb(u,7,3,4),h=0.;vec3 k=vec3(.17,.20,.07);for(int l=0;l<4;l++){int per=26+l*10;vec2 p=u*float(per);ivec2 i0=ivec2(floor(p));for(int y=-1;y<=2;y++)for(int x=-1;x<=1;x++){ivec2 i=i0+ivec2(x,y);float a=hf_(i,per,20+l*7),b=hf_(i,per,21+l*7),d=hf_(i,per,22+l*7);vec2 z=p-vec2(i)-vec2(a,b);float t=clamp(z.y/-1.5,0.,1.);z.x-=(d-.5)*1.5*t*t;float br=.11*(1.-t);if(z.y<0.&&z.y>-1.5&&abs(z.x)<br){float H_=.25+.18*float(l)+.35*t+.1*a;if(H_>h){h=H_;k=mix(vec3(.20,.30,.08),vec3(.47,.60,.20),t*.75+.35*(a-.3));k=mix(k,vec3(.66,.60,.32),step(.90,d)*.7);k*=.75+.35*(1.-abs(z.x)/max(br,.001));}}}}
  c=k*(.75+.5*g);c=mix(c,c*vec3(1.25,1.05,.75),ka(.52,.75,fb(u,5,83,3))*.6);H=h;R=.12;O=.5+.6*h;}
 else if(art==18){/* Parkweg: feiner Kies 2 m */
  vec3 a=vo(u,95,3),b=vo(u+.31,44,9);float s=ka(.62,.15,a.x),t=ka(.40,.15,b.x)*step(.72,b.z),n=fb(u,5,13,5);c=mix(vec3(.40,.345,.27),mix(vec3(.55,.49,.40),vec3(.74,.69,.60),a.z),s);c=mix(c,mix(vec3(.44,.42,.40),vec3(.76,.72,.65),fract(b.z*7.)),t);c*=.78+.40*n;H=.25+.28*s+.32*t+.12*n;R=.08;O=.65+.35*max(s,t);}
 else if(art==19){/* Rinde 1 m */
  vec2 v=vec2(u.x+.05*(vn(u,ivec2(4,5),3)-.5),u.y);float a=abs(vn(v,ivec2(13,3),5)-.5)*2.,b=abs(vn(v+.2,ivec2(26,7),7)-.5)*2.,f=vn(u,ivec2(120,40),9);float r=min(a*1.5,b*1.9+.12);r=ka(.0,.55,r);c=mix(vec3(.16,.125,.10),mix(vec3(.42,.36,.30),vec3(.54,.50,.44),f),r);c*=.8+.35*f;c=mix(c,vec3(.36,.40,.22),.4*ka(.56,.72,fb(u,4,21,4)));H=.15+.7*r+.12*f;R=.06;O=.45+.55*r;}
 else if(art==0){/* Fassade mit Fenster, Masse wie in der 512er Zeichnung */
  vec2 p=u*512.;float n=fb(u,6,3,5),k=fb(u,150,9,3),gk_=vn(u,230,15);c=vec3(.835,.815,.775)*(.88+.20*n)*(.92+.15*k);H=.40+.10*k+.05*gk_;R=.05;
  float w=re(p,vec4(116.,62.,280.,384.)),v=re(p,vec4(98.,34.,316.,26.)),b=re(p,vec4(100.,430.,312.,20.)),l=re(p,vec4(140.,92.,232.,330.));
  if(w>0.){c=vec3(.90,.88,.845)*(.93+.10*n)*(.96+.08*k);H=.40+.14*ho(w,3.)-.05*(ka(7.,9.,w)-ka(12.,14.,w))+.02*k;}
  if(v>0.){c=vec3(.91,.89,.855)*(.92+.12*n);float y=(p.y-34.)/26.;H=.58+.30*ho(v,2.)*(1.-.45*ka(.35,.42,y)-.25*ka(.68,.74,y));}
  if(b>0.){c=vec3(.80,.785,.755)*(.84+.24*n);H=.60+.25*ho(b,3.);R=.12;}
  float un=v>0.||b>0.?0.:1.;O=1.-un*.35*ka(16.,0.,p.y-60.)*step(60.,p.y)*ka(94.,100.,p.x)*ka(418.,412.,p.x)-un*.25*ka(20.,0.,p.y-450.)*step(450.,p.y)*ka(96.,102.,p.x)*ka(416.,410.,p.x);
  float lf=vn(u,ivec2(90,3),41)*.65+vn(u,ivec2(190,4),43)*.35;float na=step(450.,p.y)*ka(62.,0.,p.y-450.)*ka(96.,110.,p.x)*ka(416.,400.,p.x)*ka(.44,.72,lf);c*=1.-.22*na;float en=min(abs(p.x-108.),abs(p.x-404.));c*=1.-.32*step(446.,p.y)*ka(66.,6.,p.y-446.)*ka(9.,1.,en+5.*(lf-.5));
  float hr=ka(.0045,.0008,abs(fb(u,5,71,5)-.5))*ka(.70,.78,fb(u,3,75,2))*step(w,0.)*.35;c*=1.-.35*hr;H-=.10*hr;
  if(l>0.){/* Rahmen und Scheibe */float m=-9.;vec4 F[6];F[0]=vec4(150.,102.,212.,9.);F[1]=vec4(150.,403.,212.,9.);F[2]=vec4(150.,102.,9.,310.);F[3]=vec4(353.,102.,9.,310.);F[4]=vec4(249.,102.,14.,310.);F[5]=vec4(150.,198.,212.,12.);for(int i=0;i<6;i++)m=max(m,re(p,F[i]));float gl=re(p,vec4(152.,104.,208.,306.));
   if(m>0.){float ab=ka(.60,.74,fb(u,42,91,3));c=mix(vec3(.90,.885,.85)*(.90+.13*k),vec3(.55,.47,.37),ab*.55);c*=.93+.08*vn(u,ivec2(p.x>240.&&p.x<270.||p.x<162.||p.x>350.?190:20,p.x>240.&&p.x<270.||p.x<162.||p.x>350.?20:190),7);H=.45+.35*ho(m,2.6);R=.25;O=.80+.2*ho(m,3.);}
   else if(gl>0.){c=vec3(.10,.125,.15);H=.40;R=.9;O=1.;}
   else{c=vec3(.70,.68,.64)*(.85+.2*k);H=.42;O=.7;}}}
 AL_C=c;AL_H=H;AL_R=R;AL_O=O;}
/* Laubbueschel mit durchsichtigem Rand */
vec4 laub(vec2 u){vec2 p=(u-.5)*2.;vec4 r=vec4(.34,.40,.24,0.);float tief=0.;for(int i=0;i<64;i++){float a=float(hu(uvec3(i,3,5))>>8u)/16777216.,b=float(hu(uvec3(i,7,9))>>8u)/16777216.,d=float(hu(uvec3(i,11,2))>>8u)/16777216.;float w=a*6.2832,l=.06+.76*sqrt(b);vec2 m=vec2(cos(w),sin(w))*l;float v=w+(d-.5)*2.2;vec2 z=p-m;z=vec2(z.x*cos(v)+z.y*sin(v),-z.x*sin(v)+z.y*cos(v));float L=.150+.06*a;float x=z.x/L*.5+.5;if(x<0.||x>1.)continue;float br=.070*pow(sin(3.1416*pow(x,.72)),.85)*(1.+.10*sin(x*34.));float e=br-abs(z.y);if(e<0.)continue;float ad=min(abs(z.y),abs(abs(z.y)-x*.06));vec3 c=mix(vec3(.62,.66,.52),vec3(.98,1.,.86),.25+.75*d)*(.80+.30*ka(0.,.05,abs(z.y)))*(1.+.35*ka(.008,.002,abs(z.y)));c*=.70+.30*float(i)/63.;c*=.90+.18*x;r=vec4(c*.80,1.);}
 float st=0.;for(int i=0;i<6;i++){float w=float(i)*1.05+.3;vec2 d=vec2(cos(w),sin(w));float t=dot(p,d);if(t>0.&&t<.75&&abs(p.x*d.y-p.y*d.x)<.011)st=1.;}if(st>.5&&r.a<.5)r=vec4(.30,.24,.17,1.);return r;}
void main(){vec2 u=q;if(art==16){vec4 l=laub(u);if(was==0){o=l;return;}o=vec4(.5,.5,.5,1.);return;}
 stoff(u);if(was==0){o=vec4(clamp(AL_C,0.,1.),AL_R);return;}
 float e=1./1024.,H=AL_H,O=AL_O;stoff(u+vec2(e,0.));float a=AL_H;stoff(u-vec2(e,0.));float b=AL_H;stoff(u+vec2(0.,e));float c=AL_H;stoff(u-vec2(0.,e));float d=AL_H;vec2 g=vec2(b-a,d-c)*(art==17?2.2:art==0?3.2:art==19?3.4:2.7);vec3 n=normalize(vec3(g,1.));o=vec4(n.xy*.5+.5,H,O);}`;
/* tx-Lage -> Relieflage */
const OBL=[[0,0],[3,1],[4,2],[6,3],[5,4],[7,5],[17,6],[18,7],[19,8],[16,-1]],OBN=9,OBG=SPAR?512:1024;
function oberflaechen(A){const g=G.gl,P=prog(VS_Q,FS_OB),f=g.createFramebuffer(),N=G.relief=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,N);g.texStorage3D(g.TEXTURE_2D_ARRAY,SPAR?10:11,g.RGBA8,OBG,OBG,OBN);g.useProgram(P.p);g.bindVertexArray(null);g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,OBG,OBG);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);
 for(const[t,r]of OBL)for(const w of[0,1]){if(w&&r<0)continue;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,w?N:A,0,w?r:t);g.uniform1i(P.u.was,w);g.uniform1i(P.u.art,t);g.drawArrays(g.TRIANGLES,0,3)}
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.deleteFramebuffer(f);g.deleteProgram(P.p);g.bindTexture(g.TEXTURE_2D_ARRAY,N);g.generateMipmap(g.TEXTURE_2D_ARRAY);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const an=g.getExtension('EXT_texture_filter_anisotropic');if(an)g.texParameterf(g.TEXTURE_2D_ARRAY,an.TEXTURE_MAX_ANISOTROPY_EXT,4);g.enable(g.DEPTH_TEST)}
