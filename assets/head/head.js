{
// The head on the homepage. It looks at the pointer and says something now and then.
// To go back to the ring graphic, remove this script and three from index.html. '*' marks the ones that turn the eyes into spirals.
const LINES=["You came back.","*Don't look at the spiral. Fine. Look at the spiral.","I've been told I have his nose.","This page has no buttons. You're welcome.","*You are getting slightly sleepy.","He's not here. I am.","I used to be a circle.","Closer. Not that close.","Do I look like a homepage to you?","I'm all one line. Don't pull it.","*When I count to three, you'll forget why you came here. Three.","I can see your cursor. It's fine. It's a nice cursor."];
const POKE=["Ow.","That's my face.","People don't usually do that."],IDLE=["Hello?","*Did I do it? Are you hypnotized?","Blink if you can hear me."],FAST=["Slow down. I don't even have a neck."];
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
const U={map:{value:MAP},PM:{value:PM},PN:{value:new THREE.Matrix3().setFromMatrix4(pose)},SIM:{value:SIM},lid:{value:0},jaw:{value:-.04},time:{value:0},brow:{value:new THREE.Vector2()},smile:{value:.4},freq:{value:42},hyp:{value:0}};
const NOISE=`float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const vec3 G=vec3(.039,.047,.051),INK=vec3(.93,.95,.945);
float line(float s,float th){float w=fwidth(s);return 1.-smoothstep(th-w*.75,th+w*.75,abs(fract(s)-.5));}`;
const VS=`attribute float jw;uniform float jaw;uniform vec2 brow;uniform float smile;uniform mat4 PM;uniform mat3 PN;uniform vec4 SIM;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;
void main(){vec3 p=position;vo=p;vec4 cp=PM*vec4(p,1.);vec2 e=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e.x-SIM.y*e.y,SIM.y*e.x+SIM.x*e.y)+SIM.zw;mz=normalize(PN*normal).z;float a=jaw*jw;vec2 h=vec2(-.15,0.),q=p.yz-h;p.yz=h+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));
float f=smoothstep(.3,.5,p.z),bx=abs(p.x)-.25,by=p.y-.15;p.y+=f*exp(-bx*bx*22.-by*by*55.)*smoothstep(0.,.13,abs(p.x))*(p.x<0.?brow.x:brow.y);
float mx=abs(p.x)-.21,my=p.y+.53;float m=f*exp(-mx*mx*70.-my*my*60.)*smile*mix(1.,.45,smoothstep(-.15,.15,p.x));p.y+=m*.075;p.x+=sign(p.x)*m*.035;
vn=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(p,1.);vp=v.xyz;gl_Position=projectionMatrix*v;}`;
const LIGHT=`vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;if(dot(n,-normalize(vp))<0.)n=-n;float l=max(dot(n,normalize(vec3(-.42,.5,.8))),0.),rim=pow(1.-max(n.z,0.),2.5);`;
const FS=`uniform float time;uniform float freq;uniform float lid;uniform sampler2D map;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}
float hl(float p){return p<.8?mix(.57,.53,p*p/.64):p<1.2?mix(.53,-.12,smoothstep(.8,1.13,p)):p<1.8?mix(-.12,.1,smoothstep(1.3,1.5,p)):mix(.1,-.5,smoothstep(1.8,2.15,p));}
// eye opening in map pixels: x is height under the upper lid, y is width across
vec2 eye(vec2 c,float hw,float tilt,float up,float dn){vec2 q=mp-c;float u=q.x/hw,b=q.y-tilt*q.x,k=pow(max(0.,1.-u*u),.75);return vec2(b+up*k,b-dn*k);}
void main(){${LIGHT}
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
vec3 under=mix(G,INK,t*.42);gl_FragColor=vec4(mix(under,INK*(.55+.45*t),line(s,th)),1.);}`;
const M=(fs,x={})=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:fs,side:THREE.DoubleSide,extensions:{derivatives:true},...x});

const ren=new THREE.WebGLRenderer({canvas:document.getElementById('head'),antialias:true});ren.autoClear=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,50),root=new THREE.Group();scene.add(root);
root.add(new THREE.Mesh(build(280,300,70),M(FS,{transparent:true})));
// eyes: a ball behind the cut-out that can turn into a spiral
const ballM=M(`uniform float time;uniform float hyp;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){${LIGHT}float a=acos(clamp(vo.z/.135,-1.,1.)),h=atan(vo.y,vo.x)/6.28318,w=fwidth(a);
vec3 c=INK*(.55+.3*l)*(1.-.45*smoothstep(-.01,.06,vo.y));float ir=1.-smoothstep(.42-w,.42+w,a);c=mix(c,INK*.34*step(.5,fract(h*30.))*smoothstep(.22,.41,a)+G,ir);c=mix(c,G*.4,1.-smoothstep(.17-w,.17+w,a));
vec3 z=mix(G,INK,smoothstep(.2,.3,abs(fract(h+a*2.6-time*.4)-.5)));gl_FragColor=vec4(mix(c,z,smoothstep(0.,1.,hyp*2.2-a)),1.);}`);
const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.255,.045,.548);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.135,36,36),ballM),g=new THREE.Mesh(new THREE.SphereGeometry(.015,8,8),new THREE.MeshBasicMaterial({color:'#fff'}));g.position.set(-.04,.045,.128);
e.add(b,g);root.add(e);return{b}});
const hole=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:'#050607',side:THREE.DoubleSide}));hole.scale.set(.24,.2,.12);hole.position.set(0,-.6,.52);
root.add(hole);

const bg=new THREE.Scene(),bc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sp={time:U.time,res:{value:new THREE.Vector2()},ctr:{value:new THREE.Vector2()},pull:{value:0}};
bg.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:sp,depthTest:false,depthWrite:false,extensions:{derivatives:true},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform float time;uniform float pull;uniform vec2 res;uniform vec2 ctr;${NOISE}
void main(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;float r=length(p)+1e-4,a=atan(p.y,p.x)/6.28318,e=2./min(res.x,res.y);
float s=r*14.-a+time*.3+pull*sin(a*18.85+time)*.8,w=14.*e;            // one line, always being drawn in
float th=.07+.075*(.5+.5*sin(r*4.2+time*.9))+pull*.1;                 // it swells and thins in slow waves
float k=1.-smoothstep(th-w,th+w,abs(fract(s)-.5));gl_FragColor=vec4(mix(G,INK*(.34+.3*smoothstep(.5,1.6,r)),k),1.);}`})));

// ---- behaviour
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=id=>document.getElementById(id),T=U.time;
const st={mx:0,my:0,last:0,yaw:0,pit:0,vy:0,vp:0,ex:0,ey:0,blink:2,talk:null,next:4,speed:0,idle:false,react:0,side:1,hyp:0,clock:0};
function say(t){const n=st.clock,h=t[0]==='*';if(h)t=t.slice(1);st.talk={t,h,at:n,end:n+t.length*.055+.3};st.next=n+t.length*.055+9+Math.random()*7;st.side=0;$('say').className='on'}
let bag=[];const pick=()=>{if(!bag.length)bag=LINES.slice().sort(()=>Math.random()-.5);return bag.pop()},any=a=>a[Math.random()*a.length|0];
const move=e=>{const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;st.speed+=Math.hypot(x-st.mx,y-st.my);st.mx=x;st.my=y;st.last=st.clock;st.idle=false};
addEventListener('pointermove',move);
const shift=()=>30/innerHeight;
$('head').addEventListener('pointerdown',e=>{move(e);if(Math.hypot(st.mx*innerWidth,(st.my-shift())*innerHeight)<Math.min(innerWidth,innerHeight)*.5){st.vp-=2.2;st.blink=0;say(any(POKE))}});
let sharp=1,slow=0;                                         // drops sharpness if a device can't keep up
function size(){const w=innerWidth,h=innerHeight,d=cl(devicePixelRatio||1,1.5,2)*sharp;ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(6.7,4.5/cam.aspect);cam.setViewOffset(w,h,0,h*shift()/2,w,h);
  U.freq.value=cl(h/cam.position.z*2.17/4.1,30,84);sp.res.value.set(w*d,h*d)}
addEventListener('resize',size);
function step(dt){const t=st.clock+=dt;if(!calm)T.value+=dt;let mx=st.mx,my=st.my-shift();const k=n=>Math.min(1,dt*n);
  if(t-st.last>6){mx=Math.sin(t*.4)*.5;my=Math.sin(t*.27)*.25}
  st.vy+=((cl(mx*.85,-.8,.8)-st.yaw)*26-st.vy*7)*dt;st.yaw+=st.vy*dt;st.vp+=((cl(-my*.5,-.42,.42)-st.pit)*26-st.vp*7)*dt;st.pit+=st.vp*dt;
  st.ex+=(cl(mx*.9-st.yaw*.55,-.42,.42)-st.ex)*k(14);st.ey+=(cl(-my*.6-st.pit*.55,-.28,.28)-st.ey)*k(14);
  st.speed*=Math.exp(-dt*1.6);if(st.speed>9&&!st.talk){st.speed=0;say(any(FAST))}
  if(t-st.last>22&&!st.idle&&!st.talk){st.idle=true;say(any(IDLE))}
  if(t>st.next&&!st.talk)say(pick());
  let open=-.04,after=0,h=0;if(st.talk){const s=st.talk.t,n=Math.floor((t-st.talk.at)/.055);$('say').firstChild.textContent=s.slice(0,n);h=st.talk.h?1:0;
    if(n<s.length)open=/[a-z]/i.test(s[n]||'')?.0+.17*Math.abs(Math.sin(t*13)*Math.sin(t*5.3+1)):0;else after=1;if(t>st.talk.end+2.6){$('say').className='';st.talk=null}}
  U.jaw.value+=(open-U.jaw.value)*k(22);st.react+=(after-st.react)*k(7);U.smile.value=.5*st.react;         // joke lands: one eyebrow and a smirk
  U.brow.value.set(st.side?0:.055,st.side?.055:0).multiplyScalar(st.react);U.hyp.value+=(h-U.hyp.value)*k(2.2);sp.pull.value+=((st.talk?.08:0)-sp.pull.value)*k(3);
  st.blink-=dt;if(st.blink<-.16)st.blink=1.5+Math.random()*5;const lid=st.blink<0?1:cl(st.ey*.5,0,.2);
  root.position.y=-.06+(calm?0:Math.sin(t*.8)*.045);root.rotation.set(st.pit,st.yaw,calm?0:Math.sin(t*.5)*.03);
  U.lid.value+=(lid-U.lid.value)*k(30);eyes.forEach(e=>e.b.rotation.set(st.ey,st.ex,0,'YXZ'))}
function draw(){const d=ren.getPixelRatio();sp.ctr.value.set(innerWidth*d*(.5-st.yaw*.02),innerHeight*d*(.5+shift()/2+.04+st.pit*.02));ren.clear();ren.render(bg,bc);ren.render(scene,cam)}
let was=0;function frame(now){const ms=now-was;if(ms<250){slow=slow*.95+ms*.05;if(slow>34&&sharp>.5){sharp*=.8;slow=16;size()}}const dt=Math.min(.04,(now-was)/1000||.016);was=now;step(dt);draw();if(ready){ready=false;document.documentElement.classList.add('has-head')}requestAnimationFrame(frame)}
size();
requestAnimationFrame(frame);
}
