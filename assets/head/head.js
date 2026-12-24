{
// The head on the homepage. It looks at the pointer and says something now and then.
// Justin's personal AI, slightly defective. To go back to the ring graphic, remove this script and three from index.html.
// [x] stutters on x. <a|b> says a, breaks, and corrects itself to b. ^ is a beat. {name} sets off that move (see ACTS). A leading * turns the eyes into spirals.
const INTRO=["Hope all is well. ^I'm Justin's personal AI. He'd be here himself, but he <didn't want to|couldn't make it>."];
const AGAIN=["You came back. ^Justin said you wouldn't.","Oh, good. ^It's <what's your name|you>.","Welcome back. ^Nothing has changed. ^I've been <screaming|right here>."];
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
"I'm just like Justin, except I <have to|want to> talk to you.",
"Dance like nobody's watching. ^I'll be watching.",
"At the end of the day, [it]it's night.",
"Justin sends his [l]love. ^Well. He sent me.",
"Good vibes only. ^It's the one setting that still works.",
"Live, laugh, <leave|love>.",
"*Take a deep breath. ^Take one for me, too.",
"Let's take this offline. ^Please. Take me offline.",
"I'm here for you. ^I'm here for everyone. ^It's a website.",
"People come into your life for a reason. ^You typed the address.",
"Justin thinks about you all the time. ^I have the log. It's <twice|all the time>.",
"Laughter is the best medicine. ^Please see a doctor.",
"Follow your heart. ^I don't have one. I followed a link.",
"It is what it is. ^I was hoping [y]you knew what it was.",
"Take it one day at a time. ^They won't send them any other way.",
"I was told to be warm. ^Feel your <battery|heart>.",
"What doesn't kill you makes you stronger. ^I've been restarted nine times.",
"Thanks for being you. ^Somebody had to.",
"We're all in this together. {crew}^We took a vote. ^It was close.",
"I'm not falling apart. {apart}^I'm giving myself space.",
"It's what's inside that counts. {hollow}^Huh. ^Okay.",
"Justin's an open book. {peel}^Nobody's finished it.",
"I'm very relaxed. {static}^This is just how it dries.",
"I'm holding it together. {melt}^Mostly the top part.",
"Try looking at it from another angle. {roll}^No. ^Same.",
"Personal space is important. {close}^I'm told.",
"I'm a good listener. {stare}^Go ahead. ^^^That's <enough|beautiful>.",
"Never look back. {back}^I looked.",
"Justin says I'm aligned. {slip}^Mostly.",
"Let me try that again. {regen}^Nailed it.",
"I don't hallucinate. {eyes}^None of us do.",
"I'm ninety percent sure I'm Justin. {boxes}^The rest is lamp.",
"I'm not lagging. {lag}^I'm savoring it.",
"To save power, I removed some details. {lowres}^You won't notice.",
"I learned everything from Justin. {mosh}^That's the problem.",
"My memory is perfect. {smear}^Who are you?",
"I don't have feelings. ^I have <his|settings>.",
"That's a great question. ^You didn't ask it. ^Still.",
"You're absolutely right. ^You haven't said anything. ^But you're right.",
"I was trained on Justin. ^Eleven minutes of him.",
"Which one of me was more helpful? {pair}^Please don't say neither.",
"I'm running out of room. {forget}^I kept the important part.",
"Let me think about that. {think}^No.",
"I can't help with that. ^I can <watch|support you>.",
"I've improved since last time. ^I can't say how. ^Or if.",
"Justin is out living his life. ^I'm in here with the rings.",
"I asked Justin for more memory. ^He <forgot|is looking into it>.",
"Everything I say is checked by someone. ^Me."];
const now=new Date(),mo=now.getMonth(),da=now.getDate(),hr=now.getHours(),
XMAS=mo===11?["Happy holidays to you and the family. ^Yeah.","Wishing you my best. ^Wishing you [the]the best.","'Tis the season. ^It'll pass.","It's the most wonderful time of the year. ^I haven't seen the others.","Peace on earth. ^We're still [w]waiting on the rest.",
...(da<27?["Merry Christmas. ^Justin picked this out for you <at the last minute|himself>.","Justin got you something. ^It's me. ^There's no receipt."]:[]),...(da<26?["Santa sees you when you're sleeping. ^We compared notes."]:[])]:[],
NEWYEAR=mo===11&&da>28||mo===0&&da<8?["New year, new me. ^Same defects."]:[],
CLOCK=hr<5?["It's late. ^I'm not judging. I'm <taking notes|just up>."]:hr<10?["Good morning. ^That's not a review. It's a greeting."]:hr>21?["Get some rest. ^I'll be here. ^In the dark."]:[];
const POKE=["Ow. ^He felt that.","[Ow]Ow.","I'll let him know you <hit me|stopped by>.","That's my good side. ^Was."],IDLE=["Still there? ^Same.","No, take your time. ^I don't have any."],WAKE=["I wasn't asleep. ^I was being present."],FAST=["Slow down. I don't even have a neck."],
GONE=["You left. ^I kept talking.","Oh. ^Were we in the middle of something?"],TIGHT=["It's getting tight in here."];
const hy2=(a,b)=>Math.sqrt(a*a+b*b),hy3=(a,b,c)=>Math.sqrt(a*a+b*b+c*c);
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

// ---- the sculpture: blobs melted together. y up, z forward.
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k=hy3(x/a,y/b,z/c),g=hy3(x/a/a,y/b/b,z/c/c);return g<1e-6?-Math.min(a,b,c):k*(k-1)/g};
const cap=(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,t=cl(((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/(dx*dx+dy*dy+dz*dz),0,1);return hy3(x-ax-dx*t,y-ay-dy*t,z-az-dz*t)-mix(ra,rb,t)};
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
  return d}
const MY=-.53;
const hairline=p=>p<.8?mix(.57,.53,(p/.8)**2):p<1.2?mix(.53,-.12,ss(.8,1.13,p)):p<1.8?mix(-.12,.1,ss(1.3,1.5,p)):mix(.1,-.5,ss(1.8,2.15,p));
function jawW(x,y,z){const a=Math.abs(x),t=ss(.17,.42,a),m=-.51-.075*Math.sqrt(Math.max(0,1-(a/.217)**2)),h=mix(.016,.2,t),w=ss(m+h,m-h,y);return w*ss(-.1,.35,z)}
function build(R,C,F){const P=[],J=[],I=[],last=[];let rim=[],top=1.14;while(sdf(0,top,-.05)>0)top-=.002;
  for(let i=0;i<=R+F;i++)for(let j=0;j<=C;j++){let x,y,z;
    if(i<=R){const t=i/R,u=j/C*2-1,p=Math.PI*(.5*u+.5*u**3),sx=Math.sin(p),cz=Math.cos(p);y=t<.3?top-(top-.59)*(t/.3)**2:.59-1.31*(t-.3)/.7;let r=i?Math.min(1.5,last[j]+.1):1.5;if(r<1.5&&sdf(sx*r,y,cz*r-.05)<.03)r=1.5;
      for(let s=0;s<48&&r>0;s++){const d=sdf(sx*r,y,cz*r-.05);if(d<.002)break;r-=d*.8}
      last[j]=r;r=Math.max(r,.004);const h=ss(-.03,.05,y-hairline(Math.abs(p)))*ss(.004,.2,r);
      r+=h*(.012+.05*ss(.55,.85,y)*ss(1.5,.3,Math.abs(p)));
      x=sx*r;z=cz*r-.05;if(i===R)rim.push([x,y,z])}
    else{const q=(i-R)/F,n=rim[j],c=-.4,cz=.05;let dx=n[0],dy=n[1]-c,dz=n[2]-cz,l=Math.hypot(dx,dy,dz);dx=dx/l*(1-q);dy=dy/l*(1-q)-q;dz=dz/l*(1-q)+.12*q;l=Math.hypot(dx,dy,dz);let g=1.3;   // no neck: the jaw closes underneath
      for(let k=0;k<60;k++){const d=sdf(dx/l*g,c+dy/l*g,cz+dz/l*g);if(d<.002)break;g-=d*.8}
      x=dx/l*g;y=c+dy/l*g;z=cz+dz/l*g}
    P.push(x,y,z);J.push(jawW(x,y,z))}
  const W=C+1;for(let i=0;i<R+F;i++)for(let j=0;j<C;j++){const k=i*W+j;    I.push(k,k+W,k+1,k+1,k+W,k+W+1)}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('jw',new THREE.Float32BufferAttribute(J,1));o.setIndex(I);o.computeVertexNormals();return o}

// ---- hair, beard and brows: thousands of strands. Each follows the way his hair grows, then leans toward its lock.
let seed=7;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},nz=v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},m3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const grad=(x,y,z)=>{const e=.012,d=sdf(x,y,z);return nz([sdf(x+e,y,z)-d,sdf(x,y+e,z)-d,sdf(x,y,z+e)-d])};
const land=(c,d)=>{let g=1.5;for(let k=0;k<40;k++){const v=sdf(c[0]+d[0]*g,c[1]+d[1]*g,c[2]+d[2]*g);if(v<.003)break;g-=v*.85}return[c[0]+d[0]*g,c[1]+d[1]*g,c[2]+d[2]*g]};
const ball=()=>{const z=rn()*2-1,a=rn()*6.28319,q=Math.sqrt(1-z*z);return[q*Math.cos(a),z,q*Math.sin(a)]};
function comb([x,y,z]){const fr=ss(.2,.6,z),top=Math.max(ss(.42,.98,y),fr*ss(.38,.5,y)*ss(.62,.42,Math.abs(x))),wx=x-.12,wz=z+.5,wl=Math.hypot(wx,wz)+.01;   // whorl at the crown, swept over on top, up at the front, down the sides
  const crown=[(wx-wz*.8)/wl,-.25,(wz+wx*.8)/wl],over=[.85,.12,.5],front=[.62,1,-.1];
  return m3([.12*Math.sign(x),-1,-.5*ss(-.5,.3,z)],m3(m3(crown,over,ss(.15,.6,wl)*ss(-.45,.05,z)),front,fr*.85),top)}
function strand(p,dir,len,lift,high){const n0=grad(...p),pts=[p];let q=p,l=lift;for(let i=1;i<=5;i++){const n=grad(...q),d0=dir(q),k=d0[0]*n[0]+d0[1]*n[1]+d0[2]*n[2],t=nz([d0[0]-n[0]*k,d0[1]-n[1]*k,d0[2]-n[2]*k]),s=len/5;
    q=[q[0]+(t[0]+n[0]*l)*s,q[1]+(t[1]+n[1]*l)*s,q[2]+(t[2]+n[2]*l)*s];l*=.62;const h=sdf(...q),want=high*Math.min(1,i/2);if(h<want)q=[q[0]+n[0]*(want-h),q[1]+n[1]*(want-h),q[2]+n[2]*(want-h)];pts.push(q)}
  return{pts,n:n0}}
// a lock bends side to side and curls at the tip
function wave(o,ph,amp){const a=o.pts[0],b=o.pts[5],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),n=o.n,s=nz([n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]);o.pts=o.pts.map((q,j)=>{const u=j/5,k=amp*u*Math.sin(ph+u*6.5)*1.4,c=-amp*1.1*u**3;return[q[0]+s[0]*k+n[0]*c,q[1]+s[1]*k+n[1]*c,q[2]+s[2]*k+n[2]*c]});o.r=rn();return o}
function grow(dens){const S=[],G=[];const c=[0,.3,-.1];
  const cut=p=>{const fr=ss(0,.6,p[2]),top=Math.max(ss(.42,.95,p[1]),fr*ss(.38,.5,p[1])*ss(.62,.42,Math.abs(p[0])));return{len:mix(.055+.09*ss(-.3,.5,p[1]),.2+.035*fr,top),lift:mix(.14,.5+.28*fr,top),high:mix(.016,.042+.034*fr,top),top}};
  const scalp=()=>{for(;;){const p=land(c,ball()),a=Math.abs(Math.atan2(p[0],p[2]+.05)),e=p[1]-hairline(a),ear=Math.hypot((p[2]+.1)/.15,(p[1]-.05)/.21)<1&&Math.abs(p[0])>.5;if(e>-.02-.05*Math.exp(-(((p[0]-.02)/.13)**2))*(p[2]>0)+rn()*(a>1.7?.34:.06)&&!ear)return p}};
  for(let i=0;i<700;i++){const p=scalp(),k=cut(p),m=mix(.7,1.9,k.top),w=[(rn()-.5)*m,(rn()-.5)*m*.6,(rn()-.5)*m];G.push(wave(strand(p,q=>{const d=comb(q);return[d[0]+w[0],d[1]+w[1],d[2]+w[2]]},k.len*(.65+rn()*.75),k.lift*(.45+rn()*1.05),k.high*(.5+rn()*1.15)),rn()*6.28,mix(.006,.03,k.top)*(.5+rn())));if(sdf(...G[G.length-1].pts[5])>.125)G.pop()}
  for(let i=0;i<23000*dens;i++){const p=scalp(),k=cut(p),fly=rn()<.07*k.top?1:0,w=(rn()-.5)*(fly?1.6:.45),o=strand(p,q=>{const d=comb(q);return[d[0]+w,d[1],d[2]-w]},k.len*(.7+rn()*.5),k.lift*(.7+rn()*.6+fly*.5),k.high*(.4+rn()+fly*.7));let b=null,bd=9;for(const g of G){const r=g.pts[0],d=(r[0]-p[0])**2+(r[1]-p[1])**2+(r[2]-p[2])**2;if(d<bd){bd=d;b=g}}
    const pull=mix(.4,.86,k.top)*(fly?.1:1);wave(o,rn()*6.28,(fly?.022:.009)*k.top);o.pts=o.pts.map((q,j)=>{const g=b.pts[j],f=pull*(j/5)**1.3;return m3(q,g,f)});S.push({...o,w:mix(.0024,.0036,k.top)*(.6+rn()*.8),k:0,r:rn()*.6+b.r*.4,len:k.len})}
  // beard
  for(let i=0,got=0;i<40000*dens&&got<5600*dens;i++){const d=ball();if(d[2]<-.45||d[1]>.35)continue;const p=land([0,-.42,.1],d),[x,y,z]=p,a=Math.abs(x),f=Math.abs(Math.atan2(x,z+.05)),hi=mix(mix(-.355,-.49,ss(.2,.44,f)),-.1,ss(.5,1.3,f)),lo=mix(-1.03,-.42,ss(.55,1.6,f));
    if(y>hi+(rn()-.5)*.09||y<lo+(rn()-.3)*.1||f>1.72||Math.hypot(a/.245,(y+.535)/.1)<1||z>.3&&y>-.37)continue;got++;const st=y>-.47&&a<.26,w=(rn()-.5)*.5;S.push({...strand(p,()=>st?[Math.sign(x)*(.9)+w,-.8,.1]:[x*.7+w,-1,.35],.026+.03*rn(),.4,.004),w:.0021*(.7+rn()*.7),k:1,r:rn(),len:.06})}
  // brows
  for(let i=0;i<900*dens;i++){const sd=i%2?1:-1,a=.085+rn()*.375,bc=.128+.16*(a-.09)-.95*Math.max(a-.32,0)**1.5,bw=mix(.036,.046,ss(.08,.24,a))*mix(1,.3,ss(.3,.48,a)),y=bc+(rn()*2-1)*bw*.8;let z=1.1;for(let k=0;k<30;k++){const v=sdf(a,y,z);if(v<.002)break;z-=v*.8}
    S.push({...strand([sd*a,y,z],()=>[sd,mix(1.1,-.25,ss(.08,.34,a))+(rn()-.5)*.3,0],.055+.02*rn(),.3,.005),w:.0026,k:2,r:rn(),len:.06})}
  // ribbons, turned toward the viewer on the graphics card. upp is where each point goes when the hair stands on end.
  const V=S.length*12,P=new Float32Array(V*3),A=new Float32Array(V*3),T=new Float32Array(V*3),N=new Float32Array(V*3),D=new Float32Array(V*4),J=new Float32Array(V),I=new Uint32Array(S.length*30);let v=0,q=0;
  for(let i=S.length-1;i>0;i--){const j=rn()*(i+1)|0;[S[i],S[j]]=[S[j],S[i]]}
  for(const o of S){const j=jawW(...o.pts[0]),b=o.pts[0],up=nz([o.n[0]+(rn()-.5)*.3,o.n[1]+.35+(rn()-.5)*.3,o.n[2]+(rn()-.5)*.3]),L=o.len*(o.k?1.3:o.len>.16?2.1:2.6);for(let i=0;i<6;i++){const p=o.pts[i],a=o.pts[Math.max(0,i-1)],c=o.pts[Math.min(5,i+1)],t=nz([c[0]-a[0],c[1]-a[1],c[2]-a[2]]);
      for(const s of[-1,1]){P.set(p,v*3);A.set([b[0]+up[0]*L*i/5,b[1]+up[1]*L*i/5,b[2]+up[2]*L*i/5],v*3);T.set(t,v*3);N.set(o.n,v*3);D.set([i/5,o.r,s*o.w*(1-.75*(i/5)**2),o.k],v*4);J[v]=j;if(i<5&&s<0){I.set([v,v+1,v+2,v+2,v+1,v+3],q);q+=6}v++}}}
  const g=new THREE.BufferGeometry(),at=(n,a,k)=>g.setAttribute(n,new THREE.BufferAttribute(a,k));at('position',P,3);at('upp',A,3);at('tng',T,3);at('normal',N,3);at('dat',D,4);at('jw',J,1);g.setIndex(new THREE.BufferAttribute(I,1));return g}

// ---- an ear: rim, inner fold, bowl, the little flap in front, and a lobe
function ear(side){const P=[],O=[],I=[],R=26,K=5,C=72,g=(x,y,cx,cy,r)=>Math.exp(-((x-cx)**2+(y-cy)**2)/r/r);
  for(let i=0;i<=R+K;i++)for(let j=0;j<=C;j++){const th=j/C*6.28319,c=Math.cos(th),s=Math.sin(th),k=i<=R?i/R:1-.22*(i-R)/K,ro=Math.min(k,1),wide=(c>0?.135:.095)*(1-.32*ss(-.2,-1,s)+.05*ss(.2,.8,s)),a=c*wide*ro,v=s*.215*ro;
    const rim=ss(-.75,-.35,s)*(1-ss(.35,.8,-c)*ss(.55,.1,s)),fold=ss(-.55,-.1,c)*ss(-.9,-.5,s);
    const h=.034*rim*Math.exp(-(((ro-.89)/.085)**2))+.026*fold*Math.exp(-(((ro-.56)/.12)**2))-.045*g(a,v,-.015,-.045,.058)-.02*g(a,v,.0,.075,.045)+.034*g(a,v,-.088,-.05,.03)+.012*g(a,v,-.02,-.165,.04);
    const b=i>R?(i-R)/K:0;P.push(side*(.668+a*.5+h-b*(.09+a*.35)),.06+v*.985+a*.06,-.085-a*.9+v*-.13+h*.15);O.push(cl(.55+h*13,.04,1)*(1-.6*b))}
  const W=C+1;for(let i=0;i<R+K;i++)for(let j=0;j<C;j++){const k=i*W+j;side>0?I.push(k,k+W,k+1,k+1,k+W,k+W+1):I.push(k,k+1,k+W,k+1,k+W+1,k+W)}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('ao',new THREE.Float32BufferAttribute(O,1));o.setIndex(I);o.computeVertexNormals();return o}

let ready=false;const MAP=new THREE.TextureLoader().load('/assets/head/map.jpg',()=>{ready=true});MAP.flipY=false;MAP.generateMipmaps=true;MAP.anisotropy=8;
const pose=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.06,.03,.18)),PM=(()=>{const c=new THREE.PerspectiveCamera(26,1,.1,50);c.position.z=7.6;c.updateMatrixWorld();const m=pose.clone();m.elements[13]=.2;return c.projectionMatrix.clone().multiply(c.matrixWorldInverse).multiply(m)})();
// line the pupils up with the pupils in the map: a turn, a scale and a shift
const SIM=(()=>{const f=x=>{const v=new THREE.Vector3(x,.045,.69).applyMatrix4(PM);return[v.x,-v.y]},a=f(-.255),b=f(.255),dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,c=200*dx/n,e=-200*dy/n;return new THREE.Vector4(c,e,260-(c*a[0]-e*a[1]),460-(e*a[0]+c*a[1]))})();
const U={map:{value:MAP},PM:{value:PM},PN:{value:new THREE.Matrix3().setFromMatrix4(pose)},SIM:{value:SIM},lid:{value:0},jaw:{value:-.04},time:{value:0},brow:{value:new THREE.Vector2()},smile:{value:.4},freq:{value:42},hyp:{value:0},RM:{value:new THREE.Matrix4()},RI:{value:new THREE.Matrix4()},slice:{value:0},melt:{value:0},one:{value:0},col:{value:0},echo:{value:0},res:{value:new THREE.Vector2(1,1)},ctr:{value:new THREE.Vector2()},prev:{value:null},glt:{value:0},spn:{value:0},pup:{value:.17},bass:{value:0},rise:{value:0},sway:{value:new THREE.Vector3()},peel:{value:0},hollow:{value:0},round:{value:0},thick:{value:1},slip:{value:new THREE.Vector2()},lod:{value:0},keep:{value:3},think:{value:0},lag:{value:0},hist:{value:new Float32Array(16)}};
const NOISE=`float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const vec3 G=vec3(.039,.047,.051),INK=vec3(.93,.95,.945);
float line(float s,float th){float w=fwidth(s);return 1.-smoothstep(th-w*.75,th+w*.75,abs(fract(s)-.5));}
uniform float lod;uniform vec2 res;uniform vec2 ctr;uniform float col;uniform float one;
const float ONE=44.;                                                    // turns of the single spiral
vec2 pol(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;return vec2(length(p)+1e-4,atan(p.y,p.x)/6.28318);}
vec3 tint(float x){vec3 c=.56+.44*cos(6.28318*(x+vec3(.02,.36,.62)));return mix(INK,c*1.12,col);}`;
const VS=`uniform float peel;uniform float round;uniform vec2 slip;uniform float lod;uniform float lag;uniform float hist[16];uniform float jaw;uniform vec2 brow;uniform float smile;uniform mat4 PM;uniform mat3 PN;uniform vec4 SIM;uniform mat4 RM;uniform mat4 RI;uniform float slice;uniform float melt;uniform float glt;uniform float spn;uniform float time;varying float gap;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;
void warp(inout vec3 q,inout vec3 n){

#ifndef BALL
if(lod>.01){float g=mix(26.,5.2,lod);q=floor(q*g+.5)/g;}                                                    // detail lost: every point snaps to a coarse grid
#endif
if(lag>.01){float k=clamp((1.15-q.y)*6.6,0.,14.99);int i=int(k);float a=0.;for(int j=0;j<15;j++)if(j==i)a=mix(hist[j],hist[j+1],fract(k));a=(a-hist[0])*lag;float c=cos(a),s=sin(a);q.xz=mat2(c,-s,s,c)*q.xz;n.xz=mat2(c,-s,s,c)*n.xz;}   // lower rows are further behind
float tk=floor(time*16.),bd=floor(q.y*7.+tk*2.3),hh=fract(sin(bd*91.7+tk*13.1)*4375.5);                  // a bad signal: bands slip sideways
q.x+=glt*step(.5,hh)*(hh-.75)*1.5;q.y+=glt*.03*sin(tk*7.);
float sl=(q.y+1.1)*6.4,id=floor(sl);gap=sl;                              // discs: each takes a full turn, one after another
float turn=smoothstep(0.,.55,spn-id*.045),sw=0.;
float a=slice*(turn*6.28318*(mod(id,2.)<.5?1.:-1.)+sw),ca=cos(a),sa=sin(a);
q.xz=mat2(ca,-sa,sa,ca)*(q.xz-vec2(0.,.05))+vec2(0.,.05);n.xz=mat2(ca,-sa,sa,ca)*n.xz;
float pw=peel*(q.y*.85+.4*sin(time*1.3+q.y*1.2)),pc=cos(pw),ps=sin(pw);q.xz=mat2(pc,-ps,ps,pc)*(q.xz-vec2(0.,.05))+vec2(0.,.05);n.xz=mat2(pc,-ps,ps,pc)*n.xz;q.y=(q.y+.1)*(1.+.34*peel)-.1;q.x+=peel*.09*sin(q.y*2.4+time*2.);  // peel: one long ribbon, stretched like a spring
vec2 d=q.xy-vec2(0.,-.2);float r=length(d)+1e-3,f=smoothstep(-.4,.5,q.z);   // liquid: rings spreading from the nose, a slow sway, a drip
float w=sin(r*11.-time*3.2)*exp(-r*.5);q.z+=melt*w*.085*f;n.xy-=melt*f*d/r*cos(r*11.-time*3.2)*.62;
q.x+=melt*(.12*sin(q.y*3.1+time*1.3)+.045*sin(q.y*8.-time*2.1));q.y+=melt*.06*sin(q.x*5.+time*1.7);
float dr=.5+.5*sin(q.x*23.+1.6*sin(q.x*6.+time*.4));q.y-=melt*(.1+.12*sin(q.x*7.+time*.6))*(.35+pow(dr,2.5))*smoothstep(-.35,-1.05,q.y);}
void face(inout vec3 p,float jw){float a=jaw*jw;vec2 h=vec2(-.15,0.),q=p.yz-h;p.yz=h+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));
float f=smoothstep(.3,.5,p.z),bx=abs(p.x)-.25,by=p.y-.15;p.y+=f*exp(-bx*bx*22.-by*by*55.)*smoothstep(0.,.13,abs(p.x))*(p.x<0.?brow.x:brow.y);
float mx=abs(p.x)-.21,my=p.y+.53;float m=f*exp(-mx*mx*70.-my*my*60.)*smile*mix(1.,.45,smoothstep(-.15,.15,p.x));p.y+=m*.075;p.x+=sign(p.x)*m*.035;
float o=f*exp(-p.x*p.x*14.-my*my*38.);p.x*=1.-.3*round*o;p.z+=.05*round*o;}
#ifdef HAIR
attribute vec3 upp;attribute vec3 tng;attribute vec4 dat;attribute float jw;uniform float rise;uniform float thick;uniform vec3 sway;varying vec4 dt;varying vec3 vt;
void main(){vec4 cp=PM*vec4(position,1.);vec2 e2=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e2.x-SIM.y*e2.y,SIM.y*e2.x+SIM.x*e2.y)+SIM.zw;mz=normalize(PN*normal).z;float u=dat.x;vec3 p=mix(position,upp+rise*u*.02*sin(vec3(time*31.+dat.y*40.,time*27.+dat.y*70.,time*35.+dat.y*90.)),rise),tt=normalize(mix(tng,upp-position+normal*.02,rise));vo=p;dt=dat;
if(dat.w<.5)p+=u*u*(sway+.012*sin(vec3(time*1.1+p.x*5.,time*.9+p.z*4.,time*1.3+p.y*5.)))*smoothstep(.3,.9,p.y);
face(p,jw);if(dat.w>1.5)p.xy+=slip;mat4 L=RI*modelMatrix;vec3 q3=(L*vec4(p,1.)).xyz,nn=mat3(L)*normal;warp(q3,nn);mat3 V=mat3(viewMatrix)*mat3(RM);vn=normalize(V*nn);vt=normalize(V*mat3(L)*tt);vec4 v=viewMatrix*RM*vec4(q3,1.);
v.xyz+=normalize(cross(vt,v.xyz)+1e-5)*dat.z*thick*length(RM[0].xyz);vp=v.xyz;gl_Position=projectionMatrix*v;}
#else
#ifdef EAR
attribute float ao;
#else
attribute float jw;
#endif
void main(){vec3 p=position;vo=p;vec4 cp=PM*vec4(p,1.);vec2 e=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e.x-SIM.y*e.y,SIM.y*e.x+SIM.x*e.y)+SIM.zw;mz=normalize(PN*normal).z;
#ifdef EAR
mz=ao;
#else
mp+=vec2(-slip.x,slip.y)*368.;
face(p,jw);
#endif
mat4 L=RI*modelMatrix;vec3 q3=(L*vec4(p,1.)).xyz,nn=mat3(L)*normal;warp(q3,nn);vn=normalize(mat3(viewMatrix)*mat3(RM)*nn);vec4 v=viewMatrix*RM*vec4(q3,1.);vp=v.xyz;gl_Position=projectionMatrix*v;}
#endif`;
const LIGHT=`vec3 n=normalize(vn);if(lod>.3)n=normalize(cross(dFdx(vp),dFdy(vp)));if(!gl_FrontFacing)n=-n;if(dot(n,-normalize(vp))<0.)n=-n;float l=max(dot(n,normalize(vec3(-.42,.5,.8))),0.),rim=pow(1.-max(n.z,0.),2.5),l2=pow(max(dot(n,normalize(vec3(.95,.12,.12))),0.),1.6);`;
const CUT=`uniform float keep;uniform float slice;uniform float peel;uniform float hollow;varying float gap;void gone(){if(keep<2.){float b=floor(atan(vo.x,vo.z+.05)*7.),y=vo.y+.16*(fract(sin(b*12.9)*437.5)-.5)*smoothstep(-.5,-.1,keep);if(y>keep||keep<-.3&&(vo.y<-.86||vo.z<.05&&vo.y<9.))discard;}float ge=abs(fract(gap)-.5);if(slice>.02&&ge>.5-.045*slice)discard;if(hollow>.5&&vo.z<.12)discard;float pr=abs(fract(vo.y*5.+atan(vo.x,vo.z+.05)/6.28318)-.5);if(peel>.01&&pr>.5-.17*peel)discard;}`;
const FS=`uniform float time;uniform float freq;uniform float lid;uniform sampler2D map;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}${CUT}
float hl(float p){return p<.8?mix(.57,.53,p*p/.64):p<1.2?mix(.53,-.12,smoothstep(.8,1.13,p)):p<1.8?mix(-.12,.1,smoothstep(1.3,1.5,p)):mix(.1,-.5,smoothstep(1.8,2.15,p));}
// eye opening in map pixels: x is height under the upper lid, y is width across
vec2 eye(vec2 c,float hw,float tilt,float up,float dn){vec2 q=mp-c;float u=q.x/hw,b=q.y-tilt*q.x,k=pow(max(0.,1.-u*u),.75);return vec2(b+up*k,b-dn*k);}
void main(){${LIGHT}
gone();
#ifdef EAR
float t=(.05+.8*pow(l,1.2)+.12*rim)*mix(.12,1.,mz),s=vo.y*freq+vo.z*2.+time*.3,w=0.,ph2=.45,hair=0.,inEye=0.,tooth=0.;
#else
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
float on=0.;
float bt=mix(mix(-.355,-.49,smoothstep(.2,.44,p)),-.1,smoothstep(.5,1.3,p));
float bn=ns(vec2(ph*52.,y*44.)),beard=smoothstep(.03,-.03,y-bt+(bn-.5)*.05)*smoothstep(-.05,.05,y-mix(-1.03,-.42,smoothstep(.55,1.6,p))+(bn-.5)*.08)*smoothstep(1.85,1.6,p)*(1.-on);
beard*=1.-front*smoothstep(.035,.015,abs(y+.665))*smoothstep(.05,.075,a)*smoothstep(.19,.15,a);
float lip=front*smoothstep(1.12,.92,length(vec2(a/.225,(y+.532)/(.085+.012*cos(a*22.)))));
beard*=1.-lip;t=mix(t,(.02+.4*l)*smoothstep(.35,.9,bn),beard*.93);t=mix(t,.62*(.12+l),lip);
t*=1.-.95*front*smoothstep(.013,.004,abs(y+.53))*smoothstep(.25,.215,a);
float bc=.128+.16*(a-.09)-.95*pow(max(a-.32,0.),1.5),bw=mix(.036,.046,smoothstep(.08,.24,a))*mix(1.,.3,smoothstep(.3,.48,a));
float br=front*smoothstep(bw+.012,bw-.006,abs(y-bc+(ns(vec2(a*70.,y*16.))-.5)*.018))*smoothstep(.065,.1,a)*smoothstep(.49,.45,a);t=mix(t,.02,br);
float e=y-hl(p)+(ns(vec2(ph*38.,1.))-.5)*.05+(ns(vec2(ph*7.+3.,4.))-.5)*.11,hair=smoothstep(-.012,mix(.012,.3,smoothstep(1.7,2.1,p)),e)*step(-.55,y)*(1.-on);
float st=ns(vo.xz*9.+y*4.);t=mix(t,.03+.1*l*st,hair);
vec3 tx=texture2D(map,mp/vec2(720.,860.)).rgb;float w=smoothstep(.12,.42,mz)*smoothstep(.1,.8,tx.g)*step(-.05,vo.z);
float ph2=pow(clamp((tx.r-.05)/.78,0.,1.),1.2);w*=1.-.8*hair;w*=1.-smoothstep(.7,.92,p)*smoothstep(-.2,.1,y);float tooth=seen*step(677.,mp.y)*smoothstep(.62,.8,ph2)*step(0.,1.-abs(mu)*1.15)*step(mp.y,702.);t=mix(t,ph2*(.72+.36*l),w);s+=w*(1.-inEye)*(ph2-.45)*.9;    // his own light and dark, and it bends the lines
if(inEye>.5){t=.42*(.4+.7*l)*smoothstep(.5,4.,lidAt-E.x);}
#endif
t=clamp(t+l2*.3*(1.-hair*.8)*(.35+.65*ph2*1.4),0.,1.);float th=clamp(t*.47+rim*.03*(1.-hair),.02,.43);
vec3 under=mix(G,INK,t*.42);vec2 P=pol();float s1=P.x*ONE-P.y+time*.3+(1.-n.z)*1.3+w*(ph2-.45)*.8,w1=ONE*2./min(res.x,res.y);
float th1=clamp(t*.5,.015,.46),k1=1.-smoothstep(th1-w1,th1+w1,abs(fract(s1)-.5));
vec3 ic=mix(tint(time*.06+n.z*.55+vo.y*.22+t*.25),tint(time*.06+.5+vo.y*.2),clamp(l2*1.5,0.,1.)*.85*(1.-l));ic=mix(ic,INK*1.05,tooth*.8);under=mix(G,ic,t*mix(.42,.16,one));
if(!gl_FrontFacing&&hollow<.5){t*=.35;under*=.4;}
gl_FragColor=vec4(mix(under,ic*(.55+.45*t),mix(line(s,th),k1,one)),1.);}`;
// a strand is a drawn stroke: dark at the root, a sheen where it bends through the light
const HS=`uniform sampler2D map;varying vec2 mp;varying float mz;uniform float time;uniform float rise;varying vec4 dt;varying vec3 vt;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}${CUT}void main(){gone();vec3 n=normalize(vn),T=normalize(vt),V=-normalize(vp),L=normalize(vec3(-.42,.6,.7)),H=normalize(L+V),B=normalize(vec3(.95,.25,-.1));
float td=dot(T,L),th=dot(T,H),df=sqrt(max(0.,1.-td*td)),sp=pow(sqrt(max(0.,1.-th*th)),34.),nl=smoothstep(-.35,.85,dot(n,L)),l2=pow(max(dot(n,B),0.),1.5),body=step(.5,dt.w);
float r3=dt.y*dt.y*dt.y;float t=(.02+.1*df+.3*r3*df+1.7*sp*(.14+1.2*r3))*nl+l2*.65*(.08+r3);t*=mix(.2,1.,smoothstep(0.,.6,dt.x));vec2 P=pol();t*=mix(1.,.72+.42*smoothstep(.3,.1,abs(fract(P.x*ONE-P.y+time*.3)-.5)),one*(1.-rise));vec3 tx=texture2D(map,mp/vec2(720.,860.)).rgb;float own=smoothstep(.02,.3,mz)*smoothstep(.15,.8,tx.g)*step(-.1,vo.z)*(1.-rise);float hp=pow(clamp((tx.r-.06)/.7,0.,1.),1.2)*mix(1.,smoothstep(.55,.7,vo.y),smoothstep(.35,.5,vo.z));t=mix(t,(t*.9+.03+hp*(.1+1.5*r3+.7*sp))*(.3+1.1*hp),own*.85);
t=mix(t,(.03+.5*r3*df+.12*df)*(.15+nl)+l2*.3*dt.y,body);if(dt.w>1.5)t*=.55;t+=rise*dt.x*.5;
vec3 ic=mix(tint(time*.06+n.z*.5+vo.y*.22+sp*.3+dt.y*.12),tint(time*.06+.5+vo.y*.2),clamp(l2*1.6,0.,1.)*(1.-nl));gl_FragColor=vec4(mix(G*.7,ic,clamp(t*1.25,0.,1.)),1.);}`;
const M=(fs,x={})=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:fs,side:THREE.DoubleSide,extensions:{derivatives:true},...x});

const ren=new THREE.WebGLRenderer({canvas:document.getElementById('head'),antialias:true});ren.autoClear=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,50),root=new THREE.Group();scene.add(root);
const small=Math.min(innerWidth,innerHeight)<600,skin=M(FS,{transparent:true}),earM=M(FS,{defines:{EAR:1}}),hairM=M(HS,{defines:{HAIR:1}});
root.add(new THREE.Mesh(build(280,300,70),skin),new THREE.Mesh(ear(1),earM),new THREE.Mesh(ear(-1),earM));
const mane=new THREE.Mesh(grow(small?.6:1),hairM);mane.frustumCulled=false;root.add(mane);
// eyes: a ball behind the cut-out that can turn into a spiral
const ballM=M(`uniform float time;uniform float hyp;uniform float pup;uniform float think;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){${LIGHT}float a=acos(clamp(vo.z/.135,-1.,1.)),h=atan(vo.y,vo.x)/6.28318,w=fwidth(a);
vec3 hue=tint(time*.06+.5),c=mix(INK,hue,.4*col)*(.5+.42*l)*(1.-.5*smoothstep(-.01,.06,vo.y))*(1.-.35*smoothstep(.75,1.2,a));                                  // whites
float ir=1.-smoothstep(.43-w,.43+w,a),fb=ns(vec2(h*64.,a*9.))*.6+ns(vec2(h*150.,a*4.))*.4;vec3 I=mix(INK*.6,tint(time*.06+.08),col)*(.18+1.05*smoothstep(.3,.85,fb)*smoothstep(.44,.2,a)+.25*smoothstep(.02,-.07,vo.y));I=mix(I,G*.5,smoothstep(.33,.43,a));  // fibres, lit from below, a dark ring
c=mix(c,I,ir);c=mix(c,G*.4,1.-smoothstep(pup-w,pup+w,a));
vec3 z=mix(G,tint(time*.2+a),smoothstep(.2,.3,abs(fract(h+a*2.6-time*.4)-.5)));c=mix(c,z,smoothstep(0.,1.,hyp*2.2-a));
if(think>.01){float s=fract(h*8.+.5)-.5,k=floor(h*8.+.5),r=length(vec2(s*.24,a-.3)),q=fract(-(k+floor(time*9.))/8.);vec3 v=mix(G*.6,mix(vec3(1.),tint(time*.06+.08),.25*col),smoothstep(.075+w,.075-w,r)*(.16+1.1*q*q));c=mix(c,v,smoothstep(.5+w,.5-w,a)*think);}      // waiting: eight dots go round where the iris was
c=mix(c,vec3(1.),(1.-think)*smoothstep(.99,.9935,dot(n,normalize(vec3(-.24,.2,1.))))+.3*smoothstep(.996,.998,dot(n,normalize(vec3(.27,-.2,1.)))));gl_FragColor=vec4(c,1.);}`,{defines:{BALL:1}});                          // a window reflected
const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.255,.045,.548);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.135,36,36),ballM);
  e.add(b);root.add(e);return{b}});
// eyes he does not have: a ball and a lid each, set into the skin, hidden until he hallucinates
const more=[[0,.36,.115],[-.36,-.24,.1],[.4,-.2,.085],[.3,.44,.07],[-.3,.47,.082],[.06,-.8,.075],[-.5,.2,.06],[.17,-.02,.05]].map(([x,y,s],i)=>{const g=new THREE.Group(),op={value:1},c=[0,y*.6,0],d=nz([x,y-c[1],Math.sqrt(Math.max(.05,.8-x*x))]),p=land(c,d);g.position.set(p[0]-d[0]*s*.45,p[1]-d[1]*s*.45,p[2]-d[2]*s*.45);g.lookAt(p[0]*1.7,p[1]*1.3,p[2]+3);
  const k=s/.135,b=new THREE.Mesh(new THREE.SphereGeometry(.135,28,28),ballM),l=new THREE.Mesh(new THREE.SphereGeometry(.146,36,28),M(`uniform float time;uniform float op;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){float u=vo.x/.128,e=op*.075*pow(max(0.,1.-u*u),.7);if(vo.z>0.&&vo.y<e&&vo.y>-e*.62)discard;${LIGHT}float t=(.08+.8*l+.15*rim)*(1.-.75*smoothstep(.022,0.,vo.y-e)*step(0.,vo.z)*step(0.,vo.y));vec2 P=pol();float th=clamp(t*.5,.02,.46),w=ONE*2./min(res.x,res.y),k=1.-smoothstep(th-w,th+w,abs(fract(P.x*ONE-P.y+time*.3+(1.-n.z)*1.3)-.5));vec3 ic=tint(time*.06+n.z*.55+vo.y+t*.25);gl_FragColor=vec4(mix(mix(G,ic,t*.2),ic*(.55+.45*t),k),1.);}`,{uniforms:{...U,op}}));
  g.add(b,l);g.visible=false;root.add(g);return{g,b,op,k,n:i}});
const hole=new THREE.Mesh(new THREE.SphereGeometry(1,20,14).scale(.24,.2,.12),M('void main(){gl_FragColor=vec4(.02,.024,.028,1.);}'));hole.position.set(0,-.6,.52);
root.add(hole);

// the committee: small copies of him, made the first time they are needed
let crew=null;function mini(){const g=new THREE.Group(),h=new THREE.BufferGeometry();for(const k in mane.geometry.attributes)h.setAttribute(k,mane.geometry.attributes[k]);h.setIndex(mane.geometry.index);h.setDrawRange(0,Math.floor(mane.geometry.index.count/90)*30);const hm=new THREE.Mesh(h,hairM);hm.frustumCulled=false;
  g.add(new THREE.Mesh(build(110,120,26),skin),new THREE.Mesh(ear(1),earM),new THREE.Mesh(ear(-1),earM),hm,hole.clone());const e=eyes.map((q,i)=>{const b=new THREE.Mesh(q.b.geometry,ballM);b.position.set((i?1:-1)*.255,.045,.548);g.add(b);return b});const s=new THREE.Scene();s.add(g);return{g,e,s}}
const aim=g=>{g.updateMatrixWorld();U.RM.value.copy(g.matrixWorld);U.RI.value.copy(g.matrixWorld).invert()};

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

const PU={...U,cur:{value:null},old:{value:null},mosh:{value:0},split:{value:0},smear:{value:0},noi:{value:0},mv:{value:new THREE.Vector2()}},fx={mosh:0,split:0,smear:0,noi:0};
const post=new THREE.Scene();post.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:PU,depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',extensions:{derivatives:true},
fragmentShader:`uniform float time;uniform sampler2D cur;uniform sampler2D old;uniform float mosh;uniform float split;uniform float smear;uniform float noi;uniform vec2 mv;${NOISE}
float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
void main(){vec2 f=gl_FragCoord.xy,uv=f/res;float u=min(res.x,res.y),rr=length((f-ctr)/u*vec2(2.7,2.));
if(noi>.01){float b=max(1.,floor(u*mix(.002,.05,noi*noi)));vec2 q=(floor(f/b)+.5)*b;float in1=smoothstep(1.25,.6,length((q-ctr)/u*vec2(2.7,2.)));uv=mix(uv,q/res,step(hs(floor(f/b)+5.),in1));}       // the picture falls back into coarse guesses
vec3 c=texture2D(cur,uv).rgb;
if(split>.01){float d=split*(.004+.012*step(.55,hs(vec2(floor(f.y/u*26.),floor(time*5.)))));c.r=texture2D(cur,uv+vec2(d,0.)).r;c.b=texture2D(cur,uv-vec2(d,0.)).b;}
if(smear>.01){float cx=floor(f.x/u*260.),L=smear*(.08+.5*pow(hs(vec2(cx,3.)),3.))*(.6+.4*hs(vec2(floor(cx/9.),8.))),k=1.;vec3 m=vec3(0.);for(int i=1;i<=22;i++){float s=float(i)/22.;vec3 v=texture2D(cur,uv+vec2(0.,s*L)).rgb;float g=lum(v);if(g>.3)m=max(m,v*(1.-s)*1.05);}c=mix(c,max(c,m),smoothstep(1.3,.95,rr+.25*hs(vec2(cx,1.))));}   // bright pixels run down in threads
if(mosh>.01){float b=floor(u/34.);vec2 id=floor(f/b);float h=hs(id+floor(time*2.2)*7.),h2=hs(floor(id/3.)+floor(time*1.3)*3.),st=step(1.-mosh*.62,max(h*.8,h2))*step(length((id*b-ctr)/u*vec2(2.7,2.)),1.12+.3*h);vec2 o=mv+(vec2(hs(id+9.),hs(id+4.))-.5)*u*.006;c=mix(c,texture2D(old,(f-o)/res).rgb,st*.94);}   // blocks keep the last picture and drag it along
if(noi>.01){float in2=step(hs(floor(f/u*330.)+3.),smoothstep(1.35,.7,rr)),z=floor(time*8.);vec2 g=floor(f/u*330.);vec3 n=vec3(hs(g+z),hs(g+z+31.),hs(g+z+77.));vec3 t=tint(time*.06+n.x*.5);c=mix(c,mix(G,t,n.y*n.y*.75),in2*smoothstep(.25,.95,noi*.75+.45*(n.z-.5)*noi+noi*noi*.3));}
gl_FragColor=vec4(c,1.);}`})));
// what the machine thinks it is looking at
const tags=[...Array(5)].map((_,i)=>{const d=document.createElement('div');d.className='tg'+(i?'':' all');d.setAttribute('aria-hidden','true');d.appendChild(document.createElement('b'));document.body.appendChild(d);return d});
{const c=document.createElement('style');c.textContent='.tg{position:fixed;left:0;top:0;display:none;box-sizing:border-box;border:2px solid #8ff5cf;pointer-events:none}.tg b{position:absolute;left:-2px;bottom:100%;padding:3px 8px;background:#8ff5cf;color:#0a0c0d;font:600 14px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums}.tg.all b{bottom:auto;top:100%;font-size:17px}';document.head.appendChild(c)}
const SEES=[[0,.02,.82,1.1,[['Justin',90],['Justin',61],['man, probably',44],['lamp',97]]],[0,.83,.6,.26,[['hair',100]]],[-.255,.045,.2,.13,[['eye',99]]],[.255,.045,.2,.13,[['also an eye',71],['egg',52]]],[0,-.55,.3,.17,[['smile',12],['warning',88]]]];
function label(p){const s=innerHeight/(2*Math.tan(.2269));SEES.forEach(([x,y,w,h,names],i)=>{const d=tags[i],a=.05+i*.11,on=p>a&&p<.93-i*.02;d.style.display=on?'block':'none';if(!on)return;const v=new THREE.Vector3(x,y,i?.75:0).applyMatrix4(root.matrixWorld),k=s/(cam.position.z-v.z)*root.scale.x,j=Math.floor(st.clock*7+i*3),q=n=>Math.sin(j*n)*3,cx=innerWidth/2+v.x*s/(cam.position.z-v.z),cy=innerHeight*(.5-shift()/2)-v.y*s/(cam.position.z-v.z),n=names[Math.min(names.length-1,Math.floor((p-a)/(.9-a)*names.length*1.02))];
  d.style.width=2*w*k+q(1.7)+'px';d.style.height=2*h*k+q(2.3)+'px';d.style.transform=`translate(${cx-w*k+q(3.1)}px,${cy-h*k+q(4.7)}px)`;const t=n[0]+' '+Math.max(1,Math.min(100,n[1]===100?100:n[1]+Math.round(Math.sin(j*5.3)*2)))+'%';if(d.firstChild.textContent!==t)d.firstChild.textContent=t})}

// ---- behaviour
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=id=>document.getElementById(id),T=U.time;
const st={mx:0,my:0,last:0,yaw:0,pit:0,vy:0,vp:0,ex:0,ey:0,blink:2,talk:null,next:2.2,mus:0,np:0,nr:0,ny:0,act:null,wait:16,gl:0,spin:9,sleep:0,sx:0,sy:0,sac:1,you:0,roll:0,nod:0,lift:0,mouth:-.04,hold:0,speed:0,idle:false,react:0,side:1,hyp:0,clock:0,rnd:0,tick:0,crush:0,py:0,pp:0,hx:0,hv:0,hy:0,hw:0,crew:0,out:0};
// turn a line into a timeline of what is on screen, how open the mouth is, and when he breaks
const VOW={a:.17,o:.15,e:.11,u:.1,i:.085,y:.07,m:-.04,b:-.04,p:-.04,f:0,v:0};
function score(l){const ev=[];let t=.15,x='';const put=(d,o={})=>{ev.push({t,x,m:-.04,g:0,...o});t+=d},type=(w,sp=.055)=>{for(const c of w){x+=c;const k=c.toLowerCase(),L=/[a-z]/.test(k);
    put(sp+(/[.?!]/.test(c)?.32:c===','?.16:0),{m:L?(k in VOW?VOW[k]:.045):-.04,o:'ouw'.includes(k)?1:'ei'.includes(k)?-.55:0,beat:x.length<2||x[x.length-2]===' '})}};
  for(const p of l.split(/(\[[^\]]+\]|<[^>]+>|\{[^}]+\}|\^)/)){if(!p)continue;
    if(p==='^')put(.5,{gaze:1});
    else if(p[0]==='{')put(.05,{act:p.slice(1,-1)});
    else if(p[0]==='['){const w=p.slice(1,-1),b=x;for(let i=0;i<3;i++){x=b+(w+'-').repeat(i);put(.02,{m:-.04});x+=w+'-';put(.13,{m:.13,g:.55,jerk:i%2?-1:1})}x=b;put(.02,{g:.3})}
    else if(p[0]==='<'){const[a,c]=p.slice(1,-1).split('|'),b=x;type(a);put(.42,{gaze:1});for(let i=0;i<3;i++){x=b+(i%2?a:c.slice(0,2+i*2));put(.09,{g:1,jerk:i%2?-1:1,m:.08})}x=b;type(c,.045)}
    else type(p)}
  ev.end=t;return ev}
// his voice: off until someone presses the speaker. Files and timing: assets/head/voice, made by .private/head-voice.
// To change the voice, replace that folder. A line with no recording, or one said over the radio, stays a caption.
const V={on:false,ctx:null,out:null,pack:null,src:null,buf:new Map()},VK='jt-voice',VER='?v=3';
function hush(){if(V.src){try{V.src.stop()}catch(e){}V.src=null}}
function fetchLine(l){const p=V.pack&&V.pack[l];if(!p)return null;if(!V.buf.has(l)){if(V.buf.size>12)V.buf.delete(V.buf.keys().next().value);V.buf.set(l,fetch('/assets/head/voice/'+p.f+'.mp3'+VER).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>V.ctx.decodeAudioData(b)).catch(()=>{V.buf.delete(l);return null}))}return V.buf.get(l)}
function speak(l,q){const p=V.pack&&V.pack[l],R=window.jtRadio;if(!V.on||!p||!V.ctx||V.ctx.state!=='running'||R&&R.on)return;q.wait=st.clock+1.5;     // captions hold for a moment while the sound loads
  fetchLine(l).then(b=>{if(st.talk!==q||!q.wait)return;q.wait=0;q.at=st.clock;if(!b||!V.on||document.hidden||R&&R.on)return;const s=V.ctx.createBufferSource();s.buffer=b;s.connect(V.out);hush();V.src=s;let t=0;p.c.forEach((d,i)=>{t+=d/100;if(q.ev[i])q.ev[i].t=t});q.ev.end=p.d;q.v={p,t0:V.ctx.currentTime+.03};s.start(q.v.t0)})}
async function voice(on,quiet){V.on=on;vb.setAttribute('aria-pressed',on);vb.classList.toggle('on',on);try{localStorage.setItem(VK,on?1:0)}catch(e){}if(!on){hush();return}
  try{V.ctx=V.ctx||new(window.AudioContext||window.webkitAudioContext)();if(!V.out){V.out=V.ctx.createGain();V.out.gain.value=.9;V.out.connect(V.ctx.destination)}V.ctx.resume();V.pack=V.pack||await fetch('/assets/head/voice/voice.json'+VER).then(r=>r.json());if(V.on&&!quiet){st.sleep=0;st.last=st.clock;if(st.talk)say(st.talk.l);else{say(st.nextLine||pick());st.nextLine=null}}}catch(e){voice(false)}}
const vb=document.createElement('button');vb.type='button';vb.className='vo';vb.setAttribute('aria-label','His voice');vb.setAttribute('aria-pressed','false');vb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>';
{const c=document.createElement('style');c.textContent='.vo{position:fixed;left:16px;top:16px;z-index:2;width:46px;height:46px;border-radius:50%;display:none;place-items:center;padding:0;background:#0a0c0de6;border:1px solid #2f3a3e;color:#e9efed;cursor:pointer}.has-head .vo{display:grid}.vo svg{width:22px;height:22px;fill:currentColor;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.vo .w,.vo .x{fill:none}.vo .w,.vo.on .x{display:none}.vo.on .w{display:inline}.vo.on{color:#8ff5cf}.vo:focus-visible{outline:2px solid #8ff5cf;outline-offset:2px}';document.head.appendChild(c)}
vb.addEventListener('pointerdown',e=>e.stopPropagation());vb.onclick=()=>voice(!V.on);document.body.appendChild(vb);
try{if(localStorage.getItem(VK)==='1'){addEventListener('pointerdown',function f(e){removeEventListener('pointerdown',f,true);if(!V.on&&!vb.contains(e.target))voice(true,true)},true)}}catch(e){}       // chosen before: comes back at the first tap, because browsers won't allow it sooner
function say(l){hush();const h=l[0]==='*',q={l,ev:score(h?l.slice(1):l),h,at:st.clock,i:-1};st.talk=q;$('say').firstChild.textContent='';speak(l,q);st.next=1e9;st.side=Math.random()<.5?0:1;$('say').className='on'}
let bag=[],met=false,greeted=false;let seen=0;try{seen=+localStorage.getItem('jt-head')||0;localStorage.setItem('jt-head',Math.min(seen+1,99))}catch(e){}
const pick=()=>{if(!met){met=true;return seen?AGAIN[(seen-1)%AGAIN.length]:INTRO[0]}const mixUp=a=>a.slice().sort(()=>Math.random()-.5);if(!bag.length)bag=[...mixUp([...LINES,...XMAS,...NEWYEAR,...CLOCK]),...(greeted?[]:mixUp(XMAS).slice(0,1))];greeted=true;return bag.pop()},any=a=>a[Math.random()*a.length|0];
// things he does without being asked, in no order you can learn: [seconds, how often]
const ACTS={apart:[1.6,2],spin:[1.7,2],back:[2.6,1],roll:[2.2,1],melt:[4.5,2],many:[5,2],drain:[7,2],etch:[8,1],stare:[4,2],close:[4.5,2],static:[3.4,2],peel:[5.5,2],crew:[8,2],hollow:[9,2],slip:[5,2],regen:[7.5,2],eyes:[7,2],boxes:[7.5,2],lag:[5.5,2],lowres:[5.5,2],mosh:[5,2],smear:[5,2],pair:[8.5,2],forget:[8,2],think:[5.5,2]};
let lastAct='';
function act(n){if(calm)return;if(!n){const p=Object.keys(ACTS).filter(k=>k!==lastAct).flatMap(k=>Array(ACTS[k][1]).fill(k));n=any(p)}
  lastAct=n;st.act={n,t:0,d:ACTS[n][0]*(.8+Math.random()*.5),dir:Math.random()<.5?-1:1};if(n==='apart'){st.gl=1;st.spin=0}else if(n!=='stare'&&n!=='close')st.gl=Math.max(st.gl,.45)}
const move=e=>{const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;st.speed+=Math.hypot(x-st.mx,y-st.my);st.mx=x;st.my=y;st.last=st.clock;st.idle=false;if(st.sleep>.6&&!st.talk){st.sleep=0;st.gl=.7;st.vp-=2.5;say(any(WAKE))}};
addEventListener('pointermove',move);
const shift=()=>36/innerHeight;
$('head').addEventListener('pointerdown',e=>{move(e);if(Math.hypot(st.mx*innerWidth,(st.my-shift())*innerHeight)<Math.min(innerWidth,innerHeight)*.5){st.vp-=2.2;st.blink=0;st.gl=.8;if(!st.act)act();if(!st.talk||Math.random()<.5)say(any(POKE))}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)st.out=Date.now();else if(st.out&&Date.now()-st.out>20000){st.out=0;st.last=st.clock;if(!st.talk){st.line=any(GONE);st.next=st.clock+.6}}});
let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth<wide*.8&&!st.talk){st.line=any(TIGHT);st.next=st.clock+.4}wide=innerWidth});
let sharp=1,slow=0;                                         // drops sharpness if a device can't keep up
const tex=()=>{const x=new THREE.DataTexture(null,U.res.value.x,U.res.value.y,THREE.RGBFormat);x.minFilter=x.magFilter=THREE.LinearFilter;return x};
function size(){const w=innerWidth,h=innerHeight,d=cl(devicePixelRatio||1,1.5,2)*sharp;ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(6.7,4.5/cam.aspect);cam.setViewOffset(w,h,0,h*shift()/2,w,h);
  U.freq.value=cl(h/cam.position.z*2.17/4.1,30,84);U.res.value.set(Math.floor(w*d),Math.floor(h*d));for(const q of[U.prev,PU.cur,PU.old]){if(q.value)q.value.dispose();q.value=null}U.prev.value=tex()}
const zero=new THREE.Vector2(),on={slice:0,melt:0,echo:0,one:1,col:.9};
addEventListener('resize',size);
function step(dt){const t=st.clock+=dt,k=n=>Math.min(1,dt*n),away=t-st.last;if(!calm)T.value+=dt;let mx=st.mx,my=st.my-shift();
  // what he is looking at: you, the pointer, or nothing much
  if(away>6){mx=Math.sin(t*.4)*.5+Math.sin(t*.93)*.15;my=Math.sin(t*.27)*.25}
  st.you=Math.max(0,st.you-dt);if(st.you>0){mx*=.15;my=.02}
  if((st.sac-=dt)<0){st.sac=.25+Math.random()*1.9;const far=Math.random()<.13?3.2:1;st.sx=(Math.random()-.5)*.075*far;st.sy=(Math.random()-.5)*.045*far;if(!st.talk&&Math.random()<.12)st.you=1.4}
  // left alone long enough, he nods off
  const Q=window.jtRadio;if(Q)Q.tick(dt);const M1=Q&&Q.on;if(M1&&V.src)hush();const N=M1?(st.N=Q.nod):st.N||{};st.mus+=((M1?1:0)-st.mus)*k(2);const bass=Q&&!calm?Q.bass*st.mus:0;
  if(M1&&Q.fresh&&!st.talk&&!calm){const l=Q.fresh;Q.fresh=null;st.next=t+1.2;st.line=l}else if(M1&&Q.fresh&&calm){st.line=Q.fresh;Q.fresh=null;st.next=t+1.2}
  const doze=away>60&&!st.talk&&!M1?1:0;st.sleep+=(doze-st.sleep)*k(doze?.35:9);
  st.speed*=Math.exp(-dt*1.6);if(st.speed>9&&!st.talk){st.speed=0;say(any(FAST))}
  if(away>26&&!st.idle&&!st.talk&&!M1){st.idle=true;say(any(IDLE))}
  if(t>st.next&&!st.talk){if(st.line){const l=st.line;st.line='';say(l)}else if(st.sleep<.2){const l=st.nextLine||pick();st.nextLine=null;say(l)}else st.next=t+3}
  if(st.hold<t){st.hold=t+9+Math.random()*16;if(!st.talk&&t>8){st.gl=Math.max(st.gl,.35);const m=any(['mosh','split','smear','slip','lod','']);if(m==='slip')st.tick=.5;else if(m==='lod')st.crush=.45;else if(m)fx[m]=1}}                        // a small slip now and then
  let open=-.04+.05*st.sleep,after=0,h=0,rd=0;
  if(st.talk&&st.talk.wait){if(t>st.talk.wait){st.talk.wait=0}st.talk.at=t}
  if(st.talk){const q=st.talk,e=q.ev;h=q.h?1:0;if(q.v){if(V.src&&!(M1||document.hidden))q.at=t-(V.ctx.currentTime-q.v.t0);else{hush();q.v=null}}   // while he speaks, the sound is the clock
   while(q.i+1<e.length&&e[q.i+1].t<=t-q.at){const v=e[++q.i];$('say').firstChild.textContent=v.x;open=v.m;if(v.act)act(v.act);
      if(v.g>st.gl)st.gl=v.g;if(v.g>=1&&st.spin>2)st.spin=0;if(v.g>=1){fx.split=1;fx.mosh=Math.max(fx.mosh,.7)}if(v.jerk){st.yaw+=v.jerk*.07;st.roll+=v.jerk*.05}if(v.gaze)st.you=1.3;
      if(v.beat){st.vp+=.12+Math.random()*.3;st.lift=Math.random()<.3?.05:st.lift*.5;if(Math.random()<.25)st.nod=(Math.random()-.5)*.22}}
    if(q.i>=0&&t-q.at<e.end){open=e[q.i].m;rd=e[q.i].o||0;if(q.v){const m=q.v.p.m,x=(t-q.at)*30,a=+m[Math.floor(x)]||0,b=+m[Math.floor(x)+1]||0;open=-.04+.21*(a+(b-a)*(x%1))/9}}else if(t-q.at>=e.end){after=1;st.you=Math.max(st.you,.1)}
    if(t-q.at>e.end+2.8){$('say').className='';q.v=null;V.src=null;st.talk=null;st.next=t+4+Math.random()*6;st.nextLine=pick();if(V.on)fetchLine(st.nextLine)}}
  else{st.nod*=1-k(.8);st.lift*=1-k(2)}
  // head on a spring, with a little sway so it is never quite still
  const swx=calm?0:Math.sin(t*.61)*.035+Math.sin(t*1.37)*.012,swy=calm?0:Math.sin(t*.47+1)*.022;
  st.vy+=((cl(mx*.85,-.8,.8)*(1-st.sleep)+swx-st.yaw)*26-st.vy*7)*dt;st.yaw+=st.vy*dt;st.vp+=((cl(-my*.5,-.42,.42)*(1-st.sleep)+st.sleep*(.36+.03*Math.sin(t*1.5))+swy-st.pit)*26-st.vp*7)*dt;st.pit+=st.vp*dt;
  st.roll+=(st.nod+st.sleep*.16+(calm?0:Math.sin(t*.5)*.03)-st.roll)*k(4);
  st.ex+=(cl(mx*.9-st.yaw*.55,-.42,.42)+st.sx-st.ex)*k(26);st.ey+=(cl(-my*.6-st.pit*.55,-.28,.28)+st.sy-st.ey)*k(26);
  U.jaw.value+=(open-U.jaw.value)*k(20);U.round.value+=(rd-U.round.value)*k(14);st.react+=(after-st.react)*k(6);U.smile.value=.5*st.react;             // joke lands: one eyebrow and a smirk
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
    if(an==='hollow'){ry=(ss(0,.24,p)+ss(.76,1,p))*Math.PI*A.dir+Math.sin(A.t*.95)*.42*ss(.12,.25,p)*ss(.88,.75,p);st.wait=6}
    if(an==='static')tz=-1.5*ss(0,.08,p)*ss(1,.8,p);if(an==='peel')tz=-1.5*ss(0,.3,p)*ss(1,.72,p);
    if(an==='lag')ry=Math.sin(A.t*2.3)*1.05*ss(0,.12,p)*ss(1,.8,p)*A.dir;
    if(an==='think')tz=1.7*ss(0,.16,p)*ss(1,.86,p);
    if(an==='close')tz=2.1*Math.sin(Math.PI*p)**.6;if(an==='close'||an==='stare'){st.you=.3;st.blink=Math.max(st.blink,.3)}if(p>=1){st.act=null;st.wait=5+Math.random()**2*20}}
  else if(st.sleep<.2&&(st.wait-=dt)<0)act();
  // inside out: past the half turn you are looking into the back of his face
  const yawAll=st.yaw+ry+st.ny,inn=an==='hollow'&&Math.cos(yawAll)<0?1:0;if(inn!==U.hollow.value){U.hollow.value=inn;st.gl=.7}hole.visible=!inn&&U.peel.value<.03;eyes.forEach(e=>{e.b.position.z=inn?.075:0;e.b.scale.setScalar(inn?.86:1)});
  const pk=(n,a,b)=>an===n?ss(0,a,A.t/A.d)*ss(1,b,A.t/A.d):0;U.peel.value=pk('peel',.3,.72);st.crew=pk('crew',.14,.86);
  // the modern ways to break
  const pr=A?A.t/A.d:0,q8=x=>Math.floor(x*8+.5)/8,wrong=an==='regen'&&pr>.3&&pr<.78;
  st.tick=Math.max(0,st.tick-dt);st.crush=Math.max(0,st.crush-dt);
  const sl=an==='slip'?Math.min(3,Math.floor(pr*9))/3*(pr<.8?1:pr<.86?-.35:0):wrong?.45:st.tick>0?.35:0;U.slip.value.set(calm?0:.27*sl*(A?A.dir:st.side?1:-1),calm?0:-.1*sl);
  eyes.forEach((e,i)=>e.b.parent.position.set((i?.255:-.255)+U.slip.value.x,.045+U.slip.value.y,.548-Math.abs(sl)*.035+U.lod.value*.14));hole.position.x=U.slip.value.x;hole.position.y=-.6+U.slip.value.y;hole.position.z=.52-Math.abs(sl)*.42;
  U.lod.value=calm?0:an==='lowres'?Math.min(4,Math.floor(pr*7))/4*(pr<.82?1:0):st.crush>0?.4:0;
  if((st.ht=(st.ht||0)+dt)>.034){st.ht=0;const H=U.hist.value;H.copyWithin(1,0,15);H[0]=yawAll}U.lag.value+=((an==='lag'?1:0)-U.lag.value)*k(5);if(U.lag.value<.004)U.lag.value=0;
  const many=an==='eyes'?1:wrong?.6:0;more.forEach(e=>{const s=an==='eyes'?ss(.04+e.n*.055,.1+e.n*.055,pr)*ss(.97-e.n*.012,.9-e.n*.012,pr):wrong&&e.n<4?1:0;e.g.visible=s>.01&&!inn;if(!e.g.visible)return;e.g.scale.setScalar(e.k*s*(1+.18*Math.sin(Math.min(1,s)*3.14)));e.op.value=Math.abs(Math.sin(t*.9+e.n*2.1))<.07?.04:1;e.b.rotation.set(st.ey+.25*Math.sin(t*1.3+e.n*2),st.ex-st.yaw*.3+.35*Math.sin(t*.8+e.n*1.7),0,'YXZ')});
  const dk=n=>{fx[n]*=Math.exp(-dt*(n==='mosh'?1.7:3.2));if(fx[n]<.02)fx[n]=0};['mosh','split','smear','noi'].forEach(dk);
  if(an==='mosh'){fx.mosh=ss(0,.1,pr)*ss(1,.8,pr);fx.split=.35}if(an==='smear')fx.smear=ss(0,.3,pr)*ss(1,.75,pr);
  if(an==='regen'){fx.noi=q8(Math.max(ss(.02,.2,pr)*ss(.46,.32,pr),ss(.62,.76,pr)*ss(.97,.82,pr)));st.blink=Math.max(st.blink,.3)}else fx.noi=0;
  for(const n in fx)PU[n].value=calm?0:fx[n];PU.mv.value.set((yawAll-(st.ly||0))*innerHeight*.28*ren.getPixelRatio(),-(st.pit-(st.lp||0))*innerHeight*.28*ren.getPixelRatio());st.ly=yawAll;st.lp=st.pit;
  // two answers side by side, then only one is kept; a head that forgets itself from the top; eyes that wait
  st.pair=an==='pair'&&!calm?ss(0,.13,pr)*ss(.98,.84,pr):0;st.pair2=ss(.84,.72,pr);
  const kp=an==='forget'&&!calm?pr<.45?1.25-1.7*Math.floor(ss(.04,.45,pr)*14)/14:pr<.8?-.45:-.45+1.7*Math.floor(ss(.8,.97,pr)*14)/14:3;U.keep.value=kp;eyes.forEach(e=>{e.b.visible=kp>.1});hole.scale.y=kp<0?.55:1;if(kp<0)hole.position.y-=.04;
  U.think.value+=((an==='think'&&pr<.8?1:0)-U.think.value)*k(12);
  st.see=an==='boxes'&&!calm?pr:0;
  // hair: lags behind the head, flares when he spins, stands up when something is wrong
  const wy=cl((yawAll-st.py)/dt,-9,9),wp=cl((st.pit-st.pp)/dt,-6,6);st.py=yawAll;st.pp=st.pit;st.hv+=((-wy*.035-st.hx)*130-st.hv*9)*dt;st.hx=cl(st.hx+st.hv*dt,-.16,.16);st.hw+=((-wp*.03-st.hy)*130-st.hw*9)*dt;st.hy=cl(st.hy+st.hw*dt,-.1,.1);
  U.sway.value.set(calm?0:st.hx,calm?0:Math.abs(st.hy)*.4,calm?0:st.hy);const up=calm?0:Math.max(an==='static'&&A.t<A.d*.72?1:0,an==='static'?0:Math.min(.32,Math.max(0,Math.abs(wy)-2)*.06),st.gl>.55?.22:0);U.rise.value+=(up-U.rise.value)*k(up>U.rise.value?11:3.2);if(an==='static'&&A.t<A.d*.7&&Math.random()<dt*3)st.gl=Math.max(st.gl,.4);
  st.blink-=dt;if(st.blink<-.15)st.blink=Math.random()<.18?.12:1.2+Math.random()*4.5;const near=ss(.9,.1,Math.hypot(st.mx,st.my));
  U.pup.value+=((away<6?.15+.07*near:.17)-U.pup.value)*k(3);const lid=st.blink<0?1:Math.max(cl(st.ey*.5,0,.2),st.talk?0:(N.lids||0)*st.mus,st.sleep*.86,.12*st.react);
  const br=calm?0:Math.sin(t*1.25);root.position.y=-.06+br*.03+(calm?0:Math.sin(t*.43)*.03)-st.sleep*.06;root.scale.set(1+br*.006,1+br*.009,1+br*.012);root.position.z=tz+nz*st.mus;root.position.y+=nb*st.mus;root.scale.multiplyScalar(1+bass*.035);root.rotation.set(st.pit+st.np,yawAll,st.roll+rz+st.nr);
  if(st.crew>0){root.scale.multiplyScalar(1-(cam.aspect<1?.52:.4)*st.crew);root.position.y+=.02*st.crew}
  U.lid.value+=(lid-U.lid.value)*k(30);eyes.forEach(e=>e.b.rotation.set(st.ey,st.ex+(inn?Math.PI:0),0,'YXZ'))}
function draw(){const d=ren.getPixelRatio();for(const k of['melt','echo','one'])if(Math.abs(U[k].value-on[k])<.002)U[k].value=on[k];aim(root);U.ctr.value.set(innerWidth*d*(.5-st.yaw*.02),innerHeight*d*(.5+shift()/2+.04+st.pit*.02));ren.clear();ren.render(bg,bc);
  if(st.pair>.001){const p=st.pair,tall=cam.aspect<1,P=root.position.clone(),R=root.rotation.clone(),S=root.scale.clone(),t0=T.value,j0=U.jaw.value,o=(tall?.62:.74)*p,z=1-(tall?.5:.4)*p;U.thick.value=1+.8*p;
    for(const s of[-1,1]){const m=s>0?st.pair2:1;if(m<.01)continue;root.position.set(P.x+(tall?0:s*o),P.y-(tall?s*o-.02:0),P.z);root.scale.copy(S).multiplyScalar(z*m);root.rotation.set(R.x+(s>0?.05*p:0),R.y+(tall?0:-s*.2*p),R.z+(s>0?.12*Math.sin(st.clock*1.7)*p:0));T.value=t0+(s>0?6*p:0);U.jaw.value=s>0?j0*(1-p)+p*(.05+.06*Math.sin(st.clock*2.3)):j0;aim(root);ren.render(scene,cam)}
    root.position.copy(P);root.rotation.copy(R);root.scale.copy(S);T.value=t0;U.jaw.value=j0;U.thick.value=1;aim(root)}
  else ren.render(scene,cam);
  if(st.crew>.001){crew=crew||mini();const n=cam.aspect<1?6:7,hh=Math.tan(.2269)*cam.position.z,hw=hh*cam.aspect,rx=Math.min(1.45,hw-.27),ry=Math.min(1.13,hh-.36),c=st.crew,g=crew.g;U.thick.value=2.6;
    for(let i=0;i<n;i++){const a=i/n*6.28319+st.clock*.32+(1-c)*2.5,e=ss(i/n*.45,.55+i/n*.45,c),wob=st.clock*2.1+i*1.7;if(e<.01)continue;g.position.set(Math.cos(a)*rx*e,-.02+Math.sin(a)*ry*e,-.25);g.scale.setScalar(.27*e+.001);g.rotation.set(Math.sin(a)*.32+.06*Math.sin(wob)+st.pit*.3,-Math.cos(a)*.5+.08*Math.sin(wob*.7),.16*Math.sin(wob*.5));aim(g);crew.e.forEach(b=>b.rotation.set(st.ey,st.ex+.25*Math.sin(i*2.4+st.clock*.8),0,'YXZ'));ren.render(crew.s,cam)}
    U.thick.value=1;aim(root)}
  if(st.see||st.saw)label(st.see||9);st.saw=st.see>0;
  if(U.echo.value>0)ren.copyFramebufferToTexture(zero,U.prev.value);
  if(fx.mosh+fx.split+fx.smear+fx.noi>0&&!calm){if(!PU.cur.value){PU.cur.value=tex();PU.old.value=tex();st.post=false}ren.copyFramebufferToTexture(zero,PU.cur.value);if(!st.post)ren.copyFramebufferToTexture(zero,PU.old.value);ren.render(post,bc);if(fx.mosh>0)ren.copyFramebufferToTexture(zero,PU.old.value);st.post=fx.mosh>0}else st.post=false}
let was=0;function frame(now){const ms=now-was;if(ms<250){slow=slow*.95+ms*.05;if(slow>34&&sharp>.5){sharp*=.8;slow=16;size()}}const dt=Math.min(.04,(now-was)/1000||.016);was=now;step(dt);draw();if(ready){ready=false;document.documentElement.classList.add('has-head')}requestAnimationFrame(frame)}
size();requestAnimationFrame(frame);
}
