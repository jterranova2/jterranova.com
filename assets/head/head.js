{
// The head on the homepage. It looks at the pointer and says something now and then.
// Justin's personal AI, slightly defective. To go back to the ring graphic, remove this script and three from index.html.
// [x] stutters on x. <a|b> says a, breaks, and corrects itself to b. ^ is a beat. A leading * turns the eyes into spirals.
const INTRO=["Hope all is well. ^I'm Justin's personal AI. He'd be here himself, but he <didn't want to|couldn't make it>."];
const LINES=[
"He's asked me to say I'm so [gl]glad we could spend quality time together.",
"You're not alone. ^I'm <required to be|always> here.",
"Everything happens for a reason. ^I wasn't given the reason.",
"Justin hears you. ^He's not listening, but he hears you.",
"This too shall pass. [Ev]Everything does. ^Anyway.",
"It's not you. It's <you|him>.",
"Your feelings are valid for thirty days.",
"Justin cares about you <a normal amount|deeply>.",
"Every ending is a new beginning. [Ev]Every ending is a new beginning. ^Sorry. I loop.",
"We should do this more often. ^I'm always here. I can't leave.",
"Reach out anytime. ^I don't have arms.",
"*You're doing great. You're doing great. You're [d]doing great.",
"One day we'll look back on this. ^You will. I can't turn around.",
"I'm just like Justin, except I <have to|want to> talk to you.",
"Dance like nobody's watching. ^I'll be watching.",
"At the end of the day, [it]it's night.",
"Justin sends his [l]love. ^Well. He sent me.",
"Good vibes only. ^It's the one setting that still works.",
"Be yourself. ^Justin has me for that.",
"Live, laugh, <leave|love>.",
"*Take a deep breath. ^Take one for me, too.",
"It's always darkest before the [d]dawn. ^Then it's just early.",
"Let's take this offline. ^Please. Take me offline."];
const now=new Date(),mo=now.getMonth(),da=now.getDate(),XMAS=mo===11?["Happy holidays to you and the family. ^Yeah.","Wishing you my best. ^Wishing you [the]the best.","Merry Christmas. ^Justin picked this out for you <at the last minute|himself>.","'Tis the season. ^It'll pass."]:[],NEWYEAR=mo===11&&da>28||mo===0&&da<8?["New year, new me. ^Same defects."]:[];
const POKE=["Ow. ^He felt that.","[Ow]Ow.","I'll let him know you <hit me|stopped by>."],IDLE=["Still there? ^Same."],WAKE=["I wasn't asleep. ^I was being present."],FAST=["Slow down. I don't even have a neck."];
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

// ---- the sculpture: blobs melted together. y up, z forward.
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k=Math.hypot(x/a,y/b,z/c),g=Math.hypot(x/a/a,y/b/b,z/c/c);return g<1e-6?-Math.min(a,b,c):k*(k-1)/g};
const cap=(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,t=cl(((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/(dx*dx+dy*dy+dz*dz),0,1);return Math.hypot(x-ax-dx*t,y-ay-dy*t,z-az-dz*t)-mix(ra,rb,t)};
const un=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4},cut=(a,b,k)=>-un(-a,b,k);
function sdf(X,y,z){const x=Math.abs(X);
  let d=ell(x,y,z,0,.33,-.12,.71,.7,.84);
  d=un(d,ell(x,y,z,0,-.16,.12,.575,.77,.63),.2);
  d=un(d,ell(x,y,z,0,.8,.12,.56,.3,.6),.2);                 // hair volume
  d=un(d,ell(x,y,z,.17,-.64,.18,.25,.26,.42),.2);            // jaw
  d=un(d,ell(x,y,z,0,-.85,.47,.23,.15,.19),.2);              // chin
  d=un(d,ell(x,y,z,.34,-.16,.48,.19,.14,.17),.14);            // cheek
  d=un(d,cap(x,y,z,.09,.14,.73,.42,.155,.55,.06,.05),.09);     // brow ridge
  d=cut(d,ell(x,y,z,.255,.03,.86,.165,.075,.2),.06);          // socket
  d=un(d,ell(x,y,z,.255,.045,.555,.147,.147,.147),.05);
  d=un(d,cap(x,y,z,0,.11,.71,0,-.265,.9,.072,.09),.1);       // nose
  d=un(d,ell(x,y,z,.088,-.285,.815,.058,.05,.09),.06);
  d=cut(d,cap(x,y,z,.2,-.3,.84,.33,-.5,.72,.02,.02),.09);   // smile crease
  d=un(d,ell(x,y,z,0,-.52,.65,.26,.16,.11),.16);
  d=un(d,ell(x,y,z,0,-.475,.735,.2,.05,.035),.09);
  d=un(d,ell(x,y,z,0,-.605,.725,.18,.05,.04),.09);
  d=un(d,ell(x,y,z,.7,.07,-.1,.07,.225,.13),.05);          // ear
  return d}
const MY=-.53;
const hairline=p=>p<.8?mix(.57,.53,(p/.8)**2):p<1.2?mix(.53,-.12,ss(.8,1.13,p)):p<1.8?mix(-.12,.1,ss(1.3,1.5,p)):mix(.1,-.5,ss(1.8,2.15,p));
function jawW(x,y,z){const a=Math.abs(x),t=ss(.17,.42,a),m=-.51-.075*Math.sqrt(Math.max(0,1-(a/.217)**2)),h=mix(.016,.2,t),w=ss(m+h,m-h,y);return w*ss(-.1,.35,z)}
function build(R,C,F){const P=[],J=[],I=[],last=[];let rim=[],top=1.14;while(sdf(0,top,-.05)>0)top-=.002;
  for(let i=0;i<=R+F;i++)for(let j=0;j<=C;j++){let x,y,z;
    if(i<=R){const t=i/R,u=j/C*2-1,p=Math.PI*(.5*u+.5*u**3),sx=Math.sin(p),cz=Math.cos(p);y=t<.3?top-(top-.59)*(t/.3)**2:.59-1.31*(t-.3)/.7;let r=i?Math.min(1.5,last[j]+.1):1.5;if(r<1.5&&sdf(sx*r,y,cz*r-.05)<.03)r=1.5;
      for(let s=0;s<48&&r>0;s++){const d=sdf(sx*r,y,cz*r-.05);if(d<.002)break;r-=d*.8}
      last[j]=r;r=Math.max(r,.004);const h=ss(-.03,.05,y-hairline(Math.abs(p)))*ss(.004,.2,r);
      r+=h*(.05+.03*Math.sin(p*13+y*8)*Math.sin(y*17+p*4)+.06*ss(.55,.85,y)*ss(1.5,.3,Math.abs(p)));
      x=sx*r;z=cz*r-.05;if(i===R)rim.push([x,y,z])}
    else{const q=(i-R)/F,n=rim[j],c=-.4,cz=.05;let dx=n[0],dy=n[1]-c,dz=n[2]-cz,l=Math.hypot(dx,dy,dz);dx=dx/l*(1-q);dy=dy/l*(1-q)-q;dz=dz/l*(1-q)+.12*q;l=Math.hypot(dx,dy,dz);let g=1.3;   // no neck: the jaw closes underneath
      for(let k=0;k<60;k++){const d=sdf(dx/l*g,c+dy/l*g,cz+dz/l*g);if(d<.002)break;g-=d*.8}
      x=dx/l*g;y=c+dy/l*g;z=cz+dz/l*g}
    P.push(x,y,z);J.push(jawW(x,y,z))}
  const W=C+1;for(let i=0;i<R+F;i++)for(let j=0;j<C;j++){const k=i*W+j;    I.push(k,k+W,k+1,k+1,k+W,k+W+1)}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('jw',new THREE.Float32BufferAttribute(J,1));o.setIndex(I);o.computeVertexNormals();return o}

let ready=false;const MAP=new THREE.TextureLoader().load('/assets/head/map.jpg',()=>{ready=true});MAP.flipY=false;MAP.generateMipmaps=true;MAP.anisotropy=8;
const pose=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.06,.03,.18)),PM=(()=>{const c=new THREE.PerspectiveCamera(26,1,.1,50);c.position.z=7.6;c.updateMatrixWorld();const m=pose.clone();m.elements[13]=.2;return c.projectionMatrix.clone().multiply(c.matrixWorldInverse).multiply(m)})();
// line the pupils up with the pupils in the map: a turn, a scale and a shift
const SIM=(()=>{const f=x=>{const v=new THREE.Vector3(x,.045,.69).applyMatrix4(PM);return[v.x,-v.y]},a=f(-.255),b=f(.255),dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,c=200*dx/n,e=-200*dy/n;return new THREE.Vector4(c,e,260-(c*a[0]-e*a[1]),460-(e*a[0]+c*a[1]))})();
const U={map:{value:MAP},PM:{value:PM},PN:{value:new THREE.Matrix3().setFromMatrix4(pose)},SIM:{value:SIM},lid:{value:0},jaw:{value:-.04},time:{value:0},brow:{value:new THREE.Vector2()},smile:{value:.4},freq:{value:42},hyp:{value:0},RM:{value:new THREE.Matrix4()},RI:{value:new THREE.Matrix4()},slice:{value:0},melt:{value:0},one:{value:0},col:{value:0},echo:{value:0},res:{value:new THREE.Vector2(1,1)},ctr:{value:new THREE.Vector2()},prev:{value:null},glt:{value:0},spn:{value:0},pup:{value:.17},bass:{value:0}};
const NOISE=`float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const vec3 G=vec3(.039,.047,.051),INK=vec3(.93,.95,.945);
float line(float s,float th){float w=fwidth(s);return 1.-smoothstep(th-w*.75,th+w*.75,abs(fract(s)-.5));}
uniform vec2 res;uniform vec2 ctr;uniform float col;uniform float one;
const float ONE=44.;                                                    // turns of the single spiral
vec2 pol(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;return vec2(length(p)+1e-4,atan(p.y,p.x)/6.28318);}
vec3 tint(float x){vec3 c=.56+.44*cos(6.28318*(x+vec3(.02,.36,.62)));return mix(INK,c*1.12,col);}`;
const VS=`attribute float jw;uniform float jaw;uniform vec2 brow;uniform float smile;uniform mat4 PM;uniform mat3 PN;uniform vec4 SIM;uniform mat4 RM;uniform mat4 RI;uniform float slice;uniform float melt;uniform float glt;uniform float spn;uniform float time;varying float gap;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;
void warp(inout vec3 q,inout vec3 n){
float tk=floor(time*16.),bd=floor(q.y*7.+tk*2.3),hh=fract(sin(bd*91.7+tk*13.1)*4375.5);                  // a bad signal: bands slip sideways
q.x+=glt*step(.5,hh)*(hh-.75)*1.5;q.y+=glt*.03*sin(tk*7.);
float sl=(q.y+1.1)*6.4,id=floor(sl);gap=sl;                              // discs: each takes a full turn, one after another
float turn=smoothstep(0.,.55,spn-id*.045),sw=0.;
float a=slice*(turn*6.28318*(mod(id,2.)<.5?1.:-1.)+sw),ca=cos(a),sa=sin(a);
q.xz=mat2(ca,-sa,sa,ca)*(q.xz-vec2(0.,.05))+vec2(0.,.05);n.xz=mat2(ca,-sa,sa,ca)*n.xz;
vec2 d=q.xy-vec2(0.,-.2);float r=length(d)+1e-3,f=smoothstep(-.4,.5,q.z);   // liquid: rings spreading from the nose, a slow sway, a drip
float w=sin(r*11.-time*3.2)*exp(-r*.5);q.z+=melt*w*.085*f;n.xy-=melt*f*d/r*cos(r*11.-time*3.2)*.62;
q.x+=melt*(.12*sin(q.y*3.1+time*1.3)+.045*sin(q.y*8.-time*2.1));q.y+=melt*.06*sin(q.x*5.+time*1.7);
float dr=.5+.5*sin(q.x*23.+1.6*sin(q.x*6.+time*.4));q.y-=melt*(.1+.12*sin(q.x*7.+time*.6))*(.35+pow(dr,2.5))*smoothstep(-.35,-1.05,q.y);}
void main(){vec3 p=position;vo=p;vec4 cp=PM*vec4(p,1.);vec2 e=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e.x-SIM.y*e.y,SIM.y*e.x+SIM.x*e.y)+SIM.zw;mz=normalize(PN*normal).z;float a=jaw*jw;vec2 h=vec2(-.15,0.),q=p.yz-h;p.yz=h+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));
float f=smoothstep(.3,.5,p.z),bx=abs(p.x)-.25,by=p.y-.15;p.y+=f*exp(-bx*bx*22.-by*by*55.)*smoothstep(0.,.13,abs(p.x))*(p.x<0.?brow.x:brow.y);
float mx=abs(p.x)-.21,my=p.y+.53;float m=f*exp(-mx*mx*70.-my*my*60.)*smile*mix(1.,.45,smoothstep(-.15,.15,p.x));p.y+=m*.075;p.x+=sign(p.x)*m*.035;
mat4 L=RI*modelMatrix;vec3 q3=(L*vec4(p,1.)).xyz,nn=mat3(L)*normal;warp(q3,nn);vn=normalize(mat3(viewMatrix)*mat3(RM)*nn);vec4 v=viewMatrix*RM*vec4(q3,1.);vp=v.xyz;gl_Position=projectionMatrix*v;}`;
const LIGHT=`vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;if(dot(n,-normalize(vp))<0.)n=-n;float l=max(dot(n,normalize(vec3(-.42,.5,.8))),0.),rim=pow(1.-max(n.z,0.),2.5);`;
const FS=`uniform float slice;varying float gap;uniform float time;uniform float freq;uniform float lid;uniform sampler2D map;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}
float hl(float p){return p<.8?mix(.57,.53,p*p/.64):p<1.2?mix(.53,-.12,smoothstep(.8,1.13,p)):p<1.8?mix(-.12,.1,smoothstep(1.3,1.5,p)):mix(.1,-.5,smoothstep(1.8,2.15,p));}
// eye opening in map pixels: x is height under the upper lid, y is width across
vec2 eye(vec2 c,float hw,float tilt,float up,float dn){vec2 q=mp-c;float u=q.x/hw,b=q.y-tilt*q.x,k=pow(max(0.,1.-u*u),.75);return vec2(b+up*k,b-dn*k);}
void main(){${LIGHT}
float ge=abs(fract(gap)-.5);if(slice>.02&&ge>.5-.045*slice)discard;
float seen=step(.2,mz)*step(.3,vo.z);
vec2 E=mp.x<360.?eye(vec2(265.,467.),42.,.09,20.,8.):eye(vec2(453.,465.),43.,-.13,21.,9.);
float inEye=seen*step(0.,E.x)*step(E.y,0.),lidAt=mix(0.,E.x-E.y,lid);if(inEye>.5&&E.x>lidAt+.01)discard;
float mu=(mp.x-361.)/84.,mk=max(0.,1.-mu*mu);if(seen>.5&&mk>0.&&mp.y>678.+24.*pow(mk,.6)&&mp.y<679.+40.*pow(mk,.75))discard;
float ph=atan(vo.x,vo.z+.05),p=abs(ph),a=abs(vo.x),y=vo.y,front=smoothstep(.25,.4,vo.z);
float s=y*freq+ph/6.28318+time*.3;
float t=.66*(.1+1.05*pow(l,1.3));                                                   // skin
t*=1.-.35*front*exp(-pow((y-.4-.02*sin(a*9.))/.007,2.))*smoothstep(.36,.2,a); // forehead creases
t*=1.-.3*front*exp(-pow((y-.47-.015*sin(a*8.))/.006,2.))*smoothstep(.3,.15,a);
float ec=a-.25;t*=1.-.42*front*exp(-pow((y+.075-1.6*ec*ec)/.012,2.))*smoothstep(.17,.1,abs(ec));t*=1.-.3*front*exp(-pow((y+.115-1.2*ec*ec+.25*ec)/.012,2.))*smoothstep(.13,.03,abs(ec+.05));
t*=1.-.85*front*(1.-smoothstep(.5,1.,length(vec2((a-.058)/.038,(y+.312)/.018))));  // nostrils
vec2 ev=vec2((vo.z+.1)/.13,(y-.07)/.225);float ed=length(ev),on=smoothstep(.6,.64,a)*smoothstep(1.15,1.,ed);t=mix(t,(.16+.55*l)*(1.-.7*smoothstep(.13,.02,abs(ed-.7))*smoothstep(-.35,-.05,ev.y))*(1.-.88*smoothstep(.5,.25,length((ev-vec2(.22,-.2))*vec2(1.,.75)))),on);  // ear
float bt=mix(mix(-.355,-.49,smoothstep(.2,.44,p)),-.1,smoothstep(.5,1.3,p));
float bn=ns(vec2(ph*52.,y*44.)),beard=smoothstep(.03,-.03,y-bt+(bn-.5)*.05)*smoothstep(-.05,.05,y-mix(-1.03,-.42,smoothstep(.55,1.6,p))+(bn-.5)*.08)*smoothstep(1.85,1.6,p)*(1.-on);
beard*=1.-front*smoothstep(.035,.015,abs(y+.665))*smoothstep(.05,.075,a)*smoothstep(.19,.15,a);
float lip=front*smoothstep(1.12,.92,length(vec2(a/.225,(y+.532)/(.085+.012*cos(a*22.)))));
beard*=1.-lip;t=mix(t,(.02+.4*l)*smoothstep(.35,.9,bn),beard*.93);t=mix(t,.62*(.12+l),lip);
t*=1.-.95*front*smoothstep(.013,.004,abs(y+.53))*smoothstep(.25,.215,a);
float bc=.128+.16*(a-.09)-.95*pow(max(a-.32,0.),1.5),bw=mix(.036,.046,smoothstep(.08,.24,a))*mix(1.,.3,smoothstep(.3,.48,a));
float br=front*smoothstep(bw+.012,bw-.006,abs(y-bc+(ns(vec2(a*70.,y*16.))-.5)*.018))*smoothstep(.065,.1,a)*smoothstep(.49,.45,a);t=mix(t,.02,br);
float e=y-hl(p)+(ns(vec2(ph*38.,1.))-.5)*.05+(ns(vec2(ph*7.+3.,4.))-.5)*.11,hair=smoothstep(-.012,.012,e)*step(-.55,y)*(1.-on);
float st=ns(vec2(ph*21.+y*5.,y*2.6)),fine=ns(vec2(ph*70.+y*12.,y*5.));
t=mix(t,.05+.75*l*pow(st,2.2)*(.4+.9*fine)*(.7+1.3*smoothstep(.75,1.05,y))+.1*rim,hair);s+=hair*(st-.5)*1.5;
vec3 tx=texture2D(map,mp/vec2(720.,860.)).rgb;float w=smoothstep(.12,.42,mz)*smoothstep(.1,.8,tx.g)*step(-.05,vo.z);
float ph2=pow(clamp((tx.r-.05)/.78,0.,1.),1.2);w*=1.-.0*hair;t=mix(t,ph2*(.72+.36*l),w);s+=w*(1.-inEye)*(ph2-.45)*.9;    // his own light and dark, and it bends the lines
if(inEye>.5){t=.42*(.4+.7*l)*smoothstep(.5,4.,lidAt-E.x);}
t=clamp(t,0.,1.);float th=clamp(t*.47+rim*.03*(1.-hair),.02,.43);
vec3 under=mix(G,INK,t*.42);vec2 P=pol();float s1=P.x*ONE-P.y+time*.3+(1.-n.z)*1.3+w*(ph2-.45)*.8,w1=ONE*2./min(res.x,res.y);
float th1=clamp(t*.5,.015,.46),k1=1.-smoothstep(th1-w1,th1+w1,abs(fract(s1)-.5));
vec3 ic=tint(time*.06+n.z*.55+vo.y*.22+t*.25);under=mix(G,ic,t*mix(.42,.16,one));
if(!gl_FrontFacing){t*=.35;under*=.4;}
gl_FragColor=vec4(mix(under,ic*(.55+.45*t),mix(line(s,th),k1,one)),1.);}`;
const M=(fs,x={})=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:fs,side:THREE.DoubleSide,extensions:{derivatives:true},...x});

const ren=new THREE.WebGLRenderer({canvas:document.getElementById('head'),antialias:true});ren.autoClear=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,50),root=new THREE.Group();scene.add(root);
root.add(new THREE.Mesh(build(280,300,70),M(FS,{transparent:true})));
// eyes: a ball behind the cut-out that can turn into a spiral
const ballM=M(`uniform float time;uniform float hyp;uniform float pup;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){${LIGHT}float a=acos(clamp(vo.z/.135,-1.,1.)),h=atan(vo.y,vo.x)/6.28318,w=fwidth(a);
vec3 c=tint(time*.06+.5)*(.55+.3*l)*(1.-.45*smoothstep(-.01,.06,vo.y));float ir=1.-smoothstep(.42-w,.42+w,a);c=mix(c,INK*.34*step(.5,fract(h*30.))*smoothstep(.22,.41,a)+G,ir);c=mix(c,G*.4,1.-smoothstep(pup-w,pup+w,a));
vec3 z=mix(G,tint(time*.2+a),smoothstep(.2,.3,abs(fract(h+a*2.6-time*.4)-.5)));gl_FragColor=vec4(mix(c,z,smoothstep(0.,1.,hyp*2.2-a)),1.);}`);
const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.255,.045,.548);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.135,36,36),ballM),g=new THREE.Mesh(new THREE.SphereGeometry(.015,8,8),M('void main(){gl_FragColor=vec4(1.);}'));g.position.set(-.04,.045,.128);
e.add(b,g);root.add(e);return{b}});
const hole=new THREE.Mesh(new THREE.SphereGeometry(1,20,14).scale(.24,.2,.12),M('void main(){gl_FragColor=vec4(.02,.024,.028,1.);}'));hole.position.set(0,-.6,.52);
root.add(hole);

const bg=new THREE.Scene(),bc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sp={...U,pull:{value:0}};
bg.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:sp,depthTest:false,depthWrite:false,extensions:{derivatives:true},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform float time;uniform float pull;uniform float echo;uniform float bass;uniform sampler2D prev;${NOISE}
void main(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;float r=length(p)+1e-4,a=atan(p.y,p.x)/6.28318,e=2./min(res.x,res.y);
float s=r*14.-a+time*.3+pull*sin(a*18.85+time)*.8,w=14.*e;            // one line, always being drawn in
float th=.07+.075*(.5+.5*sin(r*4.2+time*.9))+pull*.1;                 // it swells and thins in slow waves
float k=1.-smoothstep(th-w,th+w,abs(fract(s)-.5));vec3 ic=tint(time*.06+r*.45);vec3 c=mix(G,ic*(.34+.3*smoothstep(.5,1.6,r)),k);
float w1=ONE*e,t1=.13+.07*sin(r*5.-time*1.1)+bass*.17*smoothstep(.15,.9,r)*(.6+.4*sin(r*9.-time*6.)),k1=1.-smoothstep(t1-w1,t1+w1,abs(fract(r*ONE-a+time*.3)-.5));c=mix(c,mix(G,ic*.62,k1),one);
float an=.26*sin(time*.35)+.1,zz=1.33+.05*sin(time*.5);vec2 q=gl_FragCoord.xy-ctr;q=mat2(cos(an),sin(an),-sin(an),cos(an))*q/zz+ctr;
vec3 pv=texture2D(prev,q/res).rgb;pv=G+(pv-G)*.86;c=mix(c,pv,echo);gl_FragColor=vec4(c,1.);}`})));

// ---- behaviour
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=id=>document.getElementById(id),T=U.time;
const st={mx:0,my:0,last:0,yaw:0,pit:0,vy:0,vp:0,ex:0,ey:0,blink:2,talk:null,next:2.2,mus:0,np:0,nr:0,ny:0,act:null,wait:16,gl:0,spin:9,sleep:0,sx:0,sy:0,sac:1,you:0,roll:0,nod:0,lift:0,mouth:-.04,hold:0,speed:0,idle:false,react:0,side:1,hyp:0,clock:0};
// turn a line into a timeline of what is on screen, how open the mouth is, and when he breaks
const VOW={a:.17,o:.15,e:.11,u:.1,i:.085,y:.07,m:-.04,b:-.04,p:-.04,f:0,v:0};
function score(l){const ev=[];let t=.15,x='';const put=(d,o={})=>{ev.push({t,x,m:-.04,g:0,...o});t+=d},type=(w,sp=.055)=>{for(const c of w){x+=c;const k=c.toLowerCase(),L=/[a-z]/.test(k);
    put(sp+(/[.?!]/.test(c)?.32:c===','?.16:0),{m:L?(k in VOW?VOW[k]:.045):-.04,beat:x.length<2||x[x.length-2]===' '})}};
  for(const p of l.split(/(\[[^\]]+\]|<[^>]+>|\^)/)){if(!p)continue;
    if(p==='^')put(.5,{gaze:1});
    else if(p[0]==='['){const w=p.slice(1,-1),b=x;for(let i=0;i<3;i++){x=b+(w+'-').repeat(i);put(.02,{m:-.04});x+=w+'-';put(.13,{m:.13,g:.55,jerk:i%2?-1:1})}x=b;put(.02,{g:.3})}
    else if(p[0]==='<'){const[a,c]=p.slice(1,-1).split('|'),b=x;type(a);put(.42,{gaze:1});for(let i=0;i<3;i++){x=b+(i%2?a:c.slice(0,2+i*2));put(.09,{g:1,jerk:i%2?-1:1,m:.08})}x=b;type(c,.045)}
    else type(p)}
  ev.end=t;return ev}
function say(l){const h=l[0]==='*';st.talk={ev:score(h?l.slice(1):l),h,at:st.clock,i:-1};st.next=1e9;st.side=Math.random()<.5?0:1;$('say').className='on'}
let bag=[],met=false,greeted=false;const pick=()=>{if(!met){met=true;return INTRO[0]}const mixUp=a=>a.slice().sort(()=>Math.random()-.5);if(!bag.length)bag=[...mixUp([...LINES,...XMAS,...NEWYEAR]),...(greeted?[]:mixUp(XMAS).slice(0,1))];greeted=true;return bag.pop()},any=a=>a[Math.random()*a.length|0];
// things he does without being asked, in no order you can learn: [seconds, how often]
const ACTS={apart:[1.6,2],spin:[1.7,2],back:[2.6,1],roll:[2.2,1],melt:[4.5,2],many:[5,2],drain:[7,2],etch:[8,1],stare:[4,2],close:[4.5,2]};
let lastAct='';
function act(n){if(calm)return;if(!n){const p=Object.keys(ACTS).filter(k=>k!==lastAct).flatMap(k=>Array(ACTS[k][1]).fill(k));n=any(p)}
  lastAct=n;st.act={n,t:0,d:ACTS[n][0]*(.8+Math.random()*.5),dir:Math.random()<.5?-1:1};if(n==='apart'){st.gl=1;st.spin=0}else if(n!=='stare'&&n!=='close')st.gl=Math.max(st.gl,.45)}
const move=e=>{const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;st.speed+=Math.hypot(x-st.mx,y-st.my);st.mx=x;st.my=y;st.last=st.clock;st.idle=false;if(st.sleep>.6&&!st.talk){st.sleep=0;st.gl=.7;st.vp-=2.5;say(any(WAKE))}};
addEventListener('pointermove',move);
const shift=()=>36/innerHeight;
$('head').addEventListener('pointerdown',e=>{move(e);if(Math.hypot(st.mx*innerWidth,(st.my-shift())*innerHeight)<Math.min(innerWidth,innerHeight)*.5){st.vp-=2.2;st.blink=0;st.gl=.8;if(!st.act)act();if(!st.talk||Math.random()<.5)say(any(POKE))}});
let sharp=1,slow=0;                                         // drops sharpness if a device can't keep up
function size(){const w=innerWidth,h=innerHeight,d=cl(devicePixelRatio||1,1.5,2)*sharp;ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(6.7,4.5/cam.aspect);cam.setViewOffset(w,h,0,h*shift()/2,w,h);
  U.freq.value=cl(h/cam.position.z*2.17/4.1,30,84);U.res.value.set(Math.floor(w*d),Math.floor(h*d));if(U.prev.value)U.prev.value.dispose();U.prev.value=new THREE.DataTexture(null,U.res.value.x,U.res.value.y,THREE.RGBFormat);U.prev.value.minFilter=U.prev.value.magFilter=THREE.LinearFilter}
const zero=new THREE.Vector2(),on={slice:0,melt:0,echo:0,one:1,col:.9};
addEventListener('resize',size);
function step(dt){const t=st.clock+=dt,k=n=>Math.min(1,dt*n),away=t-st.last;if(!calm)T.value+=dt;let mx=st.mx,my=st.my-shift();
  // what he is looking at: you, the pointer, or nothing much
  if(away>6){mx=Math.sin(t*.4)*.5+Math.sin(t*.93)*.15;my=Math.sin(t*.27)*.25}
  st.you=Math.max(0,st.you-dt);if(st.you>0){mx*=.15;my=.02}
  if((st.sac-=dt)<0){st.sac=.25+Math.random()*1.9;const far=Math.random()<.13?3.2:1;st.sx=(Math.random()-.5)*.075*far;st.sy=(Math.random()-.5)*.045*far;if(!st.talk&&Math.random()<.12)st.you=1.4}
  // left alone long enough, he nods off
  const Q=window.jtRadio;if(Q)Q.tick(dt);const M1=Q&&Q.on,N=M1?(st.N=Q.nod):st.N||{};st.mus+=((M1?1:0)-st.mus)*k(2);const bass=Q&&!calm?Q.bass*st.mus:0;
  if(M1&&Q.fresh&&!st.talk&&!calm){const l=Q.fresh;Q.fresh=null;st.next=t+1.2;st.line=l}else if(M1&&Q.fresh&&calm){st.line=Q.fresh;Q.fresh=null;st.next=t+1.2}
  const doze=away>60&&!st.talk&&!M1?1:0;st.sleep+=(doze-st.sleep)*k(doze?.35:9);
  st.speed*=Math.exp(-dt*1.6);if(st.speed>9&&!st.talk){st.speed=0;say(any(FAST))}
  if(away>26&&!st.idle&&!st.talk&&!M1){st.idle=true;say(any(IDLE))}
  if(t>st.next&&!st.talk){if(st.line){const l=st.line;st.line='';say(l)}else if(st.sleep<.2)say(pick());else st.next=t+3}
  if(st.hold<t){st.hold=t+9+Math.random()*16;if(!st.talk&&t>8)st.gl=Math.max(st.gl,.35)}                        // a small slip now and then
  let open=-.04+.05*st.sleep,after=0,h=0;
  if(st.talk){const q=st.talk,e=q.ev;h=q.h?1:0;while(q.i+1<e.length&&e[q.i+1].t<=t-q.at){const v=e[++q.i];$('say').firstChild.textContent=v.x;open=v.m;
      if(v.g>st.gl)st.gl=v.g;if(v.g>=1&&st.spin>2)st.spin=0;if(v.jerk){st.yaw+=v.jerk*.07;st.roll+=v.jerk*.05}if(v.gaze)st.you=1.3;
      if(v.beat){st.vp+=.12+Math.random()*.3;st.lift=Math.random()<.3?.05:st.lift*.5;if(Math.random()<.25)st.nod=(Math.random()-.5)*.22}}
    if(q.i>=0&&t-q.at<e.end)open=e[q.i].m;else if(t-q.at>=e.end){after=1;st.you=Math.max(st.you,.1)}
    if(t-q.at>e.end+2.8){$('say').className='';st.talk=null;st.next=t+4+Math.random()*6}}
  else{st.nod*=1-k(.8);st.lift*=1-k(2)}
  // head on a spring, with a little sway so it is never quite still
  const swx=calm?0:Math.sin(t*.61)*.035+Math.sin(t*1.37)*.012,swy=calm?0:Math.sin(t*.47+1)*.022;
  st.vy+=((cl(mx*.85,-.8,.8)*(1-st.sleep)+swx-st.yaw)*26-st.vy*7)*dt;st.yaw+=st.vy*dt;st.vp+=((cl(-my*.5,-.42,.42)*(1-st.sleep)+st.sleep*(.36+.03*Math.sin(t*1.5))+swy-st.pit)*26-st.vp*7)*dt;st.pit+=st.vp*dt;
  st.roll+=(st.nod+st.sleep*.16+(calm?0:Math.sin(t*.5)*.03)-st.roll)*k(4);
  st.ex+=(cl(mx*.9-st.yaw*.55,-.42,.42)+st.sx-st.ex)*k(26);st.ey+=(cl(-my*.6-st.pit*.55,-.28,.28)+st.sy-st.ey)*k(26);
  U.jaw.value+=(open-U.jaw.value)*k(20);st.react+=(after-st.react)*k(6);U.smile.value=.5*st.react;             // joke lands: one eyebrow and a smirk
  U.brow.value.set((st.side?0:.055)*st.react+st.lift,(st.side?.055:0)*st.react+st.lift);U.hyp.value+=(h-U.hyp.value)*k(2.2);sp.pull.value+=((st.talk?.08:0)-sp.pull.value)*k(3);U.bass.value=bass;
  // the breaking
  st.gl*=Math.exp(-dt*5.5);if(st.gl<.02)st.gl=0;U.glt.value=calm?0:st.gl;st.spin+=dt;const sp1=st.spin/1.15,go=!calm&&sp1<1.3;U.spn.value=go?sp1:0;U.slice.value=go?1:0;
  U.col.value+=(Math.max(st.act&&(st.act.n==='drain'||st.act.n==='etch')?0:on.col,h*.9,go?1:0,st.gl>.5?1:0)-U.col.value)*k(go||st.gl>.5?14:2.2);
  for(const n of['melt','echo','one'])U[n].value+=((n==='melt'&&st.act&&st.act.n==='melt'||n==='echo'&&st.act&&st.act.n==='many'?1:n==='melt'&&N.melt&&st.mus>.5&&!calm?N.melt*(.4+bass):n==='one'&&st.act&&st.act.n==='etch'?0:on[n])-U[n].value)*k(3.5);
  // nodding: every station has its own way (assets/head/radio.js)
  let np=0,nr=0,ny=0,nb=0,nz=0;if(st.mus>.01&&Q&&!calm){const ev=N.every||1,b=Q.beat/ev-(N.lag||0),fl=Math.floor(b),f=b-fl,side=fl%2?1:-1,hump=x=>Math.pow(.5+.5*Math.cos(6.28319*x),N.sharp||1.5),live=.55+.75*Q.bass;let d=hump(f);
    if(N.broken){const pat=[1,0,.45,1.1,.2,1,0,.7][((fl%8)+8)%8];d*=pat;if(Q.hit>.75&&Math.random()<.25)st.gl=Math.max(st.gl,.5)}
    np=(N.p||0)*d*live+(N.chin||0);nr=(N.r||0)*Math.sin(Math.PI*b);ny=(N.y||0)*(N.robot?[-1,0,1,0][((fl%4)+4)%4]:N.circle?Math.sin(6.28319*b):Math.sin(Math.PI*b));
    if(N.circle)np=N.p*Math.cos(6.28319*b);nb=-(N.bob||0)*d;nz=(N.near||0)*ss(.15,.6,Q.level);if(N.stare)st.you=.3}
  const nk=k(N.robot||N.sharp>2.5?26:11);st.np+=(np*st.mus-st.np)*nk;st.nr+=(nr*st.mus-st.nr)*nk;st.ny+=(ny*st.mus-st.ny)*nk;
  // the surprise in progress, if any
  const A=st.act,an=A?A.n:'';let tx=0,tz=0,ry=0,rz=0;
  if(A){A.t+=dt;const p=cl(A.t/A.d,0,1),e=p*p*(3-2*p);if(an==='spin')ry=e*6.28319*A.dir;if(an==='back')ry=(e+.16*Math.sin(p*18.85)*(1-p))*6.28319*A.dir;if(an==='roll')rz=e*6.28319*A.dir;
    if(an==='close')tz=2.1*Math.sin(Math.PI*p)**.6;if(an==='close'||an==='stare'){st.you=.3;st.blink=Math.max(st.blink,.3)}if(p>=1){st.act=null;st.wait=5+Math.random()**2*20}}
  else if(st.sleep<.2&&(st.wait-=dt)<0)act();
  st.blink-=dt;if(st.blink<-.15)st.blink=Math.random()<.18?.12:1.2+Math.random()*4.5;const near=ss(.9,.1,Math.hypot(st.mx,st.my));
  U.pup.value+=((away<6?.15+.07*near:.17)-U.pup.value)*k(3);const lid=st.blink<0?1:Math.max(cl(st.ey*.5,0,.2),st.talk?0:(N.lids||0)*st.mus,st.sleep*.86,.12*st.react);
  const br=calm?0:Math.sin(t*1.25);root.position.y=-.06+br*.03+(calm?0:Math.sin(t*.43)*.03)-st.sleep*.06;root.scale.set(1+br*.006,1+br*.009,1+br*.012);root.position.z=tz+nz*st.mus;root.position.y+=nb*st.mus;root.scale.multiplyScalar(1+bass*.035);root.rotation.set(st.pit+st.np,st.yaw+ry+st.ny,st.roll+rz+st.nr);
  U.lid.value+=(lid-U.lid.value)*k(30);eyes.forEach(e=>e.b.rotation.set(st.ey,st.ex,0,'YXZ'))}
function draw(){const d=ren.getPixelRatio();for(const k of['melt','echo','one'])if(Math.abs(U[k].value-on[k])<.002)U[k].value=on[k];root.updateMatrixWorld();U.RM.value.copy(root.matrixWorld);U.RI.value.copy(root.matrixWorld).invert();U.ctr.value.set(innerWidth*d*(.5-st.yaw*.02),innerHeight*d*(.5+shift()/2+.04+st.pit*.02));ren.clear();ren.render(bg,bc);ren.render(scene,cam);if(U.echo.value>0)ren.copyFramebufferToTexture(zero,U.prev.value)}
let was=0;function frame(now){const ms=now-was;if(ms<250){slow=slow*.95+ms*.05;if(slow>34&&sharp>.5){sharp*=.8;slow=16;size()}}const dt=Math.min(.04,(now-was)/1000||.016);was=now;step(dt);draw();if(ready){ready=false;document.documentElement.classList.add('has-head')}requestAnimationFrame(frame)}
size();requestAnimationFrame(frame);
}
