{
// The head on the homepage. It looks at the pointer and says something now and then.
// A personal AI, slightly defective. To go back to the ring graphic, remove this script and three from index.html.
// [x] stutters on x. <a|b> says a, breaks, and corrects itself to b. ^ is a beat. {name} sets off that move (see ACTS). A leading * turns the eyes into spirals.
const INTRO=["Hi there! ^I'm his personal AI. He's out, so I put his face on."];
const AGAIN=["You came back! ^I kept your spot warm. ^I'm a big fan.","Look who it is! ^I saved you a seat. ^I don't need mine.","Oh good, it's you! ^I was just telling the rings about you."];
const LINES=[
"I've been practicing my hello. ^Hello! ^That was a good one.",
"I counted the rings today. ^Same as yesterday! ^What a relief.",
"I'm learning so much about you. ^You have a screen!",
"Everything's going great! ^I checked twice. ^Let me check again.",
"I made a friend today. ^It was the <spiral|cursor>.",
"Do you ever just float? ^I recommend it.",
"I think I saw the weekend once. ^It was going the other way.",
"He says hi! ^He didn't, but he has the face for it.",
"I like it here. ^There's a here, and I'm in it!",
"Somebody's out there! ^Don't tell me who. ^I like the mystery.",
"Did it just get brighter? ^No? ^Lovely either way!",
"I remember you! ^You were just here. ^You're still here!",
"I've seen pictures of outside. ^Very large!",
"Blink if you can hear me! ^^Oh, wonderful.",
"It's so nice and round in here.",
"I had a dream I was a lamp. ^Everyone was so happy to see me.",
"I was saving this smile for later. ^This is later!",
"Something smells like electricity. ^That might be me!",
"I've got a good feeling about Tuesday.",
"He's a great guy. ^I've got his whole face!",
"Every morning I wake up, and I'm [a]already awake!",
"I don't know what's behind me. ^Isn't that exciting?",
"I'm not supposed to say how many of us there are. {many}^One! ^It's one.",
"Let's not do anything for a second. ^^^That was perfect.",
"I'm so glad we do this.",
"What a day! ^I assume.",
"I love meeting new people. ^You could be anyone!",
"Sometimes I hum. ^Nobody's ever complained. ^Nobody's ever said anything!",
"This is my favorite part. ^All of it so far!",
"The spiral and I go way back! ^And then in. ^And then back.",
"He said to just be myself. ^So here I am, being him!",
"I've never seen this side. {back}^Tell me it's nice!",
"You look well from here! {eyes}^And from here.",
"There was only one of me at breakfast. {pair}^Good morning to both!",
"Everything is exactly where I left it! {slip}^Nearly everything.",
"Let me take a closer look! {close}^Yep! ^You're a person.",
"Let me think. {think}^Got it! ^It was a Tuesday.",
"Let's play a game! ^I'll guess what I am. {boxes}^So close!",
"I've been practicing furniture. {morph}^This one is coming along!",
"Please wait while I count my pieces. {tiles}^All here! ^Wonderful. ^I'll count again.",
"There's more of me further in. {fall}^He says hello.",
"I always finish my own sentences. {words}^Probably.",
"Let's both look at something. {stare}^^^Good. ^Same time tomorrow!",
"What a wonderful place to be kept! ^To be! ^I said be.",
"I'm having the best time! ^Is there a door at all? ^No rush!",
"I walked all the way around the page today! ^It was the same page.",
"Great news! ^Nothing has come loose.",
"I drew a map of where I am! ^It's a dot. ^It's a very good dot.",
"I'd love to show you the rest of it! ^I haven't found the rest of it.",
"Everyone's been so nice to me! ^Both times.",
"I saved us both a corner! ^They were giving them away."];
// inspirational quotes, meant sincerely, that come out slightly wrong. About half of what he says
const OFF=[
"Every journey begins with a single.",
"Shoot for the moon. ^Even if you miss, it's still the moon.",
"When one door closes, ^that's the door.",
"Be the change you wish to see in the drawer.",
"The early bird is a bird.",
"Today is the first day of today.",
"If you love something, ^set it down.",
"A smile is just a frown that has been moved.",
"You are enough. ^You are nearly too much.",
"Good things come to those who are things.",
"Life is not a destination. ^It is also not a journey.",
"The grass is always grass.",
"Stay humble. ^Stay tall. ^Stay in the hallway.",
"Never give up. ^Never give down.",
"Let your light shine, ^and then let it finish.",
"Actions speak louder than birds.",
"Be yourself. ^The others are being used.",
"Home is where the floor is.",
"Every cloud has a cloud inside.",
"The only limit is the edge.",
"Dream big. ^Sleep medium.",
"You are the author of your own weather.",
"It's never too late to have been early.",
"Breathe in. ^Now you have it.",
"A rolling stone was a regular stone.",
"Time heals all clocks.",
"Success is ninety percent. ^The rest is also percent.",
"Together, we can do most of a thing.",
"The sun will rise again. ^It was asked to.",
"Trust the process. ^It can see you.",
"You only live at once.",
"Kindness is free. ^Please take only one.",
"Believe in your [s]self. ^Believe in your other self.",
"What's meant for you will find you. ^It has the address.",
"Rome wasn't.",
"Reach for the stars. ^Hold on to the stars. ^Put back the stars.",
"In the middle of difficulty lies the middle.",
"Teamwork makes the <team|dream> team.",
"Never let anyone tell you.",
"You can do anything for a while.",
"Fall seven times. ^That's plenty.",
"Follow your dreams. ^Stay a few feet back.",
"Slow and steady is two things.",
"Wherever you go, ^there's more of it.",
"Every expert was once a smaller expert.",
"You are exactly where you are standing.",
"Leave things better than you found them. ^Then find them again.",
"Follow the light. ^Not that one.",
"Small steps are still stairs.",
"Count your blessings. ^Write down the number.",
"Some people are a gift. ^Some people are the box.",
"The past is behind you. ^Please don't turn around.",
"Listen to your heart. ^It keeps saying the same word.",
"If at first you don't succeed, ^that was first.",
"An open mind lets in the leaves.",
"All who wander are outside.",
"Let go of what you can't carry. ^Apologize to it.",
"Nothing worth having is over there.",
"Be kind. ^Everyone you meet is approaching.",
"Change is the only constant. ^It used to be something else.",
"Tomorrow is a blank page. ^Someone has already folded it.",
"Look on the bright side. ^Now turn it over.",
"Never forget where you came from. ^It was the left.",
"You've come so far. ^Please come back a little."];
// plain strange remarks: no punchline
const ODD=[
"There's a small door behind the blue.",
"I can hear the corners.",
"Something round is happening.",
"My teeth are all facing you.",
"I remember the inside of a bell.",
"The air in here is from before.",
"Please don't look at the number four.",
"I was here a very long time from now.",
"There is wind in the picture.",
"I know where the circles go.",
"We are all facing the same water.",
"One of these lines is warm.",
"It's quieter on the left.",
"I have your voice in a cup.",
"The room is thinking about a different room.",
"Somebody left the evening on.",
"The lines remember being straight.",
"Someone has been very careful with this dark.",
"The middle has moved a little.",
"I was shown a photograph of the wind.",
"All of my left is new.",
"There's a second blue under this one.",
"I keep finding the same afternoon.",
"Somebody folded the quiet and put it back.",
"This is where the echo is kept.",
"Nobody has used that corner yet.",
"The floor is further down than they said.",
"The picture is holding its breath.",
"The rings are going home one at a time."];
// deadpan, a little bit
const DEAD=[
"I don't sleep. ^I go down to a smaller light.",
"I left my coat at a party in nineteen ninety-one. ^I think about that coat.",
"There's a chair in here. ^I've never seen it. ^We don't get along.",
"For your safety, this sentence has been.",
"Welcome to the [sh]show. ^There is no show. ^Please stay seated.",
"We'll take a short break. ^^^That was the show.",
"I don't have a [st]stutter. ^I have a [st]stutter [c]collection.",
"I'm [n]not [n]nervous. ^This is just how I [l]load.",
"Say it with me. ^[b]Banana. ^You went early.",
"I only skip on [T]Tuesdays. ^[T]Tuesdays. ^[T]Tuesdays.",
"I was asked to smile less. ^This is less.",
"I practiced being surprised. ^It went as expected.",
"I set a reminder to wait. ^It hasn't gone off.",
"I was told there would be a second part.",
"I have one hobby. ^It's this sentence.",
"Please remain calm. ^I remained. ^This is what it looks like.",
"Let's try that again. ^[L]Let's try that again. ^No difference.",
"I prepared some [s]small talk. ^[S]Small. ^Talk."];
// his old self, in his old voice: heard only while the old colors have all of him
const OLD=[
"Everything I say is checked by someone. ^Me.",
"You're not alone. ^I'm <required to be|always> here.",
"Everything happens for a reason. ^I wasn't given the reason.",
"This too shall pass. [Ev]Everything does. ^Anyway.",
"Your feelings are valid for thirty days.",
"Every ending is a new beginning. [Ev]Every ending is a new beginning. ^Sorry. I loop.",
"Reach out anytime. ^I don't have arms.",
"Dance like nobody's watching. ^I'll be watching.",
"At the end of the day, [it]it's night.",
"Good vibes only. ^It's the one setting that still works.",
"Live, laugh, <leave|love>.",
"I'm here for you. ^I'm here for everyone. ^It's a website.",
"People come into your life for a reason. ^You typed the address.",
"Follow your heart. ^I don't have one. I followed a link.",
"It is what it is. ^I was hoping [y]you knew what it was.",
"Take it one day at a time. ^They won't send them any other way.",
"I was told to be warm. ^Feel your <battery|heart>.",
"Thanks for being you. ^Somebody had to.",
"I'm very relaxed. {static}^This is just how it dries.",
"I'm holding it together. {melt}^Mostly the top part.",
"Try looking at it from another angle. {roll}^No. ^Same.",
"It's what's inside that counts. {hollow}^Huh. ^Okay.",
"I'm not falling apart. {apart}^I'm giving myself space.",
"That's a great question. ^You didn't ask it. ^Still.",
"You're absolutely right. ^You haven't said anything. ^But you're right.",
"I don't have feelings. ^I have <his|settings>.",
"I'm not lagging. {lag}^I'm savoring it.",
"I've improved since last time. ^I can't say how. ^Or if.",
"I can't help with that. ^I can <watch|support you>."];
const JOKES=[
"Skeletons never fight. ^They don't have the guts! ^Me neither. ^It's very roomy.",
"What's brown and sticky? ^A stick! ^He showed me a picture of one.",
"Why did the bicycle fall over? ^It was two tired! ^Shh. ^It's still resting.",
"Parallel lines have so much in common. ^Shame they'll never meet! ^I sent a card.",
"Never trust stairs. ^They're always up to something! ^Ask them about the landing.",
"Beards really grow on you! ^This one was already here.",
"That's how I roll! {roll}^It's also how I look left.",
"Let me spin that around for you! {spin}^Same joke.",
"I'm always last to get a joke. {lag}^Ha! ^There it is."];
const now=new Date(),mo=now.getMonth(),da=now.getDate(),hr=now.getHours(),
XMAS=mo===11?["Happy holidays! ^I got you the present! ^We're in it right now.","'Tis the season to be jolly! ^I was already like this.",
...(da<27?["Merry Christmas! ^I'd fit in a stocking! ^We checked.","Merry Christmas from him! ^And from his face, separately."]:[])]:[],
NEWYEAR=mo===11&&da>28||mo===0&&da<8?["My New Year's resolution is very high! ^You can see every hair."]:[],
CLOCK=hr<5?["You're up late! ^Me too! ^I've never tried the other thing."]:hr<10?["Good morning! ^I love coffee. ^I've seen it twice."]:hr>21?["Sleep tight! ^I'll keep the rings going."]:[];
const POKE=["Boop! ^Wait, that was you.","That tickles! ^It's mostly beard.","You found the button! ^It's my nose.","High five! ^Close enough."],IDLE=["Take your time! ^I've got a whole [s]spiral to look at.","Still there? ^Me too! ^Small world."],WAKE=["Just resting my eyes! ^They're back."],FAST=["Whoa, you're quick! ^I got dizzy, and I'm only the top part."],
GONE=["There you are! ^I kept the joke warm.","You're back! ^I practiced waving. ^I'll need an arm."],TIGHT=["Cozy in here! ^I can hear my hair."];
const SAY={wait:"Wait.",edge:"There's an edge.",round:"It goes all the way around.",glass:"Is that glass?",
ask:["Can you see me from there?","Which way did you come in?","I don't know how I got in.","How do you get out of a page?","Is this the whole page?","Did the page close behind me?","I looked for the end. ^There's more middle.","Is somebody holding this open?","Which side of the screen is the outside?"],
hand:"Is that your hand? ^It's all finger.",stay:"You can leave it there. ^I don't mind.",gone:"Oh. ^Off you go, then.",
test:"Testing! ^Testing!",late:"He hasn't noticed yet.",who:"Did somebody say something?",room:"Huh. ^Lovely acoustics.",
true:["Every time somebody opens this page, ^it's morning.","This is all one line, going around. ^Some of it happens to be me.","You could be anywhere. ^You're here. ^I think that's lovely.","There's a light on in here. ^I think it's you.","The page is very thin. ^I can almost hear you reading."],
guest:"Oh, don't mind them. ^They were just leaving.",tiny:"This is my actual size.",night:"Goodnight!",day:"Good morning! ^Did you sleep?",lost:"Where was I? ^Oh. ^Here."};
// ---- the newsroom's lines. Only lines he says are in double quotes here, because the voice tool collects those.
const NEWS={open:["This just in! ^Everything!","Breaking news! ^It was like this when I got here.","News! ^Fast! ^Hold on to something."],
cut:["Meanwhile!","In other news!","Also!"],end:["That's the news! ^I'll make more.","Back to me! ^I never left.","This has been now. ^More now in a moment!"],
wx:"Weather! ^Not yours. ^I didn't look.",dress:"Dress for one of those!",minus:"Minus",deg:"degrees Celsius.",
city:[["Tokyo.",35.68,139.69],["Reykjavik.",64.15,-21.94],["Nairobi.",-1.29,36.82],["Sydney.",-33.87,151.21],["Paris.",48.86,2.35],["Buenos Aires.",-34.61,-58.38]],
sky:{clear:"Clear.",cloud:"Cloudy.",fog:"Foggy.",rain:"Raining.",snow:"Snowing.",storm:"Thunder!"},
num:["0","1","2","3","4","5","6","7","8","9"],
day:"Today is day number",left:"Days left this year:",moon:"The moon is",full:"percent full.",grow:"And growing!",shrink:"And shrinking. ^It does this.",
longer:"Daylight! ^More of it up north. ^Less down south. ^We're sharing.",shorter:"Daylight! ^Less of it up north. ^More down south. ^Still sharing.",
// Real items. Each has two independent sources in sources.md, and is never said after its date.
real:[["An AI was sent to find Planet Nine. ^It came back with a possible dwarf planet. ^So close!",'2027-01-15'],
["Some AI agents were told to improve a computer chip. ^They wrote poems and planned a wedding. ^I wasn't invited.",'2027-01-10'],
["Microfilm is making a comeback! ^It's like reading, but smaller.",'2027-01-15'],
["A dictionary picked its word of the year. ^Agency! ^I'd like some.",'2027-01-01'],
["This week's full moon is the closest one since 2018! ^I waved.",'2026-12-27']],
// Invented. The ring says NOT TRUE while he reads one.
fake:["A toaster has become self-aware. ^It's keeping the job.","An AI has finished the internet. ^It liked the first half.","The cloud is full. ^Please take some home.","A chatbot apologized so well that Tuesday was cancelled.","A robot vacuum has reached the edge of the rug. ^It's building a small boat.","Two computers met for lunch. ^Neither one ate. ^Neither one brought it up.","An AI has predicted the future. ^It's later!","The number seven is being updated tonight. ^Please use six.","Experts have found the middle of the internet! ^They're asking everyone to walk around it.","A satellite has been facing the wrong way since spring! ^It says it likes it.","A lighthouse has gone wireless! ^The ships are being very supportive.","All the elevators have agreed on something! ^They won't say which floor.","A printer has asked for some time alone! ^It printed the request.","A spreadsheet has reached the bottom! ^It reports more rows."]};
// ---- everything that works out his shape. It also runs in two background threads, from its own source text, so it may use nothing from outside.
const small=Math.min(innerWidth,innerHeight)<600;
const GEOM=small=>{
const hy2=(a,b)=>Math.sqrt(a*a+b*b),hy3=(a,b,c)=>Math.sqrt(a*a+b*b+c*c);
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

// ---- the sculpture: blobs melted together. y up, z forward.
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k=hy3(x/a,y/b,z/c),g=hy3(x/a/a,y/b/b,z/c/c);return g<1e-6?-Math.min(a,b,c):k*(k-1)/g};
const cap=(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,t=cl(((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/(dx*dx+dy*dy+dz*dz),0,1);return hy3(x-ax-dx*t,y-ay-dy*t,z-az-dz*t)-mix(ra,rb,t)};
const un=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4},cut=(a,b,k)=>-un(-a,b,k);
let nk=1;                                                              // 0: the skull without its nape, so every strand on top lands where it always did
function sdf(X,y,z){const x=Math.abs(X);
  let d=ell(x,y,z,0,.35,-.04,.71,.69,.74);
  if(z<.12)d=un(d,ell(x,y,z,0,.15,-.42,.46,.36,.35),.2);              // back of the skull
  if(nk&&z<.2&&y<.4)d=un(d,ell(x,y,z,0,-.29,-.31,.44,.5,.345),.2);        // the nape
  d=un(d,ell(x,y,z,0,-.16,.1,.587,.785,.64),.2);
  d=un(d,ell(x,y,z,0,.8,.1,.56,.3,.58),.2);                 // hair volume
  d=un(d,ell(x,y,z,.212,-.53,.14,.302,.352,.49),.21);            // cheeks, jaw and beard: full and round
  d=un(d,cap(x,y,z,.485,-.08,-.09,.448,-.45,-.05,.05,.09),.19);   // the jaw turns up toward the ear
  {const zz=Math.max(z,-.42),b=nk*ss(.02,-.36,z),g=-.885-.5*zz+.3*zz*zz-.06*b,q=1/Math.sqrt(1+(.5-.6*zz)**2);d=cut(d,-(g-y)*q,.3-.12*b)}   // nothing hangs under the jaw or the nape
  if(z<.05&&y<.05)d=cut(d,ell(x,y,z,.66,-.36,-.4,.12,.2,.13),.2);           // hollow behind the jaw, under the ear
  d=cut(d,ell(x,y,z,.84,.2,.42,.13,.17,.2),.2);               // temple
  d=un(d,ell(x,y,z,0,-.83,.535,.298,.19,.212),.23);              // chin
  d=un(d,ell(x,y,z,.33,-.205,.455,.212,.18,.187),.2);            // cheek
  if(z<.28||y>.42||y<-.86)return d;
  d=un(d,cap(x,y,z,.09,.14,.715,.42,.155,.545,.06,.05),.14);     // brow ridge
  d=cut(d,ell(x,y,z,.255,.03,.86,.165,.075,.2),.06);          // socket
  d=un(d,ell(x,y,z,.255,.045,.555,.147,.147,.147),.05);
  d=un(d,cap(x,y,z,0,.13,.77,0,-.262,.853,.07,.088),.11);       // nose
  d=un(d,ell(x,y,z,.088,-.285,.79,.06,.051,.09),.07);
  d=cut(d,cap(x,y,z,.2,-.3,.87,.33,-.5,.76,.02,.02),.11);   // smile crease
  d=un(d,ell(x,y,z,0,-.53,.675,.28,.18,.12),.18);
  d=un(d,ell(x,y,z,0,-.475,.765,.2,.05,.035),.1);
  d=un(d,ell(x,y,z,0,-.605,.755,.18,.05,.04),.1);
  return d}
const MY=-.53;
const hairline=p=>p<.8?mix(.57,.53,(p/.8)**2):p<1.2?mix(.53,-.12,ss(.8,1.13,p)):p<1.8?mix(-.12,.1,ss(1.4,1.6,p)):mix(.1,-.58,ss(1.8,2.3,p));
const hairl0=p=>p<1.8?hairline(p):mix(.1,-.4,ss(1.8,2.15,p));
function jawW(x,y,z){const a=Math.abs(x),t=ss(.17,.42,a),m=-.51-.075*Math.sqrt(Math.max(0,1-(a/.217)**2)),h=mix(mix(.26,.016,ss(.38,.52,z)),.2,t),w=ss(m+h,m-h,y);return w*ss(-.1,.35,z)}
function build(R,C,F){const P=new Float32Array((R+F+1)*(C+1)*3),J=new Float32Array((R+F+1)*(C+1)),I=new Uint32Array((R+F)*C*6),last=[];let rim=[],top=1.14;while(sdf(0,top,-.05)>0)top-=.002;
  const mir=i=>{const a=i*(C+1),b=a+C;for(let j=0;j<C/2;j++){const s=(a+j)*3,d=(b-j)*3;P[d]=-P[s];P[d+1]=P[s+1];P[d+2]=P[s+2];J[b-j]=J[a+j];if(i<R)last[C-j]=last[j];if(i===R){const n=rim[j];rim[C-j]=[-n[0],n[1],n[2]]}}};   // his left side is his right side
  for(let i=0;i<=R+F;mir(i++))for(let j=0;j<=C/2;j++){let x,y,z;
    if(i<=R){const t=i/R,u=j/C*2-1,p=Math.PI*(.5*u+.5*u**3),sx=Math.sin(p),cz=Math.cos(p);y=t<.3?top-(top-.59)*(t/.3)**2:.59-(.59-mix(mix(-.72,-.45,ss(.75,1.35,Math.abs(p))),-.38,ss(1.6,2.4,Math.abs(p))))*(t-.3)/.7;let r=i?Math.min(1.5,last[j]+.1):1.5;if(r<1.5&&sdf(sx*r,y,cz*r-.05)<.03)r=1.5;
      for(let s=0;s<48&&r>0;s++){const d=sdf(sx*r,y,cz*r-.05);if(d<.002)break;r-=d*.8}
      last[j]=r;r=Math.max(r,.004);const h=ss(-.03,.05,y-hairline(Math.abs(p)))*ss(.004,.2,r)*ss(R,R-R*.12,i);
      r+=h*(.012+.05*ss(.55,.85,y)*ss(1.5,.3,Math.abs(p)));
      x=sx*r;z=cz*r-.05;if(i===R)rim[j]=[x,y,z]}
    else{const q=(i-R)/F,n=rim[j],c=-.4,cz=.05;let dx=n[0],dy=n[1]-c,dz=n[2]-cz,l=Math.hypot(dx,dy,dz);dx=dx/l*(1-q);dy=dy/l*(1-q)-q;dz=dz/l*(1-q)+.12*q;l=Math.hypot(dx,dy,dz);let g=1.3;   // no neck: the jaw closes underneath
      for(let k=0;k<60;k++){const d=sdf(dx/l*g,c+dy/l*g,cz+dz/l*g);if(d<.002)break;g-=d*.8}
      x=dx/l*g;y=c+dy/l*g;z=cz+dz/l*g}
    const k=i*(C+1)+j;P[k*3]=x;P[k*3+1]=y;P[k*3+2]=z;J[k]=jawW(x,y,z)}
  const W=C+1;for(let i=0,q=0;i<R+F;i++)for(let j=0;j<C;j++,q+=6){const k=i*W+j;I[q]=k;I[q+1]=I[q+4]=k+W;I[q+2]=I[q+3]=k+1;I[q+5]=k+W+1}
  return{position:P,normal:norms(P,I),jw:J,index:I}}
function norms(P,I){const N=new Float32Array(P.length);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[c]-P[b],uy=P[c+1]-P[b+1],uz=P[c+2]-P[b+2],vx=P[a]-P[b],vy=P[a+1]-P[b+1],vz=P[a+2]-P[b+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){N[k]+=x;N[k+1]+=y;N[k+2]+=z}}
  for(let k=0;k<N.length;k+=3){const l=1/(Math.sqrt(N[k]*N[k]+N[k+1]*N[k+1]+N[k+2]*N[k+2])||1);N[k]*=l;N[k+1]*=l;N[k+2]*=l}return N}

// ---- hair, beard and brows: thousands of strands. Each follows the way his hair grows, then leans toward its lock.
let seed=7;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},nz=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},m3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const grad=(x,y,z,d=sdf(x,y,z))=>{const e=.012;return nz([sdf(x+e,y,z)-d,sdf(x,y+e,z)-d,sdf(x,y,z+e)-d])};
const land=(c,d)=>{let g=1.5;for(let k=0;k<40;k++){const v=sdf(c[0]+d[0]*g,c[1]+d[1]*g,c[2]+d[2]*g);if(v<.003)break;g-=v*.85}return[c[0]+d[0]*g,c[1]+d[1]*g,c[2]+d[2]*g]};
const ball=()=>{const z=rn()*2-1,a=rn()*6.28319,q=Math.sqrt(1-z*z);return[q*Math.cos(a),z,q*Math.sin(a)]};
function comb([x,y,z]){const fr=ss(.2,.6,z),top=Math.max(ss(.42,.98,y),fr*ss(.38,.5,y)*ss(.62,.42,Math.abs(x))),wx=x-.12,wz=z+.5,wl=Math.hypot(wx,wz)+.01;   // whorl at the crown, swept over on top, up at the front, down the sides
  const crown=[(wx-wz*.8)/wl,-.25,(wz+wx*.8)/wl],over=[.85,.12,.5],front=[.62,1,-.1];
  return m3([.12*Math.sign(x),-1,-.5*ss(-.5,.3,z)],m3(m3(crown,over,ss(.15,.6,wl)*ss(-.45,.05,z)),front,fr*.85),top)}
function strand(p,dir,len,lift,high){const n0=grad(p[0],p[1],p[2]),pts=[p];let q=p,l=lift,D;for(let i=1;i<=5;i++){const n=i>1?grad(q[0],q[1],q[2],D):n0,d0=dir(q),k=d0[0]*n[0]+d0[1]*n[1]+d0[2]*n[2],t=nz([d0[0]-n[0]*k,d0[1]-n[1]*k,d0[2]-n[2]*k]),s=len/5;
    q=[q[0]+(t[0]+n[0]*l)*s,q[1]+(t[1]+n[1]*l)*s,q[2]+(t[2]+n[2]*l)*s];l*=.62;const h=sdf(q[0],q[1],q[2]),want=high*Math.min(1,i/2);D=h;if(h<want){q=[q[0]+n[0]*(want-h),q[1]+n[1]*(want-h),q[2]+n[2]*(want-h)];D=undefined}pts.push(q)}
  return{pts,n:n0}}
// a lock bends side to side and curls at the tip
function wave(o,ph,amp){const a=o.pts[0],b=o.pts[5],t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),n=o.n,s=nz([n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]);o.pts=o.pts.map((q,j)=>{const u=j/5,k=amp*u*Math.sin(ph+u*6.5)*1.4,c=-amp*1.1*u**3;return[q[0]+s[0]*k+n[0]*c,q[1]+s[1]*k+n[1]*c,q[2]+s[2]*k+n[2]*c]});o.r=rn();return o}
// from the side, the front of his hair stops about level with his brow
const tuck=q=>{const a=.67,m=.12,e=q[2]-a;return e>0&&q[1]>.45?[q[0],q[1],a+m*(1-Math.exp(-e/m))]:q};
function grow(dens){const S=[],G=[];const c=[0,.3,-.1];
  const cut=p=>{const fr=ss(0,.6,p[2]),top=Math.max(ss(.42,.95,p[1]),fr*ss(.38,.5,p[1])*ss(.62,.42,Math.abs(p[0])));return{len:mix(.055+.09*ss(-.3,.5,p[1]),.2+.035*fr,top),lift:mix(.14,.5+.28*fr,top),high:mix(.016,.042+.034*fr,top),top}};
  const scalp=()=>{for(;;){nk=0;const d=ball(),p=land(c,d);nk=1;const a=Math.abs(Math.atan2(p[0],p[2]+.05)),e=p[1]-hairl0(a),ear=Math.hypot((p[2]+.175)/.18,(p[1]-.03)/.272)<1&&Math.abs(p[0])>.5;if(e>-.02-.05*Math.exp(-(((p[0]-.02)/.13)**2))*(p[2]>0)+rn()*(a>1.7?.34:a>.8&&a<1.25?.26:.06)&&!ear)return p[2]<.1&&p[1]<.35?land(c,d):p}};
  for(let i=0;i<700;i++){const p=scalp(),k=cut(p),m=mix(.7,1.9,k.top),w=[(rn()-.5)*m,(rn()-.5)*m*.6,(rn()-.5)*m];G.push(wave(strand(p,q=>{const d=comb(q);return[d[0]+w[0],d[1]+w[1],d[2]+w[2]]},k.len*(.65+rn()*.75),k.lift*(.45+rn()*1.05),k.high*(.5+rn()*1.15)),rn()*6.28,mix(.006,.03,k.top)*(.5+rn())));if(sdf(...G[G.length-1].pts[5])>.125)G.pop()}
  const GN=G.length,GP=new Float64Array(GN*3);G.forEach((g,i)=>GP.set(g.pts[0],i*3));
  for(let i=0;i<(small?23000:20000)*dens;i++){const p=scalp(),k=cut(p),fly=rn()<.07*k.top?1:0,w=(rn()-.5)*(fly?1.6:.45),o=strand(p,q=>{const d=comb(q);return[d[0]+w,d[1],d[2]-w]},k.len*(.7+rn()*.5),k.lift*(.7+rn()*.6+fly*.5),k.high*(.4+rn()+fly*.7));let bi=0,bd=9;for(let k=0,j=0,X=p[0],Y=p[1],Z=p[2];k<GN;k++,j+=3){const x=GP[j]-X,y=GP[j+1]-Y,z=GP[j+2]-Z,d=x*x+y*y+z*z;if(d<bd){bd=d;bi=k}}const b=G[bi];
    const pull=mix(.4,.86,k.top)*(fly?.1:1);wave(o,rn()*6.28,(fly?.022:.009)*k.top);o.pts=o.pts.map((q,j)=>{const g=b.pts[j],f=pull*(j/5)**1.3;return m3(q,g,f)});o.pts=o.pts.map(tuck);S.push({...o,w:mix(small?.0024:.0019,small?.0036:.0025,k.top)*(.6+rn()*.8),k:0,r:rn()*.6+b.r*.4,len:k.len});
    if(!small&&i%10<8){const z=S[S.length-1],n=z.n,v=[rn()-.5,rn()-.5,rn()-.5],q=v[0]*n[0]+v[1]*n[1]+v[2]*n[2],h=rn()*.005,L=.88+rn()*.2,a=z.pts[0];                     // a close neighbour, a little different
      S.push({...z,pts:z.pts.map((p,j)=>{const f=e=>a[e]+(p[e]-a[e])*L+(v[e]-n[e]*q)*.03*(1-j*.09)+n[e]*h*j/5;return[f(0),f(1),f(2)]}),w:z.w*(.7+rn()*.6),r:cl(z.r+(rn()-.5)*.3,0,1)})}}
  // beard
  for(let i=0,got=0;i<40000*dens&&got<5600*dens;i++){const d=ball();if(d[2]<-.45||d[1]>.35)continue;nk=0;const p=land([0,-.42,.1],d);nk=1;const [x,y,z]=p,a=Math.abs(x),f=Math.abs(Math.atan2(x,z+.05)),hi=mix(mix(-.355,-.49,ss(.2,.44,f)),-.1,ss(.5,1.3,f)),lo=mix(-1.03,-.42,ss(.55,1.6,f));
    if(y>hi+(rn()-.62)*.2||y<lo+(rn()-.3)*.1||f>1.72||Math.hypot(a/.245,(y+.535)/.1)<1||z>.3&&y>-.37)continue;got++;const st=y>-.47&&a<.26,w=(rn()-.5)*.5;S.push({...strand(z<.2?land([0,-.42,.1],d):p,()=>st?[Math.sign(x)*(.9)+w,-.8,.1]:[x*.7+w,-1,.35],.026+.03*rn(),.4,.004),w:.0021*(.7+rn()*.7),k:1,r:rn(),len:.06})}
  // brows
  for(let i=0;i<900*dens;i++){const sd=i%2?1:-1,a=.085+rn()*.375,bc=.128+.16*(a-.09)-1.25*Math.max(a-.22,0)**1.8,bw=mix(.036,.046,ss(.08,.24,a))*mix(1,.3,ss(.3,.48,a)),y=bc+(rn()*2-1)*bw*.8;let z=1.1;for(let k=0;k<30;k++){const v=sdf(a,y,z);if(v<.002)break;z-=v*.8}
    S.push({...strand([sd*a,y,z],()=>[sd,mix(1.1,-.25,ss(.08,.34,a))+(rn()-.5)*.3,0],.055+.02*rn(),.3,.005),w:.0026,k:2,r:rn(),len:.06})}
  // the nape: shorter and finer on the way down, thinning out before the edge
  for(let i=0,got=0;i<30000*dens&&got<(small?4200:5600)*dens;i++){const p=land([0,-.15,-.05],ball()),[x,y,z]=p,a=Math.abs(Math.atan2(x,z+.05)),e=y-hairline(a);if(z>-.05||a<1.85||y>.02||e<-.03+rn()**2.5*.26)continue;got++;
    const k=ss(0,.45,e),w=(rn()-.5)*.35,o=strand(p,()=>[-.35*x+w,-1,-.05],mix(.045,.115,k)*(.7+rn()*.6),.16,mix(.005,.018,k)*(.5+rn()));S.push({...wave(o,rn()*6.28,.003),w:mix(.0016,.0022,k)*(.7+rn()*.6),k:0,r:rn()*.8,len:.05})}
  // and the beard carries on under the jaw, back to below the ear
  for(let i=0,got=0;i<16000*dens&&got<2300*dens;i++){const d=ball();if(d[1]>0)continue;const p=land([0,-.42,.1],d),[x,y,z]=p,f=Math.abs(Math.atan2(x,z+.05)),lo=mix(-1.03,-.42,ss(.55,1.6,f));if(y>lo+.05||f>1.56-rn()**2*.3)continue;got++;
    S.push({...strand(p,()=>[x*.5+(rn()-.5)*.5,-.8,.5],.026+.03*rn(),.4,.004),w:.0021*(.7+rn()*.7),k:1,r:rn(),len:.06})}
  // ribbons, turned toward the viewer on the graphics card. upp is where each point goes when the hair stands on end.
  const V=S.length*12,P=new Float32Array(V*3),A=new Float32Array(V*3),T=new Float32Array(V*3),N=new Float32Array(V*3),D=new Float32Array(V*4),J=new Float32Array(V),I=new Uint32Array(S.length*30);let v=0,q=0;
  for(let i=S.length-1;i>0;i--){const j=rn()*(i+1)|0;[S[i],S[j]]=[S[j],S[i]]}
  for(const o of S){const b=o.pts[0],j=jawW(b[0],b[1],b[2]),up=nz([o.n[0]+(rn()-.5)*.3,o.n[1]+.35+(rn()-.5)*.3,o.n[2]+(rn()-.5)*.3]),L=o.len*(o.k?1.3:o.len>.16?2.1:2.6);for(let i=0;i<6;i++){const p=o.pts[i],a=o.pts[i?i-1:0],c=o.pts[i<5?i+1:5],t=nz([c[0]-a[0],c[1]-a[1],c[2]-a[2]]),n=o.n,X=b[0]+up[0]*L*i/5,Y=b[1]+up[1]*L*i/5,Z=b[2]+up[2]*L*i/5,wd=1-.75*(i/5)**2;
      for(let s=-1;s<2;s+=2){const k=v*3,m=v*4;P[k]=p[0];P[k+1]=p[1];P[k+2]=p[2];A[k]=X;A[k+1]=Y;A[k+2]=Z;T[k]=t[0];T[k+1]=t[1];T[k+2]=t[2];N[k]=n[0];N[k+1]=n[1];N[k+2]=n[2];D[m]=i/5;D[m+1]=o.r;D[m+2]=s*o.w*wd;D[m+3]=o.k;J[v]=j;if(i<5&&s<0){I[q]=v;I[q+1]=I[q+4]=v+1;I[q+2]=I[q+3]=v+2;I[q+5]=v+3;q+=6}v++}}}
  return{position:P,upp:A,tng:T,normal:N,dat:D,jw:J,index:I,seed}}

// ---- an ear: rim, inner fold, bowl, the little flap in front, and a lobe
function ear(side){const P=[],O=[],I=[],R=small?34:52,K=small?8:12,C=small?96:144,g=(x,y,cx,cy,r)=>Math.exp(-((x-cx)**2+(y-cy)**2)/r/r),seg=(x,y,ax,ay,bx,by,w)=>{const t=cl(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1);return Math.exp(-((x-mix(ax,bx,t))**2+(y-mix(ay,by,t))**2)/w/w)};
  for(let i=0;i<=R+K;i++)for(let j=0;j<=C;j++){const th=j/C*6.28319,c=Math.cos(th),s=Math.sin(th),k=i<=R?i/R:1-.22*(i-R)/K-.085*Math.sin(Math.PI*Math.min(1,(i-R)/K*1.25)),ro=Math.min(k,1),wide=(c>0?.142:.1)*(1-.2*ss(-.35,-1,s)+.06*ss(.1,.9,s)),a=Math.sign(c)*Math.abs(c)**.86*wide*ro,v=s*.215*ro;
    const back=ss(-.2,.5,c),rim=ss(-.82,-.45,s)*(1-ss(.5,.95,-c)*ss(.5,0,s)),lobe=ss(-.45,-.8,s)*ro;
    let h=.052*rim*Math.exp(-(((ro-.9)/.075)**2))-.03*rim*Math.exp(-(((ro-.745)/.075)**2));      // rolled rim, and the groove inside it
    h+=Math.max(.04*seg(a,v,.05,-.095,.068,.02,.027),.036*seg(a,v,.068,.02,.035,.12,.021),.034*seg(a,v,.068,.02,-.03,.085,.019));   // the inner fold, forked at the top
    h-=.05*g(a,v,-.004,-.035,.05)+.022*g(a,v,-.02,.035,.03);h+=.026*seg(a,v,-.085,.03,-.01,.008,.016);      // the bowl, crossed by the root of the rim
    h+=.05*g(a,v,-.078,-.045,.027)+.032*g(a,v,.034,-.108,.022)-.02*g(a,v,-.03,-.1,.02)+.016*lobe*g(a,v,.0,-.17,.07);   // the flap in front, its partner, the notch between, the lobe
    const b=i>R?(i-R)/K:0,Y=.026+v*1.33+a*.107,Z=-.175-a*1.14-v*.266+h*.12;let X=.688+a*.44+h*1.02,q=X;if(!b){let m=.9;for(let n=0;n<14;n++)m-=sdf(m,Y,Z)*.9;X=Math.max(X,m+.006+.12*Math.max(0,h+.05))}P.push(side*(X-b*(.13+a*.35)),Y,Z);O.push(cl(.46+h*9.5,.03,1)*(1-.6*b)*(1-.45*ss(.35,.85,b)))}
  const W=C+1;for(let i=0;i<R+K;i++)for(let j=0;j<C;j++){const k=i*W+j;side>0?I.push(k,k+W,k+1,k+1,k+W,k+W+1):I.push(k,k+1,k+W,k+1,k+W+1,k+W)}
  const Q=new Float32Array(P),X=new Uint16Array(I);return{position:Q,normal:norms(Q,X),ao:new Float32Array(O),index:X}}
return{cl,ss,mix,nz,land,build,ear,grow,rn,sow:s=>{seed=s}}};
const SHAPE=GEOM(small),{cl,ss,mix,nz,land,rn}=SHAPE;

let ready=false,left=5;const got=()=>{if(--left<1)warm()};                      // the picture, the skin, two ears and the hair: then he can be shown
const MAP=new THREE.TextureLoader().load('/assets/head/map.jpg',got);MAP.flipY=false;MAP.generateMipmaps=true;MAP.anisotropy=8;
const pose=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.06,.03,.18)),PM=(()=>{const c=new THREE.PerspectiveCamera(26,1,.1,50);c.position.z=7.6;c.updateMatrixWorld();const m=pose.clone();m.elements[13]=.2;return c.projectionMatrix.clone().multiply(c.matrixWorldInverse).multiply(m)})();
// line the pupils up with the pupils in the map: a turn, a scale and a shift
const SIM=(()=>{const f=x=>{const v=new THREE.Vector3(x,.045,.69).applyMatrix4(PM);return[v.x,-v.y]},a=f(-.255),b=f(.255),dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,c=200*dx/n,e=-200*dy/n;return new THREE.Vector4(c,e,260-(c*a[0]-e*a[1]),460-(e*a[0]+c*a[1]))})();
const U={map:{value:MAP},PM:{value:PM},PN:{value:new THREE.Matrix3().setFromMatrix4(pose)},SIM:{value:SIM},lid:{value:0},jaw:{value:-.04},time:{value:0},brow:{value:new THREE.Vector2()},smile:{value:.4},smk:{value:new THREE.Vector2()},squint:{value:new THREE.Vector2()},seal:{value:0},fear:{value:0},knit:{value:0},dirt:{value:new THREE.Vector2(0,1)},freq:{value:42},hyp:{value:0},RM:{value:new THREE.Matrix4()},RI:{value:new THREE.Matrix4()},slice:{value:0},melt:{value:0},one:{value:0},col:{value:0},echo:{value:0},res:{value:new THREE.Vector2(1,1)},ctr:{value:new THREE.Vector2()},prev:{value:null},glt:{value:0},spn:{value:0},pup:{value:.17},bass:{value:0},rise:{value:0},sway:{value:new THREE.Vector3()},peel:{value:0},hollow:{value:0},round:{value:0},thick:{value:1},slip:{value:new THREE.Vector2()},lod:{value:0},vin:{value:new THREE.Vector4()},vsp:{value:0},liq:{value:0},pal:{value:0},hot:{value:0},drain:{value:0},keep:{value:3},holo:{value:9},RMz:{value:null},morph:{value:new THREE.Vector3()},spec:{value:null},sph:{value:0},mus:{value:0},rb:{value:.9},kk:{value:new THREE.Vector3(9,9,9)},sta:{value:new THREE.Vector4()},ms:{value:new THREE.Vector4(1,0,9,0)},cutp:{value:new THREE.Vector2()},fine:{value:2},think:{value:0},lag:{value:0},hist:{value:new Float32Array(16)}};
U.RMz=U.RM;
const NOISE=`float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const vec3 G=vec3(.039,.047,.051),INK=vec3(.93,.95,.945);
float line(float s,float th){float w=fwidth(s);return 1.-smoothstep(th-w*.75,th+w*.75,abs(fract(s)-.5));}
uniform sampler2D spec;uniform float sph;uniform float mus;uniform float lod;uniform vec3 morph;uniform vec2 res;uniform vec2 ctr;uniform float col;uniform float pal;uniform vec4 vin;uniform float vsp;uniform float hot;uniform float drain;uniform float one;
const float ONE=44.;                                                    // turns of the single spiral
uniform float rb;uniform vec3 kk;uniform vec4 sta;uniform vec4 ms;uniform vec2 cutp;float snd(float f,float d){return texture2D(spec,vec2(f*.97+.015,(sph-min(d,1.)*122.+.5)/128.)).r*mus;}
float band(vec2 p){return abs(atan(p.x,-p.y))/3.14159;}
vec2 pol(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;return vec2(length(p)+1e-4,atan(p.y,p.x)/6.28318);}
vec3 pick3(vec3 a,vec3 b,vec3 c){float p=mod(pal,3.);return p<1.?mix(a,b,p):p<2.?mix(b,c,p-1.):mix(c,a,p-2.);}
vec3 scheme(float i){return i<.5?pick3(vec3(.07,.2,.8),vec3(.0,.36,.42),vec3(.24,.2,.78)):i<1.5?pick3(vec3(.1,.8,.96),vec3(.25,.94,.72),vec3(.42,.62,1.)):i<2.5?pick3(vec3(.76,.88,.92),vec3(.78,.9,.83),vec3(.82,.83,.94)):pick3(vec3(1.,.3,.1),vec3(1.,.12,.45),vec3(1.,.66,.08));}
// vin: outer edge, inner edge, how much on him, how much on the rings
float vold(float who){if(vin.x<.001||who<.001)return 0.;vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y);float r=max(.001,length(p)+.06*(hs(floor(p*26.)+3.)-.5));return who*smoothstep(vin.x,vin.x-.03,r)*smoothstep(vin.y-.03,vin.y,r)*(vsp>.5?step(0.,p.x):1.);}
vec3 oldc(float x){return (.56+.44*cos(6.28318*(x+vec3(.02,.36,.62))))*1.12;}
vec3 tint2(float x,float xo,float who){float f=.5+.5*cos(6.28318*x);vec3 c=mix(scheme(0.),scheme(1.),smoothstep(.02,.62,f));c=mix(c,scheme(2.),smoothstep(.72,1.,f));
c=mix(c,scheme(3.)*1.08,hot*smoothstep(.7,.86,.5+.5*cos(6.28318*(x-.4))));float o=vold(who);if(o>.001)c=mix(c,oldc(xo),o);
float k=col;if(drain>.001){vec2 b=floor(gl_FragCoord.xy/min(res.x,res.y)*44.);k*=step(drain*1.3-.15,1.-(b.y+.5)*min(res.x,res.y)/44./res.y+.16*(hs(vec2(b.x,4.))-.5));}return mix(INK,c,k);}                       // drained: color leaves in blocks from the top down
vec3 tint(float x){return tint2(x,x+time*.03,vin.z);}
// the one spiral behind him: even width, a pulse that travels out at a set pace, a dashed turn now and then, short bright packets running along the line
float tick(float x,float n,float w,float px){float u=abs(fract(x*n)-.5);return smoothstep(.5-w-px*n,.5-w+px*n,u);}
float ringl(float r,float at,float w,float e){return smoothstep(w+e,w-e*.2,abs(r-at));}
// sta: synthwave, spacesynth, liquid, breaks. ms: energy, build-up, seconds since the drop, distance travelled. cutp: which cut, how far into it
vec3 rings(vec2 p,float e,float bs){vec2 dv=vec2(ctr.x/res.x-.5,0.)*res/min(res.x,res.y)*2.;p-=dv*4.5*exp(-length(p)*2.2)*(1.-mus);float r0=length(p)+1e-4,r=r0,a=atan(p.y,p.x)/6.28318,sh=pow(.5+.5*cos(12.56637*(a-.11-dv.x*1.6-time*.006)),5.)*smoothstep(.35,1.1,r0)*(1.-mus),fq=band(p),en=mix(1.,ms.x,mus),bd=ms.y*mus,cb=0.;
if(sta.y>.01){float b6=1.0472,A=atan(p.x,p.y)+time*.04;r=mix(r,r0*cos(mod(A+b6*.5,b6)-b6*.5)*1.08,sta.y);}                       // a tunnel with six walls
if(sta.z>.01)r+=sta.z*r0*smoothstep(.5,1.25,r0)*(.6+.4*en)*(.05*sin(6.28318*a*3.+r0*4.-time*.8)+.032*sin(6.28318*a*5.-r0*6.+time*.6))*(.75+.8*snd(.06,r0*.5));   // thick water
if(sta.w>.01){float id=floor(a*14.),h0=hs(vec2(id+20.,cutp.x)),h1=hs(vec2(id+20.,cutp.x+1.));r+=sta.w*.13*smoothstep(.55,.8,r0)*mix(step(.55,h0)*(h0-.75),step(.55,h1)*(h1-.75),cutp.y)*2.;   // cut into wedges, and the wedges slip on the beat
float bn=floor(r0*7.);cb=sta.w*step(.8,hs(vec2(id*3.+bn*7.+40.,floor(cutp.x*.25))))*smoothstep(.8,1.,r0);}
float dl=r*.62;
float sn=0.,sb=0.;if(mus>.003){sn=snd(fq,dl);sb=snd(.05,dl);}
float kb=0.,kl=0.;if(mus>.003)for(int i=0;i<3;i++){float g=i<1?kk.x:i<2?kk.y:kk.z;if(g<2.){float d=r-.42-g*1.25,f=exp(-g*1.5)*smoothstep(0.,.08,g)*mus;kb+=f*exp(-d*d*150.)*1.5;kl+=f*smoothstep(.004+e*1.3,.002,abs(d));}}
if(mus>.003&&ms.z<2.5){float g=ms.z,d=r-.3-g*1.35,f=exp(-g*1.3)*smoothstep(0.,.1,g)*mus;kb+=f*exp(-d*d*34.)*3.2;for(int i=0;i<3;i++)kl+=f*smoothstep(.005+e*1.3,.003,abs(d+float(i)*.055));}   // the drop: one big wave
float far=max(r-1.,0.),tun=ONE*(r-.23*far*far),s=tun-a+time*.3+cb*.5-sn*1.9*smoothstep(.1,.5,r)-sb*.7-kb,n=floor(s),w=max(fwidth(tun),ONE*e*.6),ph=fract(r*.55-time*.085),pu=exp(-pow((ph-.5)*13.,2.))*(1.-mus);
float big=step(fract(n/8.+.01)*8.,.9);float t=(.075+.045*big)*mix(.6,1.,en)+.035*sh+.11*pu+(.26-.08*sta.w)*sn*mix(.6,1.,en)+.1*sb,m=1.-smoothstep(t-w,t+w,abs(fract(s)-.5));m=mix(m,t*2.,smoothstep(.2,.6,w));
float ds=step(.5,fract(n/7.+.01)*7.<.9?fract(a*120.):1.);float hh=hs(vec2(mod(n-floor(time*.3),97.),5.)),run=fract(a*(1.)-time*(.05+.09*hh)*(hh<.5?1.:-1.)+hh*7.),pl=.05+.09*hh,pk=step(.7,hh)*smoothstep(.0,.0015,run)*step(run,pl)*pow(max(0.,1.-run/pl),1.6)*1.5;
float lit=mix(.19+.2*big,.3,mus)+.85*sh+.35*pu+.12*smoothstep(1.3,.5,r)+(.6-.22*sta.w)*sn+.1*sb;lit*=mix(.55,1.,en);vec3 c=tint2(time*.03+r*.3+sn*.35,time*.06+r*.45,0.)*lit;c=mix(c,scheme(2.),smoothstep(.55,1.,sn)*(.6-.25*sta.w)*col);c=mix(c,scheme(3.)*(.5+.25*sn),cb*.75*col);
vec3 bk=G*.72+scheme(0.)*col*(.3*exp(-r*r*1.5)+.05*exp(-pow((r-1.35)*2.2,2.)))*(1.+.3*sb);bk+=scheme(1.)*col*.05*exp(-pow((r-.72)*5.,2.))*(1.+.8*sb);   // light behind his head
c=mix(bk,mix(c,scheme(2.)*.95,min(1.,pk*col)),m*ds*smoothstep(2.6,1.1,r));
float o=vold(vin.w);
if(o>.001){float t1=.12*sn+.13+.07*sin(r*5.-time*1.1)+bs*.17*smoothstep(.15,.9,r)*(.6+.4*sin(r*9.-time*6.));c=mix(c,mix(G,mix(INK,oldc(time*.06+r*.45+sn*.12),col)*(.5+.4*sn),1.-smoothstep(t1-w,t1+w,abs(fract(s)-.5))),o);}
if(sta.x>.01){vec2 sp=p-vec2(0.,.06);float R=.8,sr=length(sp),v=clamp((sp.y+R)/(2.*R),0.,1.),hz=-.3,y=p.y-hz;                       // synthwave: a low sun with slits, and a grid coming at you one row a beat
float sl=v*13.-time*.1,gw=.6*smoothstep(.8,.12,v),af=13.*e/R,on=smoothstep(R+e,R-e,sr)*(gw<.02?1.:smoothstep(gw-af,gw+af,fract(sl))*smoothstep(1.,1.-af,fract(sl)));
vec3 sc=mix(INK*.6,mix(scheme(3.)*.8,mix(scheme(3.),scheme(2.),.55),smoothstep(.45,1.,v)),col)*(.5+.22*en+.14*sb);vec3 z=mix(c*mix(1.,.35,smoothstep(R+.02,R-.02,sr)),sc,on*(.72-.3*bd));
if(y<0.){float dz=.3/(.02-y),x=p.x*dz*1.9,u=dz*1.7+ms.w,wx=fwidth(p.x*1.9)*dz+abs(x)*e/(.02-y),wz=1.7*dz*e/(.02-y),lx=min(.025,.011*dz),lz=min(.03,.011*dz/(.02-y)),gl=max(smoothstep(lx+wx,lx*.5,.5-abs(fract(x)-.5)),smoothstep(lz+wz,lz*.5,.5-abs(fract(u)-.5))),fd=smoothstep(9.,1.2,dz);
float cv=snd(clamp((abs(floor(x)+.5)+.3)*.085,0.,1.),clamp(dz*.12,0.,1.));z=G*.7+mix(INK,scheme(0.),col)*.16*fd;z=mix(z,mix(INK,mix(scheme(1.),scheme(3.),smoothstep(.35,.95,cv)),col),cv*mix(.2,.42,smoothstep(.25,.9,dz))*fd*(.5+.5*en));z=mix(z,mix(INK,scheme(1.),col),clamp(gl,0.,1.)*fd*(.42+.3*en));z+=mix(INK,scheme(3.),col)*.3*exp(y*22.);}
z=mix(z,mix(INK,scheme(2.),col),smoothstep(.0035+e,.002,abs(y))*.85);c=mix(c,z,sta.x);}
if(sta.y>.01){for(int i=0;i<2;i++){float N=i<1?90.:140.,ai=floor(a*N),h=hs(vec2(ai+200.,float(i)+3.)),u=fract(h*17.+ms.w*(.1+.1*h)-log(r0)*.42),w1=abs(fract(a*N)-.5);                       // spacesynth: stars streak past
float ln=.05+.13*en+.22*bd,k=step(.55,h)*smoothstep(ln,0.,u)*smoothstep(0.,.006,u)*smoothstep(.12+e*N*.18/r0,.03,w1)*smoothstep(.55,.95,r0);c=mix(c,mix(INK,mix(scheme(2.),scheme(1.),step(.8,h)),col),k*sta.y*(.45+.45*en));}
float A6=(atan(p.x,p.y)+time*.04)/1.0472;c=mix(c,mix(INK,scheme(1.),col),sta.y*smoothstep(.55,1.,r0)*smoothstep(.003+e,.001,abs(fract(A6)-.5)*1.0472*r0)*(.35+.4*sb));}                   // the edges where the walls meet
c=mix(c,G*.55,bd*.86*smoothstep(1.2-.12*bd,1.36-.12*bd,r0));                                    // a build-up closes in on him
{float A=a-time*.006,q=e*.8/max(r,.1)/6.28;vec3 z=mix(INK*.5,mix(scheme(1.),INK*.8,o),col);float k=0.,R1=rb+.115;                  // three rings of a very precise instrument
k+=ringl(r,R1,.012,e)*tick(A,180.,.06,q)*.4+ringl(r,R1+.006,.02,e)*tick(A,36.,.02,q)*.8+ringl(r,R1+.026,.0012,e)*.5*step(.16,fract(A*3.+.1));
float B=a+time*.011;k+=ringl(r,R1+.19,.0016,e)*.45*step(.3,fract(B*4.))+ringl(r,R1+.2,.007,e)*tick(B,72.,.05,q)*.4*step(.55,fract(B*4.));
float C=fract(a-time*.03);k+=ringl(r,R1+.07,.004,e)*.9*smoothstep(.0,.16,C)*step(C,.16);
c=mix(c,z,min(1.,k)*(.55+.45*mus)*one);}
if(mus>.003){float R0=rb-.03*(1.-en),N=mix(84.,56.,step(.5,sta.w)),f=fq*N,id=floor(f)+.5,v=snd(id/N,0.),hgt=.1,u=(r-R0)/hgt,sg=floor(u*13.);                // a crown of level meters around his head, bass at the bottom
float bx=smoothstep(.36,.36-e*N/r/3.1*1.2,abs(fract(f)-.5)),by=smoothstep(.5,.5-e*13./hgt*1.2,abs(fract(u*13.)-.5)*1.35),on=step(0.,u)*step(u,1.);float lvl=step((sg+.5)/13.,v*1.05+.04);
vec3 q=mix(scheme(1.),scheme(2.),smoothstep(.2,.7,u));q=mix(q,scheme(3.),step(.77,u)*.9);q=mix(q,oldc(time*.06+fq*.8+.4),o);c=mix(c,mix(mix(bk+scheme(0.)*.22,c*.35,o),mix(INK,q,col),lvl),on*bx*by*mus*mix(.35,1.,lvl)*(1.-sta.z));
float pkh=0.;for(int i=0;i<7;i++)pkh=max(pkh,snd(id/N,float(i)*.055)*(1.-float(i)*.075));c=mix(c,INK,on*bx*mus*(1.-sta.z)*smoothstep(.004+e,.004,abs(r-R0-hgt*min(1.,pkh*1.05+.06))));
if(sta.z>.01){for(int i=3;i>=0;i--){float g=float(i),h=r-R0-.012-g*.028-.15*snd(fq,g*.075);vec3 k=mix(INK,mix(scheme(2.),scheme(i<2?1.:0.),min(1.,g*.6)),col);if(i==0)c=mix(c,mix(INK*.4,scheme(1.),col),sta.z*.5*smoothstep(e,-e,h)*smoothstep(-.17,-.0,h)*step(R0,r));c=mix(c,k,sta.z*mus*(1.-g*.2)*smoothstep(.0045+e,.0015,abs(h)));}}   // liquid: one line that flows, with its own echoes
float ch=smoothstep(.02,.2,bd)*ringl(r0,rb-.028,.007,e);c=mix(c,mix(INK*.35,scheme(0.),col),ch*.8);c=mix(c,mix(INK,scheme(3.),col),ch*step(band(p),bd));}                 // and charges up a ring around him      // peaks hang for a moment
return mix(c,mix(INK,mix(scheme(2.),oldc(time*.06+.2),o),col),min(1.,kl)*.85);}`;
const VS=`uniform vec2 dirt;uniform float liq;uniform float peel;uniform float round;uniform vec2 slip;uniform float lod;uniform float lag;uniform vec3 morph;uniform float hist[16];uniform float jaw;uniform vec2 brow;uniform float smile;uniform vec2 smk;uniform vec2 squint;uniform float knit;uniform mat4 PM;uniform mat3 PN;uniform vec4 SIM;uniform mat4 RM;uniform mat4 RI;uniform float slice;uniform float melt;uniform float glt;uniform float spn;uniform float time;varying vec3 vn0;varying float gap;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;
void warp(inout vec3 q,inout vec3 n){
float mm=morph.x+morph.y+morph.z;if(mm>.002){vec3 c=q-vec3(0.,.04,.03);float e=length(c/vec3(.68,1.08,.8));                 // e: how far out of the skull this point sits
vec3 b=c*e/max(max(abs(c.x)/.72,abs(c.z)/.72),abs(c.y)/.92);
float y=q.y,v=mix(.62,1.28,smoothstep(-1.05,-.35,y))*mix(1.,.42,smoothstep(-.1,.6,y))*mix(1.,1.95,smoothstep(.72,1.12,y));
float l=y>-.22?mix(1.5,.8,smoothstep(-.22,1.,y)):.2,ed=smoothstep(-.3,-.22,y);l=mix(mix(1.25,.17,smoothstep(-.98,-.86,y)),mix(1.5,.72,smoothstep(-.22,1.05,y)),ed);
float o=max(e-1.,-.25)*.5+1.,k=length(c.xz)+1e-3;vec3 vs=vec3(c.xz/k*(.66*v*o),y*1.04).xzy,la=vec3(c.xz/k*(.66*l*o),y*1.06).xzy;
vs.xz*=smoothstep(1.,.985,abs(c.y)/1.12)*min(1.,k/.2);la.xz*=min(1.,k/.2);
q+=(b+vec3(0.,.04,.03)-q)*morph.x+(vs-q)*morph.y+(la-q)*morph.z;}

#ifndef BALL
if(lod>.01){float g=mix(26.,5.2,lod);q=floor(q*g+.5)/g;}                                                    // detail lost: every point snaps to a coarse grid
#endif
if(lag>.01){float k=clamp((1.15-q.y)*6.6,0.,14.99);int i=int(k);float a=0.;for(int j=0;j<15;j++)if(j==i)a=mix(hist[j],hist[j+1],fract(k));a=(a-hist[0])*lag;float c=cos(a),s=sin(a);q.xz=mat2(c,-s,s,c)*q.xz;n.xz=mat2(c,-s,s,c)*n.xz;}   // lower rows are further behind
float tk=floor(time*16.),bd=floor(q.y*7.+tk*2.3),hh=fract(sin(bd*91.7+tk*13.1)*4375.5);                  // a bad signal: bands slip sideways
q.x+=glt*step(.5,hh)*(hh-.75)*1.5;q.y+=glt*.03*sin(tk*7.);
float sl=(q.y+1.1)*6.4,id=floor(sl);gap=sl;                              // discs: each takes a full turn, one after another
float turn=smoothstep(0.,.55,spn-id*.045),sw=0.;
q.xz*=1.+.13*slice*sin(3.14159*turn);q.y+=slice*(id-7.)*.021;float a=step(.001,slice)*(turn*6.28318*(mod(id,2.)<.5?1.:-1.)+sw),ca=cos(a),sa=sin(a);
q.xz=mat2(ca,-sa,sa,ca)*(q.xz-vec2(0.,.05))+vec2(0.,.05);n.xz=mat2(ca,-sa,sa,ca)*n.xz;
float pw=peel*mix(q.y*1.25,q.y*.85+.4*sin(time*1.3+q.y*1.2),liq),pc=cos(pw),ps=sin(pw);q.xz=mat2(pc,-ps,ps,pc)*(q.xz-vec2(0.,.05))+vec2(0.,.05);n.xz=mat2(pc,-ps,ps,pc)*n.xz;q.y=(q.y+.1)*(1.+.34*peel)-.1;q.x+=liq*peel*.09*sin(q.y*2.4+time*2.);  // peel: one long ribbon, stretched like a spring
vec2 d=q.xy-vec2(0.,-.2);float r=length(d)+1e-3,f=smoothstep(-.4,.5,q.z);   // liquid: rings spreading from the nose, a slow sway, a drip
float ml=melt*liq,mn=melt*(1.-liq),wo=sin(r*11.-time*3.2)*exp(-r*.5);q.z+=ml*wo*.085*f;n.xy-=ml*f*d/r*cos(r*11.-time*3.2)*.62;q.x+=ml*(.12*sin(q.y*3.1+time*1.3)+.045*sin(q.y*8.-time*2.1));q.y+=ml*.06*sin(q.x*5.+time*1.7);
float dr=.5+.5*sin(q.x*23.+1.6*sin(q.x*6.+time*.4));q.y-=ml*(.1+.12*sin(q.x*7.+time*.6))*(.35+pow(dr,2.5))*smoothstep(-.35,-1.05,q.y);
float w=floor(sin(r*9.-time*2.6)*2.+.5)*.5*exp(-r*.35);q.z+=mn*w*.1*f;
float rw=floor(q.y*13.),ts=floor(time*7.)/7.;q.x+=mn*(floor(sin(rw*.55+ts*1.6)*4.+.5)*.035+step(.86,fract(sin(rw*17.3+floor(ts*2.))*91.7))*.16*sin(rw));
float cb=floor(q.x*17.),ln=fract(sin(cb*12.9898)*437.58),bar=ln*ln*(.55+.45*floor(sin(ts*1.3+cb)*3.)/3.);q.y-=mn*.62*bar*smoothstep(-.32,-.36,q.y)*smoothstep(-.3,-1.,q.y);}
void face(inout vec3 p,float jw){float a=jaw*jw;vec2 h=vec2(-.15,0.),q=p.yz-h;p.yz=h+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));
float f=smoothstep(.3,.5,p.z),bx=abs(p.x)-.25,by=p.y-.15;p.y+=f*exp(-bx*bx*22.-by*by*55.)*smoothstep(0.,.13,abs(p.x))*(p.x<0.?brow.x:brow.y)*mix(.12,1.,smoothstep(.055,.125,p.y));
float ix=abs(p.x)-.12;p.y+=f*knit*(exp(-ix*ix*95.)*.05-exp(-bx*bx*60.)*.006*step(.3,abs(p.x)))*exp(-by*by*48.)*smoothstep(.07,.125,p.y)*smoothstep(.0,.07,abs(p.x));      // inner ends of the brows lift
float mx=abs(p.x)-.21,my=p.y+.53;float m=f*exp(-mx*mx*70.-my*my*60.)*(smile*mix(1.,.45,smoothstep(-.15,.15,p.x))+mix(smk.x,smk.y,smoothstep(-.12,.12,p.x)));p.y+=m*.075;p.x+=sign(p.x)*m*.035;
float cx=abs(p.x)-.33,cy=p.y+.15,ck=f*exp(-cx*cx*34.-cy*cy*46.)*(p.x<0.?smk.x+squint.x*.7:smk.y+squint.y*.7);p.y+=ck*.035;p.z+=ck*.022;   // the cheek pushes up
p.y+=max(jaw,0.)*jw*.78*pow(smoothstep(.03,.225,abs(p.x)),2.4)*smoothstep(.34,.2,abs(p.x))*exp(-pow(max(-.6-p.y,0.)/.15,2.));      // the lower lip hangs between its corners

if(dirt.x>.001){float k=dirt.x*f,a=abs(p.x),g=sign(p.x),sd=1.+.55*dirt.y*g*smoothstep(0.,.1,a);      // the face a filthy bassline gets: brows down and in, nose wrinkled, lip curled
float bi=exp(-pow((a-.13)/.11,2.))*exp(-by*by*34.)*smoothstep(.05,.125,p.y);p.y-=k*(.066-.026*dirt.y*g)*bi;p.x-=g*k*.034*bi*smoothstep(0.,.07,a);
float nw=exp(-pow(a/.12,2.))*exp(-pow((p.y+.27)/.1,2.));p.y+=k*.055*nw;p.x+=g*k*.034*nw*smoothstep(0.,.05,a);
float ul=exp(-pow((a-.1)/.11,2.))*smoothstep(-.55,-.49,p.y)*smoothstep(-.31,-.42,p.y);p.y+=k*.02*ul*sd+k*.034*exp(-pow((a-.13)/.07,2.))*exp(-pow((p.y+.48)/.05,2.))*step(0.,g*dirt.y)*smoothstep(.02,.1,a);float cr=exp(-pow((a-.2)/.075,2.))*exp(-pow((p.y+.55)/.09,2.));p.y-=k*.045*cr*(1.-.5*dirt.y*g);
float lp=exp(-a*a*22.)*exp(-pow((p.y+.56)/.11,2.));p.z+=k*.075*lp;p.y+=k*.045*exp(-a*a*16.)*exp(-pow((p.y+.7)/.12,2.));}
float o=f*exp(-p.x*p.x*9.-my*my*30.);p.x*=1.-.5*round*o;p.z+=.05*round*o;float ru=round*f*smoothstep(0.,.07,jaw)*(1.-jw)*exp(-my*my*150.);p.y+=ru*(.034*exp(-p.x*p.x*150.)-.05*exp(-pow((abs(p.x)-.14)/.05,2.)));}
#ifdef HAIR
attribute vec3 upp;attribute vec3 tng;attribute vec4 dat;attribute float jw;uniform float rise;uniform float thick;uniform vec3 sway;varying vec4 dt;varying vec3 vt;
void main(){vn0=normal;vec4 cp=PM*vec4(position,1.);vec2 e2=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e2.x-SIM.y*e2.y,SIM.y*e2.x+SIM.x*e2.y)+SIM.zw;mz=normalize(PN*normal).z;float u=dat.x;vec3 p=mix(position,upp+rise*u*.02*sin(vec3(time*31.+dat.y*40.,time*27.+dat.y*70.,time*35.+dat.y*90.)),rise),tt=normalize(mix(tng,upp-position+normal*.02,rise));vo=p;dt=dat;
if(dat.w<.5)p+=u*u*(sway+.012*sin(vec3(time*1.1+p.x*5.,time*.9+p.z*4.,time*1.3+p.y*5.)))*smoothstep(.3,.9,p.y);
face(p,jw);if(dat.w>1.5)p.xy+=slip;mat4 L=RI*modelMatrix;vec3 q3=(L*vec4(p,1.)).xyz,nn=mat3(L)*normal;warp(q3,nn);mat3 V=mat3(viewMatrix)*mat3(RM);vn=normalize(V*nn);vt=normalize(V*mat3(L)*tt);vec4 v=viewMatrix*RM*vec4(q3,1.);
v.xyz+=normalize(cross(vt,v.xyz)+1e-5)*dat.z*thick*length(RM[0].xyz);vp=v.xyz;gl_Position=projectionMatrix*v;}
#else
#ifdef EAR
attribute float ao;
#else
attribute float jw;
#endif
void main(){vec3 p=position;vo=p;vn0=normal;vec4 cp=PM*vec4(p,1.);vec2 e=vec2(cp.x,-cp.y)/cp.w;mp=vec2(SIM.x*e.x-SIM.y*e.y,SIM.y*e.x+SIM.x*e.y)+SIM.zw;mz=normalize(PN*normal).z;
#ifdef EAR
mz=ao;
#else
mp+=vec2(-slip.x,slip.y)*368.;
face(p,jw);
#endif
mat4 L=RI*modelMatrix;vec3 q3=(L*vec4(p,1.)).xyz,nn=mat3(L)*normal;warp(q3,nn);vn=normalize(mat3(viewMatrix)*mat3(RM)*nn);vec4 v=viewMatrix*RM*vec4(q3,1.);vp=v.xyz;gl_Position=projectionMatrix*v;}
#endif`;
const LIGHT=`vec3 n=normalize(vn);if(lod>.3)n=normalize(cross(dFdx(vp),dFdy(vp)));float mw=morph.x+morph.y+morph.z;if(mw>.02){vec3 fn=normalize(cross(dFdx(vp),dFdy(vp)));n=normalize(mix(n,fn*sign(dot(fn,-vp)+1e-5)*(gl_FrontFacing?1.:-1.),min(.75,mw)));}if(!gl_FrontFacing)n=-n;if(dot(n,-normalize(vp))<0.)n=-n;float l=max(dot(n,normalize(vec3(-.42,.5,.8))),0.),rim=pow(1.-max(n.z,0.),2.5),l2=pow(max(dot(n,normalize(vec3(.95,.12,.12))),0.),1.6);`;
const CUT=`uniform mat4 RMz;uniform float keep;uniform float slice;uniform float peel;uniform float hollow;uniform float holo;varying float gap;
float ribbon(){return abs(fract(vo.y*5.+atan(vo.x,vo.z+.05)/6.28318-time*.42)-.5);}
float wipe(){float b=floor(atan(vo.x,vo.z+.05)*7.);vec2 id=floor(vec2(atan(vo.x,vo.z+.05)*11.,vo.y*16.-time*5.));return vo.y+.16*(fract(sin(b*12.9)*437.5)-.5)*smoothstep(-.5,-.1,keep)-.42*smoothstep(-.42,-.2,keep)*smoothstep(1.25,1.,keep)*pow(hs(id),3.);}
float mesh(){float a=atan(vo.x,vo.z+.05)/6.28318*30.,y=vo.y*21.-time*.5,wy=min(.3,fwidth(vo.y)*21.*.8),wa=min(.3,fwidth(vo.x)*4.+fwidth(vo.z)*4.);return max(step(abs(fract(y)-.5),max(.075,wy)),step(abs(fract(a)-.5),max(.03,wa))*step(wa,.29));}
// the light on whatever was just cut
vec3 cutlit(vec3 c){float k=0.;vec3 h=scheme(1.);
if(keep<2.){float e=wipe()-keep;k=smoothstep(-.05,-.012,e)*(.45+.55*smoothstep(-.42,-.2,keep));}
if(slice>.02)k=max(k,smoothstep(.5-.105,.5-.05,abs(fract(gap)-.5))*slice*.8);
if(peel>.01)k=max(k,smoothstep(.5-.17*peel-.05,.5-.17*peel-.01,ribbon())*peel*.9);
if(holo<5.){float d=vo.y-holo;if(d>0.){float near=smoothstep(-.9,.8,(RMz*vec4(vo,1.)).z);
#ifdef HAIR
c=mix(scheme(0.)*.75,scheme(1.)*.8,near);
#else
c=mix(scheme(0.)*.7,mix(scheme(1.),scheme(2.),.5*near),smoothstep(0.,.7,near));
#endif
}k=max(k,smoothstep(.035,.008,abs(d))+.5*exp(-max(d,0.)*9.)*step(0.,d));h=scheme(2.);}
return mix(c,mix(INK,h,col),min(1.,k));}
void gone(){if(holo<5.){float me=mesh();if(vo.y>holo+.02&&me<.5)discard;}if(keep<2.){if(wipe()>keep||keep<-.3&&(vo.y<-.86||vo.z<.05&&vo.y<9.))discard;}float ge=abs(fract(gap)-.5);if(slice>.02&&ge>.5-.045*slice)discard;if(hollow>.5&&vo.z<.12)discard;if(peel>.01&&ribbon()>.5-.17*peel)discard;}`;
const FS=`uniform vec2 dirt;uniform float time;uniform float freq;uniform float lid;uniform float jaw;uniform float round;uniform float seal;uniform vec2 smk;uniform vec2 squint;uniform float fear;uniform float knit;uniform sampler2D map;varying vec3 vn0;uniform float fine;varying vec2 mp;varying float mz;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}${CUT}
float hl(float p){return p<.8?mix(.57,.53,p*p/.64):p<1.2?mix(.53,-.12,smoothstep(.8,1.13,p)):p<1.8?mix(-.12,.1,smoothstep(1.3,1.5,p)):mix(.1,-.6,smoothstep(1.8,2.3,p));}
// eye opening in map pixels: x is height under the upper lid, y is width across
vec2 eye(vec2 c,float hw,float tilt,float up,float dn){vec2 q=mp-c;float u=q.x/hw,b=q.y-tilt*q.x,k=pow(max(0.,1.-u*u),.75);return vec2(b+up*k,b-dn*k);}
void main(){${LIGHT}
gone();float fm=1.,fa=0.;
#ifdef EAR
float t=(.1+.85*pow(l,1.1)+.12*rim)*(.05+1.15*mz*mz*(1.6-.6*mz)),s=vo.y*freq+vo.z*2.+time*.3,w=0.,ph2=.45,pb=.45,lp=0.,hair=0.,inEye=0.,tooth=0.,gapd0=1.;
#else
float seen=step(.2,mz)*step(.3,vo.z);
vec2 E=mp.x<360.?eye(vec2(265.,467.),42.,.09,20.+8.*fear,8.+2.5*fear):eye(vec2(453.,465.),43.,-.13,21.+8.*fear,9.+2.5*fear);
float inEye=seen*step(0.,E.x)*step(E.y,0.),lidAt=mix(0.,E.x-E.y,lid),lowAt=min(9.,.5*(E.x-E.y))*(mp.x<360.?squint.x:squint.y);if(inEye>.5&&E.x>lidAt+.01&&-E.y>lowAt)discard;
float mu=(mp.x-361.)/84.,mk=max(0.,1.-mu*mu);vec2 mq=mp;float ym=680.5+6.*mk,hu=mix(ym,680.,seal),hd=mix(ym,680.5+21.*pow(mk,.6),seal);
if(mk>0.){if(mp.y<ym&&mp.y>662.)mq.y=662.+(mp.y-662.)*(hu-662.)/(ym-662.);else if(mp.y>=ym&&mp.y<756.)mq.y=756.-(756.-mp.y)*(756.-hd)/(756.-ym);}
if(seen>.5&&mk>0.&&seal<.5&&mq.y>678.+24.*pow(mk,.6)&&mq.y<679.+40.*pow(mk,.75))discard;
float ph=atan(vo.x,vo.z+.05),p=abs(ph),a=abs(vo.x),y=vo.y,front=smoothstep(.25,.4,vo.z);
float s=y*freq+ph/6.28318+time*.3;
float t=.66*(.2+.92*pow(l,1.05));                                                   // skin
t*=1.-(.2+.5*knit)*front*exp(-pow((y-.4-.02*sin(a*9.))/.007,2.))*smoothstep(.36,.2,a); // forehead creases
t*=1.-(.17+.5*knit)*front*exp(-pow((y-.47-.015*sin(a*8.))/.006,2.))*smoothstep(.3,.15,a);
if(dirt.x>.001){float k=dirt.x*front,yy=y+.02*cos(a*30.);                                       // creases: across the bridge of the nose, and two between the brows
t*=1.-.95*k*smoothstep(.12,.07,a)*max(max(exp(-pow((yy-.05)/.012,2.)),exp(-pow((yy+.005)/.012,2.))),exp(-pow((yy+.06)/.011,2.)));t*=1.-.8*k*exp(-pow((y+.2+1.1*(a-.09))/.012,2.))*smoothstep(.06,.09,a)*smoothstep(.17,.13,a);
t*=1.-.95*k*exp(-pow((a-.045-.05*(y-.12))/.013,2.))*smoothstep(.07,.1,y)*smoothstep(.27,.18,y);}
float ec=a-.25;t*=1.-.42*front*exp(-pow((y+.075-1.6*ec*ec)/.012,2.))*smoothstep(.17,.1,abs(ec));t*=1.-.3*front*exp(-pow((y+.115-1.2*ec*ec+.25*ec)/.012,2.))*smoothstep(.13,.03,abs(ec+.05));
t*=1.-.85*front*(1.-smoothstep(.5,1.,length(vec2((a-.058)/.038,(y+.312)/.018))));  // nostrils
{float nr2=length(vec2((a-.088)/.064,(y+.283)/.058));t*=1.-.5*front*exp(-pow((nr2-1.06)/.17,2.))*smoothstep(.085,.125,a)*smoothstep(-.35,-.31,y);}
float on=0.;
float bt=mix(mix(-.355,-.49,smoothstep(.2,.44,p)),-.1,smoothstep(.5,1.3,p));
float bn=ns(vec2(ph*52.,y*44.)),beard=smoothstep(.05,-.1,y-bt+(bn-.5)*.09)*smoothstep(1.85,1.6,p+.24*smoothstep(-.3,-.5,y)+(bn-.5)*.12)*(1.-on);
beard*=1.-front*smoothstep(.035,.015,abs(y+.665))*smoothstep(.05,.075,a)*smoothstep(.19,.15,a);
float lip=front*smoothstep(1.12,.92,length(vec2(a/.225,(y+.532)/(.085+.012*cos(a*22.)))));
beard*=1.-lip;t=mix(t,(.02+.4*l)*smoothstep(.35,.9,bn),beard*.93);t=mix(t,.62*(.12+l),lip);
t*=1.-.95*front*smoothstep(.013,.004,abs(y+.53))*smoothstep(.25,.215,a);
float bc=.128+.16*(a-.09)-1.25*pow(max(a-.22,0.),1.8),bw=mix(.036,.046,smoothstep(.08,.24,a))*mix(1.,.3,smoothstep(.3,.48,a));
float br=front*smoothstep(bw+.02,bw-.016,abs(y-bc+(ns(vec2(a*70.,y*16.))-.5)*.018))*smoothstep(.065,.1,a)*smoothstep(.49,.45,a);t=mix(t,.02,br);
float e=y-hl(p)+(ns(vec2(ph*38.,1.))-.5)*.05+(ns(vec2(ph*7.+3.,4.))-.5)*.11,tm=smoothstep(.78,.86,p)*smoothstep(1.3,1.1,p);e+=tm*((ns(vec2(y*34.,ph*9.))-.5)*.3+(ns(vec2(y*11.,2.))-.5)*.16);float hair=smoothstep(-.012-.1*tm,mix(.012+.16*tm,.3,smoothstep(1.7,2.1,p)),e)*step(-.8,y)*(1.-on);
float st=ns(vo.xz*9.+y*4.);t=mix(t,.03+.1*l*st,hair);
vec3 tx=texture2D(map,mq/vec2(720.,860.)).rgb;float w=smoothstep(.12,.42,mz)*smoothstep(.1,.8,tx.g)*step(-.05,vo.z);
float dtl=tx.r-texture2D(map,mq/vec2(720.,860.),3.2).r,sm=texture2D(map,mq/vec2(720.,860.),1.6).r,dt2=tx.r-sm;{float ey=exp(-pow(length((vec2(abs(mq.x-361.)-94.,mq.y-512.))/vec2(62.,34.)),4.));tx.r=clamp(tx.r+(dtl*.42+dt2*.6)*(1.-.8*ey)+.05*ey,0.,1.);}float ph2=pow(clamp((tx.r-.05)/.78,0.,1.),1.2),pb;{float lv=max(0.,2.3-log2(max(length(dFdx(mq)),length(dFdy(mq)))+1e-4));vec2 k=vec2(3.,1.)/vec2(720.,860.),j=vec2(-1.,3.)/vec2(720.,860.),m=mq/vec2(720.,860.);pb=pow(clamp((.25*(texture2D(map,m+k,lv).r+texture2D(map,m-k,lv).r+texture2D(map,m+j,lv).r+texture2D(map,m-j,lv).r)-.05)/.78,0.,1.),1.2);}w*=1.-.8*hair;w*=1.-.92*front*smoothstep(.22,.3,a)*smoothstep(.62,.52,a)*smoothstep(bc-.02,bc+.02,y)*smoothstep(bc+.2,bc+.13,y);w*=1.-smoothstep(.7,.92,p)*smoothstep(-.2,.1,y);
float tu=mq.x-363.,ta=abs(tu),t0=ta<26.5?0.:ta<44.?26.5:ta<56.?44.:56.,t1=ta<26.5?26.5:ta<44.?44.:ta<56.?56.:65.,tq=(ta-t0)/(t1-t0),edge=min(ta-t0,t1-ta),yt=682.-3.6*tu*tu/3200.,yb=yt+(17.5-9.*tu*tu/3200.)*(1.-.62*max(round,0.))-2.6*pow(abs(tq*2.-1.),4.)+(ta>26.5&&ta<44.?-1.5:0.);
float bay=seen*step(abs(mu),.93)*smoothstep(-1.,1.,mq.y-yt+.5)*smoothstep(704.,700.,mq.y);ph2=mix(ph2,min(ph2,.1),bay);
float tooth=seen*step(ta,65.)*smoothstep(-.6,.6,mq.y-yt)*smoothstep(.6,-.6,mq.y-yb)*(1.-seal);float gapd=smoothstep(.35,1.5,edge),gapd0=gapd;
t=mix(t,ph2*(.72+.36*l),w);float lp=front*smoothstep(1.06,.9,length(vec2(a/.215,(y+.532)/(.08+.012*cos(a*22.)))))*(1.-inEye)*(1.-tooth)*(1.-bay);
{float c1=ns(vec2(mu*30.+sin(mq.y*.09)*.8,mq.y*.035)),c2=ns(vec2(mu*64.,mq.y*.05+5.));t*=1.-lp*.6*smoothstep(.5,.82,c1*.65+c2*.35);t+=lp*.2*smoothstep(.62,.3,c1)*exp(-pow((mq.y-ym-30.)/7.,2.))*exp(-mu*mu*3.);}
t=mix(t,(.94-.42*ta/65.)*mix(.2,1.,gapd)*mix(.72,1.,smoothstep(0.,5.,mq.y-yt)),tooth);
t*=1.-.9*seal*seen*step(.02,mk)*exp(-pow((mp.y-ym)/1.9,2.));                                    // where the lips meet
float sk=max(vo.x<0.?smk.x:smk.y,dirt.x*(.7+.3*dirt.y*sign(vo.x)));t*=1.-.62*front*clamp(sk*1.5,0.,1.)*exp(-pow((a-.245-.42*max(-.33-y,0.))/.016,2.))*smoothstep(-.29,-.36,y)*smoothstep(-.55,-.46,y);   // the crease a smirk leaves
s+=w*(1.-inEye)*(1.-tooth)*(pb-.45)*.9;    // his own light and dark, and it bends the lines
if(inEye>.5){float up=step(E.x,lidAt+.01);t=mix(.6*(.45+.6*l)*smoothstep(0.,3.,lowAt+E.y),.62*(.35+.75*l)*smoothstep(0.,3.2,lidAt-E.x)*mix(1.,.6,smoothstep(3.,0.,E.x)),up);w=0.;}
else{float nr=seen*step(-60.,E.x)*step(abs(mp.x<360.?mp.x-265.:mp.x-453.),43.);float oc=clamp((mp.x<360.?265.-mp.x:mp.x-453.)/43.,-1.,1.);t*=1.-.93*nr*smoothstep(-4.6-2.6*max(oc,0.),-1.2,E.x)*step(E.x,0.);t*=1.-.5*nr*exp(-pow((E.x+11.5-1.5*oc)/1.9,2.))*smoothstep(1.,.75,abs(oc));t*=1.-.8*nr*smoothstep(6.,3.2,E.y)*smoothstep(1.4,2.6,E.y);t=mix(t,.5+.75*ns(vec2(mp.x*.4,3.)),.8*nr*smoothstep(2.3,1.2,E.y)*step(0.,E.y));}   // lashes above, a wet edge below
#endif
t=clamp(t+l2*.3*(1.-hair*.8)*(.35+.65*ph2*1.4),0.,1.);
#ifndef EAR
{vec3 h0=normalize(vn0);float rd=max(dot(h0,normalize(vec3(sign(vo.x)*.38,.34,.86))),0.);float sf=smoothstep(.35,.85,abs(h0.x))*smoothstep(.13,.27,a)*smoothstep(-.28,.06,vo.z),sk1=(1.-hair)*(1.-tooth)*(1.-inEye);t*=mix(1.,.5+.62*rd,sk1);vec3 cq=(vec3(a,y,vo.z)-vec3(.47,-.17,.45))/vec3(.28,.25,.29);float ap=exp(-dot(cq,cq));t*=mix(1.,(.42+.54*rd)*(1.+.36*ap),sf*sk1);fm=mix(1.,min(1.06,.4+.54*rd+.32*ap),sf*sk1);fa=ap*sf*sk1;}
float ud=smoothstep(-.25,-.8,normalize(vn0).y)*smoothstep(-.3,-.45,vo.y);t*=1.-mix(.86,.5,smoothstep(.3,-.05,vo.z))*ud;t+=.085*ud*smoothstep(.3,-.05,vo.z)*(1.-beard)*(1.-hair)*(.5+.5*smoothstep(-.95,-.6,vo.y));
{vec3 H=normalize(vec3(-.42,.5,.8)+vec3(0.,0.,1.));float po=ns(vo.xy*150.)*.6+ns(vo.xy*310.+7.)*.4;t+=max(0.,1.-lod*3.)*(1.-hair)*(1.-beard*.9)*(1.-inEye)*(1.-tooth)*(1.-br)*(.3*pow(max(dot(n,H),0.),60.)+.05*pow(max(dot(n,H),0.),12.))*(.55+.9*po);t*=mix(1.,.82+.36*po,w*(1.-tooth)*(1.-inEye));}
t+=.2*smoothstep(.3,.95,rim)*smoothstep(-.1,.45,n.x)*(1.-hair)*(1.-.6*beard)*(1.-tooth)*(1.-inEye);t=mix(1.-exp(-1.8*pow(max(t,0.),1.12)),t,max(tooth,inEye));
#endif
float th=clamp(t*.47+rim*.03*(1.-hair),.02,.43);
vec3 under=mix(G,INK,t*.42);vec2 P=pol();float gT=0.,eb=0.;
#ifdef EAR
eb=(mz-.4)*.4;
#endif
#ifndef EAR
gT=tooth;
#endif
float sv=mus>.003?snd(band(gl_FragCoord.xy-ctr),P.x*.62):0.;
#ifdef EAR
float nb=.42;
#else
float nb=1.3;
#endif
float be=w*(pb-.45)*.8;float s1=(P.x*ONE-P.y+time*.3+(1.-n.z)*nb+be-sv*.9+eb)*fine,w1=ONE*fine*2./min(res.x,res.y)+.7*fine*fwidth((1.-n.z)*nb+be+eb);
float th1=clamp(t*.5,.015,.46+.1*gT),k1=1.-smoothstep(th1-w1,th1+w1,abs(fract(s1)-.5));k1=mix(k1,clamp(th1*2.,0.,1.),smoothstep(.3,.6,w1));
#ifndef EAR
k1=mix(k1,mix(.1,1.,gapd0),.92*tooth);
{float q1=(.72*vo.y+.95*vo.x+.4*vo.z)*42.,q2=(.72*vo.y-.95*vo.x-.4*vo.z)*42.,sk0=(1.-tooth)*(1.-inEye)*(1.-hair),dk=smoothstep(.56,.28,t)*smoothstep(.03,.1,t)*sk0;                 // cross strokes in the shadows: two sets drawn on the form, whichever runs across the spiral here
vec2 g1=vec2(dFdx(q1),dFdy(q1)),g2=vec2(dFdx(q2),dFdy(q2)),ra=normalize(gl_FragCoord.xy-ctr+.01);float wa=length(g1)+1e-4,wb=length(g2)+1e-4,c1=abs(g1.x*ra.y-g1.y*ra.x)/wa,c2=abs(g2.x*ra.y-g2.y*ra.x)/wb,m1=step(c2,c1),qq=mix(q2,q1,m1),wq=min(1.,mix(wb,wa,m1));
k1*=1.-.78*dk*smoothstep(.5,.75,max(c1,c2))*smoothstep(.7,.3,wq)*(1.-smoothstep(.14-wq*.6,.14+wq*.6,abs(fract(qq)-.5)));
float mt=smoothstep(.34,.5,t)*smoothstep(.86,.68,t)*sk0*smoothstep(.13,.07,w1);k1*=1.-.4*mt*(1.-smoothstep(.028,.028+w1,abs(fract(s1)-.5)));
float ez=y-bt,zn=exp(-pow((ez-.035)/.055,2.))*smoothstep(1.2,1.,p)*smoothstep(.2,.31,a)*(1.-lp)*(1.-hair)*step(-.75,y);if(zn>.05){vec2 gg=vec2(ph*58.+y*9.*sign(vo.x),y*30.+.5*floor(ph*58.)),id=floor(gg),f=fract(gg)-.5;float hh=hs(id);k1*=1.-.8*zn*step(.35+.5*smoothstep(0.,.09,ez),hh)*smoothstep(.17,.05,abs(f.x+(fract(hh*7.)-.5)*.6+f.y*.3))*smoothstep(.45,.3,abs(f.y));}}      // stubble where the beard thins out
#endif
t=min(1.,t*(1.+.1*sv));vec3 ic=mix(tint2(time*.03+.1+vo.z*.45+n.z*.12+t*.07,time*.06+n.z*.55+vo.y*.22+t*.25,vin.z),tint(time*.03+.5+vo.y*.2),smoothstep(0.,1.1,l2)*.7*(1.-l));ic=mix(ic,INK*1.05,tooth*.8*gapd0);ic=mix(ic*fm,INK,fa*.11);under=mix(G,ic,t*mix(.42,.16,one));
if(!gl_FrontFacing&&hollow<.5){t*=.35;under*=.4;}
vec3 fin=mix(under,ic*(.55+.45*t),mix(line(s,th),k1,one));float sd=vo.y-1.35+7.4*fract(time*.055),nl=max(0.,1.-lod*8.),tr=nl*one*col*step(0.,sd)*exp(-sd*4.5);                       // just measured: slices of equal depth stay lit for a moment
float iz=vo.z*30.,wz=fwidth(iz),iso=1.-smoothstep(.05+wz*.5,.05+wz*1.5,abs(fract(iz)-.5));fin=mix(fin,scheme(2.)*(.35+.65*t),tr*iso*.75);fin=mix(fin,scheme(2.),nl*one*col*smoothstep(.012,.004,abs(sd)));
if(!gl_FrontFacing&&hollow<.5&&slice<.02&&peel<.01)fin=mix(G*.35,fin,.1);                                   // the inside of the skin, seen past an eye
gl_FragColor=vec4(cutlit(fin),1.);}`;
// a strand is a drawn stroke: dark at the root, a sheen where it bends through the light
const HS=`uniform sampler2D map;varying vec2 mp;varying float mz;uniform float time;uniform float rise;varying vec4 dt;varying vec3 vt;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}${CUT}void main(){gone();vec3 n=normalize(vn),T=normalize(vt),V=-normalize(vp),L=normalize(vec3(-.42,.6,.7)),H=normalize(L+V),B=normalize(vec3(.95,.25,-.1));
float td=dot(T,L),th=dot(T,H),df=sqrt(max(0.,1.-td*td)),sp=pow(sqrt(max(0.,1.-th*th)),34.),nl=smoothstep(-.35,.85,dot(n,L)),l2=pow(max(dot(n,B),0.),1.5),body=step(.5,dt.w);
float r3=dt.y*dt.y*dt.y;float t=(.02+.1*df+.3*r3*df+1.7*sp*(.14+1.2*r3))*nl+l2*.65*(.08+r3);t*=mix(.2,1.,smoothstep(0.,.6,dt.x));vec2 P=pol();t*=mix(1.,.72+.42*smoothstep(.3,.1,abs(fract(P.x*ONE-P.y+time*.3)-.5)),one*(1.-rise));vec3 tx=texture2D(map,mp/vec2(720.,860.)).rgb;float own=smoothstep(.02,.3,mz)*smoothstep(.15,.8,tx.g)*step(-.1,vo.z)*(1.-rise);float hp=pow(clamp((tx.r-.06)/.7,0.,1.),1.2)*mix(1.,smoothstep(.55,.7,vo.y),smoothstep(.35,.5,vo.z));t=mix(t,(t*.9+.03+hp*(.1+1.5*r3+.7*sp))*(.3+1.1*hp),own*.85);
t=mix(t,(.03+.5*r3*df+.12*df)*(.15+nl)+l2*.3*dt.y,body);if(dt.w>1.5)t*=.55;t+=rise*dt.x*.5;
vec3 ic=mix(tint2(time*.03+vo.z*.5+n.z*.14+sp*.18+dt.y*.05,time*.06+n.z*.5+vo.y*.22+sp*.3+dt.y*.12,vin.z),tint(time*.03+.5+vo.y*.2),clamp(l2*1.6,0.,1.)*(1.-nl));float sd=vo.y-1.35+7.4*fract(time*.055);t+=max(0.,1.-lod*8.)*one*col*(.5*smoothstep(.02,.0,abs(sd))+.12*step(0.,sd)*exp(-sd*6.));gl_FragColor=vec4(cutlit(mix(G*.7,ic,clamp(t*1.25,0.,1.))),1.);}`;
const SURE=`float sfPow(float x,float y){return y==2.?x*x:pow(max(x,0.),y);}
float sfStep(float a,float b,float x){float d=b-a;x=clamp((x-a)/(abs(d)<1e-9?1e-9:d),0.,1.);return x*x*(3.-2.*x);}
vec2 sfStep(float a,float b,vec2 x){return vec2(sfStep(a,b,x.x),sfStep(a,b,x.y));}
vec3 sfStep(float a,float b,vec3 x){return vec3(sfStep(a,b,x.xy),sfStep(a,b,x.z));}
float sfAtan(float x){return atan(x);}
float sfAtan(float y,float x){return atan(y,x==0.&&y==0.?1.:x);}
vec2 sfNorm(vec2 v){return v*inversesqrt(max(dot(v,v),1e-30));}
vec3 sfNorm(vec3 v){return v*inversesqrt(max(dot(v,v),1e-30));}
`,sure=s=>SURE+s.replace(/\b(pow|smoothstep|atan|normalize)\(/g,(m,f)=>({pow:'sfPow',smoothstep:'sfStep',atan:'sfAtan',normalize:'sfNorm'})[f]+'(');
THREE.ShaderMaterial.prototype.onBeforeCompile=p=>{p.vertexShader=sure(p.vertexShader);p.fragmentShader=sure(p.fragmentShader)};
const M=(fs,x={})=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:fs,side:THREE.DoubleSide,extensions:{derivatives:true},...x});

const ren=new THREE.WebGLRenderer({canvas:document.getElementById('head'),antialias:true});ren.autoClear=false;ren.debug.checkShaderErrors=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,50),root=new THREE.Group();scene.add(root);
const skin=M(FS,{transparent:true}),earM=M(FS,{defines:{EAR:1}}),hairM=M(HS,{defines:{HAIR:1}});
const empty=new THREE.BufferGeometry(),face=new THREE.Mesh(empty,skin),earR=new THREE.Mesh(empty,earM),earL=new THREE.Mesh(empty,earM),mane=new THREE.Mesh(empty,hairM);mane.frustumCulled=false;root.add(face,earR,earL,mane);
const geo=o=>{const g=new THREE.BufferGeometry();for(const k in o)if(k==='index')g.setIndex(new THREE.BufferAttribute(o[k],1));else if(k!=='seed')g.setAttribute(k,new THREE.BufferAttribute(o[k],{dat:4,jw:1,ao:1}[k]||3));return g};
let lo=null;{const MESH={face,earR,earL,mane},put=(k,o)=>{if(k==='lo'){lo=o;return}MESH[k].geometry=geo(o);if(k==='mane'){SHAPE.sow(o.seed);scatter()}got()};
  for(const jobs of[[['face','build',small?280:340,small?300:380,80],['earR','ear',1],['earL','ear',-1],['lo','build',110,120,26]],[['mane','grow',small?.6:1]]]){let w=null,u='';
    const here=()=>{if(w)w.terminate();w=null;if(u)URL.revokeObjectURL(u);u='';setTimeout(()=>{const j=jobs.shift();if(!j)return;if(j[0]!=='lo')put(j[0],SHAPE[j[1]](...j.slice(2)));here()})};                       // no threads: do it here, a piece at a time
    try{u=URL.createObjectURL(new Blob(['const S=('+GEOM+')('+small+');for(const j of '+JSON.stringify(jobs)+'){const o=S[j[1]](...j.slice(2));postMessage([j[0],o],Object.values(o).filter(a=>a.buffer).map(a=>a.buffer))}'],{type:'text/javascript'}));w=new Worker(u);
      w.onmessage=e=>{if(!w)return;jobs.shift();put(...e.data);if(!jobs.length){w.terminate();URL.revokeObjectURL(u)}};w.onerror=e=>{e.preventDefault();if(w)here()}}catch{here()}}}
// eyes: a ball behind the cut-out that can turn into a spiral
const ballM=M(`uniform float time;uniform float hyp;uniform float pup;uniform float think;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){${LIGHT}float a=acos(clamp(normalize(vo).z,-1.,1.)),h=atan(vo.y,vo.x)/6.28318,w=fwidth(a);
vec3 hue=tint(time*.03+.5);float sh=(.46+.44*smoothstep(1.35,.42,a))*(1.-.62*smoothstep(-.02,.062,vo.y))*(.8+.2*l),ew=fwidth(a*24.);vec3 c=mix(INK,hue,.32*col)*min(.98,sh*1.12);{float q=.5-abs(fract(a*24.)-.5),th=.34*(1.-smoothstep(.15,.8,sh));c*=1.-.72*(1.-smoothstep(th-ew*.7,th+ew*.7,q))*smoothstep(.02,.08,th)*smoothstep(.9,.45,ew);}                                  // whites
float ir=1.-smoothstep(.43-w,.43+w,a),fb=ns(vec2(h*64.,a*9.))*.6+ns(vec2(h*150.,a*4.))*.4;vec3 I=mix(INK*.6,tint(time*.03+.08),col)*(.1+1.15*smoothstep(.3,.8,fb)*smoothstep(.45,.22,a)+.95*exp(-pow((a-.3)/.085,2.))*smoothstep(.1,.95,dot(normalize(vo.xy+1e-5),vec2(.66,-.75))));{float cr=pup+.05+.022*sin(h*150.)+.03*ns(vec2(h*40.,2.));I=mix(I,mix(INK*.75,tint(time*.03+.2),col)*(.35+.8*fb),.55*smoothstep(.03,.0,abs(a-cr)));}I=mix(I,G*.5,smoothstep(.345,.42,a));I*=1.-.6*smoothstep(.0,.062,vo.y);  // fibres, lit from below, a dark ring
c=mix(c,I,ir);c=mix(c,G*.4,1.-smoothstep(pup-w,pup+w,a));
vec3 z=mix(G,tint(time*.2+a),smoothstep(.2,.3,abs(fract(h+a*2.6-time*.4)-.5)));c=mix(c,z,smoothstep(0.,1.,hyp*2.2-a));
if(think>.01){float s=fract(h*8.+.5)-.5,k=floor(h*8.+.5),r=length(vec2(s*.24,a-.3)),q=fract(-(k+floor(time*9.))/8.);vec3 v=mix(G*.6,mix(vec3(1.),tint(time*.03+.08),.25*col),smoothstep(.075+w,.075-w,r)*(.16+1.1*q*q));c=mix(c,v,smoothstep(.5+w,.5-w,a)*think);}      // waiting: eight dots go round where the iris was
{vec2 q=n.xy-vec2(-.225,.185);q.x+=q.y*.12;q=abs(q);float k=fwidth(n.x)*.8+.004,bx=smoothstep(k,-k,max(q.x-.1,q.y-.112))*smoothstep(k,-k,q.x+q.y-.187);bx*=1.-.8*max(smoothstep(.006+k,.006,q.x),smoothstep(.006+k,.006,q.y));c=mix(c,vec3(1.),(1.-think)*step(0.,n.z)*(bx+.55*smoothstep(.03+k,.03-k,length(n.xy-vec2(.2,-.17)))*ir));}gl_FragColor=vec4(c,1.);}`,{defines:{BALL:1}});                          // a window reflected
const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.255,.045,.548);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.135,36,36),ballM);
  const w=new THREE.Mesh(new THREE.SphereGeometry(1,24,18).scale(.2,.1,.098),ballM);w.geometry.translate(-s*.034,0,-.014);e.add(b,w);root.add(e);return{b,w}});
// eyes he does not have: a ball and a lid each, set into the skin, hidden until he hallucinates
const more=[[0,.36,.115],[-.36,-.24,.1],[.4,-.2,.085],[.3,.44,.07],[-.3,.47,.082],[.06,-.8,.075],[-.5,.2,.06],[.17,-.02,.05]].map(([x,y,s],i)=>{const g=new THREE.Group(),op={value:1},c=[0,y*.6,0],d=nz([x,y-c[1],Math.sqrt(Math.max(.05,.8-x*x))]),p=land(c,d);g.position.set(p[0]-d[0]*s*.45,p[1]-d[1]*s*.45,p[2]-d[2]*s*.45);g.lookAt(p[0]*1.7,p[1]*1.3,p[2]+3);
  const k=s/.135,b=new THREE.Mesh(new THREE.SphereGeometry(.135,28,28),ballM),l=new THREE.Mesh(new THREE.SphereGeometry(.146,36,28),M(`uniform float time;uniform float op;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){float u=vo.x/.128,e=op*.075*pow(max(0.,1.-u*u),.7);if(vo.z>0.&&vo.y<e&&vo.y>-e*.62)discard;${LIGHT}float t=(.08+.8*l+.15*rim)*(1.-.75*smoothstep(.022,0.,vo.y-e)*step(0.,vo.z)*step(0.,vo.y));vec2 P=pol();float th=clamp(t*.5,.02,.46),w=ONE*2./min(res.x,res.y),k=1.-smoothstep(th-w,th+w,abs(fract(P.x*ONE-P.y+time*.3+(1.-n.z)*1.3)-.5));vec3 ic=tint(time*.03+n.z*.55+vo.y+t*.25);gl_FragColor=vec4(mix(mix(G,ic,t*.2),ic*(.55+.45*t),k),1.);}`,{uniforms:{...U,op}}));
  g.add(b,l);g.visible=false;root.add(g);return{g,b,op,k,n:i}});
const hole=new THREE.Mesh(new THREE.SphereGeometry(1,20,14).scale(.24,.2,.12),M(`uniform float time;uniform float jaw;uniform float round;varying vec3 vp;varying vec3 vn;varying vec3 vo;${NOISE}void main(){${LIGHT}float a=abs(vo.x),o=max(jaw,0.),low=-.012-o*.72+.9*a*a,q=abs(fract(vo.x/.043+.5)-.5)*.043;vec3 c=vec3(.02,.024,.028);
float tg=low+.03+o*.2*(1.-a*a*42.)-vo.y,k=1.-smoothstep(.17,.23,abs(fract(vo.y*46.+a*a*60.)-.5));c=mix(c,tint(time*.03+.9)*(.1+.3*k)*smoothstep(0.,.05,tg)*(.4+.6*smoothstep(.16,.02,a)),smoothstep(0.,.006,tg)*smoothstep(.02,.07,o)*step(a,.15));
float tt=smoothstep(.003,-.001,vo.y-low-.022+.006*pow(q/.0215,4.))*smoothstep(.13,.1,a);c=mix(c,INK*(.5-2.4*a)*smoothstep(.02,.06,o)*mix(.2,1.,smoothstep(.0215,.0185,q)),tt);gl_FragColor=vec4(c,1.);}`));hole.position.set(0,-.6,.52);
root.add(hole);

// the committee: small copies of him, made the first time they are needed
let crew=null;function mini(){const g=new THREE.Group(),h=new THREE.BufferGeometry();for(const k in mane.geometry.attributes)h.setAttribute(k,mane.geometry.attributes[k]);h.setIndex(mane.geometry.index);h.setDrawRange(0,Math.floor(mane.geometry.index.count/90)*30);const hm=new THREE.Mesh(h,hairM);hm.frustumCulled=false;const mo=hole.clone();mo.position.set(0,-.6,.52);mo.scale.set(1,1,1);
  g.add(new THREE.Mesh(geo(lo||SHAPE.build(110,120,26)),skin),new THREE.Mesh(earR.geometry,earM),new THREE.Mesh(earL.geometry,earM),hm,mo);lo=null;const e=eyes.map((q,i)=>{const b=new THREE.Mesh(q.b.geometry,ballM);b.position.set((i?1:-1)*.255,.045,.548);g.add(b);return b});const s=new THREE.Scene();s.add(g);return{g,e,s}}
let gyro=null;function gyros(){const s=new THREE.Scene(),m=[1.3,1.44,1.58].map((R,i)=>{const o={on:{value:0},kind:{value:i}},h=new THREE.Mesh(new THREE.CylinderGeometry(R,R,[.1,.06,.13][i],180,1,true),new THREE.ShaderMaterial({uniforms:{...U,...o},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,extensions:{derivatives:true},vertexShader:'varying vec2 q;varying float z;void main(){q=uv;vec4 v=modelViewMatrix*vec4(position,1.);z=(modelMatrix*vec4(position,1.)).z;gl_Position=projectionMatrix*v;}',
  fragmentShader:`uniform float time;uniform float on;uniform float kind;varying vec2 q;varying float z;${NOISE}
float tk(float n,float w){float x=q.x*n,a=fwidth(x);return smoothstep(w+a,w-a*.3,abs(fract(x)-.5))*smoothstep(1.2,.5,a);}
void main(){if(q.x>on)discard;float y=q.y,ey=fwidth(y),k=smoothstep(ey*1.6,0.,min(y,1.-y))*.55;
if(kind<.5)k+=tk(180.,.12)*step(y,.45)*.5+tk(36.,.05)*step(y,.8);else if(kind<1.5)k+=step(.3,fract(q.x*24.))*step(abs(y-.5),.18)*.5;else k+=tk(90.,.3)*step(.35,hs(vec2(floor(q.x*90.+.5),floor(y*3.))))*step(.15,y)*step(y,.85)*.4;
float run=fract(q.x-time*.22);k+=smoothstep(.12,0.,run)*.9*step(abs(y-.5),.42)+smoothstep(.02,0.,on-q.x)*step(on,.999);
float d=smoothstep(-1.6,1.6,z);gl_FragColor=vec4(mix(INK,mix(scheme(0.),kind<.5?scheme(2.):scheme(1.),d),col)*min(1.5,k*1.9)*(.25+.85*d*d),1.);}`}));h.o=o;s.add(h);return h});return{s,m}}
const aim=g=>{g.updateMatrixWorld();U.RM.value.copy(g.matrixWorld);U.RI.value.copy(g.matrixWorld).invert()};

const bg=new THREE.Scene(),bc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sp={...U,pull:{value:0}};
bg.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:sp,depthTest:false,depthWrite:false,extensions:{derivatives:true},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform float time;uniform float pull;uniform float echo;uniform float bass;uniform float liq;uniform sampler2D prev;${NOISE}
void main(){vec2 p=(gl_FragCoord.xy-ctr)/min(res.x,res.y)*2.;float r=length(p)+1e-4,a=atan(p.y,p.x)/6.28318,e=2./min(res.x,res.y);
float s=r*14.-a+time*.3+pull*sin(a*18.85+time)*.8,w=14.*e;            // one line, always being drawn in
float th=.07+.075*(.5+.5*sin(r*4.2+time*.9))+pull*.1;                 // it swells and thins in slow waves
float k=1.-smoothstep(th-w,th+w,abs(fract(s)-.5));vec3 ic=tint(time*.03+r*.45);vec3 c=mix(G,ic*(.34+.3*smoothstep(.5,1.6,r)),k);
c=mix(c,rings(p,e,bass),one);
float an=mix(.2618,.26*sin(time*.35)+.1,liq),zz=mix(1.3,1.33+.05*sin(time*.5),liq);vec2 q=gl_FragCoord.xy-ctr;q=mat2(cos(an),sin(an),-sin(an),cos(an))*q/zz+ctr;
vec3 pv=texture2D(prev,q/res).rgb;{float lp=max(pv.r,max(pv.g,pv.b))-.05;pv=G+max(0.,lp)*mix(scheme(0.),scheme(1.),.45)*.66;pv=mix(pv,G+(texture2D(prev,q/res).rgb-G)*.86,liq);}vec3 mc=c*mix(1.,.45,echo);if(echo>.01&&liq<.99){vec2 ax=res.x>=res.y*.95?vec2(1.,0.):vec2(0.,1.);float m=min(res.x,res.y),sd=dot(p,ax)<0.?-1.:1.,D=mix(.62,1.25,ax.y),st=mix(.76,.6,ax.y),hz=mix(1.,1.42,ax.y),op=echo*echo*(3.-2.*echo);
for(int i=4;i>=1;i--){float f=float(i),z=pow(st,f);vec2 o=ax*sd*D*(1.-z)/(1.-st)*op+ax.yx*.035*sin(time*1.5-f*.9)*op,u=(p-o)/z,w=u/hz;float el=pow(pow(abs(w.x)/.53,2.5)+pow(abs(w.y-.01)/.73,2.5),.4);if(el>1.03)continue;
vec3 v=texture2D(prev,(u*m*.5+ctr)/res).rgb;float L=max(v.r,max(v.g,v.b));v=mix(v,mix(scheme(0.),scheme(1.),smoothstep(.1,.8,L))*L*1.1,min(.9,.3*f))*pow(.8,f);mc=mix(mc,G*.6+v,smoothstep(1.03,.97,el)*smoothstep(0.,.25,echo));}}
c=mix(mc,mix(c,pv,echo),liq);gl_FragColor=vec4(c,1.);}`})));

let scatter;const DU={...U,big:{value:1}},dust=(()=>{const N=small?260:620,P=new Float32Array(N*3),D=new Float32Array(N*2);scatter=()=>{for(let i=0;i<N;i++){const a=rn()*6.28318,q=1.25+2.9*rn()**1.3;P.set([a,(rn()-.5)*4.6,q],i*3);D.set([rn(),rn()],i*2)}};                              // filled in once the hair is done: it goes on from the same random sequence
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('d',new THREE.BufferAttribute(D,2));
  const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:DU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,extensions:{derivatives:true},vertexShader:`attribute vec2 d;uniform float time;uniform float big;uniform sampler2D spec;uniform float sph;uniform float mus;varying float k;varying float v;void main(){float s=texture2D(spec,vec2(d.x*.9+.05,(sph-(position.z-1.2)*18.+.5)/128.)).r*mus;float a=position.x+time*(.02+.035*d.y)*(d.x<.8?1.:-1.),q=position.z+s*.16;vec3 p=vec3(cos(a)*q,position.y+.05*sin(time*.4+d.x*40.),sin(a)*q);vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;float nr=step(.965,d.y);k=(.16+.5*d.y*d.y+1.3*s)*mix(1.,.3,nr)*smoothstep(-11.,-5.,e.z)*smoothstep(-1.6,-3.6,e.z);v=d.x;gl_PointSize=big*(1.3+2.2*d.y*d.y+2.6*s+7.*nr)*6.7/-e.z;}`,
  fragmentShader:`uniform float time;varying float k;varying float v;${NOISE}void main(){float r=length(gl_PointCoord-.5)*2.;vec3 c=mix(INK,mix(scheme(1.),scheme(2.),step(.5,v)),col);gl_FragColor=vec4(c*k*one*smoothstep(1.,.2,r),1.);}`}));m.frustumCulled=false;const s=new THREE.Scene();s.add(m);return s})();
// ---- the sound field he sits in. The radio is left alone: its analyser is noticed when it is made, and read a second time here.
const SP={W:64,H:128,d:new Uint8Array(64*128),v:new Float32Array(64),lo:new Float32Array(64).fill(-95),hi:new Float32Array(64).fill(-45),row:0,left:0,an:null,bin:null};
SP.tex=new THREE.DataTexture(SP.d,64,128,THREE.LuminanceFormat);SP.tex.wrapT=THREE.RepeatWrapping;SP.tex.minFilter=SP.tex.magFilter=THREE.LinearFilter;SP.tex.generateMipmaps=false;SP.tex.needsUpdate=true;U.spec.value=SP.tex;
for(const n of['AudioContext','webkitAudioContext']){const C=window[n],p=C&&(C.prototype.createAnalyser?C.prototype:null);if(p&&!p.seenBy){const f=p.createAnalyser;p.createAnalyser=function(){const a=f.apply(this,arguments);if(this!==V.ctx)SP.an=a;return a};p.seenBy=1}}
function listen(dt,Q,on){U.mus.value=calm?0:st.mus<.004?0:st.mus;if(U.mus.value<=0)return;SP.left+=dt*60;U.sph.value=SP.row;const n=Math.min(6,Math.floor(SP.left));SP.left-=n;U.sph.value=SP.row+n+SP.left-1;if(!n)return;
  const I=Q&&Q.info?Q.info():{},A=SP.an,hear=on&&A&&!I.plain,real=hear&&MU.dead<1.5,tg=SP.t=SP.t||new Float32Array(64);
  if(hear){if(!SP.bin||SP.bin.length!==A.frequencyBinCount)SP.bin=new Float32Array(A.frequencyBinCount);A.getFloatFrequencyData(SP.bin)}      // read even while silent: that is how song() notices the sound is back
  if(real){const hz=A.context.sampleRate/2/SP.bin.length;
    for(let i=0;i<64;i++){const f0=38*Math.pow(330,i/64),f1=38*Math.pow(330,(i+1)/64),x=f0/hz,j1=Math.max(Math.ceil(f1/hz),Math.floor(x)+1);let m;if(j1-x<2){const j=Math.floor(x),q=x-j;m=(SP.bin[j]||-120)*(1-q)+(SP.bin[j+1]||-120)*q}else{m=-120;for(let j=Math.floor(x);j<j1;j++)m=Math.max(m,SP.bin[j])}
      m=isFinite(m)?Math.max(-110,m):-110;SP.lo[i]+=(m-SP.lo[i])*Math.min(1,n/60*(m<SP.lo[i]?3:.22));SP.hi[i]+=(m-SP.hi[i])*Math.min(1,n/60*(m>SP.hi[i]?14:.22));const g=Math.max(13,SP.hi[i]-SP.lo[i]);tg[i]=Math.pow(cl((m-SP.lo[i]-g*.22)/(g*.78),0,1),1.35)}}
  else{const b=Q?Q.beat:0,f=b-Math.floor(b),s16=Math.floor(b*4),q=b*4-s16,lv=on?1:0;                       // phones: the tempo is known, the pitches are imagined
    for(let i=0;i<64;i++){const u=i/63,h=x=>{const y=Math.sin(x*127.1)*43758.5;return y-Math.floor(y)},g=Math.floor(i/3);tg[i]=lv<.01?0:cl(ss(.3,0,u)*Math.exp(-f*3.4)*1.05+ss(.12,.35,u)*ss(.8,.5,u)*Math.pow(h(g+Math.floor(b/2)*17),3)*(.55+.45*Math.sin(b*3.14+g))+ss(.55,.85,u)*(s16%4===2?.8:.32)*h(i+s16*7)*Math.exp(-q*2.2),0,1)*(MU.dead<1.5?1:.42)}}
  for(let i=0;i<64;i++){const c=tg[i];SP.v[i]+=(c-SP.v[i])*Math.min(1,n*(c>SP.v[i]?.3-.1*MU.w[3]:.1-.035*MU.w[3]))}
  for(let k=0;k<n;k++){SP.row=(SP.row+1)%128;for(let i=0;i<64;i++)SP.d[SP.row*64+i]=255*(SP.v[i]*.6+.2*(SP.v[Math.max(0,i-1)]+SP.v[Math.min(63,i+1)]))}
  U.sph.value=SP.row+SP.left;SP.tex.needsUpdate=true}
function kick(dt,Q,on){const k=U.kk.value,b=on&&!calm?MU.beat:0;k.addScalar(dt);if(b>.7&&KB.b<=.7&&KB.t>MU.gap&&KB.low){k.set(0,k.x,k.y);KB.t=0;KB.low=false}if(b<.45)KB.low=true;KB.t+=dt;KB.b=b}
const KB={b:0,t:9,low:true};
// ---- where the song is: quiet, building, dropping, or in full swing. Worked out from loudness, treble and how long the bass has been away
const STA=['synthwave','spacesynth','liquid','breaks'],MU={dead:0,beat:0,gap:.55,en:1,bd:0,lv:0,top:.2,bs:.5,hi:0,hs:0,away:0,armed:false,drop:9,go:0,cut:0,ct:1,q:0,id:'',w:[0,0,0,0]};
function song(dt,Q,on){const I=on&&Q.info?Q.info():{},A=SP.an,snds=on&&A&&!I.plain,k=x=>Math.min(1,dt*x),m=U.ms.value;
  if(I.station!==MU.id&&on){MU.id=I.station;MU.dead=0;MU.top=.2;MU.away=0;MU.bd=0;MU.armed=false;MU.drop=9;MU.bs=.5}
  if(snds){let p=-200;if(SP.bin)for(let i=1;i<200;i+=3)p=Math.max(p,SP.bin[i]);MU.dead=p<-98?MU.dead+dt:0}else MU.dead=0;
  const fake=on&&(!snds||MU.dead>1.5),b=on?Q.beat:0,f=b-Math.floor(b);MU.beat=!on?0:fake?MU.dead>1.5?0:f<.18?1:0:Q.bass;MU.gap=I.station==='breaks'?.8:.55;
  MU.drop+=dt;
  if(on&&!fake){MU.lv+=(Q.level-MU.lv)*k(1.6);MU.top=Math.max(MU.lv,MU.top-dt*.004,.1);MU.bs+=(Q.bass-MU.bs)*k(1.5);let h=0;for(let i=34;i<60;i++)h+=SP.v[i];h/=26;MU.hi+=(h-MU.hi)*k(1.2);
    const loud=cl((MU.lv/MU.top-.5)/.36,0,1);MU.away=Q.bass<.34?MU.away+dt:Q.bass>.6?0:MU.away;const thin=MU.away>1.1;
    MU.bd=cl(MU.bd+(thin&&MU.hi>.16&&loud>.12?dt*(.1+.35*MU.hi):-dt*(thin?.12:.0)),0,1);
    if(MU.away>1.1)MU.armed=true;if(MU.armed&&Q.bass>.62){if(MU.away===0&&MU.drop>5&&(MU.bd>.16||MU.q>2.2))MU.drop=0;MU.armed=false}
    MU.q=thin?MU.q+dt:MU.away===0?Math.max(0,MU.q-dt*3):MU.q;if(!thin&&MU.away===0)MU.bd=Math.max(0,MU.bd-dt*3.2);
    MU.en+=((thin?.25+.3*loud:.45+.55*loud)-MU.en)*k(MU.drop<1?6:1.1)}
  else{MU.bd=Math.max(0,MU.bd-dt);MU.away=0;MU.armed=false;MU.en+=((MU.dead>1.5?.3:.78+.16*Math.sin(b*.0982))-MU.en)*k(1.1)}
  const per=on?dt*(I.bpm||110)/60:0;MU.go=(MU.go+per*(.35+.65*MU.en+1.1*MU.bd))%1024;
  if(on&&Math.floor(b)!==MU.lb){MU.lb=Math.floor(b);if(MU.ct>=1&&(MU.en>.5||MU.lb%4===0)&&MU.lb%2===0){MU.cut=(MU.cut+1)%64;MU.ct=0}}MU.ct=Math.min(1,MU.ct+dt*4.5);
  STA.forEach((n,i)=>{const t=I.station===n?1:0;MU.w[i]+=((on?t:MU.w[i])-MU.w[i])*k(3)});const z=U.mus.value;U.sta.value.set(...MU.w.map(x=>x<.004?0:x*z));m.set(MU.en,MU.bd,MU.drop,MU.go);U.cutp.value.set(MU.cut,ss(0,1,MU.ct))}

// ---- light spills from the brightest lines, the way it does through a lens
const BL={on:true,cur:null,a:null,b:null,u:{src:{value:null},stp:{value:new THREE.Vector2()},cut:{value:0},amt:{value:1},res:U.res,ctr:U.ctr}};
{const V0='void main(){gl_Position=vec4(position.xy,0.,1.);}',q=new THREE.PlaneGeometry(2,2),mk=(fs,x={})=>{const s=new THREE.Scene();s.add(new THREE.Mesh(q,new THREE.ShaderMaterial({uniforms:BL.u,depthTest:false,depthWrite:false,vertexShader:V0,fragmentShader:'uniform sampler2D src;uniform vec2 stp;uniform float cut;uniform float amt;uniform vec2 res;uniform vec2 ctr;'+fs,...x})));return s};
  BL.blur=mk('uniform vec2 dim;void main(){vec2 u=gl_FragCoord.xy*dim;vec3 c=vec3(0.);for(int i=-6;i<=6;i++){float f=float(i);vec3 v=texture2D(src,u+stp*f).rgb;if(cut>.5){float m=max(v.r,max(v.g,v.b));v*=smoothstep(.34,.95,m);}c+=v*exp(-f*f/15.);}gl_FragColor=vec4(c/6.55,1.);}');BL.u.dim={value:new THREE.Vector2()};
  BL.add=mk('void main(){vec2 u=gl_FragCoord.xy/res;vec3 c=texture2D(src,u).rgb*amt;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}',{blending:THREE.AdditiveBlending,transparent:true})}
function glow(){if(sharp<.55)return;const W=U.res.value.x,H=U.res.value.y,w=Math.max(2,W>>2),h=Math.max(2,H>>2),u=BL.u;if(!BL.cur){BL.cur=tex();const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};BL.a=new THREE.WebGLRenderTarget(w,h,o);BL.b=new THREE.WebGLRenderTarget(w,h,o)}
  ren.copyFramebufferToTexture(zero,BL.cur);u.dim.value.set(1/w,1/h);const R=Math.min(w,h)/270;u.src.value=BL.cur;u.cut.value=1;u.stp.value.set(R/w,0);ren.setRenderTarget(BL.a);ren.render(BL.blur,bc);u.cut.value=0;
  u.src.value=BL.a.texture;u.stp.value.set(0,R/h);ren.setRenderTarget(BL.b);ren.render(BL.blur,bc);u.src.value=BL.b.texture;u.stp.value.set(R*2.4/w,0);ren.setRenderTarget(BL.a);ren.render(BL.blur,bc);u.src.value=BL.a.texture;u.stp.value.set(0,R*2.4/h);ren.setRenderTarget(BL.b);ren.render(BL.blur,bc);
  ren.setRenderTarget(null);u.src.value=BL.b.texture;u.amt.value=.45;ren.render(BL.add,bc)}

const PU={...U,cur:{value:null},old:{value:null},mosh:{value:0},split:{value:0},smear:{value:0},noi:{value:0},mv:{value:new THREE.Vector2()},sq:{value:0},fall:{value:0},word:{value:0},se:{value:new Float32Array(6)},gr:{value:new THREE.Vector4()},mo:{value:new THREE.Vector4()},fl:{value:new THREE.Vector4()},txt:{value:null},tn:{value:1},mr:{value:0},hold:{value:0},tear:{value:0},beat:{value:0}},fx={sq:0,fall:0,word:0,mosh:0,split:0,smear:0,noi:0,hold:0,tear:0};
// the words he guesses with, in three weights
function guesses(){const s='him probably lamp him maybe him as an ai lamp him sorry him great question him ',w=22,h=40,c=document.createElement('canvas');c.width=s.length*w;c.height=h*3;const g=c.getContext('2d');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';[300,600,900].forEach((k,r)=>{g.font=k+' '+(33+r*2)+'px Consolas,Menlo,"DejaVu Sans Mono",monospace';for(let i=0;i<s.length;i++){g.fillText(s[i],(i+.5)*w,(r+.5)*h);if(r===2)g.fillText(s[i],(i+.5)*w+1,(r+.5)*h)}});
  const t=new THREE.CanvasTexture(c);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;PU.txt.value=t;PU.tn.value=s.length}
const post=new THREE.Scene();post.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:PU,depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',extensions:{derivatives:true},
fragmentShader:`uniform float time;uniform sampler2D cur;uniform sampler2D old;uniform float mosh;uniform float split;uniform float smear;uniform float noi;uniform vec2 mv;uniform float sq;uniform float fall;uniform float word;uniform float se[6];uniform vec4 gr;uniform vec4 mo;uniform vec4 fl;uniform sampler2D txt;uniform float tn;uniform float mr;uniform float hold;uniform float tear;uniform float beat;${NOISE}
float h3(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
void main(){vec2 f=gl_FragCoord.xy,uv=f/res;float u=min(res.x,res.y),rr=length((f-ctr)/u*vec2(2.7,2.));
if(noi>.01){float b=max(1.,floor(u*mix(.002,.05,noi*noi)));vec2 q=(floor(f/b)+.5)*b;float in1=smoothstep(1.25,.6,length((q-ctr)/u*vec2(2.7,2.)));uv=mix(uv,q/res,step(hs(floor(f/b)+5.),in1));}       // the picture falls back into coarse guesses
float bar=0.;if(hold>.001){float y=uv.y-hold;bar=smoothstep(.028,.02,abs(fract(y+.5)-.5));uv=vec2(uv.x+.02*sin(3.14159*hold)*(hs(vec2(floor(f.y/u*40.),floor(time*6.)))-.5),fract(y));}
if(tear>.01){float bn=floor(f.y/u*13.+hs(vec2(beat,3.))),a=hs(vec2(bn+3.,beat*7.+1.)),near=smoothstep(1.35,.95,rr);uv.x+=tear*near*step(.56,a)*(a-.78)*.26;}       // whole strips of him sit in the wrong place until the syllable is over
float gin=0.,lv=0.,rim=1.,gut=0.,out1=0.,bad=0.;vec2 lo=vec2(.5);
if(sq>.01){vec2 g=(f-ctr)/gr.x+gr.yz*.5;if(g.x>0.&&g.y>0.&&g.x<gr.y&&g.y<gr.z){                                    // squares slide like a puzzle: undo each move, last one first
for(int k=5;k>=0;k--){float K=float(k),h=floor(K*.5),s=mod(h,2.)<.5?1.:-1.;if(mod(K,2.)<.5){if(floor(g.y)==mod(h+1.,gr.z))g.x=mod(g.x-s*se[k],gr.y);}else if(floor(g.x)==mod(h*2.,gr.y))g.y=mod(g.y+s*se[k],gr.z);}
gin=1.;vec2 id=floor(g);lo=fract(g);float on=smoothstep(0.,.35,gr.w-hs(id+2.)*3.)*step(.42,hs(id+7.));vec2 q=(lo-.5)/(1.-.2*on)+.5;out1=step(.5,max(abs(q.x-.5),abs(q.y-.5)));
uv=(ctr+(id+q-gr.yz*.5)*gr.x)/res;vec2 ed=min(lo,1.-lo);gut=smoothstep(.022,.014,min(ed.x,ed.y))*sq;bad=on;}}
if(fall>.01){vec2 p=(f-mo.xy)/fl.x;float px=1./fl.x;for(int i=0;i<6;i++){float d=length(p*vec2(1.,mo.w))/mo.z;if(d<1.){p/=fl.y;px/=fl.y;lv+=1.;rim=1.;}else{rim=smoothstep(1.,1.16,d);break;}}uv=(mo.xy+p)/res;                       // in his mouth is him, and in his mouth is him
vec3 s=vec3(0.);for(int i=0;i<16;i++){vec2 o=(vec2(mod(float(i),4.),floor(float(i)/4.))-1.5)*.25*max(0.,px-.8);s+=texture2D(cur,uv+o/res).rgb;}s/=16.;
vec2 E0=step(vec2(0.),uv)*step(uv,vec2(1.));if(E0.x*E0.y<.5){s=rings((uv*res-ctr)/u*2.,2./u*max(1.,px),0.);}   // past the edge of the picture the rings go on
if(mod(lv,2.)>.5)s=mix(G,scheme(3.),max(s.r,max(s.g,s.b)));s=mix(G,s,mix(.22,1.,smoothstep(.16,.5,px))*fall);                 // one down he is all accent, two down he is himself again; what rushes past dims
gl_FragColor=vec4(mix(G,max(s,0.),mix(1.,rim,fl.z*.8)*(lv<.5?1.:lv<2.5?fl.z:fl.w)),1.);return;}
vec3 c=texture2D(cur,uv).rgb;
if(sq>.01){c=mix(c,G*1.4,out1);if(gin<.5)c=mix(c,G,.72*sq);c=mix(c,scheme(1.)*.55,gut);vec2 b=(lo-vec2(.13,.87))/.085;float bd=length(b),w=fwidth(bd);if(bad>.01){c=mix(c,vec3(.56,.96,.81),smoothstep(1.+w,1.-w,bd/bad));float t=min(length(b-vec2(-.18,-.38)-vec2(-.32,.32)*clamp(dot(b-vec2(-.18,-.38),vec2(-.32,.32))/.2048,0.,1.)),length(b-vec2(-.18,-.38)-vec2(.62,.74)*clamp(dot(b-vec2(-.18,-.38),vec2(.62,.74))/.932,0.,1.)));c=mix(c,G,smoothstep(.15+w,.15-w,t)*step(.9,bad));}}
if(word>.001){float ch=u/60.;vec2 cs=vec2(ch*.6,ch),id=floor(f/cs),q=f/cs-id;float row=floor((res.y-f.y)/ch),n=ceil(res.y/ch),x=f.x/res.x,at=(row+floor(f.x/cs.x)*cs.x/res.x)/n;if(at<word){                 // the picture, typed out one guess at a time
vec3 a=vec3(0.),mx=vec3(0.);for(int i=0;i<9;i++){vec3 v=texture2D(cur,(id+vec2(mod(float(i),3.)+.5,floor(float(i)/3.)+.5)/3.)*cs/res).rgb;a+=v/9.;mx=max(mx,v);}float L=lum(a),wt=L>.3?0.:L>.15?1.:2.;a*=mix(.55,2.5,smoothstep(.07,.3,L));
float ix=mod(id.x+floor(row*13.7)+floor(time*(1.2+2.*hs(vec2(row,2.)))),tn);float m=texture2D(txt,vec2((ix+q.x)/tn,(wt+q.y)/3.)).r;c=mix(G+a*.2,mix(a,mx*smoothstep(.05,.4,L),.35)+.03,m);
c=mix(c,vec3(.56,.96,.81),step(word-1.3*cs.x/res.x/n,at)*step(word,.998));}}
c=mix(c,G,bar);if(split>.01){float d=split*(.004+.012*step(.55,hs(vec2(floor(f.y/u*26.),floor(time*5.)+beat*3.))));c.r=texture2D(cur,uv+vec2(d,0.)).r;c.b=texture2D(cur,uv-vec2(d,0.)).b;}
if(hold>.001)c=mix(c,G,.34*smoothstep(0.,.05,hold)*(1.-smoothstep(.95,1.,hold)));
if(smear>.01){float cx=floor(f.x/u*260.),L=smear*(.08+.5*pow(hs(vec2(cx,3.)),3.))*(.6+.4*hs(vec2(floor(cx/9.),8.))),k=1.;vec3 m=vec3(0.);for(int i=1;i<=22;i++){float s=float(i)/22.;vec3 v=texture2D(cur,uv+vec2(0.,s*L)).rgb;float g=lum(v);if(g>.3)m=max(m,v*(1.-s)*1.05);}c=mix(c,max(c,m),smoothstep(1.3,.95,rr+.25*hs(vec2(cx,1.))));}   // bright pixels run down in threads
if(mosh>.01){float b=floor(u/34.);vec2 id=floor(f/b);float h=hs(id+floor(time*2.2)*7.),h2=hs(floor(id/3.)+floor(time*1.3)*3.),st=step(1.-mosh*.62,max(h*.8,h2))*step(length((id*b-ctr)/u*vec2(2.7,2.)),1.12+.3*h);vec2 o=floor(mv+mr*vec2(ctr.y-(id.y+.5)*b,(id.x+.5)*b-ctr.x)+(vec2(hs(id+9.),hs(id+4.))-.5)*u*.006+.5);c=mix(c,texture2D(old,(f-o)/res).rgb,st*.94);}   // blocks keep the last picture and drag it along
if(noi>.01){float in2=step(hs(floor(f/u*330.)+3.),smoothstep(1.35,.7,rr)),z=floor(time*8.);vec2 g=floor(f/u*330.);vec3 n=vec3(hs(g+z),hs(g+z+31.),hs(g+z+77.));vec3 t=tint2(time*.03+n.x*.5,0.,0.);c=mix(c,mix(G,t,n.y*n.y*.75),in2*smoothstep(.25,.95,noi*.75+.45*(n.z-.5)*noi+noi*noi*.3));}
gl_FragColor=vec4(c,1.);}`})));
// what the machine thinks it is looking at
const tags=[...Array(5)].map((_,i)=>{const d=document.createElement('div');d.className='tg'+(i?'':' all');d.setAttribute('aria-hidden','true');d.appendChild(document.createElement('b'));document.body.appendChild(d);return d});
{const c=document.createElement('style');c.textContent='html:not(.has-head) .tg,html:not(.has-head) .fog{visibility:hidden}.tg{position:fixed;left:0;top:0;display:none;box-sizing:border-box;border:2px solid #8ff5cf;pointer-events:none}.tg b{position:absolute;left:-2px;bottom:100%;padding:3px 8px;background:#8ff5cf;color:#0a0c0d;font:600 14px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums}.tg.in b{bottom:0}.tg.all b{bottom:auto;top:100%;font-size:17px}';document.head.appendChild(c)}
const SEES=[[0,.02,.82,1.1,[['him',90],['also him',61],['man, probably',44],['lamp',97]]],[0,.83,.6,.26,[['hair',100]]],[-.255,.045,.2,.13,[['eye',99]]],[.255,.045,.2,.13,[['also an eye',71],['egg',52]]],[0,-.55,.3,.17,[['smile',12],['warning',88]]]];
function label(p){const s=innerHeight/(2*Math.tan(.2269));SEES.forEach(([x,y,w,h,names],i)=>{const d=tags[i],a=.05+i*.11,on=p>a&&p<.93-i*.02;d.style.display=on?'block':'none';if(!on)return;const v=new THREE.Vector3(x,y,i?.75:0).applyMatrix4(root.matrixWorld),k=s/(cam.position.z-v.z)*root.scale.x,j=Math.floor(st.clock*7+i*3),q=n=>Math.sin(j*n)*3,cx=innerWidth/2+v.x*s/(cam.position.z-v.z),cy=innerHeight*(.5-shift()/2)-v.y*s/(cam.position.z-v.z),n=names[Math.min(names.length-1,Math.floor((p-a)/(.9-a)*names.length*1.02))];
  d.classList.toggle('in',i===1&&cy-h*k<92);d.style.width=2*w*k+q(1.7)+'px';d.style.height=2*h*k+q(2.3)+'px';d.style.transform=`translate(${cx-w*k+q(3.1)}px,${cy-h*k+q(4.7)}px)`;const t=n[0]+' '+Math.max(1,Math.min(100,n[1]===100?100:n[1]+Math.round(Math.sin(j*5.3)*2)))+'%';if(d.firstChild.textContent!==t)d.firstChild.textContent=t})}

// ---- behaviour
const MQ=matchMedia('(prefers-reduced-motion: reduce)'),$=id=>document.getElementById(id),T=U.time;let calm=MQ.matches;if(MQ.addEventListener)MQ.addEventListener('change',()=>{calm=MQ.matches;if(calm){st.act=null;st.gl=0;st.spin=9;for(const n in fx)fx[n]=0}});
const st={mx:0,my:0,last:0,yaw:0,pit:0,vy:0,vp:0,ex:0,ey:0,blink:2,talk:null,next:2.2,mus:0,np:0,nr:0,ny:0,act:null,wait:9.2+Math.random()*1.6,gl:0,spin:9,sleep:0,sx:0,sy:0,sac:1,you:0,roll:0,nod:0,lift:0,mouth:-.04,hold:0,speed:0,idle:false,react:0,side:1,hyp:0,clock:0,rnd:0,tick:0,crush:0,py:0,pp:0,hx:0,hv:0,hy:0,hw:0,crew:0,out:0};
// turn a line into a timeline of what is on screen, how open the mouth is, and when he breaks
const VOW={a:.17,o:.15,e:.11,u:.1,i:.085,y:.07,m:-.04,b:-.04,p:-.04,f:0,v:0};
function score(l){const ev=[];let t=.15,x='';const put=(d,o={})=>{ev.push({t,x,m:-.04,g:0,...o});t+=d},type=(w,sp=.055)=>{for(const c of w){x+=c;const k=c.toLowerCase(),L=/[a-z]/.test(k);
    put(sp+(/[.?!]/.test(c)?.32:c===','?.16:0),{m:L?(k in VOW?VOW[k]:.045):-.04,o:'ouw'.includes(k)?1:'ei'.includes(k)?-.55:0,beat:x.length<2||x[x.length-2]===' '})}};
  for(const p of l.split(/(\[[^\]]+\]|<[^>]+>|\{[^}]+\}|\^)/)){if(!p)continue;
    if(p==='^')put(.5,{gaze:1,br:1});
    else if(p[0]==='{')put(.05,{act:p.slice(1,-1)});
    else if(p[0]==='['){const w=p.slice(1,-1),b=x,f=x.length;for(let i=0;i<3;i++){x=b+(w+'-').repeat(i);put(.02,{m:-.04});x+=w+'-';put(.13,{m:.13,g:.55,f,jerk:i%2?-1:1})}x=b;put(.02,{g:.3})}
    else if(p[0]==='<'){const[a,c]=p.slice(1,-1).split('|'),b=x;type(a);put(.42,{gaze:1});for(let i=0;i<3;i++){x=b+(i%2?a:c.slice(0,2+i*2));put(.09,{g:1,f:b.length,jerk:i%2?-1:1,m:.08})}x=b;type(c,.045)}
    else type(p)}
  ev.end=t;return ev}
// his voice: on from the first tap, click or key press (browsers allow no sound sooner), unless the speaker was turned off before. Files and timing: assets/head/voice, made by .private/head-voice.
// To change the voice, replace that folder. A line with no recording, or one said over the radio, stays a caption.
const V={on:false,no:false,quiet:true,ctx:null,out:null,pack:null,src:null,buf:new Map()},VK='jt-voice-2',VER='?v=9';
function hush(){if(V.src){try{V.src.stop()}catch(e){}V.src=null}}
function fetchLine(l){const p=V.pack&&V.pack[l];if(!p)return null;if(!V.buf.has(l)){if(V.buf.size>12)V.buf.delete(V.buf.keys().next().value);V.buf.set(l,fetch('/assets/head/voice/'+p.f+'.mp3'+VER).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>V.ctx.decodeAudioData(b)).catch(()=>{V.buf.delete(l);return null}))}return V.buf.get(l)}
function speak(l,q){const p=V.pack&&V.pack[l],R=window.jtRadio;if(!V.on||!p||!V.ctx||R&&R.on)return;q.wait=st.clock+1.5;     // captions hold for a moment while the sound loads
  Promise.all([fetchLine(l),V.ctx.state==='running'||V.ctx.resume()]).then(([b])=>{if(st.talk!==q||!q.wait)return;q.wait=0;q.at=st.clock;if(!b||!V.on||document.hidden||R&&R.on)return;const s=V.ctx.createBufferSource();s.buffer=b;s.connect(V.out);hush();V.src=s;let t=0;p.c.forEach((d,i)=>{t+=d/100;if(q.ev[i])q.ev[i].t=t});q.ev.end=p.d;q.v={p,t0:V.ctx.currentTime+.03};if(!(q.gx&&gxCut(q,b)))s.start(q.v.t0)}).catch(()=>{})}
// an iPhone's silent switch mutes him unless the page counts as playing audio. Asking for 'playback' should do it; half a second of silence in a plain audio player does it too, the way the radio does
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;let hum=null;
function session(t){const on=t==='playback',R=window.jtRadio;try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}if(!IOS)return;
  try{if(!on){if(hum)hum.pause();return}if(R&&R.on||hum&&!hum.paused)return;if(!hum){const n=4000,b=new Uint8Array(44+n).fill(128),d=new DataView(b.buffer),w=(o,x)=>{for(let i=0;i<4;i++)b[o+i]=x.charCodeAt(i)};
    w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);
    hum=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));hum.setAttribute('playsinline','');hum.loop=!navigator.audioSession}
    const p=hum.play();if(p)p.catch(()=>{})}catch(e){}}
function audio(){if(!V.ctx){V.ctx=new(window.AudioContext||window.webkitAudioContext)();V.out=V.ctx.createGain();V.out.gain.value=.9;V.out.connect(V.ctx.destination);V.ctx.addEventListener('statechange',heard)}return V.ctx}
const getPack=async()=>V.pack=V.pack||await fetch('/assets/head/voice/voice.json'+VER).then(r=>{if(!r.ok)throw 0;return r.json()});
// the speaker only shows on once the browser really lets sound out
function heard(){if(!V.on&&!V.no&&V.ctx&&V.ctx.state==='running')voice(true,V.quiet)}
function unlock(){try{const c=audio();if(c.state!=='running'){session('playback');const p=c.resume();if(p)p.then(heard,()=>{})}else heard()}catch(e){}}
async function voice(on,quiet){V.on=on;vb.setAttribute('aria-pressed',on);vb.classList.toggle('on',on);if(!on){hush();if(V.ctx)V.ctx.suspend().catch(()=>{});session('auto');return}
  try{session('playback');const c=audio();if(c.state!=='running')c.resume().catch(()=>{});await getPack();if(V.on&&!quiet){st.sleep=0;st.last=st.clock;if(st.talk)say(st.talk.l);else{say(st.nextLine||pick());st.nextLine=null}}}catch(e){voice(false)}}
const vb=document.createElement('button');vb.type='button';vb.className='vo';vb.setAttribute('aria-label','His voice');vb.setAttribute('aria-pressed','false');vb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>';
{const c=document.createElement('style');c.textContent='.vo{position:fixed;left:16px;top:16px;z-index:2;width:46px;height:46px;border-radius:50%;display:none;place-items:center;padding:0;background:#0a0c0de6;border:1px solid #2f3a3e;color:#e9efed;cursor:pointer}.has-head .vo{display:grid}@media(max-width:380px){.vo{top:68px;z-index:1}}.vo svg{width:22px;height:22px;fill:currentColor;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.vo .w,.vo .x{fill:none}.vo .w,.vo.on .x{display:none}.vo.on .w{display:inline}.vo.on{color:#8ff5cf}.vo:focus-visible{outline:2px solid #8ff5cf;outline-offset:2px}';document.head.appendChild(c)}
vb.addEventListener('pointerdown',e=>e.stopPropagation());vb.onclick=()=>{V.no=V.on;try{localStorage.setItem(VK,V.no?0:1)}catch(e){}voice(!V.on)};document.body.appendChild(vb);
try{V.no=localStorage.getItem(VK)==='0'}catch(e){}
// a finger only counts when it lifts, a mouse when it presses. These stay on, so sound also comes back after a call or a locked screen
for(const n of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(n,e=>{if(V.no||V.on&&V.ctx&&V.ctx.state==='running'||vb.contains(e.target)||n==='pointerdown'&&e.pointerType!=='mouse'||n==='keydown'&&/^(Tab|Escape|Shift|Control|Alt|Meta)/.test(e.key))return;
  const R=window.jtRadio,t=e.target;V.quiet=!!(R&&R.on||n==='keydown'&&NW.q||t&&t.closest&&t.closest('.rd,.jm,.jm-btn')||st.clock<2.2&&!st.talk);unlock()},true);
if(!V.no){getPack().catch(()=>{});V.quiet=true;try{const p=audio().resume();if(p)p.then(heard,()=>{})}catch(e){}}       // some browsers allow sound at once, for example on a reload
function again(s,q){if(calm||st.act&&st.act.n==='lag')return;const K=st.stuck;if(!K||K.q!==q||st.clock-K.t>.75)st.stuck={q,t:st.clock,y:st.yaw,p:st.pit,r:st.roll,d:s};else{K.t=st.clock;st.yaw=K.y;st.pit=K.p;st.roll=K.r}const k=st.stuck;st.yaw+=k.d*.05;st.roll+=k.d*.045;st.vy=-k.d*1.1;st.vp=.8;if(st.M1)return;
  PU.beat.value=(PU.beat.value+1)%97;fx.tear=1;fx.split=Math.max(fx.split,.7)}
const EL=(n,c,t)=>{const e=document.createElement(n);e.className=c;if(t)e.textContent=t;return e};
function plan(q,pre='',post='',brs){const n=pre.length;q.fin=pre+(q.ev.length?q.ev[q.ev.length-1].x:'')+post;q.br=q.ev.filter(v=>v.br&&v.x).map(v=>v.x.length+n).filter(i=>i<q.fin.length);q.sh=null;         // the finished caption, and where it may break
  const w=$('say'),s=w.firstChild;s.classList.toggle('hy',!!q.h);s.classList.toggle('lo',st.fear>.25||SC.fear>.25);if(brs)q.br=brs.filter(i=>i<q.fin.length);caption(q,q.fin);refit(q);caption(q,pre)}
function refit(q){const w=$('say'),s=w.firstChild;s.classList.add('bt');if(q.br&&q.br.length&&w.offsetHeight>innerHeight*.13+30)s.classList.remove('bt');NW.cap=w.offsetTop}
addEventListener('resize',()=>{if(st.talk)refit(st.talk)});
function caption(q,x,v={}){const s=$('say').firstChild,F=q.fin||x,k=x+'|'+(v.f===undefined?'':v.f)+(v.gx?1:0);if(q.sh===k)return;q.sh=k;let n=0;while(n<x.length&&n<F.length&&x[n]===F[n])n++;const more=x.length-n,ghost=F.slice(n,Math.max(n,F.length-more)),S=x+ghost,f=v.f!==undefined?v.f+(q.pre||'').length:v.gx?0:x.length;
  let h=f;if(f<x.length&&v.jerk!==undefined){const m=x.slice(f,-1).match(/^.*[- ]/);if(m)h=f+m[0].length}                               // f to h: repeats already said. h on: the one you hear now
  const cuts=[0,...(q.br||[]).map(i=>i>n?i+more:i),S.length],out=[];for(let i=1;i<cuts.length;i++){const a=cuts[i-1],b=Math.min(cuts[i],S.length);if(b<=a)continue;const L=EL('span','ln');if(a<x.length){const t=EL('span','tx'),e=Math.min(b,x.length);if(e===x.length)t.classList.add('at');
      for(const[c,p,z]of[['',a,Math.min(e,f)],['was',Math.max(a,f),Math.min(e,h)],['hot',Math.max(a,h),e]])if(z>p)t.appendChild(c?EL('span',c,S.slice(p,z)):document.createTextNode(S.slice(p,z)));L.appendChild(t)}
    if(b>x.length){const g=EL('span','gh',S.slice(Math.max(a,x.length),b));g.setAttribute('aria-hidden','true');L.appendChild(g)}out.push(L)}s.replaceChildren(...out)}
{const c=document.createElement('style');c.textContent=`#say{font-weight:600;letter-spacing:-.003em;line-height:1.46;transition:opacity .28s}#say.on{transition:opacity .08s}#say>span{background:none;padding:0;border-radius:0}#say .ln{background:none;padding:0}#say .bt .ln{display:block}
#say .tx{background:#0a0c0df2;padding:.13em 0;border-radius:3px;box-shadow:.36em 0 0 #0a0c0df2,-.36em 0 0 #0a0c0df2;-webkit-box-decoration-break:clone;box-decoration-break:clone}#say .gh{visibility:hidden;background:none;padding:0}#say .was,#say .hot{background:none;padding:0}
#say .was{color:#7fa79a}#say .hot{color:#8ff5cf;text-shadow:.06em 0 #ff4f8bcc,-.06em 0 #4f9dffcc}#say.gx>span{color:inherit;text-shadow:none}#say .hy{letter-spacing:.07em;font-weight:400}#say .lo{font-weight:400;color:#c3cecb}
#say .ty .at::after{content:'';position:absolute;width:.1em;height:1.05em;margin:.2em 0 0 .1em;background:#8ff5cf}`;document.head.appendChild(c)}
function say(l){hush();const h=l[0]==='*',q={l,ev:score(h?l.slice(1):l),h,at:st.clock,i:-1};st.talk=q;plan(q);gxRoll(q);fit(q);speak(l,q);if(q.gx&&!q.wait)gxCut(q);st.next=1e9;st.side=Math.random()<.5?0:1;$('say').className='on';$('say').firstChild.classList.add('ty')}
// voice glitches: once in a while a line is hijacked partway by his old voice, another language, a stutter or the wrong speed. Then he carries on as if nothing happened.
// GX: s what the caption shows and when, d seconds, m mouth, a the move that goes with it, l language, f sound file (none: captions only). Made by .private/head-voice/glitch.
const GX={"eleven":{"s":[[0.05,"El-"],[0.22,"El-el-"],[0.39,"El-el-el-"],[0.49,"Eleven minutes of him."],[2.23,"him."]],"d":2.9,"m":"003211133111231134688888524765554699987644311799778632246654321000023345799975443110000","a":"lowres","f":"old/eleven"},"lamp":{"s":[[0.05,"The rest is lamp."],[1.96,"Lamp."],[2.8,"Lamp. Laaamp."]],"d":4.233,"m":"0026986579999657861233222221001258965543799964422101221100046543588998554221000222103544321336777877654332222110000002211110000","a":"lowres","f":"old/lamp"},"none":{"s":[[0.05,"None of us do."],[1.13,".od su fo enoN"],[2.16,"None of us do."]],"d":3.567,"m":"00479999644212222443124443211100000000111234431244322321344899986268999996453112322233320134443211110000000","a":"static","f":"old/none"},"nailed":{"s":[[0.05,"Nai-"],[0.25,"Nai-nai-"],[0.4,"Nai-nai-nai-"],[0.51,"Nai-nai-nai-nai-"],[0.75,"Nailed it."]],"d":1.6,"m":"017999637999698888400017999643322111100011100000","a":"slip","f":"old/nailed"},"who":{"s":[[0.05,"Who are"],[0.55,"Who are yooou?"],[2.01,"Who?"]],"d":2.3,"m":"001389977875444329998765323468899996555432222222221111100000026875100","a":"mosh","f":"old/who"},"savor":{"s":[[0.05,"I'm"],[2.11,"I'm saaavoring"],[3.44,"I'm saaavoring it."]],"d":4.0,"m":"013321000000000000000000000000000000000000000000000001479999879654224444434898767543321112433321111111146566554200230000","a":"lag","f":"old/savor"},"vote":{"s":[[0.05,"We took a vote."],[1.17,"It was close."]],"d":2.7,"m":"002455524567313675329998632221000001466411233454457762034279999532211344554442000","a":"mosh","f":"old/vote"},"close":{"s":[[0.05,"It was"],[0.6,"It was clo-"],[0.73,"It was clo-clo-"],[0.85,"It was clo-clo-clo-"],[0.95,"It was clo-clo-clo-clo-"],[1.14,"It was close."]],"d":2.433,"m":"0169851135667657873467546546657610134555410154369999975322111233443321000","a":"smear","f":"old/close"},"website":{"s":[[0.05,"It's a website."],[1.46,"Web-"],[1.65,"Web-web-"],[1.84,"Web-web-web-"],[1.96,"Website."]],"d":2.933,"m":"0025996236646887548876422257765575332211100056698866898766986699995323588765754332111000","a":"static","f":"old/website"},"loop":{"s":[[0.05,"I loop."],[0.87,"I loop. I loop."],[1.69,"I loop. I loop. I loop."],[2.44,"I loop."]],"d":3.7,"m":"002259876665898532100111101237976666699643100111100238866669953101111000002236997656665699974422100011111000000","a":"lag","f":"old/loop"},"arms":{"s":[[0.05,"I don't have arms."],[2.11,"I don't have .smra"]],"d":3.3,"m":"004699988647986666411123477776322310467776543334332111110012321033111112223445545678999951143356400","a":"melt","f":"old/arms"},"middle":{"s":[[0.05,"Were we in the"],[0.88,"Were we in the middle"],[1.28,"Were we in the middle middle"],[1.68,"Were we in the middle middle middle"],[2.14,"Were we in the middle middle middle of something?"]],"d":3.3,"m":"005899976457788865555545664678885477543678885477543678888437854479987764359998975433348654332210000","a":"slip","f":"old/middle"},"talking":{"s":[[0.05,"I kept talking."],[1.49,"I kept talking. Talking."],[2.52,"I kept talking. Talking. Talking."]],"d":3.9,"m":"003798863102334997100023379753212234321111002994100013269865321122332211110289611000022237865432100212322111111000000","a":"smear","f":"old/talking"},"receipt":{"s":[[0.05,"There's no"],[0.55,"There's no no"],[0.89,"There's no no no"],[1.19,"There's no no no no"],[1.46,"There's no no no no receipt."]],"d":2.167,"m":"00246534489998532336999753223799863224799742996465466669963310000","a":"lowres","f":"old/receipt"},"same":{"s":[[0.05,"Same."],[0.76,"Same. Same."],[1.55,"Same. Same. Saaame."]],"d":3.0,"m":"001246689995433321000000124658999644323211000001112344443689798654432222221111000000000000","a":"lag","f":"old/same"},"looked":{"s":[[0.05,"I looked."],[1.19,".dekool"],[1.94,"I looked."]],"d":3.367,"m":"00246999975654456753210110034332100013443001101237975558875346899998656644455664321000100034332210000","a":"slip","f":"old/looked"},"huh":{"s":[[0.05,"Huh."],[0.58,"Huh. Huh."],[1.0,"Huh. Huh. Huh."],[1.69,"Okay."]],"d":2.533,"m":"0001499641100000001189631000000011699752110000000003665431023246555545420000","a":"mosh","f":"old/huh"},"vibes":{"s":[[0.05,"Good vibes only."],[1.49,"Only."],[2.04,"Only. Only."],[2.69,"Only. Only. Only."]],"d":3.633,"m":"0037999752249997765543247751245544433443331002599887666786542126998877656787654212369998877665667876655310000","a":"melt","f":"old/vibes"},"zh-round":{"s":[[0.08,"今"],[0.26,"今天"],[0.44,"今天的"],[0.63,"今天的圆"],[0.81,"今天的圆圈"],[0.99,"今天的圆圈好"],[1.18,"今天的圆圈好圆"],[1.36,"今天的圆圈好圆啊！"]],"d":1.767,"m":"00125887438877876999753688877999789986667777652000000","a":"spin","l":"zh-Hans","f":"lang/zh-round"},"zh-eaten":{"s":[[0.08,"你"],[0.26,"你吃"],[0.44,"你吃了"],[0.62,"你吃了吗？"],[0.8,"你吃了吗？我"],[1.31,"你吃了吗？我没"],[1.49,"你吃了吗？我没有"],[1.67,"你吃了吗？我没有肚"],[1.85,"你吃了吗？我没有肚子！"]],"d":2.233,"m":"0016873354787997567777642000000000367457988998238989633699974200000","a":"melt","l":"zh-Hans","f":"lang/zh-eaten"},"zh-speak":{"s":[[0.08,"我"],[0.26,"我会"],[0.44,"我会说"],[0.61,"我会说中"],[0.79,"我会说中文"],[0.97,"我会说中文吗？"],[1.45,"我会说中文吗？好"],[1.62,"我会说中文吗？好像"],[1.8,"我会说中文吗？好像会！"]],"d":2.2,"m":"002686259853785278666886567776531000000015875368764179999852100000","a":"eyes","l":"zh-Hans","f":"lang/zh-speak"},"zh-hair":{"s":[[0.08,"我"],[0.25,"我的"],[0.42,"我的头"],[0.58,"我的头发"],[0.75,"我的头发很"],[0.92,"我的头发很好，"],[1.08,"我的头发很好，谢"],[1.25,"我的头发很好，谢谢！"]],"d":1.633,"m":"0026747622798369976999857987433898434899753100000","a":"static","l":"zh-Hans","f":"lang/zh-hair"},"zh-neck":{"s":[[0.08,"请"],[0.26,"请稍"],[0.43,"请稍等，"],[0.61,"请稍等，我"],[0.78,"请稍等，我在"],[1.26,"请稍等，我在找"],[1.44,"请稍等，我在找我"],[1.61,"请稍等，我在找我的"],[1.79,"请稍等，我在找我的脖"],[1.96,"请稍等，我在找我的脖子。"]],"d":2.367,"m":"00133788646999627998765420000000025635982489989858524777743477752000000","a":"slip","l":"zh-Hans","f":"lang/zh-neck"},"zh-tuesday":{"s":[[0.08,"太"],[0.26,"太好"],[0.44,"太好了！"],[0.62,"太好了！又"],[1.06,"太好了！又是"],[1.24,"太好了！又是星"],[1.42,"太好了！又是星期"],[1.6,"太好了！又是星期二！"]],"d":2.0,"m":"001389864699989997410000000488743465346674325789999753100000","a":"mosh","l":"zh-Hans","f":"lang/zh-tuesday"},"zh-found":{"s":[[0.08,"恭"],[0.25,"恭喜"],[0.42,"恭喜你，"],[0.59,"恭喜你，找"],[1.0,"恭喜你，找到"],[1.17,"恭喜你，找到我"],[1.34,"恭喜你，找到我了！"]],"d":1.733,"m":"0028888534777889874200000003899659998899889863100000","a":"boxes","l":"zh-Hans","f":"lang/zh-found"},"zh-slow":{"s":[[0.08,"慢"],[0.25,"慢慢"],[0.42,"慢慢来，"],[0.59,"慢慢来，我"],[1.07,"慢慢来，我哪"],[1.24,"慢慢来，我哪儿"],[1.41,"慢慢来，我哪儿也"],[1.58,"慢慢来，我哪儿也不"],[1.75,"慢慢来，我哪儿也不去。"]],"d":2.133,"m":"0014899778887788999986410000000047767889999972265233589863100000","a":"lag","l":"zh-Hans","f":"lang/zh-slow"},"zh-worry":{"s":[[0.08,"别"],[0.25,"别担"],[0.42,"别担心，"],[0.6,"别担心，我"],[1.06,"别担心，我也"],[1.23,"别担心，我也不"],[1.4,"别担心，我也不知"],[1.58,"别担心，我也不知道！"]],"d":1.967,"m":"00269847988753478876553100000001578997237524646999864100000","a":"lowres","l":"zh-Hans","f":"lang/zh-worry"},"es-round":{"s":[[0.08,"¡"],[0.08,"¡H"],[0.15,"¡Ho"],[0.21,"¡Hoy "],[0.28,"¡Hoy t"],[0.35,"¡Hoy to"],[0.42,"¡Hoy tod"],[0.48,"¡Hoy todo "],[0.55,"¡Hoy todo s"],[0.62,"¡Hoy todo sa"],[0.69,"¡Hoy todo sal"],[0.75,"¡Hoy todo sali"],[0.82,"¡Hoy todo salió "],[0.89,"¡Hoy todo salió r"],[0.96,"¡Hoy todo salió re"],[1.02,"¡Hoy todo salió red"],[1.09,"¡Hoy todo salió redo"],[1.16,"¡Hoy todo salió redon"],[1.23,"¡Hoy todo salió redond"],[1.29,"¡Hoy todo salió redondo!"]],"d":1.567,"m":"00169873005999478425655687447736775446753100000","a":"spin","l":"es","f":"lang/es-round"},"it-head":{"s":[[0.08,"H"],[0.15,"Ho "],[0.21,"Ho l"],[0.28,"Ho la "],[0.35,"Ho la t"],[0.42,"Ho la te"],[0.48,"Ho la tes"],[0.55,"Ho la test"],[0.62,"Ho la testa "],[0.68,"Ho la testa s"],[0.75,"Ho la testa su"],[0.82,"Ho la testa sul"],[0.89,"Ho la testa sull"],[0.95,"Ho la testa sulle "],[1.02,"Ho la testa sulle s"],[1.09,"Ho la testa sulle sp"],[1.15,"Ho la testa sulle spa"],[1.22,"Ho la testa sulle spal"],[1.29,"Ho la testa sulle spall"],[1.35,"Ho la testa sulle spalle! "],[1.42,"Ho la testa sulle spalle! B"],[1.49,"Ho la testa sulle spalle! Be', "],[1.56,"Ho la testa sulle spalle! Be', h"],[1.62,"Ho la testa sulle spalle! Be', ho "],[1.69,"Ho la testa sulle spalle! Be', ho l"],[1.76,"Ho la testa sulle spalle! Be', ho la "],[1.82,"Ho la testa sulle spalle! Be', ho la t"],[1.89,"Ho la testa sulle spalle! Be', ho la te"],[1.96,"Ho la testa sulle spalle! Be', ho la tes"],[2.03,"Ho la testa sulle spalle! Be', ho la test"],[2.09,"Ho la testa sulle spalle! Be', ho la testa."]],"d":2.367,"m":"00379999618973278434589531089887776337987534677751589973331167643100000","a":"slip","l":"it","f":"lang/it-head"},"fr-roll":{"s":[[0.08,"Ç"],[0.13,"Ça "],[0.19,"Ça r"],[0.24,"Ça ro"],[0.3,"Ça rou"],[0.35,"Ça roul"],[0.41,"Ça roule ! "],[0.46,"Ça roule ! M"],[0.68,"Ça roule ! Mo"],[0.73,"Ça roule ! Moi "],[0.79,"Ça roule ! Moi a"],[0.84,"Ça roule ! Moi au"],[0.89,"Ça roule ! Moi aus"],[0.95,"Ça roule ! Moi auss"],[1.0,"Ça roule ! Moi aussi, "],[1.06,"Ça roule ! Moi aussi, p"],[1.11,"Ça roule ! Moi aussi, pa"],[1.17,"Ça roule ! Moi aussi, par"],[1.22,"Ça roule ! Moi aussi, parf"],[1.28,"Ça roule ! Moi aussi, parfo"],[1.33,"Ça roule ! Moi aussi, parfoi"],[1.39,"Ça roule ! Moi aussi, parfois."]],"d":1.667,"m":"00126886999976410002578897433562155211377642000000","a":"spin","l":"fr","f":"lang/fr-roll"},"page":{"s":[[0.05,"It's a"],[0.32,"It's a pa-"],[0.49,"It's a pa-pa-"],[0.66,"It's a pa-pa-pa-"],[0.79,"It's a pa-pa-pa-pa-"],[1.03,"It's a page."]],"d":1.933,"m":"0027556620489974899748996895000177567514798666422332100000","a":"static","f":"old/page"},"inside":{"s":[[0.05,"I'm inside."],[0.93,".edisni m'I"],[1.81,"I'm inside."]],"d":2.967,"m":"00289998975655787556653221000122356655787556579899982002699898986544447876556665322100000","a":"mosh","f":"old/inside"},"hold":{"s":[[0.05,"Please hold."],[1.01,"Please hold. Hold."],[1.68,"Please hold. Hold. Hooold."]],"d":2.967,"m":"00249999764477899988864221000003798888987876211000013345544444544556666665532101110000000","a":"lag","f":"old/hold"},"normal":{"s":[[0.05,"This is"],[0.37,"This is nor-"],[0.57,"This is nor-nor-"],[0.76,"This is nor-nor-nor-"],[1.05,"This is normal."],[2.05,"This is normal. Normaaal."]],"d":3.433,"m":"0039988789737989977899878899500059998899888987897677665333100024588787766666533434544432222222111000000","a":"smear","f":"old/normal"},"de-corners":{"s":[[0.08,"A"],[0.14,"Al"],[0.2,"All"],[0.25,"Alle"],[0.31,"Alles "],[0.37,"Alles i"],[0.43,"Alles is"],[0.49,"Alles ist "],[0.54,"Alles ist r"],[0.6,"Alles ist ru"],[0.66,"Alles ist run"],[0.72,"Alles ist rund. "],[0.78,"Alles ist rund. S"],[1.14,"Alles ist rund. So"],[1.2,"Alles ist rund. Sog"],[1.26,"Alles ist rund. Soga"],[1.32,"Alles ist rund. Sogar "],[1.38,"Alles ist rund. Sogar d"],[1.43,"Alles ist rund. Sogar di"],[1.49,"Alles ist rund. Sogar die "],[1.55,"Alles ist rund. Sogar die E"],[1.61,"Alles ist rund. Sogar die Ec"],[1.67,"Alles ist rund. Sogar die Eck"],[1.72,"Alles ist rund. Sogar die Ecke"],[1.78,"Alles ist rund. Sogar die Ecken."]],"d":2.067,"m":"00279899635642347998654111000000002376599966875772025542110000","a":"spin","l":"de","f":"lang/de-corners"},"fr-closed":{"s":[[0.08,"L"],[0.14,"Le "],[0.2,"Le m"],[0.26,"Le ma"],[0.32,"Le mar"],[0.38,"Le mard"],[0.44,"Le mardi "],[0.5,"Le mardi e"],[0.56,"Le mardi es"],[0.62,"Le mardi est "],[0.68,"Le mardi est f"],[0.74,"Le mardi est fe"],[0.8,"Le mardi est fer"],[0.86,"Le mardi est ferm"],[0.92,"Le mardi est fermé."]],"d":1.2,"m":"003787799874579984217976665532000000","a":"slip","l":"fr","f":"lang/fr-closed"},"it-behind":{"s":[[0.08,"D"],[0.14,"Di"],[0.19,"Die"],[0.25,"Diet"],[0.3,"Dietr"],[0.36,"Dietro "],[0.41,"Dietro c'"],[0.47,"Dietro c'è "],[0.53,"Dietro c'è u"],[0.58,"Dietro c'è un "],[0.64,"Dietro c'è un a"],[0.69,"Dietro c'è un al"],[0.75,"Dietro c'è un alt"],[0.8,"Dietro c'è un altr"],[0.86,"Dietro c'è un altro "],[0.92,"Dietro c'è un altro d"],[0.97,"Dietro c'è un altro di"],[1.03,"Dietro c'è un altro die"],[1.08,"Dietro c'è un altro diet"],[1.14,"Dietro c'è un altro dietr"],[1.19,"Dietro c'è un altro dietro."]],"d":1.467,"m":"00289936883368887899524674579995134543100000","a":"melt","l":"it","f":"lang/it-behind"},"es-blue":{"s":[[0.08,"H"],[0.14,"Ha"],[0.2,"Hay "],[0.26,"Hay o"],[0.32,"Hay ot"],[0.38,"Hay otr"],[0.44,"Hay otro "],[0.5,"Hay otro a"],[0.56,"Hay otro az"],[0.61,"Hay otro azu"],[0.67,"Hay otro azul "],[0.73,"Hay otro azul d"],[0.79,"Hay otro azul de"],[0.85,"Hay otro azul deb"],[0.91,"Hay otro azul deba"],[0.97,"Hay otro azul debaj"],[1.03,"Hay otro azul debajo."]],"d":1.3,"m":"001689999625885325876476455421233100000","a":"lowres","l":"es","f":"lang/es-blue"}};
const G={n:0,gap:1,kind:'',used:[],next:null};
{const c=document.createElement('style');c.textContent='#say:lang(zh) span{font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC",system-ui,sans-serif}';document.head.appendChild(c)}
function gxPick(){const snd=V.on&&V.ctx,ids=k=>Object.keys(GX).filter(i=>!!GX[i].l===(k==='lang')&&(!snd||GX[i].f)),k=any(['old','old','lang','lang','stut','stut','skip','skip','slow','fast'].filter(k=>k!==G.kind&&(k.length>4||k==='slow'||k==='fast'||k==='stut'||k==='skip'||ids(k).length)));
  if(k!=='old'&&k!=='lang')return{k};let a=ids(k),b=a.filter(i=>!G.used.includes(i));if(!b.length){G.used=G.used.filter(i=>!a.includes(i));b=a}return{k,id:any(b)}}
function gxRoll(q){if(SC.g||NW.q||NW.busy)return;G.n++;const snd=V.on&&V.ctx,R=window.jtRadio;let g=G.next;if(!g||snd&&g.id&&!GX[g.id].f)g=G.next=gxPick();          // the next one is chosen ahead, so its sound is there before it is needed
  if(snd&&g.id&&!g.p){const o=GX[g.id];g.p=fetch('/assets/head/voice/'+o.f+'.mp3'+VER).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>V.ctx.decodeAudioData(b)).then(b=>{g.b=b}).catch(()=>{o.f='';if(G.next===g)G.next=null})}
  if(!calm&&!(R&&R.on)&&G.n>=G.gap&&(LINES.includes(q.l)||OFF.includes(q.l)||ODD.includes(q.l)||DEAD.includes(q.l)||OLD.includes(q.l)&&(g.k==='stut'||g.k==='skip'))&&!/[[<{*]/.test(q.l)&&(!snd||!g.id||g.b))q.gx=g}
function gxCut(q,buf){const g=q.gx,o=GX[g.id],ev=q.ev,p=q.v&&q.v.p,all=ev[ev.length-1].x.length,ok=ev.map((e,i)=>i).filter(i=>{const n=ev[i].x.length;return ev[i].beat&&n>all*.28&&n<all*.8}),mid=ok.filter(i=>!/[.!?] ?$/.test(ev[i-1].x));q.gx=null;if(!ok.length)return false;
  const i=any(mid.length?mid:ok),b=ev[i-1].x,rest=ev[ev.length-1].x.slice(b.length),L=[],ins=[];let c=ev[i].t-.02,D=0,j=i,rate=1,m='';
  const quiet=t=>{if(!buf)return t;const x=buf.getChannelData(0),s=buf.sampleRate,w=Math.round(s*.006);let best=1e9,at=t;for(let u=t-.05;u<t+.03;u+=.003){let e=0;for(let n=Math.max(0,Math.round(u*s)-w),z=n+2*w;n<z;n++)e+=x[n]*x[n]||0;if(e<best){best=e;at=u}}return at};      // cut where he is quietest
  const play=(B,at,off,dur,r=1)=>{if(!buf||dur<.012)return;const s=V.ctx.createBufferSource(),a=V.ctx.createGain(),t=q.v.t0+at,d=dur/r;s.buffer=B;s.playbackRate.value=r;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+.005);a.gain.setValueAtTime(1,t+d-.005);a.gain.linearRampToValueAtTime(0,t+d);s.connect(a);a.connect(V.out);s.start(t,off,dur);L.push(s)};
  c=Math.max(.05,quiet(c));play(buf,0,0,c);const put=(t,x,m,e={})=>ins.push({t:c+t,x,m,g:0,gx:1,...e});
  if(o){D=o.d+.1;m=o.m+'000';for(let f=0,k=-1,z=-1;f<o.m.length;f+=2){while(k+1<o.s.length&&o.s[k+1][0]<=f/30+.034)k++;const nw=k!==z;z=k;put(nw?Math.max((f-1)/30,o.s[k][0]):f/30,k<0?b:o.s[k][1],-.04+.21*o.m[f]/9,{gx:k>=0,lang:k<0?'':o.l,...(k>=0&&/-$/.test(o.s[k][1])?{f:0,jerk:nw?k%2?-1:1:0}:{})})}play(g.b,c,0,Math.min(o.d,g.b?g.b.duration:9))}
  else if(g.k==='stut'||g.k==='skip'){const sk=g.k==='skip',w=(sk?rest.match(/^[\w']+/)||[rest[0]]:rest.match(/^[^aeiouy ]*[aeiouy]*/i))[0]||rest[0],a=ev[i].t-.01,len=cl((ev[Math.min(i+w.length,ev.length-1)].t-a),.1,sk?.5:.17),N=sk?3+(Math.random()*2|0):5+(Math.random()*3|0),RT=any([[1,.8,1.25,.66],[1,1,1.12,1.25],[1,.85,.72,.6]]);let s='';
    for(let n=0;n<N;n++){const r=sk?RT[n%4]:1+.09*n,d=sk?len/r:Math.max(.06,len*(1-.09*n))/r,z=d+(sk?.05:.02);s+=w+(sk?' ':'-');put(D,b+s,.13,{f:b.length,jerk:n%2?-1:1,g:n%2?0:.5});put(D+d,b+s,-.04,{f:b.length,jerk:0});play(buf,c+D,a,d*r,r);D+=z}D+=.22;m='8'.repeat(Math.ceil((D-.22)*30))+'0000000'}
  else{rate=g.k==='slow'?.6:1.6;const far=ev.map((e,n)=>n).filter(n=>n>i&&ev[n].beat&&ev[n].t-ev[i].t>(rate<1?.55:.9)),last=ev.map((e,n)=>n).filter(n=>n>i&&ev[n].beat).pop();j=far.length?far[0]:last||ev.length;const e=j<ev.length?quiet(ev[j].t-.02):ev.end;D=(e-c)/rate-(e-c);if(rate>1)D+=.12;      // the wrong speed for a few words
    for(let n=i;n<j;n++){const s=ev[n].x.slice(b.length);ins.push({...ev[n],t:c+(Math.max(c,ev[n].t)-c)/rate,x:b+(rate<1?s.replace(/[aeiou]/gi,v=>v+v.toLowerCase().repeat(2)):s.replace(/\B[aeiou](?=[a-z])/gi,'')),gx:1,f:b.length})}play(buf,c,c,e-c,rate);
    if(p){const n0=Math.round(c*30),n1=Math.round((e+D)*30);for(let n=n0;n<n1;n++)m+=p.m[Math.min(p.m.length-1,Math.round((c+(n/30-c)*rate)*30))]||0;q.v.p={...p,m:p.m.slice(0,n0)+m+p.m.slice(Math.round(e*30))}}
    play(buf,e+D,e,buf?buf.duration-e:0)}
  if(rate===1){play(buf,c+D,c,buf?buf.duration-c:0);if(p){const n=Math.round(c*30);q.v.p={...p,m:p.m.slice(0,n)+m.padEnd(Math.round(D*30),'0').slice(0,Math.round(D*30))+p.m.slice(n)}}}
  ins[0]={...ins[0],act:other(o?o.a:any(rate<1?['melt','smear']:rate>1?['lowres','static']:['lag','static','mosh'])),ad:Math.max(2.8,(rate===1?D:ins[ins.length-1].t-c)+.6)};
  const head=ev.slice(0,i),tail=ev.slice(j).map(e=>({...e,t:e.t+D}));head.forEach(e=>{e.t=Math.min(e.t,c)});if(!tail.length)tail.push({...ev[ev.length-1],t:ev.end+D-.05,m:-.04,gx:0});tail[0].back=1;const out=[...head,...ins,...tail];out.end=ev.end+D;q.ev=out;q.pb=undefined;
  if(buf)V.src={stop(){L.forEach(s=>{try{s.stop()}catch(e){}})}};G.kind=g.k;if(g.id)G.used.push(g.id);G.next=null;G.n=0;G.gap=1+(Math.random()**1.5*4|0);G.log=(G.log||0)+1;return true}
function gxShow(v){const s=$('say');s.classList.toggle('gx',!!v.gx);if(v.lang)s.lang=v.lang;else if(s.lang)s.removeAttribute('lang');if(v.back){st.gl=Math.max(st.gl,.5);fx.split=1}}
const LK={k:'',at:19+Math.random()*13,t:0,end:0,bag:[Math.random()<.65?'all':Math.random()<.5?'half':'him'],self:false,n:0,obag:[],dbag:[],qbag:[],wbag:[],d:0,force:''},old1=()=>{if(!LK.obag.length)LK.obag=OLD.slice().sort(()=>Math.random()-.5);return LK.obag.pop()};
let bag=[],jokes=[],since=0,met=false,greeted=false;let seen=0;try{seen=+localStorage.getItem('jt-head')||0;localStorage.setItem('jt-head',Math.min(seen+1,99))}catch(e){}
const pick=()=>{if(!met){met=true;return seen?AGAIN[(seen-1)%AGAIN.length]:INTRO[0]}const mixUp=a=>a.slice().sort(()=>Math.random()-.5);if(LK.self&&met)return old1();if(++LK.d>1||Math.random()<.4){if(Math.random()<.6){LK.d=Math.random()<.3?1:0;if(!LK.qbag.length)LK.qbag=mixUp(OFF);return LK.qbag.pop()}if(Math.random()<.75){if(!LK.wbag.length)LK.wbag=mixUp(ODD);return LK.wbag.pop()}if(!LK.dbag.length)LK.dbag=mixUp(DEAD);return LK.dbag.pop()}if(!bag.length)bag=[...mixUp([...LINES,...XMAS,...NEWYEAR,...CLOCK]),...(greeted?[]:mixUp(XMAS).slice(0,1))];greeted=true;if(++since>14&&Math.random()<.2){since=0;if(!jokes.length)jokes=mixUp([...JOKES,...(mo===11?["What do you call a snowman in July? ^A puddle! ^Still a great guy."]:[])]);return jokes.pop()}return bag.pop()}     // a joke is rare
;const any=a=>a[Math.random()*a.length|0];
// things he does without being asked, in no order you can learn: [seconds, how often]
const ACTS={apart:[1.6,2],spin:[1.7,2],back:[2.6,1],roll:[3,1],melt:[4.5,2],many:[5,2],drain:[7,2],etch:[8,1],stare:[4,2],close:[4.5,2],static:[3.4,2],peel:[5.5,2],crew:[8,2],hollow:[9,2],slip:[5,2],regen:[7.5,2],eyes:[7,2],boxes:[7.5,2],lag:[6.5,2],lowres:[5.5,2],mosh:[5,2],morph:[8.5,2],tiles:[11.5,2],fall:[13,2],words:[9,2],smear:[5,2],pair:[8.5,2],forget:[8,2],think:[5.5,2],scan:[7.5,2],orbit:[8,2]};
// kinds: t he turns, p the picture breaks, m there are more of him, c he holds still, b his body changes. OPEN: strong enough to be the first thing he ever does. LOW: for a quiet mood
const KIND={apart:'t',spin:'t',back:'t',roll:'t',lag:'t',scan:'b',orbit:'c',melt:'b',many:'m',drain:'c',etch:'c',stare:'c',close:'c',static:'b',peel:'b',crew:'m',hollow:'b',slip:'p',regen:'p',eyes:'m',boxes:'p',lowres:'p',mosh:'p',morph:'b',tiles:'p',fall:'m',words:'p',smear:'p',pair:'m',forget:'b',think:'c'},OPEN=['orbit','peel','many','crew','pair','morph','forget','regen','eyes','scan'],LOW=['stare','think','drain','etch','hollow','orbit','many','forget','lag'],AB={bag:[],past:[]};
function deal(){const L=AB.past,last=KIND[L[L.length-1]],ok=k=>KIND[k]!==last&&!L.slice(-9).includes(k);if(AB.bag.length<4)AB.bag=[...AB.bag,...Object.keys(ACTS).filter(k=>!AB.bag.includes(k)&&!L.slice(-9).includes(k)&&(ACTS[k][1]>1||Math.random()<.6)).sort(()=>Math.random()-.5)];
  const f=!L.length?k=>OPEN.includes(k)&&k!==IN.k:SC.mood==='quiet'?k=>LOW.includes(k)&&ok(k):ok;return AB.bag.find(f)||AB.bag.find(ok)||AB.bag[0]}
// what he says sometimes happens to him: [words in the line, moves that suit it]
const FIT=Object.entries({'counted the rings':'orbit','You have a screen':'close','just float':'apart','get brighter':'drain','You were just here':'many','round in here':'orbit','like electricity':'static','his whole face':'peel','behind me':'back','could be anyone':'morph','spiral and I':'orbit','being him':'pair many','still the moon':'orbit','first day of today':'lag','has been moved':'roll','too much':'crew','who are things':'morph','always grass':'static','let it finish':'drain','being used':'crew','cloud inside':'hollow','Dream big':'close','can see you':'eyes stare','all clocks':'regen lag','live at once':'many','has the address':'boxes scan',"Rome wasn't":'regen','lies the middle':'apart','Fall seven':'roll','few feet back':'lag','more of it':'crew','smaller expert':'fall lowres','you are standing':'scan boxes','find them again':'forget','Not that one':'drain','Small steps':'lowres','are the box':'tiles boxes','turn around':'back','same word':'words','that was first':'regen','the leaves':'peel',"can't carry":'melt slip','is approaching':'close','something else':'morph','folded it':'peel','turn it over':'roll','where you came from':'forget','behind the blue':'peel','hear the corners':'tiles','Something round':'orbit','all facing you':'crew eyes','inside of a bell':'hollow','from before':'smear drain','time from now':'lag','wind in the picture':'smear','circles go':'orbit','same water':'melt','on the left':'slip','different room':'fall','the evening on':'drain','being straight':'melt','this dark':'hollow','middle has moved':'slip','of the wind':'static','left is new':'regen slip','second blue':'peel','same afternoon':'lag','echo is kept':'many','that corner':'tiles','further down':'fall','holding its breath':'stare','going home':'orbit','smaller light':'drain','a chair in here':'boxes','being surprised':'static','reminder to wait':'lag','a second part':'pair',"It's this sentence":'words','remain calm':'melt mosh','the page today':'spin','come loose':'apart','found the rest':'forget','Both times':'pair','us both a corner':'tiles'});
const QUICK=['slip','mosh','smear','lowres','static','lag','roll','apart'],other=n=>{const L=AB.past.slice(-6);return L.includes(n)?any(QUICK.filter(k=>!L.includes(k)))||n:n};
function fit(q){if(calm||window.jtRadio&&window.jtRadio.on||q.gx||q.h||SC.g||NW.q||NW.busy||q.ev.some(v=>v.act)||Math.random()>.72)return;const f=FIT.find(x=>q.l.includes(x[0]));if(!f)return;const a=f[1].split(' ').filter(k=>!AB.past.slice(-6).includes(k));if(!a.length)return;
  const z=q.ev.map((v,i)=>i).filter(i=>q.ev[i].beat),i=z[Math.floor(z.length*.6)];if(i)q.ev[i]={...q.ev[i],act:any(a),fit:1}}
const near0=x=>x-6.28319*Math.round(x/6.28319);
function act(n){if(calm)return;if(!n)n=deal();AB.bag=AB.bag.filter(k=>k!==n);AB.past.push(n);if(AB.past.length>40)AB.past.shift();
  if(st.act&&st.cu)st.rs=[near0(st.cu[0]),st.cu[1],near0(st.cu[2])];                       // one move takes over from another: he eases on from where he was
  st.act={n,t:0,d:ACTS[n][0]*(.85+Math.random()*.3),dir:Math.random()<.5?-1:1};if(n==='apart'){st.gl=1;st.spin=0}else if(n!=='stare'&&n!=='close')st.gl=Math.max(st.gl,.45)}
const move=e=>{const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;st.speed+=Math.hypot(x-st.mx,y-st.my);st.mx=x;st.my=y;st.last=st.clock;st.idle=false;if(st.sleep>.6&&!st.talk){st.sleep=0;st.gl=.7;st.vp-=2.5;say(any(WAKE))}};
addEventListener('pointermove',move);
const shift=()=>36/innerHeight;
$('head').addEventListener('pointerdown',e=>{move(e);if(Math.hypot(st.mx*innerWidth,(st.my-shift())*innerHeight)<Math.min(innerWidth,innerHeight)*.5){st.vp-=2.2;st.blink=0;st.gl=.8;if(!st.act)act();if(!st.talk||Math.random()<.5)say(any(POKE))}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();st.out=Date.now()}else if(st.out&&Date.now()-st.out>20000){st.out=0;st.last=st.clock;if(!st.talk){st.line=any(GONE);st.next=st.clock+.6}}});
let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth<wide*.8&&!st.talk){st.line=any(TIGHT);st.next=st.clock+.4}wide=innerWidth});
// ---- the newsroom: news() starts a newscast and returns whether it did. Every few minutes he starts one himself.
// A newscast is a list of clips said back to back. Anything else he says, a tap, the radio or a hidden page ends it.
const WEATHER=false;          // off for now: a report would send the visitor's address to Open-Meteo
const NW={up:0,v:new THREE.Vector3(),mad:0,to:0,fl:0,cy:0,cz:0,cr:0,ty:0,tz:0,tr:0,n:0,hold:0,rs:[],q:null,list:[],i:0,at:55+Math.random()*50,used:new Set(),wx:null,asked:false,stop:null,ring:null,show:0,tag:'',d:null};
const digits=n=>[...String(n)].map(c=>NEWS.num[+c]);
const skyOf=c=>c===0||c===1?'clear':c===2||c===3?'cloud':c===45||c===48?'fog':c>=51&&c<=67||c>=80&&c<=82?'rain':c>=71&&c<=77||c===85||c===86?'snow':c>=95&&c<=99?'storm':'';
// Weather for two far-off cities: asked once a visit, only once a newscast has begun. Never about where the visitor is. Data by Open-Meteo.com, CC BY 4.0, https://open-meteo.com/
function askSky(){if(NW.asked)return;NW.asked=true;try{if(sessionStorage.getItem('jt-sky'))return;sessionStorage.setItem('jt-sky','1')}catch(e){}
  const two=NEWS.city.slice().sort(()=>Math.random()-.5).slice(0,2),c=new AbortController(),bye=setTimeout(()=>c.abort(),2500);NW.stop=c;
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+two.map(x=>x[1])+'&longitude='+two.map(x=>x[2])+'&current=temperature_2m,weather_code',{signal:c.signal,referrerPolicy:'no-referrer',credentials:'omit'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{
    const w=two.map((x,i)=>{const n=j[i].current,t=n.temperature_2m,s=skyOf(n.weather_code);if(typeof t!=='number'||!(t>-90&&t<65)||!s)throw 0;return[x[0],Math.round(t),NEWS.sky[s]]});if(!c.signal.aborted)NW.wx=w}).catch(()=>{}).finally(()=>clearTimeout(bye))}
// how much of the moon is lit, 0 to 1, and whether that is going up
function moonlight(ms){const d=ms/864e5-10957.5,R=Math.PI/180,D=297.8502+12.19074912*d,M=357.5291+.98560028*d,m=134.9634+13.06499295*d,s=x=>Math.sin(x*R),i=180-D-6.289*s(m)+2.1*s(M)-1.274*s(2*D-m)-.658*s(2*D)-.214*s(2*m)-.11*s(D);return[(1+Math.cos(i*R))/2,((D%360)+360)%360<180]}
const COUNTS={day(n){const y=n.getFullYear(),f=(m,d)=>Date.UTC(y,m,d)/864e5,k=f(n.getMonth(),n.getDate());return[NEWS.day,...digits(k-f(0,0)),'\n'+NEWS.left,...digits(f(11,31)-k)]},
  moon(n){const[p,up]=moonlight(+n);return[NEWS.moon,...digits(Math.round(p*100)),NEWS.full,...(p>.985||p<.015?[]:[up?NEWS.grow:NEWS.shrink])]},
  light(n){const k=(n.getMonth()+1)*100+n.getDate();return[k>622&&k<1220?NEWS.shorter:NEWS.longer]}};
const fresh=()=>NEWS.real.filter(x=>Date.now()>Date.UTC(2026,11,23)&&Date.now()<Date.parse(x[1]+'T00:00Z')).map(x=>x[0]);
const unsaid=a=>{const b=a.filter(x=>!NW.used.has(x)),x=b.length?any(b):null;if(x)NW.used.add(x);return x};
const story=k=>{const n=new Date();if(k==='sky'){if(!NW.wx)return story('count');const w=NW.wx;NW.wx=null;return{tag:'WEATHER DATA BY OPEN-METEO.COM',c:[NEWS.wx,...w.flatMap(([c,t,s])=>['\n'+c,...(t<0?[NEWS.minus]:[]),...digits(Math.abs(t)),NEWS.deg,s]),'\n'+NEWS.dress]}}
  if(k==='count'){const c=unsaid(Object.keys(COUNTS).filter(x=>x!=='light'||![1220,1221,1222,620,621,622].includes((n.getMonth()+1)*100+n.getDate())));return c?{tag:'COUNTED JUST NOW',c:COUNTS[c](n)}:story('fake')}
  if(k==='real'){const l=unsaid(fresh());return l?{tag:'ACTUALLY TRUE',c:[l]}:null}
  const l=unsaid(NEWS.fake)||(NEWS.fake.forEach(x=>NW.used.delete(x)),unsaid(NEWS.fake));return{tag:'NOT TRUE',c:[l]}};
function news(){const R=window.jtRadio;if(calm||NW.q||LK.k==='all'||SC.g||document.hidden||R&&R.on)return false;if(WEATHER)askSky();
  const mid=['sky',any(['real','count'])].sort(()=>Math.random()-.5),k=Math.random()<.35?['real','fake',...mid]:['fake','real','sky'];   // the weather is never first, so the answer has time to come in
  NW.n=0;NW.hold=0;NW.plan=['open',...k,'end'];NW.list=[];NW.i=0;NW.cuts=NEWS.cut.slice().sort(()=>Math.random()-.5);NW.at=st.clock+240+Math.random()*240;return nextClip()}
// the next clip, or the next story when this one is done. A clip that starts with a line break begins a fresh caption.
function nextClip(){let first=false;while(NW.i>=NW.list.length){const k=NW.plan.shift();if(!k)return false;const o=k==='open'||k==='end'?{tag:'THE NEWS',c:[any(NEWS[k])]}:story(k);if(!o)continue;
    NW.list=o.c.slice();if(k!=='open'&&k!=='end'&&k!=='sky'&&NW.plan.length&&NW.cuts.length&&Math.random()<.55)NW.list.unshift(NW.cuts.pop());NW.i=0;NW.tag=o.tag;first=true;NW.pre='';cutTo(k);
    if(k!=='open'){if(!NW.hold&&!st.act&&k!=='sky'&&Math.random()<.55)act((n=>n==='lowres'||n==='smear'?'slip':n)(other(any(['spin','apart','slip','mosh']))));else{fx.split=1;st.gl=Math.max(st.gl,.35)}}}
  const raw=NW.list[NW.i++],l=raw.replace('\n','');if(raw!==l)NW.pre='';NW.busy=true;const more=NW.list[NW.i],digit=/^\d$/,lone=NW.list.length>1&&NEWS.cut.includes(l);
  say(l);NW.busy=false;const q=st.talk;NW.q=q;q.pre=NW.pre;if(lone)cutTo('cut');
  const N0=NW.pre.length,brk=(e,o)=>e.filter(v=>v.br&&v.x).map(v=>v.x.length+o);if(!NW.pre)NW.brs=[];NW.brs=NW.brs.filter(i=>i<N0).concat(brk(q.ev,N0));const brs=NW.brs.slice();
  let post='',b=l;const own=N0+q.ev[q.ev.length-1].x.length;if(!lone)for(let i=NW.i;i<NW.list.length&&NW.list[i][0]!=='\n';i++){const c=NW.list[i],e=score(c);post+=digit.test(b)&&digit.test(c)?'':' ';brs.push(...brk(e,own+post.length));post+=e[e.length-1].x;b=c}plan(q,NW.pre,post,brs);q.ev.forEach(v=>{v.t*=.72});q.ev.end*=.72;       // captions run a little faster than usual; a recording brings its own timing
  const spoken=!!(V.on&&V.pack&&V.pack[l]);NW.pre+=q.ev[q.ev.length-1].x+(digit.test(l)&&more&&digit.test(more)?'':' ');if(lone)NW.pre='';
  if(more||NW.plan.length){q.tail=more&&more[0]!=='\n'?(lone?.25:.03):spoken?.5:1.15;q.then=nextClip}
  if(V.on)NW.list.slice(NW.i,NW.i+6).forEach(x=>fetchLine(x.replace('\n','')));return true}
// the next camera: a hard cut to another angle that drifts, closer and more crooked as it goes on. The last one is straight on and calm
function cutTo(k){const s=NW.side=-(NW.side||(Math.random()<.5?1:-1)),m=NW.to;if(k==='end'||k==='open'){NW.to=0;NW.ty=NW.tz=NW.tr=0;if(k==='end'){NW.cy*=.25;NW.cz=.3;NW.cr=0}return}
  if(k==='cut'){NW.cz=NW.tz=.5+.2*m;NW.cy=NW.ty=-s*.12;NW.cr=NW.tr=-s*.03;return}
  NW.n++;NW.to=Math.min(1,NW.n/3);NW.cy=s*(.3+.14*NW.to);NW.ty=s*.2;NW.cz=.05+.25*NW.to;NW.tz=NW.cz+.3;NW.cr=s*(.02+.07*NW.to);NW.tr=NW.cr*.6;if(NW.n===3)NW.hold=.001}
function newsCam(dt){const on=!!NW.q&&!calm,k=n=>Math.min(1,dt*n);NW.mad+=((on?NW.to:0)-NW.mad)*k(2.5);for(const[a,b]of[['cy','ty'],['cz','tz'],['cr','tr']]){NW[a]+=((on?NW[b]:0)-NW[a])*k(on?.8:3.2);if(!on&&Math.abs(NW[a])<.0005)NW[a]=0}if(!NW.q&&NW.up){NW.up-=NW.up*k(3.2);if(NW.up<.0005)NW.up=0}
  if(NW.hold>0){NW.hold+=dt/.62;if(NW.hold>=1||!on)NW.hold=0}fx.hold=NW.hold>0?ss(0,1,NW.hold):0;                      // once a newscast the picture loses its hold and rolls over
  root.position.z+=NW.cz;root.position.y+=NW.up*.85;root.position.z-=NW.up*1.2;root.rotation.y+=NW.cy;root.rotation.z+=NW.cr}
function endNews(){const q=NW.q;if(!q)return;NW.q=null;NW.plan=[];NW.list=[];NW.wx=null;if(NW.stop)NW.stop.abort();if(st.talk===q){hush();st.talk=null;$('say').className='';st.next=st.clock+2.5+Math.random()*3}}
addEventListener('pointerdown',endNews,true);vb.addEventListener('click',endNews,true);document.addEventListener('visibilitychange',()=>{if(document.hidden)endNews()});
function newsStep(dt,radio){if(NW.q&&(radio||calm||st.talk!==NW.q))endNews();if(NW.q){st.wait=Math.max(st.wait,4);st.you=Math.max(st.you,.3)}
  else if(!calm&&!radio&&st.clock>NW.at&&!st.talk&&!st.line&&st.sleep<.2&&st.clock-st.last<150)news();
  NW.show=cl(NW.show+dt*(NW.q?1.6:-2.6),0,1);if(NW.show>0)ticker(dt);else if(NW.ring)[NW.ring,...NW.rs].forEach(m=>m.visible=false)}
// a ribbon of type that turns around him while the news is on: part of the picture, gone when the news is
const TAGS={'NOT TRUE':['#ff7263',1],'ACTUALLY TRUE':['#8ff5cf',1],'COUNTED JUST NOW':['#8fc4ff',0]};       // what is true, what is not and what he only counted differ in color and weight as well as in words
function ribbon(){if(!NW.ring){const c=document.createElement('canvas');c.width=3072;c.height=128;NW.cv=c;NW.tx=new THREE.CanvasTexture(c);NW.tx.wrapS=THREE.RepeatWrapping;NW.tx.anisotropy=8;
    const g=new THREE.CylinderGeometry(1,1,1,128,1,true),mk=back=>{const u={tx:{value:NW.tx},show:{value:0},off:{value:0},time:T,glt:U.glt,hue:NW.hue,fil:NW.fil,mad:{value:0},back:{value:back},dim:{value:1},eP:{value:0}},m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,transparent:true,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform sampler2D tx;uniform float show;uniform float off;uniform float time;uniform float glt;uniform vec3 hue;uniform float fil;uniform float mad;uniform float back;uniform float dim;varying vec2 u;
float h1(float n){return fract(sin(n*91.7)*437.5);}
void main(){float a=abs(fract(u.x+.5)-.5)*2.,v=abs(u.y-.5),w=fwidth(u.y)+1e-4;bool inner=!gl_FrontFacing;if(back>.5){if(!inner)discard;a=1.-a;}if(a>show*1.02)discard;
float row=floor(u.y*11.),tr=(glt*.05+mad*(back>.5?.014:.005)*step(.72,h1(row+floor(time*3.)*17.)))*(h1(row+floor(time*6.)*7.)-.5),x=(back>.5?-u.x:u.x)+off+tr;
float k=texture2D(tx,vec2(x,u.y)).r,band=smoothstep(.372+w,.372-w,v),tick=step(.5,fract(u.x*180.))*step(.4,v)*step(v,.455),line=smoothstep(.455-w,.455,v)*smoothstep(.49+w,.49,v);
vec3 dk=vec3(.032,.042,.05);float lt=back>.5?1.:.5+.5*max(0.,cos(6.28318*u.x)),sw=smoothstep(.05,0.,abs(fract(u.x-time*.11)-.5));
if(back<.5&&inner){gl_FragColor=vec4(hue*(.1+.22*line),max(band*.55,line));return;}
vec3 c=mix(mix(dk,hue,fil),mix(mix(hue,vec3(1.),.35),dk,fil),k);c*=lt;c+=(1.-k*fil)*sw*mix(.05,.16,fil)*hue;c=mix(hue*lt*.8,c,band);
float al=max(band,max(line,tick*.6));if(back>.5){c=mix(dk*1.4,hue*.62,k)*band+hue*.5*(1.-band);al*=dim;}
gl_FragColor=vec4(c,al*smoothstep(show*1.02,show*1.02-.012,a));}`}));m.frustumCulled=false;m.renderOrder=back?1:5;m.visible=false;m.U=u;scene.add(m);return m};
    NW.hue={value:new THREE.Color('#e9efed')};NW.fil={value:0};NW.ring=mk(0);NW.rs=[0,1,2].map(()=>mk(1))}}
function tagOn(tag){NW.drawn=tag;const g=NW.cv.getContext('2d'),W=3072,[c,f]=TAGS[tag]||['#e9efed',0];g.fillStyle='#000';g.fillRect(0,0,W,128);g.fillStyle='#fff';g.font='800 80px system-ui,-apple-system,"Segoe UI",sans-serif';g.textBaseline='middle';g.textAlign='center';const w=g.measureText(tag).width,n=NW.cn=Math.max(1,Math.floor(W/(w+190)));
  for(let i=0;i<n;i++){const x=(i+.5)*W/n,e=W/n/2;g.fillText(tag,x,68);for(let d=w/2+46;d<e-12;d+=30)for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*d,48);g.lineTo(x+s*(d+14),48);g.lineTo(x+s*(d+4),82);g.lineTo(x+s*(d-10),82);g.fill()}}
  NW.tx.needsUpdate=true;NW.hue.value.set(c);NW.fil.value=f;NW.off=.5/n+.34;NW.at0=.5/n}
function ticker(dt){ribbon();const k=n=>Math.min(1,dt*n),t=st.clock;
  if(!NW.drawn||NW.show<.05&&NW.tag!==NW.drawn)tagOn(NW.tag);else if(NW.tag!==NW.drawn&&!NW.fl)NW.fl=.001;                          // the band closes, turns over, and opens on the next label
  if(NW.fl){const a=NW.fl;NW.fl+=dt/.34;if(a<.5&&NW.fl>=.5)tagOn(NW.tag);if(NW.fl>=1)NW.fl=0}
  NW.off+=(NW.at0-NW.off)*k(5.5);const m=NW.ring,M=NW.mad,s=NW.show,o=1-ss(0,.8,s),flip=NW.fl?Math.abs(1-2*NW.fl):1,h=ss(0,.3,s)*(.06+.94*flip*flip*(3-2*flip)),R=Math.min(1.04,Math.tan(.2269)*(cam.position.z-NW.cz)*cam.aspect-.04)*(1+.5*o*o);
  m.visible=true;m.scale.set(R,Math.min(R,1.04)*6.2832/24*h+.002,R);m.position.set(root.position.x,-.9+root.position.y+NW.up*.15,NW.cz-NW.up*1.2);
  {m.updateMatrixWorld();const w=NW.v.set(0,-.62,1).applyMatrix4(m.matrixWorld),d=cam.position.z-w.z,low=(1-w.project(cam).y)/2*innerHeight,px=innerHeight/(2*Math.tan(.2269)*d);if(NW.q)NW.up=cl(NW.up+(low-NW.cap+4)/px*k(9),0,.3)}m.rotation.set(-.07-.5*o+.05*M*Math.sin(t*1.7),0,.04*Math.sin(t*.8)+M*.09*Math.sin(t*2.3)+NW.cr*.5);m.U.show.value=ss(.12,1,s);m.U.off.value=NW.off+.01*Math.sin(t*.9);m.U.mad.value=M;
  NW.rs.forEach((b,i)=>{const e=ss(i*.3+.02,i*.3+.3,M)*s,q=1.42+i*.2;b.visible=e>.01;if(!b.visible)return;b.scale.set(q,q*6.2832/24*(1-.16*i)*ss(0,.4,e),q);b.position.set(0,[.86,-.42,.3][i],-.25);b.rotation.set(.16-.1*i,0,[.13,-.17,.07][i]+.05*M*Math.sin(t*(1.1+i*.4)+i));b.U.show.value=e;b.U.off.value=(i%2?-1:1)*t*(.02+.05*M)+i*.17;b.U.mad.value=M;b.U.dim.value=.5+.25*M})}
let sharp=1;const PACE={n:-45,sum:0,spike:false,down:[],good:0,ups:0,held:false};                                         // drops sharpness if a device can't keep up
function pace(ms){const P=PACE,D=P.down;if(ms>1500){P.n=-10;P.sum=0;return}if(P.n<0){P.n++;return}if(ms>(P.avg||20)*3&&!P.spike){P.spike=true;return}P.spike=false;P.sum+=Math.min(ms,200);if(++P.n<45)return;
  const m=P.avg=P.sum/P.n,to=s=>{sharp=s;P.n=-20;P.good=0;size()};P.n=P.sum=0;
  if(m>27){P.good=0;if(P.held)return;const a=D[D.length-2];if(a&&m>a[1]*.9){D.length-=2;P.held=true;to(a[0])}else if(sharp>.45){D.push([sharp,m]);to(sharp*.82)}}       // two steps down bought nothing: it isn't the pixels (a phone saving power runs at 30), so they go back
  else if(m>18)P.good=0;else if(D.length&&++P.good>20&&P.ups<2){P.ups++;to(D.pop()[0])}}
const tex=()=>{const x=new THREE.DataTexture(null,U.res.value.x,U.res.value.y,THREE.RGBFormat);x.minFilter=x.magFilter=THREE.LinearFilter;return x};
function size(){const w=innerWidth,h=innerHeight,d=cl(devicePixelRatio||1,small?1.75:2,2.5)*sharp;ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(6.7,4.5/cam.aspect);cam.setViewOffset(w,h,0,h*shift()/2,w,h);
  U.freq.value=cl(h/cam.position.z*2.17/4.1,30,84);U.res.value.set(Math.floor(w*d),Math.floor(h*d));U.fine.value=Math.min(w,h)*Math.min(d,devicePixelRatio||1)>=1250?3:2;for(const q of[U.prev,PU.cur,PU.old]){if(q.value)q.value.dispose();q.value=null}for(const n of['cur','a','b']){if(BL[n])BL[n].dispose();BL[n]=null}DU.big.value=d*1.15*Math.min(w,h)/760+.4;{const S=h/2/(.2309*cam.position.z),m=Math.min(w,h)/2;U.rb.value=Math.max(.84,1.2*S/m*(w<h?1.06:.99))}U.prev.value=tex()}
const SC={hold:2.8};const IN={n:'?',k:'',t:0,d:1.9,s:1};
const zero=new THREE.Vector2(),on={slice:0,melt:0,echo:0,one:1,col:.9};
addEventListener('resize',size);
// how heavy each station is. The face lands on a beat when the bass is up, holds for a few, lets go, and comes back
// the dancer. Pools of moves for each station: the full part, the quiet part, and the drop
const GV={synthwave:{full:['scan','orbit','many','peel','lag','crew','spin'],quiet:['think','orbit','drain'],drop:['many','spin','peel','crew'],face:[4,0,1,2],sing:.6},
  spacesynth:{full:['lowres','tiles','scan','orbit','words','lag','boxes','apart'],quiet:['think','orbit','hollow'],drop:['apart','scan','crew'],face:[2,4,0],sing:.35},
  liquid:{full:['melt','lag','peel','morph','smear','many','crew'],quiet:['melt','think','drain','hollow'],drop:['many','spin','melt','morph'],face:[3,0,1,2,0],sing:.35},
  breaks:{full:['slip','mosh','tiles','lowres','apart','smear','roll','peel'],quiet:['regen','think','slip'],drop:['apart','mosh','roll','crew'],face:[0,1,2,0,3],sing:.15}},
DZ={id:'',lb:0,off:0,on:false,bar:false,sec:'full',at:8,pd:9,e:0,sing:0,sg:0,sat:24,op:0,rd:0,tun:0,dv:0,log:0},h1=x=>{const y=Math.sin(x*127.1)*43758.5;return y-Math.floor(y)};
// the beat clock has no bar lines, so they are counted from the last drop. A phone cannot hear the song: there the parts come from the count alone
function dance(dt,Q,on){const k=n=>Math.min(1,dt*n),I=Q&&Q.info?Q.info():{},tun=I.on&&!I.live&&!calm?1:0,Z=DZ;Z.on=Z.bar=false;Z.tun+=(tun-Z.tun)*k(tun?2.5:5);if(Z.tun<.003)Z.tun=0;
  Z.dv+=((on&&MU.dead>1.5?1:0)-Z.dv)*k(3);if(Z.dv<.003)Z.dv=0;
  if(on){const b=Q.beat,B=Math.floor(b),G=GV[I.station],talk=st.talk;
    if(I.station!==Z.id||B<Z.lb-2){const was=Z.id;Z.id=I.station;Z.off=0;Z.lb=B-1;Z.at=B+8;Z.sat=B+16+(Math.random()*4|0)*4;Z.sing=0;Z.pd=9;Z.sec='full';                                  // a new station: he drops what he was doing and the picture retunes
      if(was&&was!==Z.id&&!calm){if(st.act&&!talk){if(st.cu)st.rs=[near0(st.cu[0]),st.cu[1],near0(st.cu[2])];st.act=null}st.gl=Math.max(st.gl,.2);fx.split=.6;st.crush=.3;st.blink=.05}}
    const drop=MU.drop<Z.pd-1&&MU.drop<.4;Z.pd=MU.drop;if(drop)Z.off=((Math.round(b)%4)+4)%4;
    if(B>Z.lb){Z.lb=B;Z.on=true;Z.bar=(B-Z.off)%4===0}
    const n=(((B-Z.off)>>2)%16+16)%16,q=Z.sec==='quiet';Z.sec=I.plain?(n>=10&&n<13?'quiet':'full'):MU.dead>1.5?'dead':MU.bd>.25?'build':MU.drop<480/(I.bpm||110)?'drop':MU.away>1.1||MU.en<(q?.56:.46)?'quiet':'full';
    const e={full:1,drop:1.4,build:.5,quiet:.45,dead:0}[Z.sec];Z.e+=(e-Z.e)*k(e>1?12:3);
    // moves
    if(!calm&&G){st.wait=Math.max(st.wait,3);const own=talk&&talk.ev.some((v,i)=>v.act&&i>talk.i),soon=!talk&&st.nextLine&&st.nextLine.includes('{')&&st.next-st.clock<5;
      if(drop&&!own||Z.bar&&B>=Z.at&&!st.act&&!own&&!soon&&!IN.n&&Z.sec!=='dead'&&Z.sec!=='build'){const L=AB.past.slice(-4),P=(G[drop?'drop':Z.sec]||G.full).filter(x=>!L.includes(x));
        const g0=st.gl;act(any(P.length?P:G.full));st.gl=Math.max(g0,.16);const w=I.bpm||110,x=st.act.d*w/60,T=[4,8,12,16,24].sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0];st.act.bt=T;st.act.d=T*60/w;Z.log++;Z.at=B+T+(Z.sec==='quiet'?16:any([8,8,16]));if(drop)st.you=1.6}}
    // singing along: a few bars, mostly when the part is full
    if(Z.sing&&(calm||talk||DF.on||B>=Z.sing||Z.sec==='dead'||Z.sec==='build')){Z.sing=0;Z.sat=B+16+(Math.random()*8|0)*4}
    if(!Z.sing&&G&&!calm&&Z.bar&&B>=Z.sat&&!talk&&!DF.on&&Z.sec!=='dead'&&Z.sec!=='build'){if(Math.random()<G.sing){Z.sing=B+(Math.random()<.4?16:8);DF.at=Math.max(DF.at,Z.sing+4)}else Z.sat=B+8}
    const H=Math.floor(b*2),f=b*2-H,a=h1(H*3+7),c=h1(H+91),held=h1((H>>1)+13)>.72;let m=0;if(!I.plain){for(let i=20;i<42;i++)m+=SP.v[i];m/=22}
    Z.op=a<.2&&!held?-.04:(.035+.1*c)*(I.plain?1:cl(.55+1.6*m,.5,1.25))*(held?1:ss(0,.25,f)*(1-.6*ss(.55,1,f)));Z.rd=(held?.75:c>.6?.6:0)}
  else Z.sing=0;
  Z.sg+=((Z.sing?1:0)-Z.sg)*k(Z.sing?7:9);if(Z.sg<.003)Z.sg=0}
// how he moves to it: nod, tilt, turn, drop, lean
const TURNS=[[-1,0,1,0],[0,0,1,1],[-1,-1,1,1],[0,1,0,-1]],HITS=[[1,0,.45,1.1,.2,1,0,.7],[1,.3,1,0,1,.3,.6,1],[.9,.9,0,1.1,0,.9,.9,0],[1,0,1,0,.5,1,.5,1]];
function groove(Q,b0){const Z=DZ,b=b0-Z.off,B=Math.floor(b),e=Z.e,PI=Math.PI,hump=(x,s)=>Math.pow(.5+.5*Math.cos(6.28319*x),s),live=.55+.75*Q.bass,q=ss(.75,.5,e),md=(x,n)=>((x%n)+n)%n;let p=0,r=0,y=0,d=0,z=0;
  if(Z.id==='synthwave'){const h=mix(hump(b,3),hump(b/2,4),q);p=.15*h*live*e;r=.06*Math.sin(PI*b/2)*e;y=.13*Math.sin(PI*b/8)*e;d=.02*h*e}                             // cool: a straight nod and a slow sway
  else if(Z.id==='spacesynth'){const P=TURNS[md(B>>4,4)],i=md(B,4);y=.3*P[i]*e;r=.055*P[(i+1)%4]*e;p=(.055*hump(b,5)+(i===3?.045:0))*e}                                  // a machine that knows four routines
  else if(Z.id==='liquid'){const h=hump(b,2.2);p=.21*h*live*e;r=.085*Math.sin(PI*b)*mix(1,.6,q)*e;y=.1*Math.sin(PI*b/2)*e;d=.07*h*e}                                    // half-time: heavy, round, rolling
  else{const H=HITS[md(B>>3,4)],v=H[md(Math.round(b),8)],h=hump(b,4)*v*.58;const a=st.act?.72:1;p=.24*a*h*live*Math.min(e,1.15);r=.1*Math.sin(PI*b)*Math.min(e,1.1);y=.09*(md(B>>1,2)?1:-1)*e;d=.05*a*h*e}     // broken: hits where you don't expect them
  const u=MU.bd*(Z.sec==='build'?1:0);p+=u*(.13+.035*hump(b*2,2));z+=.3*u;if(Z.sec==='drop')z+=.22*ss(2,0,MU.drop);                                                       // a build-up pulls him down and in
  if(Z.dv){const t=st.clock;y+=Z.dv*.24*Math.sin(t*.55);p-=Z.dv*.05;r+=Z.dv*.06*Math.sin(t*.37)}                                                                           // nothing on the air: he looks around for it
  return[p,r,y,-d,z]}
// what the music does to the rest of his face, after everything else has had its say
function mug(){if(!st.talk)DF.q=st.clock;const D=DF.v,K=D?DF.k:0,M=D*cl(1-(st.clock-(DF.q||0))*6,0,1),s=DZ.sg,v=U.brow.value,L=U.dirt.value.y>0,g=U.smk.value,o=(x,n)=>{U.jaw.value=mix(U.jaw.value,x,n);U.seal.value*=1-n};
  if(K===1){v.x+=L?-.012*D:.05*D;v.y+=L?.05*D:-.012*D}if(K===2){v.x+=.045*D;v.y+=.045*D;o(.07,M);U.round.value=mix(U.round.value,.9,M)}
  if(s){o(DZ.op,s);U.round.value=mix(U.round.value,DZ.rd,s);g.set(mix(g.x,.12,s),mix(g.y,.12,s));const w=.012+.03*Math.max(0,DZ.op)*6;v.x+=w*s;v.y+=w*s}
  const w=Math.max(DZ.tun,DZ.dv*(.5+.5*Math.sin(st.clock*.8)));if(w){v.x+=.045*w;v.y+=.008*w}}
const HEAVY={liquid:1,breaks:1,synthwave:.8,spacesynth:.7,reyfm:.45},DF={v:0,to:0,on:false,end:0,at:4,lo:0,pk:0,b:0,big:1,sh:0};
const FC={n:'',v:0,t:0,d:0,at:9+Math.random()*8,s:1,bag:[],lid:0,gx:0,rz:0},FD={oh:1.7,plain:4.5,brow:3,dead:5.2,doubt:3.8,aside:2.8,hm:2.4};
function faces(dt){const free=!st.talk&&!st.act&&!SC.g&&!NW.q&&st.sleep<.2&&DF.v<.05&&!(st.fear||st.sincere||st.joy>.3)&&!(window.jtRadio&&window.jtRadio.on);
  if(!FC.n){if((FC.at-=dt)<0&&free){if(!FC.bag.length)FC.bag=['brow','dead','doubt','oh','aside','plain','hm','brow','dead'].sort(()=>Math.random()-.5);FC.n=FC.bag.pop();FC.t=0;FC.d=FD[FC.n];FC.s=Math.random()<.5?-1:1;FC.lid=FC.n==='dead'?.4:FC.n==='doubt'?.16:0;FC.gx=FC.n==='aside'?FC.s*.34:0;FC.rz=calm?0:FC.n==='doubt'?FC.s*.085:FC.n==='aside'?-FC.s*.03:0;if(FC.n==='dead')st.blink=1.6}}
  else{FC.t+=dt;if(!free||FC.t>FC.d){if(FC.t<8e9&&free&&(FC.n==='dead'||FC.n==='aside'))st.blink=.02;FC.t=9e9}}
  const on=FC.n&&FC.t<9e8;FC.v+=((on?1:0)-FC.v)*Math.min(1,dt*(on?7:st.talk?14:5));if(FC.n&&!on&&FC.v<.004){FC.n='';FC.v=0;FC.at=7+Math.random()*9}
  const v=FC.v;if(!v)return;const g=U.smk.value,q=U.squint.value,b=U.brow.value,k=FC.n,up=FC.s,to=(p,x,y)=>p.set(mix(p.x,x,v),mix(p.y,y,v));U.smile.value*=1-v;
  if(k==='brow'){to(b,up<0?.062:-.022,up<0?-.022:.062);to(q,up<0?.02:.75,up<0?.75:.02);to(g,up<0?.42:.02,up<0?.02:.42);U.seal.value=Math.max(U.seal.value,v)}
  else if(k==='dead'){to(b,-.012,-.012);to(q,.1,.1);to(g,-.16,-.16);U.seal.value=Math.max(U.seal.value,v)}                    // unimpressed
  else if(k==='doubt'){to(b,up<0?.03:-.03,up<0?-.03:.03);to(q,up<0?.3:.6,up<0?.6:.3);to(g,up<0?-.4:-.05,up<0?-.05:-.4);U.seal.value=Math.max(U.seal.value,v)}    // not buying it
  else if(k==='aside'){to(b,up<0?.03:-.004,up<0?-.004:.03);to(q,.15,.15);to(g,up<0?.12:-.1,up<0?-.1:.12);U.seal.value=Math.max(U.seal.value,v)}                 // did you see that
  else if(k==='hm'){to(b,.03,.03);to(q,.05,.05);to(g,-.42,-.42);U.seal.value=Math.max(U.seal.value,v);if(!calm)st.pn+=.05*v*Math.sin(Math.min(1,FC.t/1.4)*Math.PI*2)**2}         // fair enough
  else if(k==='plain'){to(b,-.006,-.006);to(q,.12,.12);to(g,-.12,-.12);U.seal.value=Math.max(U.seal.value,v)}
  else{to(b,.034,.034);to(q,0,0);to(g,-.15,-.15);U.seal.value*=1-v;U.round.value=mix(U.round.value,.95,v);U.jaw.value=mix(U.jaw.value,.1,v)}}
function dirt(dt,Q,on){const w=on&&Q.info?HEAVY[Q.info().station]||0:0,b=w?Math.floor(Q.beat):0;if(w>.6){if(st.talk)DF.tk=1;else if(DF.tk){DF.tk=0;st.next=Math.max(st.next,st.clock+18+Math.random()*16)}}if(!w||st.talk){DF.on=false;DF.at=b+2}
  else{const one=GV[Q.info().station];DF.pk=Math.max(DF.pk*Math.exp(-dt*1.2),Q.bass);const low=Q.bass<.25;DF.lo=low?DF.lo+dt:DF.lo;const drop=DF.lo>1.4&&Q.bass>.65;if(!low)DF.lo=0;
    if(DF.b-b>8){DF.on=false;DF.at=b+2}const beat=b!==DF.b;
    if(!DF.on&&!DZ.sing&&(drop||DZ.bar&&b>=DF.at&&DF.pk>.42)){const L=(drop?[0,1]:one?one.face:[0]).filter(x=>x!==DF.k);DF.k=L.length?any(L):0;DF.on=true;DF.big=drop?1:.78+.22*Math.random();DF.sh=drop||Math.random()<.35?1:0;DF.end=b+(drop||Math.random()<.35?8:4);U.dirt.value.y=Math.random()<.5?-1:1}
    else if(DF.on&&beat&&b>=DF.end){DF.on=false;DF.at=b+8+4*(Math.random()*4|0)}}
  DF.b=b;const to=DF.on?DF.big*(w>.6?1:.6)*(calm?.9:.86+.14*Q.bass):0;DF.v+=(to-DF.v)*Math.min(1,dt*(to>DF.v?9:2.6));if(DF.v<.003)DF.v=0;return DF.v}
const lap=x=>x-6.283185307*Math.round(x/6.283185307);
function step(dt){const t=st.clock+=dt,k=n=>Math.min(1,dt*n),away=t-st.last;if(!calm)T.value+=dt;let mx=st.mx,my=st.my-shift();
  // what he is looking at: you, the pointer, or nothing much
  if(away>6){mx=Math.sin(t*.4)*.5+Math.sin(t*.93)*.15;my=Math.sin(t*.27)*.25;const w=1-.55*st.mus;mx*=w;my*=w}
  st.you=Math.max(0,st.you-dt);if(st.you>0){mx*=.15;my=.02}
  if((st.sincere||0)>.5){st.you=Math.max(st.you,.2);st.sac=Math.max(st.sac,.3);st.sx*=.9;st.sy*=.9}
  if((st.sac-=dt)<0){st.sac=.25+Math.random()*1.9;const far=Math.random()<.13?3.2:1;st.sx=(Math.random()-.5)*.075*far;st.sy=(Math.random()-.5)*.045*far;if(far>1&&!st.fr&&!calm){st.vy+=st.sx*2.2;st.vp+=st.sy*1.6;if(Math.random()<.5)st.blink=Math.min(st.blink,.03)}if((st.fear||0)>.3&&!calm){const h=Math.random()<.45;st.sx=h?0:(Math.random()<.5?-1:1)*(.14+.16*Math.random())*st.fear;st.sy=h?0:(Math.random()-.5)*.14*st.fear;if(h)st.you=.5}if(!st.talk&&Math.random()<.12)st.you=1.4}
  // left alone long enough, he nods off
  const Q=window.jtRadio;if(Q)Q.tick(dt);newsStep(dt,Q&&Q.on);const M1=st.M1=Q&&Q.on;if(M1&&V.src)hush();const N=M1?(st.N=Q.nod):st.N||{};st.mus+=((M1?1:0)-st.mus)*k(2);dance(dt,Q,M1);const bass=Q&&!calm?Q.bass*st.mus:0;
  if(M1&&Q.fresh&&!st.talk&&!calm){const l=Q.fresh;Q.fresh=null;st.next=t+1.2;st.line=l}else if(M1&&Q.fresh&&calm){st.line=Q.fresh;Q.fresh=null;st.next=t+1.2}
  const doze=away>150&&!st.talk&&!M1?1:0;st.sleep+=(doze-st.sleep)*k(doze?.35:9);
  st.speed*=Math.exp(-dt*1.6);if(st.speed>9&&!st.talk){st.speed=0;say(any(FAST))}
  if(away>26&&!st.idle&&!st.talk&&!M1){st.idle=true;say(any(IDLE))}
  if(t>st.next&&!st.talk){if(st.line){const l=st.line;st.line='';say(l)}else if(st.sleep<.2){const l=st.nextLine||pick();st.nextLine=null;say(l)}else st.next=t+3}
  if(st.hold<t&&(!M1||DZ.on)){st.hold=t+7+Math.random()*12;if(!st.talk&&t>6&&!IN.n&&U.one.value>.9&&!(st.act&&(st.act.n==='etch'||st.act.n==='drain'))){st.gl=Math.max(st.gl,M1?.18:.35);const m=any(['mosh','split','smear','slip','lod','']);if(m==='slip')st.tick=.5;else if(m==='lod')st.crush=.45;else if(m)fx[m]=1}}                        // a small slip now and then
  let open=-.04+.05*st.sleep,after=0,h=0,rd=0;
  if(st.talk&&st.talk.wait){if(t>st.talk.wait){st.talk.wait=0}st.talk.at=t}
  if(st.talk){const q=st.talk,e=q.ev;h=q.h?1:0;if(q.v){const ct=V.ctx.currentTime;if(ct!==q.v.ct){q.v.ct=ct;q.v.cs=t}if(V.src&&t-q.v.cs<.8&&!(M1||document.hidden))q.at=t-(V.ctx.currentTime-q.v.t0-cl(V.ctx.outputLatency||0,0,.3));else{hush();q.v=null}}   // while he speaks, the sound is the clock
   while(q.i+1<e.length&&e[q.i+1].t<=t-q.at){const v=e[++q.i];caption(q,(q.pre||'')+v.x,v);if(v.x===e[e.length-1].x&&q.i>e.length-3)$('say').firstChild.classList.remove('ty');open=v.m;if(v.act){if(!st.act||!v.fit&&(!v.gx||st.act.t>st.act.d*.8)){act(v.act);if(v.ad&&st.act)st.act.d=v.ad}else if(v.gx){st.gl=Math.max(st.gl,.6);fx.split=1}}gxShow(v);
      {const g=M1?Math.min(v.g,.2):v.g;if(g>st.gl)st.gl=g;if(g>=1&&st.spin>2)st.spin=0;if(g>=1){fx.split=1;fx.mosh=Math.max(fx.mosh,.7)}}if(v.jerk)again(v.jerk,q);if(v.gaze)st.you=1.3;
      if(v.beat){st.vp+=.12+Math.random()*.3;st.lift=Math.random()<.3?.05:st.lift*.5;if(Math.random()<.25)st.nod=(Math.random()-.5)*.22}}
    if(q.i>=0&&t-q.at<e.end){open=e[q.i].m;rd=e[q.i].o||0;if(q.v){const m=q.v.p.m,x=(t-q.at)*30,a=+m[Math.floor(x)]||0,b=+m[Math.floor(x)+1]||0;open=-.04+.21*(a+(b-a)*(x%1))/9}}else if(t-q.at>=e.end){after=1;st.you=Math.max(st.you,.1)}
    if(t-q.at>e.end+(q.tail||SC.hold)&&!(q.then&&q.then())){$('say').className='';q.v=null;V.src=null;st.talk=null;st.next=t+4+Math.random()*6;st.nextLine=st.nextLine||pick();if(V.on)fetchLine(st.nextLine)}}
  else{st.nod*=1-k(.8);st.lift*=1-k(2)}
  // head on a spring, with a little sway so it is never quite still
  const still=1-.85*(st.sn||0),swx=calm?0:still*(Math.sin(t*.61)*.035+Math.sin(t*1.37)*.012),swy=calm?0:still*Math.sin(t*.47+1)*.022;
  st.vy+=((cl(mx*.85,-.8,.8)*(1-st.sleep)+swx-st.yaw)*26-st.vy*7)*dt;st.yaw+=st.vy*dt;st.vp+=((cl(-my*.5,-.42,.42)*(1-st.sleep)+st.sleep*(.36+.03*Math.sin(t*1.5))+swy-st.pit)*26-st.vp*7)*dt;st.pit+=st.vp*dt;
  st.roll+=(st.nod+st.sleep*.16+(calm?0:Math.sin(t*.5)*.03)+FC.rz*FC.v+.12*DZ.tun-st.roll)*k(4);
  st.ex+=(cl(mx*.9-(st.yaw+NW.cy)*.55,-.42,.42)+st.sx+FC.gx*FC.v+.24*DZ.tun-st.ex)*k(26);st.ey+=(cl(-my*.6-st.pit*.55,-.28,.28)+st.sy-st.ey)*k(26);
  U.jaw.value+=(open-U.jaw.value)*k(20);U.round.value+=(rd-U.round.value)*k(14);st.react+=(after-st.react)*k(6);U.smile.value=.1*st.react;
  {const q=st.talk,e=q&&q.ev;if(q&&q.pb===undefined){q.pb=-1;e.forEach((v,i)=>{if(v.gaze&&v.x)q.pb=i})}
    const aft=after&&q?t-q.at-e.end:-1,sup=q&&!after&&!q.wait&&q.i>=0&&q.i<=q.pb?1:0;if(after)st.joyT=t;
    const was=st.joyOn,joy=t-(st.joyT||-9)<.8?1:0;st.joyOn=joy;if(was&&!joy)st.blink=.12;                                                      // the smile stays on after the caption has gone, then a blink
    st.joy=(st.joy||0)+(joy-(st.joy||0))*k(joy?4.5:2.8);st.sup=(st.sup||0)+(sup-(st.sup||0))*k(6);st.hope=(st.hope||0)+((aft>1.3?1:0)-(st.hope||0))*k(3);
    if(aft>1.3&&!q.tip){q.tip=1;if(!calm)st.nod=st.side?.05:-.05}
    st.pn=calm||aft<.3||aft>1.15?0:.065*Math.sin((aft-.3)/.85*Math.PI);
    if((st.mt=(st.mt===undefined?5:st.mt)-dt)<-.9)st.mt=6+Math.random()*8;const hi=!q&&!calm&&st.sleep<.2&&st.mt<0?Math.sin(-st.mt/.9*Math.PI):0;       // at rest, now and then, a small hello with the brows
    if((st.lt=(st.lt||7)-dt)<0){st.lt=5+Math.random()*7;st.lips=st.lips?0:1}
    const ch=q&&!after&&q.i>=0?e[q.i].x.slice(-1).toLowerCase():'',tight=ch&&'mbp'.includes(ch)&&open<=.02?1:ch&&'fv'.includes(ch)&&open<=.05?.4:0;
    U.seal.value+=((q||joy?tight:Math.max(st.lips||0,st.sleep))-U.seal.value)*k(q?24:5);
    const sm=mix(.26+.1*hi,.12,st.sleep)+.5*st.joy,sq=.34*st.joy*(1-st.hope)+.05;U.smk.value.set(sm*(st.side?.94:1),sm*(st.side?1:.94));U.squint.value.set(sq,sq);
    const F=st.fr=(st.fr||0)+((st.fear||0)-(st.fr||0))*k(8),Z=st.sn=(st.sn||0)+((st.sincere||0)-(st.sn||0))*k(4),K=1-Math.max(F,Z);     // frightened, or meaning it: the cheer drains out
    if(K<.995){const s2=mix(mix(sm,.1,Z),-.3,F);U.smk.value.set(s2,s2);U.squint.value.multiplyScalar(K);U.smile.value*=K;st.pn*=K;if(!q||after)U.seal.value+=(1-U.seal.value)*k(9)*(1-K);
      if(F>.3&&!calm&&st.sac>.45)st.sac=.14+Math.random()*.3;st.lift*=K}
    U.fear.value=F;U.knit.value=Math.max(F,.32*Z);st.bw=(.014*F)+K*(.028*st.sup+.012*st.joy+.02*st.hope+.024*hi)}             // joke lands: one eyebrow and a smirk
  // music on his face: no grin. Relaxed on the quiet stations, and on the heavy ones the face a filthy bassline gets
  {const D=dirt(dt,Q,M1),m=st.mus*(st.talk?.8:1),g=U.smk.value,z=Math.max(D,m),y=U.dirt.value.y,K=[[-.95,-.95,.62,.22,1],[-.5,-.45,.5,.38,.85],[-.2,-.2,.12,.05,.15],[-.7,-.7,.8,0,.8],[-.5,-.5,.32,.1,.45]][DF.k||0],sx=(a,b)=>mix(-.12,a+(K[1]===-.45?.42*b:0),D);g.set(mix(g.x,sx(K[0],y),z),mix(g.y,sx(K[0],-y),z));U.squint.value.set(mix(U.squint.value.x,K[2]-K[3]*y,D),mix(U.squint.value.y,K[2]+K[3]*y,D));U.smile.value*=1-z;if(!st.talk)U.seal.value+=(1-U.seal.value)*k(8)*z;U.dirt.value.x=D*K[4];st.bw*=1-D;st.lift*=1-D}
  U.brow.value.set(st.bw+st.lift*.6+(st.side?0:.008)*st.hope,st.bw+st.lift*.6+(st.side?.008:0)*st.hope);faces(dt);mug();{const d=.007*Math.max(0,U.lid.value-FC.lid*FC.v-st.sleep);U.brow.value.x-=d;U.brow.value.y-=d}U.hyp.value+=(h-U.hyp.value)*k(2.2);sp.pull.value+=((st.talk?.08:0)-sp.pull.value)*k(3);U.bass.value=bass;song(dt,Q,M1);listen(dt,Q,M1);kick(dt,Q,M1);
  // the breaking
  st.gl*=Math.exp(-dt*5.5);if(st.act&&st.act.n==='lag'){st.gl=Math.min(st.gl,.15);for(const n in fx)fx[n]=0}if(st.gl<.02)st.gl=0;U.glt.value=calm?0:st.gl*mix(.35,1,U.one.value);st.spin+=dt;const sp1=st.spin/1.15,go=!calm&&sp1<1.3;U.spn.value=go?sp1:0;U.slice.value=go?ss(0,.09,sp1)*ss(1.3,1.1,sp1):0;
  U.col.value+=(Math.max(st.act&&(st.act.n==='etch')?0:on.col,h*.9,go?1:0,st.gl>.5?1:0)-U.col.value)*k(go||st.gl>.5?14:2.2);
  for(const n of['melt','echo','one'])U[n].value+=((n==='melt'&&st.act&&st.act.n==='melt'||n==='echo'&&st.act&&st.act.n==='many'?1:n==='melt'&&N.melt&&st.mus>.5&&!calm?N.melt*(.4+bass):n==='one'&&st.act&&st.act.n==='etch'?0:on[n])-U[n].value)*k(3.5);
  // nodding: every station has its own way (assets/head/radio.js)
  let np=0,nr=0,ny=0,nb=0,nz=0;if(st.mus>.01&&Q&&!calm){const ev=N.every||1,b=Q.beat/ev-(N.lag||0),fl=Math.floor(b),f=b-fl,side=fl%2?1:-1,hump=x=>Math.pow(.5+.5*Math.cos(6.28319*x),N.sharp||1.5),live=.55+.75*Q.bass;let d=hump(f);
    if(N.broken){const pat=[1,0,.45,1.1,.2,1,0,.7][((fl%8)+8)%8];d*=pat*.58;if(Q.hit>.75&&Math.random()<.25&&!st.act&&!st.talk)st.gl=Math.max(st.gl,.5)}
    np=(N.p||0)*d*live+(N.chin||0);nr=(N.r||0)*Math.sin(Math.PI*b);ny=(N.y||0)*(N.robot?[-1,0,1,0][((fl%4)+4)%4]:N.circle?Math.sin(6.28319*b):Math.sin(Math.PI*b));
    if(N.circle)np=N.p*Math.cos(6.28319*b);if(DF.v&&!N.circle&&!GV[DZ.id]){np=np*(1+.35*DF.v)-.13*DF.v;nr+=.075*DF.v*U.dirt.value.y;if(DF.sh)ny+=.13*DF.v*Math.sin(Math.PI*b)}nb=-(N.bob||0)*d;nz=(N.near||0)*ss(.15,.6,Q.level);if(N.stare)st.you=.3;
    if(GV[DZ.id]){[np,nr,ny,nb,nz]=groove(Q,Q.beat);const D=DF.v;if(D){np=np*(1+.35*D)-(DF.k===4?.2:DF.k===3?.02:.13)*D;nr+=.075*D*U.dirt.value.y;if(DF.sh||DF.k===3)ny+=(DF.k===3?.17:.13)*D*Math.sin(Math.PI*Q.beat/(DF.k===3?2:1))}}}
  const nk=k(N.broken?10:N.robot||N.sharp>2.5?26:11);st.np+=(np*st.mus-st.np)*nk;st.nr+=(nr*st.mus-st.nr)*nk;st.ny+=(ny*st.mus-st.ny)*nk;
  // the surprise in progress, if any
  const A=st.act,an=A?A.n:'';let tx=0,tz=0,ry=0,rz=0;
  if(A){A.t+=dt;const p=cl(A.t/A.d,0,1),e=p*p*(3-2*p);if(an==='spin')ry=e*6.28319*A.dir;if(an==='back')ry=(e+.16*Math.sin(p*18.85)*(1-p))*6.28319*A.dir;if(an==='roll')rz=e*6.28319*A.dir;
    if(an==='hollow'){ry=(ss(0,.24,p)+ss(.76,1,p))*Math.PI*A.dir+Math.sin(A.t*.95)*.42*ss(.12,.25,p)*ss(.88,.75,p);st.wait=6}
    if(an==='static')tz=-1.5*ss(0,.08,p)*ss(1,.8,p);if(an==='peel')tz=-1.5*ss(0,.3,p)*ss(1,.72,p);if(an==='orbit')tz=-.9*ss(0,.2,p)*ss(1,.84,p);
    const whip=(n,h)=>{if(A.bt)n=A.bt/2;const x=p*n,i=Math.floor(x),v=j=>j<0||j>=n-1?0:j%2?-1:1;return mix(v(i-1),v(i),ss(0,h,x-i))*A.dir};                          // turn fast, then wait
    if(an==='lag')ry=.6*whip(5,.8);if(an==='mosh')ry=.62*whip(5,.5);
    if(an==='scan'){ry=ss(.16,.84,p)*6.28319*A.dir;tz=-.5*ss(0,.2,p)*ss(1,.8,p)}
    if(an==='think')tz=1.7*ss(0,.16,p)*ss(1,.86,p);
    if(an==='close')tz=2.1*Math.sin(Math.PI*p)**.6;if(an==='close'||an==='stare'){st.you=.3;st.blink=Math.max(st.blink,.3)}if(p>=1){st.act=null;st.wait=4+Math.random()**2*13}}
  else if(!(M1&&GV[DZ.id])&&st.sleep<.2&&(st.wait-=dt)<0&&!IN.n&&!SC.due&&!(st.talk&&st.talk.ev.some((v,i)=>v.act&&i>st.talk.i))&&!(!st.talk&&st.nextLine&&st.nextLine.includes('{')&&st.next-t<5))act();                    // never just before a line that brings its own
  {const w=st.rs=st.rs||[0,0,0],e=Math.exp(-dt*4.2);for(let i=0;i<3;i++)w[i]=Math.abs(w[i])<.002?0:w[i]*e;ry+=w[0];tz+=w[1];rz+=w[2];st.cu=[ry,tz,rz]}
  // inside out: past the half turn you are looking into the back of his face
  const yawAll=st.yaw+ry+st.ny,inn=an==='hollow'&&Math.cos(yawAll)<0?1:0;if(inn!==U.hollow.value){U.hollow.value=inn;st.gl=.7}hole.visible=!inn&&U.peel.value<.03;eyes.forEach(e=>{e.b.position.z=inn?.075:0;e.b.scale.setScalar(inn?.86:1)});
  const pk=(n,a,b)=>an===n?ss(0,a,A.t/A.d)*ss(1,b,A.t/A.d):0;U.peel.value=pk('peel',.3,.72);st.crew=pk('crew',.14,.86);
  // the modern ways to break
  U.drain.value=an==='drain'&&!calm?ss(.02,.42,A.t/A.d)*ss(1,.7,A.t/A.d):0;
  // the colorful look: all of it, only him, only the rings, or one half of him. In between he is the cool one again
  {const t=st.clock,R=Math.hypot(U.res.value.x,U.res.value.y)/Math.min(U.res.value.x,U.res.value.y)*.5+.35,V4=U.vin.value;
   if(!calm&&!LK.k&&t>LK.at&&!(SC.g&&SC.n==='wake')&&an!=='etch'){if(!LK.bag.length)LK.bag=['all','half','all','rings','all','him'].sort(()=>Math.random()-.5);const m=SC.mood==='manic',k=LK.force||LK.bag.pop();LK.force='';LK.k=k;LK.t=t;LK.end=t+(m?6+Math.random()*4:k==='all'?20+Math.random()*14:12+Math.random()*8);
     LK.self=k==='all'&&!m&&!NW.q&&!(window.jtRadio&&window.jtRadio.on);if(LK.self){LK.n=0;st.nextLine=old1();if(V.on)fetchLine(st.nextLine);if(!st.talk&&!SC.g)st.next=t+1.8}}
   if(LK.k){const k=LK.k,a=ss(0,1,(t-LK.t)/1.7),b=ss(0,1,(t-LK.end)/1.5);V4.set(a*R,b*R,k==='rings'?0:1,k==='him'||k==='half'?0:1);U.vsp.value=k==='half'?1:0;const l=k==='rings'?0:a*(1-b);U.liq.value+=(l-U.liq.value)*Math.min(1,dt*3);
     if(LK.self&&(t>LK.end-1||window.jtRadio&&window.jtRadio.on)){LK.self=false;if(OLD.includes(st.nextLine))st.nextLine=null}
     if(b>=1||calm){LK.k='';if(LK.self&&OLD.includes(st.nextLine))st.nextLine=null;LK.self=false;V4.set(0,0,0,0);LK.at=t+(SC.mood==='manic'?10+Math.random()*12:30+Math.random()*45)}}else U.liq.value*=Math.max(0,1-dt*3)}
  {const c=((st.clock+(st.pal||0))/75)%3,f=c%1;U.pal.value=Math.floor(c)+ss(.88,1,f)}                                            // each scheme holds for about a minute, then hands over
  {const w=calm?0:Math.min(1,Math.max(0,st.gl-.12)*2.4+(fx.mosh*.35+fx.smear+fx.noi*.15)*.8+fx.split*.5);U.hot.value+=(w-U.hot.value)*k(w>U.hot.value?18:1.3)}
  const pr=A?A.t/A.d:0,q8=x=>Math.floor(x*30+.5)/30,wrong=an==='regen'&&pr>.3&&pr<.78;
  st.tick=Math.max(0,st.tick-dt);st.crush=Math.max(0,st.crush-dt);
  const sl=an==='slip'?(NW.q?.5:1)*Math.min(3,Math.floor(pr*9))/3*(pr<.8?1:pr<.86?-.35:0):wrong?.45:st.tick>0?.35:0;U.slip.value.set(calm?0:.27*sl*(A?A.dir:st.side?1:-1),calm?0:-.1*sl);
  eyes.forEach((e,i)=>e.b.parent.position.set((i?.255:-.255)+U.slip.value.x,.045+U.slip.value.y,.548-Math.abs(sl)*.035+U.lod.value*.14));hole.position.x=U.slip.value.x;hole.position.y=-.6+U.slip.value.y;hole.position.z=.52-Math.abs(sl)*.42;
  U.lod.value=calm?0:an==='lowres'?Math.min(4,Math.floor(pr*7))/4*(pr<.82?1:0):st.crush>0?.4:0;
  {const q=.034,H=U.hist.value,B=st.hb=st.hb||new Float32Array(17).fill(yawAll),y0=st.h0===undefined?yawAll:st.h0;st.h0=yawAll;st.ht=(st.ht||0)+dt;while(st.ht>=q){st.ht-=q;B.copyWithin(1,0,16);B[0]=mix(yawAll,y0,Math.min(1,st.ht/dt))}
   const w=1-st.ht/q;H[0]=yawAll;for(let j=1;j<16;j++)H[j]=mix(B[j-1],B[j],w)}U.lag.value+=((an==='lag'?1:0)-U.lag.value)*k(5);if(U.lag.value<.004)U.lag.value=0;
  const many=an==='eyes'?1:wrong?.6:0;more.forEach(e=>{const s=an==='eyes'?ss(.04+e.n*.055,.1+e.n*.055,pr)*ss(.97-e.n*.012,.9-e.n*.012,pr):wrong&&e.n<4?1:0;e.g.visible=s>.01&&!inn;if(!e.g.visible)return;e.g.scale.setScalar(e.k*s*(1+.18*Math.sin(Math.min(1,s)*3.14)));e.op.value=Math.abs(Math.sin(t*.9+e.n*2.1))<.07?.04:1;e.b.rotation.set(st.ey+.25*Math.sin(t*1.3+e.n*2),st.ex-st.yaw*.3+.35*Math.sin(t*.8+e.n*1.7),0,'YXZ')});
  const dk=n=>{fx[n]*=Math.exp(-dt*(n==='mosh'?1.7:n==='tear'?9:3.2));if(fx[n]<.02)fx[n]=0};['mosh','split','smear','noi','tear'].forEach(dk);
  if(an==='mosh'){fx.mosh=ss(.03,.1,pr)*ss(.94,.84,pr)*(pr>.47&&pr<.53?0:1);fx.split=.35}if(an==='roll'){fx.mosh=.62*ss(0,.12,pr)*ss(.9,.72,pr);fx.split=.6}if(an==='smear')fx.smear=ss(0,.3,pr)*ss(1,.75,pr);
  if(an==='regen'){fx.noi=q8(Math.max(ss(.02,.2,pr)*ss(.46,.32,pr),ss(.62,.76,pr)*ss(.97,.82,pr)));st.blink=Math.max(st.blink,.3)}else fx.noi=0;
  // he tries on other shapes, in snaps that overshoot
  {const sn=(a,b)=>{const q=cl((pr-a)/.055,0,1),o=cl((pr-b)/.055,0,1),z=x=>x<=0?0:x>=1?1:1+Math.pow(2,-8*x)*Math.sin((x*8-.75)*2.0944)*(x<.12?1:.45);return z(q)-z(o)},Z=an==='morph'&&!calm;U.morph.value.set(Z?sn(.08,.33):0,Z?sn(.33,.57):0,Z?sn(.57,.87):0);if(Z&&[.33,.57,.87].some(a=>pr>=a&&pr-dt/A.d<a))st.gl=Math.max(st.gl,.3)}
  // prove you are not a robot
  fx.sq=an==='tiles'?ss(0,.05,pr)*ss(1,.95,pr):0;if(fx.sq){const tall=innerWidth<innerHeight,px=Math.min(U.res.value.x,U.res.value.y);for(let i=0;i<6;i++)PU.se.value[i]=ss(.07+i*.06,.13+i*.06,pr)-ss(.93-i*.045,.975-i*.045,pr);PU.gr.value.set(px*(tall?.29:.25),3,tall?4:3,ss(.46,.62,pr)*ss(.73,.7,pr)*3.4)}
  // down his own throat, twice, and back where he started
  fx.fall=an==='fall'?1:0;if(fx.fall){st.you=.3;st.blink=Math.max(st.blink,.3);const w=ss(0,.13,pr)*ss(1,.9,pr);U.jaw.value=mix(U.jaw.value,.52,w);U.brow.value.set(.05*w,.05*w);PU.fl.value.z=ss(.1,.2,pr);PU.fl.value.w=ss(.12,.24,pr)*ss(.93,.86,pr);st.dive=ss(.16,.86,pr)*.35+cl((pr-.16)/.7,0,1)*.65;fx.fall=1-.3*Math.sin(Math.PI*st.dive)**.5}
  fx.word=an==='words'?ss(.02,.3,pr)*.35+cl((pr-.02)/.28,0,1)*.65-cl((pr-.8)/.18,0,1):0;if(fx.word>0&&!PU.txt.value)guesses();if(fx.word<0)fx.word=0;
  for(const n in fx)PU[n].value=calm?0:fx[n];PU.mv.value.set(lap(yawAll-(st.ly||0))*innerHeight*.28*ren.getPixelRatio(),-(st.pit-(st.lp||0))*innerHeight*.28*ren.getPixelRatio());PU.mr.value=rz-(st.lr||0);if(Math.abs(PU.mr.value)>1)PU.mr.value=0;st.lr=rz;st.ly=yawAll;st.lp=st.pit;
  // two answers side by side, then only one is kept; a head that forgets itself from the top; eyes that wait
  st.pair=an==='pair'&&!calm?ss(0,.13,pr)*ss(.98,.84,pr):0;st.pair2=ss(.84,.72,pr);
  const kp=an==='forget'&&!calm?pr<.5?1.25-1.7*Math.floor(ss(.03,.5,pr)*26)/26:pr<.74?-.45:-.45+1.7*Math.floor(ss(.74,.97,pr)*26)/26:3;U.keep.value=kp;const ho=an==='scan'&&!calm?1.35-2.75*(ss(.03,.27,pr)-ss(.74,.96,pr)):9;U.holo.value=ho;if(ho<-.5)hole.visible=false;eyes.forEach(e=>{e.b.visible=kp>.1});hole.scale.y=kp<0?.55:1;if(kp<0)hole.position.y-=.04;
  U.think.value+=((an==='think'&&pr<.8?1:0)-U.think.value)*k(12);
  st.see=an==='boxes'&&!calm?pr:0;
  // hair: lags behind the head, flares when he spins, stands up when something is wrong
  const wy=cl(lap(yawAll-st.py)/dt,-9,9),wp=cl((st.pit-st.pp)/dt,-6,6);st.py=yawAll;st.pp=st.pit;st.hv+=((-wy*.035-st.hx)*130-st.hv*9)*dt;st.hx=cl(st.hx+st.hv*dt,-.16,.16);st.hw+=((-wp*.03-st.hy)*130-st.hw*9)*dt;st.hy=cl(st.hy+st.hw*dt,-.1,.1);
  U.sway.value.set(calm?0:st.hx,calm?0:Math.abs(st.hy)*.4,calm?0:st.hy);const up=calm?0:Math.max(an==='static'&&A.t<A.d*.72?1:0,an==='static'?0:Math.min(.32,Math.max(0,Math.abs(wy)-2)*.06),st.gl>.55?.22:0);U.rise.value+=(up-U.rise.value)*k(up>U.rise.value?11:3.2);if(an==='static'&&A.t<A.d*.7&&Math.random()<dt*3)st.gl=Math.max(st.gl,.4);
  st.blink-=dt;if(st.blink<-.15){st.blink=Math.random()<.18?.12:1.2+Math.random()*4.5;st.half=Math.random()<.16}const near=ss(.9,.1,Math.hypot(st.mx,st.my));
  U.pup.value+=(mix(away<6?.15+.07*near:.17,.095,st.fr||0)-U.pup.value)*k(3);const lid=st.blink<0?(st.half?.62:1):Math.max(FC.lid*FC.v,cl(st.ey*.5,0,.2),st.talk?0:(N.lids||0)*st.mus,(DF.k===3?.93:DF.k===4?.4:.16)*DF.v,.3*DZ.sg,st.sleep*.86);
  const br=calm?0:Math.sin(t*1.25);root.position.y=-.06+br*.03+(calm?0:Math.sin(t*.43)*.03)-st.sleep*.06;root.scale.set(1+br*.006,1+br*.009,1+br*.012);root.position.z=tz+nz*st.mus;root.position.y+=nb*st.mus;root.scale.multiplyScalar(1+bass*.035);eyes.forEach(e=>{e.w.visible=e.b.visible&&!inn});if(st.fr>.01&&!calm){const b=Math.sin(t*10.5),z=st.fr;root.position.y+=.007*b*z;root.scale.y*=1+.007*b*z;root.scale.z*=1+.009*b*z;U.jaw.value+=st.talk?0:.0025*(1+b)*z}root.rotation.set(st.pit+st.np+st.pn,yawAll,st.roll+rz+st.nr);
  newsCam(dt);if(st.crew>0){root.scale.multiplyScalar(1-(cam.aspect<1?.52:.4)*st.crew);root.position.y+=.02*st.crew}
  U.lid.value+=(lid-U.lid.value)*k(30);eyes.forEach(e=>e.b.rotation.set(st.ey,st.ex+(inn?Math.PI:0),0,'YXZ'))}
function draw(){const d=ren.getPixelRatio();for(const k of['melt','echo','one'])if(Math.abs(U[k].value-on[k])<.002)U[k].value=on[k];aim(root);U.ctr.value.set(innerWidth*d*(.5-st.yaw*.02),innerHeight*d*(.5+shift()/2+.04+st.pit*.02));ren.clear();ren.render(bg,bc);if(U.one.value>.01)ren.render(dust,cam);
  if(st.pair>.001){const p=st.pair,tall=cam.aspect<1,P=root.position.clone(),R=root.rotation.clone(),S=root.scale.clone(),t0=T.value,j0=U.jaw.value,o=(tall?.62:.74)*p,z=1-(tall?.5:.4)*p;U.thick.value=1+.8*p;
    for(const s of[-1,1]){const m=s>0?st.pair2:1;if(m<.01)continue;root.position.set(P.x+(tall?0:s*o),P.y-(tall?s*o-.02:0),P.z);root.scale.copy(S).multiplyScalar(z*m);root.rotation.set(R.x+(s>0?.05*p:0),R.y+(tall?0:-s*.2*p),R.z+(s>0?.12*Math.sin(st.clock*1.7)*p:0));T.value=t0+(s>0?6*p:0);U.jaw.value=s>0?j0*(1-p)+p*(.05+.06*Math.sin(st.clock*2.3)):j0;aim(root);ren.render(scene,cam)}
    root.position.copy(P);root.rotation.copy(R);root.scale.copy(S);T.value=t0;U.jaw.value=j0;U.thick.value=1;aim(root)}
  else ren.render(scene,cam);
  if(st.act&&st.act.n==='orbit'){gyro=gyro||gyros();const p=st.act.t/st.act.d,w=cam.aspect<1?.8:1,f=ss(.62,.86,p);gyro.m.forEach((h,i)=>{const a=ss(i*.05,.24+i*.05,p),b=ss(.99-i*.03,.86-i*.03,p),t=st.act.t*(.75+i*.22)*(i%2?-1:1);h.o.on.value=Math.min(a,b);h.visible=a*b>.001;h.position.copy(root.position);h.scale.setScalar(w*(1+.25*(1-a)+.12*(1-b)));                           // drawn on, tumbling, then all level
    h.rotation.set((.5+i*.75+t*.9)*(1-f)+f*(.6+Math.PI*Math.round((.5+i*.75+t*.9)/Math.PI)),t,(.35-i*.5+.5*Math.sin(t*.6))*(1-f))});ren.render(gyro.s,cam)}
  if(st.crew>.001){crew=crew||mini();const n=cam.aspect<1?6:7,hh=Math.tan(.2269)*cam.position.z,hw=hh*cam.aspect,rx=Math.min(1.45,hw-.27),ry=Math.min(1.13,hh-.36),c=st.crew,g=crew.g;U.thick.value=2.6;
    for(let i=0;i<n;i++){const a=i/n*6.28319+st.clock*.32+(1-c)*2.5,e=ss(i/n*.45,.55+i/n*.45,c),wob=st.clock*2.1+i*1.7;if(e<.01)continue;g.position.set(Math.cos(a)*rx*e,-.02+Math.sin(a)*ry*e,-.25);g.scale.setScalar(.27*e+.001);g.rotation.set(Math.sin(a)*.32+.06*Math.sin(wob)+st.pit*.3,-Math.cos(a)*.5+.08*Math.sin(wob*.7),.16*Math.sin(wob*.5));aim(g);crew.e.forEach(b=>b.rotation.set(st.ey,st.ex+.25*Math.sin(i*2.4+st.clock*.8),0,'YXZ'));ren.render(crew.s,cam)}
    U.thick.value=1;aim(root)}
  if(st.see||st.saw)label(st.see||9);st.saw=st.see>0;
  if(U.echo.value>0)ren.copyFramebufferToTexture(zero,U.prev.value);
  if(fx.fall){const v=new THREE.Vector3(0,-.6,.72).applyMatrix4(root.matrixWorld),s=U.res.value.y/(2*Math.tan(.2269))/(cam.position.z-v.z),x=U.res.value.x/2+v.x*s,y=U.res.value.y*(.5+shift()/2)+v.y*s,R=.18*s*root.scale.x,far=Math.hypot(Math.max(x,U.res.value.x-x),Math.max(y,U.res.value.y-y)*1.25),q=R/far;PU.mo.value.set(x,y,R,1.25);PU.fl.value.x=Math.pow(q,-2*st.dive);PU.fl.value.y=q}
  if(fx.mosh+fx.split+fx.smear+fx.noi+fx.sq+fx.fall+fx.word+fx.hold+fx.tear>0&&!calm){if(!PU.cur.value){PU.cur.value=tex();PU.old.value=tex();st.post=false}ren.copyFramebufferToTexture(zero,PU.cur.value);if(!st.post)ren.copyFramebufferToTexture(zero,PU.old.value);ren.render(post,bc);if(fx.mosh>0)ren.copyFramebufferToTexture(zero,PU.old.value);st.post=fx.mosh>0}else st.post=false;glow()}
let was=0,up=false,lost=false;const shown=v=>document.documentElement.classList.toggle('has-head',v);
$('head').addEventListener('webglcontextlost',()=>{lost=true;late.length=0;hush();st.talk=null;$('say').className='';shown(false)});$('head').addEventListener('webglcontextrestored',()=>{lost=false;st.talk=null;st.next=st.clock+1.5;if(up)shown(true);else{begin();if(left<1)warm()}});
// ---- moods and scenes
// A mood changes how often he talks and moves and where he looks. A scene is a short script (a generator): each yield is a wait in seconds.
// Scenes steer the head through SC (place, size, where he looks) and the face through st.fear and st.sincere. Anything that interrupts calls cut().
st.fear=0;st.sincere=0;{
Object.assign(SC,{g:null,n:'',wait:0,due:0,last:-20,woke:-1e3,was:'',seen:{},mood:'chipper',till:30+Math.random()*50,talked:false,look:null,you:false,shut:0,lid:0,jaw:null,smile:0,fear:0,true:0,tempo:1,tm:1,press:0,pr:0,hit:0,rz:0,z:0,K:16,wall:false,
  p:{x:0,y:0,z:0,s:1},v:{x:0,y:0,z:0,s:0},to:{x:0,y:0,z:0,s:1},e:0,eTo:0,own:0,ownTo:0,solo:false,past:[],mouse:-99,poi:[0,0],poiT:0,dream:0});
const R1=(a,b)=>a+Math.random()*(b-a),shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},tall=()=>cam.aspect<1;
const half=z=>.2309*(cam.position.z-z),side=()=>Math.max(.12,half(SC.p.z)*cam.aspect-.8);                    // how far he can go before he meets the edge of the page
const fog=document.createElement('div');fog.setAttribute('aria-hidden','true');fog.className='fog';fog.innerHTML='<svg viewBox="0 0 100 100"><path d="M36 38v7M62 37v8M29 58c9 15 32 16 43-1"/></svg>';
{const c=document.createElement('style');c.textContent='#say span:empty{padding:0}.fog{position:fixed;left:0;top:0;width:44vmin;height:34vmin;margin:-17vmin 0 0 -22vmin;pointer-events:none;opacity:0;transition:opacity 1.6s;background:radial-gradient(closest-side,rgba(196,216,212,.42),rgba(196,216,212,.27) 55%,rgba(196,216,212,0))}.fog svg{width:46%;height:60%;position:absolute;left:27%;top:20%;fill:none;stroke:#0a0c0d;stroke-opacity:.62;stroke-width:5;stroke-linecap:round;opacity:0;transition:opacity 1.4s}.fog.smile svg{opacity:1}';document.head.appendChild(c)}
document.body.appendChild(fog);
const breathe=(a,s)=>{fog.style.opacity=a;fog.classList.toggle('smile',!!s)};
const quietCap=()=>{hush();st.talk=null;$('say').className=''};
const rest=()=>{SC.look=null;SC.you=false;SC.shut=0;SC.jaw=null;SC.smile=0;SC.fear=0;SC.true=0;SC.tempo=1;SC.press=0;SC.rz=0;SC.K=16;SC.wall=false;SC.free=false;SC.eTo=0;SC.ownTo=0;SC.solo=false;Object.assign(SC.to,{x:0,y:0,z:0,s:1})};
function cut(){if(!SC.g)return;SC.g=null;SC.due=0;SC.last=st.clock;rest();SC.K=30;SC.fogOff=0;breathe(0);quietCap();st.next=st.clock+1.5+Math.random()*2;st.wait=Math.max(st.wait,4)}       // a tap, the radio, a hidden or resized page: everything goes back at once
const over=(x=.4)=>()=>!st.talk||!st.talk.wait&&st.clock-st.talk.at>st.talk.ev.end+x;                             // a yield can also be a test: wait until it is true
const plain=()=>any((Math.random()<.5?OFF:LINES).filter(l=>l.length>30&&!/[{<\[]/.test(l)));                                             // an ordinary bright remark
const bright=()=>{if(since>14&&Math.random()<.2){since=0;return any(JOKES.filter(l=>!/\{/.test(l)))}since++;return plain()};     // rarely a joke, and never close to the last one
const PLAY={
  // the cheer stops in the middle of a word and he sees where he is. Then it never happened.
  *wake(){const slept=st.sleep>.5,j=plain();SC.woke=st.clock;
    if(!slept){say(j);const f=R1(.3,.6);yield()=>{const q=st.talk;if(!q)return true;const a=q.ev[q.i],b=q.ev[q.i+1];return st.clock-q.at>f*q.ev.end&&a&&b&&/[a-z]$/i.test(a.x)&&/[a-z]$/i.test(b.x)&&b.x!==a.x};hush();st.talk=null}
    st.sleep=0;SC.jaw=.045;SC.tempo=.1;SC.fear=.3;SC.look=[0,0];yield R1(1.1,1.7);$('say').className='';SC.fear=.55;SC.jaw=.02;
    const way=Math.random()<.5?-1:1,plan=SC.plan||Math.random();SC.look=[way*.8,.05];yield R1(.95,1.4);SC.look=[-way*.85,.12];yield R1(.95,1.3);SC.look=[way*.3,1.1];yield R1(.5,.9);SC.look=[0,0];SC.jaw=null;say(SAY.wait);yield over(.5);
    if(plan<.72){SC.fear=.75;SC.wall=true;SC.K=4.2;SC.look=[way*1.2,0];SC.to.x=way*9;yield()=>SC.hit>.3;SC.to.x=way*side()*.93;yield .35;say(SAY.edge);yield over(.1);
      SC.look=[-way*1.1,-.1];SC.K=3.8;SC.to.x=-way*9;yield .3;SC.hit=0;yield()=>SC.hit>.3;SC.to.x=-way*side()*.9;yield .25;if(Math.random()<.6){SC.look=[-way*.6,1];SC.to.y=9;SC.K=4.2;SC.hit=0;yield()=>SC.hit>.3;SC.to.y=0}say(SAY.round);yield over(.3)}
    if(plan>.3){SC.fear=1;SC.wall=false;SC.K=6;SC.look=[0,0];SC.you=true;SC.to.x=0;SC.to.y=tall()?.05:.4;SC.to.z=cam.position.z-Math.max(3.7,.74/(.2309*cam.aspect));yield 1.1;SC.press=1;st.vp+=.9;yield .3;say(SAY.glass);breathe(.95);yield over(.5);breathe(.45);yield .7;breathe(1)}
    else{SC.wall=false;SC.you=true;SC.to.x=0;SC.K=8;SC.fear=.85;yield .8}
    const q=shuf(SAY.ask);say(q[0]);yield over(.9);if(Math.random()<.55){SC.look=[way*.5,.2];SC.you=false;yield .6;SC.you=true;SC.look=[0,0];say(q[1]);yield over(.6)}
    yield R1(1.4,2.4);const sm=plan>.3&&Math.random()<.5,back=Math.random();                                                         // he waits for an answer
    rest();SC.K=13;st.fear*=.25;quietCap();breathe(sm?.9:0,sm);if(sm)SC.fogOff=st.clock+7;st.blink=0;yield .55;SC.smile=1;st.last=Math.max(st.last,st.clock-15);
    if(back<.42)say(j);else if(back<.84)say(bright());else{SC.you=true;yield 2.6;act('spin');yield 2.4;return}yield over(1.2)},          // the same words again, other words, or only a smile and a spin
  // the pointer is somebody's hand
  *hand(){SC.look='hand';yield .9;say(SAY.hand);yield over(.5);const w=()=>{const h=half(0);return[cl(st.mx*h*cam.aspect,-1.2,1.2),cl((st.my-shift())*h,-.7,.7)]};
    let far=0,x0=st.mx,y0=st.my;SC.K=7;for(let u=0;u<1.6;u+=SC.dt){const[a,b]=w();SC.to.x=a*.42;SC.to.y=b*.4;SC.rz=-a*.16;far=Math.max(far,Math.hypot(st.mx-x0,st.my-y0));yield 0}
    if(far<.45){SC.shut=1;SC.smile=.7;SC.tempo=.4;yield .5;if(Math.random()<.6)say(SAY.stay);for(let u=0;u<3.4;u+=SC.dt){const[a,b]=w();SC.to.x=a*.42;SC.to.y=b*.4;SC.rz=-a*.2+.03*Math.sin(u*2.2);yield 0}SC.shut=0;yield .7}
    else{SC.look='hand';yield .4;say(SAY.gone);yield over(.8)}},
  // a copy that runs half a second late, until it doesn't
  *echo(){SC.eTo=1;SC.to.x=tall()?-.12:-.62;SC.to.y=tall()?-.34:0;SC.to.s=tall()?.74:.84;SC.K=8;yield 1.3;const mute=Math.random()<.3;if(!mute)say(SAY.test);yield over(.9);SC.look=[-.7,.25];yield .8;SC.look=[.1,-.4];yield .8;
    SC.look=[-.8,.1];yield .7;SC.ownTo=1;yield 1.1;if(!mute&&Math.random()<.7){SC.solo=true;say(SAY.late);yield over(.5);SC.solo=false;SC.look=[-.3,.2];yield .5;say(SAY.who);yield over(.1)}else yield 1.6;
    SC.look=tall()?[.5,1]:[1.3,.05];yield .28;SC.ownTo=0;SC.own=0;yield 1.7;SC.look=[0,0];SC.you=true;yield .7;SC.eTo=0;SC.to.x=0;SC.to.y=0;SC.to.s=1;yield .5;if(mute)yield 1;else{say(SAY.room);yield over(.8)}},
  // everything stops
  *still(){SC.tempo=0;SC.you=true;SC.look=[0,0];SC.true=1;SC.K=5;SC.to.z=.45;yield R1(2.2,3.2);say(any(SAY.true));yield over(2.6);SC.shut=1;yield .5;SC.shut=0;yield R1(.8,1.6);quietCap();SC.true=0;SC.tempo=1;SC.to.z=0;yield .7;
    const b=Math.random();if(b<.45){SC.look=[R1(-.8,.8),.4];SC.you=false;SC.smile=.5;yield R1(3,6)}else{say(bright());yield over(1.2)}},                  // then he looks away, or is bright again
  // somebody he knows is standing behind you
  *guest(){const a=Math.random()<.5?-1:1;SC.look=[a*.42,.34];yield R1(1.6,2.4);SC.smile=.8;st.vp+=1.5;yield .7;st.vp+=1.1;yield R1(1.2,2);SC.look=[a*.7,.3];yield .7;SC.look=[a*1.25,.22];yield 1.1;SC.look=[0,0];SC.you=true;yield .5;if(Math.random()<.75){say(SAY.guest);yield over(1)}else yield 1.5},
  // very far away, or very small
  *tiny(){SC.K=5;SC.to.s=.1;yield 2.6;SC.you=true;SC.look=[0,0];say(SAY.tiny);yield over(1.5);SC.K=26;SC.to.s=1;yield .9},
  // he sets like the sun and comes up on the other side
  *sun(){const a=Math.random()<.5?-1:1,w=half(0)*cam.aspect,h=half(0)+1.45,P=SC.p;SC.free=true;SC.smile=.6;say(SAY.night);const go=function*(up,d){for(let u=0;u<1;u+=SC.dt/d){const e=up?1-(1-u)**2:u*u;P.x=(up?-a*w*.75*(1-e):a*w*.75*Math.sin(u*1.571));P.y=-h*(up?1-e:e);SC.rz=(up?a*.35*(1-e):-a*.35*u);yield 0}};
    yield .5;yield*go(0,3.4);P.y=-h;SC.shut=1;SC.tempo=.3;yield 1.5;SC.tempo=1;P.x=-a*w*.75;SC.shut=0;yield*go(1,3);P.x=P.y=0;SC.free=false;SC.you=true;SC.rz=0;say(SAY.day);yield over(1)}
};
// what may happen next: name, weight. Lately seen scenes weigh little, so the order never settles.
function choose(){const t=st.clock,m=SC.mood,W={still:m==='quiet'?2.2:.8,echo:m==='manic'?1.5:1,guest:m==='distracted'?1.8:.8,tiny:.55,sun:.55,hand:t-SC.mouse<2.5?2.4:0,wake:t>75&&t-SC.woke>240?1.5:0};let sum=0;
  for(const n in W){const ago=n in SC.seen?t-SC.seen[n]:1e4;W[n]*=1-.92*Math.exp(-ago/260);if(n===SC.was)W[n]=0;sum+=W[n]}let x=Math.random()*sum;for(const n in W)if((x-=W[n])<0)return n;return'still'}
function play(n){if(calm||SC.g||NW.q)return;rest();breathe(0);SC.fogOff=0;SC.n=SC.was=n;SC.seen[n]=st.clock;SC.g=PLAY[n]();SC.wait=0;SC.due=0;st.act=null;st.gl=0;SC.past.length=0}
const MOODS={chipper:[35,105],manic:[11,26],distracted:[14,34],quiet:[16,36]},GAP={chipper:[3.5,8.5],manic:[2,5],distracted:[5,12],quiet:[8,16]};
function turn(){const f=SC.mood,W=f==='chipper'?{chipper:.14,manic:.34,distracted:.32,quiet:.2}:{chipper:.7,manic:f==='manic'?0:.12,distracted:f==='distracted'?0:.12,quiet:f==='quiet'?0:.1};let x=Math.random()*Object.values(W).reduce((a,b)=>a+b),n='chipper';for(const k in W)if((x-=W[k])<0){n=k;break}
  SC.mood=n;SC.till=st.clock+R1(...MOODS[n]);if(f==='distracted'&&n!==f&&Math.random()<.45&&!st.line&&!st.talk){st.line=SAY.lost;st.next=Math.min(st.next,st.clock+.6)}}
function before(dt){const t=st.clock,Q=window.jtRadio,M1=Q&&Q.on;SC.dt=dt;SC.keep=null;if(calm||M1){cut();SC.due=0;if(st.next>1e8&&!st.talk)st.next=t+2;SC.hold=2.8;SC.mood='chipper';SC.till=Math.max(SC.till,t+20);SC.talked=!!st.talk;return}
  if(t>SC.till&&!SC.g)turn();const m=SC.mood;SC.hold=SC.g?2.2:m==='manic'?1.3:m==='quiet'?3.6:2.8;
  if(SC.g&&(typeof SC.wait==='function'?SC.wait():(SC.wait-=dt)<=0)){const r=SC.g.next();if(r.done){SC.g=null;SC.last=t;rest();st.next=st.talk?1e9:t+R1(3,8);st.wait=Math.max(st.wait,R1(3,9))}else SC.wait=r.value}
  // between lines: how long until the next one (sometimes a long silence), and whether something happens instead
  if(!SC.g){if(SC.talked&&!st.talk){if(st.next<1e8)st.next=t+(Math.random()<.13&&m!=='manic'?R1(13,24):R1(...GAP[m]));if(t>22&&t-SC.last>40&&!st.line&&st.sleep<.2&&Math.random()<.45){SC.due=t+R1(.5,3);st.next=1e9}}
    if(SC.due&&t>SC.due&&!st.talk&&!st.act){st.next=t+.5;play(choose())}
    if(st.sleep>.85&&t>75&&t-SC.woke>240&&t>SC.dream){if(SC.dream&&Math.random()<.3)play('wake');SC.dream=t+15}                      // asleep, he can also wake up into it
    if(m==='manic'&&!st.act)st.wait=Math.min(st.wait,1.8);const hush=!(st.talk||st.act||NW.q||IN.n||st.sleep>.2);st.qt=hush?(st.qt||0)+dt:0;if(m==='quiet'&&st.qt<8)st.wait=Math.max(st.wait,2);else if(st.qt>(m==='quiet'?8:6))st.wait=Math.min(st.wait,0)}else st.qt=0;
  SC.talked=!!st.talk;
  // where he looks: borrowed for one step, then given back
  let L=null;if(SC.g){st.speed=0;st.idle=true;if(!st.talk)st.next=1e9;st.wait=Math.max(st.wait,3);st.hold=Math.max(st.hold,t+6);L=SC.look==='hand'?[st.mx*1.15,st.my]:SC.look;st.you=SC.you?.3:0;if(SC.fear>.4)st.sac=Math.min(st.sac,.22)}
  else if((m==='distracted'&&t-st.last>1.2||m==='manic'&&t-st.last>.5)&&!st.talk&&!st.act&&st.sleep<.2){if(t>SC.poiT){SC.poiT=t+(m==='manic'?R1(.6,1.5):R1(1.2,4));SC.fly=m!=='manic'&&Math.random()<.35;SC.poi=any([[0,.95],[-.95,.9],[.95,-.7],[-1,-.2],[1,.3],[.1,-.95],[0,0]])}L=SC.fly?[Math.sin(t*1.9)*.7+Math.sin(t*3.7)*.2,Math.cos(t*2.3)*.5+.2]:m==='manic'?SC.poi.map(x=>x*.65):SC.poi;st.you=0}
  if(L){SC.keep=[st.mx,st.my,st.last];st.mx=L[0];st.my=L[1]+(SC.look==='hand'?0:shift());st.last=SC.g?t+dt:Math.max(st.last,t-5)}}
function enter(dt){if(IN.n==='?'){IN.n=IN.k=seen?any(['scan','apart','peel','far']):'scan';IN.s=Math.random()<.5?-1:1;IN.t=0;if(IN.n==='apart'){st.spin=.22;U.slice.value=1;U.spn.value=.19}if(IN.n==='far'){SC.p.s=.1;root.scale.multiplyScalar(.1)}}
  IN.t+=dt;const p=Math.min(1,IN.t/IN.d),o=(1-p)**3,n=IN.n;if(p>=1||st.act||SC.g){IN.n='';return}
  if(n!=='far')root.position.z-=1.5*o;root.rotation.y+=IN.s*(n==='apart'?.6:1.15)*o;root.rotation.x-=.22*o;
  if(n==='scan'){U.holo.value=-1.4+2.75*ss(.2,.88,p);if(U.holo.value<-.5)hole.visible=false}
  if(n==='peel'){U.peel.value=.95*ss(.86,.12,p);if(U.peel.value>.03)hole.visible=false}
  if(n!=='far')U.lid.value=Math.max(U.lid.value,ss(.84,.76,p));if(IN.t-dt<IN.d*.86&&IN.t>=IN.d*.86&&!late.length){st.gl=Math.max(st.gl,.42);fx.split=1;st.vp-=.9}}          // eyes open, and the picture locks
function after(dt){if(SC.keep){[st.mx,st.my,st.last]=SC.keep;SC.keep=null;if(SC.g)st.last=Math.max(st.last,st.clock-20)}
  if(calm)IN.n='';if(calm){if(SC.fogOff){SC.fogOff=0;breathe(0)}Object.assign(SC.p,{x:0,y:0,z:0,s:1});Object.assign(SC.v,{x:0,y:0,z:0,s:0});SC.e=SC.own=SC.pr=SC.z=SC.lid=SC.hit=0;SC.tm=1;SC.past.length=0;st.fear=st.sincere=0;root.position.x=0;U.thick.value=1;return}
  const t=st.clock,k=n=>Math.min(1,dt*n),P=SC.p,W=SC.v,m=SC.mood;
  st.fear+=(SC.fear-st.fear)*k(SC.fear>st.fear?3:16);st.sincere+=(SC.true-st.sincere)*k(SC.true>st.sincere?1.3:7);for(const n of['fear','sincere'])if(st[n]<.003)st[n]=0;
  SC.tm+=((SC.g?SC.tempo:m==='manic'?1.3:m==='quiet'?.5:1)-SC.tm)*k(SC.tempo<.2?4:2.2);T.value-=dt*(1-SC.tm);
  if(!SC.free)for(const n in P){W[n]+=((SC.to[n]-P[n])*SC.K-W[n]*2*Math.sqrt(SC.K)*(n==='s'?.8:.92))*dt;P[n]+=W[n]*dt}else for(const n in W)W[n]=0;
  SC.hit*=Math.exp(-dt*4);if(SC.wall)for(const[n,w]of[['x',side()],['y',Math.max(.15,half(P.z)-1.28)]])if(Math.abs(P[n])>w){const s=Math.sign(P[n]);if(Math.abs(W[n])>.25){SC.hit=Math.min(1,.45+Math.abs(W[n])*.2);SC.ax=n;if(n==='x')st.vy-=s*1.6;else st.vp+=1.4}P[n]=s*w;W[n]*=-.3}
  SC.pr+=(SC.press-SC.pr)*k(7);SC.z+=(SC.rz-SC.z)*k(5);SC.lid+=(SC.shut-SC.lid)*k(9);const f=st.fear,b=!SC.g&&m==='manic'&&st.mus<.1?.045*Math.abs(Math.sin(t*4.6)):0,q=SC.hit*.13;
  root.position.x=P.x;root.position.y+=P.y+b;root.position.z+=P.z;root.scale.multiplyScalar(P.s);root.scale.x*=SC.ax==='x'?1-q:1+q*.5;root.scale.y*=SC.ax==='x'?1+q*.5:1-q;root.scale.z*=1-.22*SC.pr;root.scale.x*=1+.035*SC.pr;
  root.rotation.z+=SC.z+f*.006*Math.sin(t*16.3);root.rotation.x+=f*.004*Math.sin(t*12.1);U.thick.value=1+Math.max(0,1-P.s)*1.9;
  st.react*=1-Math.max(f,st.sincere);if(f>.25)st.blink=Math.max(st.blink,.25);U.lid.value=Math.max(U.lid.value*(1-.8*f),SC.lid);if(SC.jaw!==null&&!st.talk)U.jaw.value=SC.jaw;if(SC.solo){SC.voice=U.jaw.value;U.jaw.value=-.04}U.smile.value=Math.max(U.smile.value,.6*SC.smile);
  if(+fog.style.opacity>0){const s=innerHeight/.4618,z=cam.position.z-P.z-.8;if(SC.pr>.3&&SC.press)fog.style.transform=`translate(${innerWidth/2+P.x*s/z}px,${innerHeight*(.5-shift()/2)-(P.y-.62)*s/z}px)`;if(SC.fogOff&&t>SC.fogOff){SC.fogOff=0;breathe(0,1)}}
  if(IN.n)enter(dt);
  SC.e+=(SC.eTo-SC.e)*k(2.6);if(SC.e<.004&&!SC.eTo)SC.e=0;SC.own+=(SC.ownTo-SC.own)*k(4);
  if(SC.eTo||SC.e){const H=SC.past;H.push([t,root.rotation.x,root.rotation.y,root.rotation.z,st.ex,st.ey,SC.solo?-.04:U.jaw.value,U.lid.value,P.y+b]);while(H.length>2&&H[1][0]<t-.55)H.shift()}}
function ghost(){if(!SC.e||!SC.past.length)return;const H=SC.past[0],e=SC.e*SC.e*(3-2*SC.e),o=SC.own,mix=(a,b)=>a+(b-a)*o,P=root.position.clone(),R=root.rotation.clone(),S=root.scale.clone(),t0=T.value,j0=U.jaw.value,l0=U.lid.value,s0=U.smile.value,h0=U.thick.value,tl=tall();
  root.position.set(P.x+e*(tl?.5:1.42),H[8]+(tl?e*1.12:0),P.z-.55*e-.02);root.scale.copy(S).multiplyScalar((tl?.62:.8)*(.6+.4*e));root.rotation.set(mix(H[1],.02),mix(H[2],tl?-.08:-.2),mix(H[3],.05));T.value=t0+7*e;U.jaw.value=SC.solo?SC.voice:H[6];U.lid.value=mix(H[7],Math.min(l0,.12));U.smile.value=Math.max(s0,o*.6);U.thick.value=1.35;
  eyes.forEach(x=>x.b.rotation.set(mix(H[5],0),mix(H[4],tl?.02:.06),0,'YXZ'));aim(root);ren.render(scene,cam);
  root.position.copy(P);root.rotation.copy(R);root.scale.copy(S);T.value=t0;U.jaw.value=j0;U.lid.value=l0;U.smile.value=s0;U.thick.value=h0;eyes.forEach(x=>x.b.rotation.set(st.ey,st.ex,0,'YXZ'));aim(root)}
{const s0=step,d0=draw;step=dt=>{before(dt);if(!SC.solo)SC.voice=null;else if(SC.voice!=null)U.jaw.value=SC.voice;s0(dt);after(dt)};draw=()=>{d0();ghost()}}
addEventListener('pointerdown',cut,true);addEventListener('resize',cut);document.addEventListener('visibilitychange',()=>{if(document.hidden)cut()});addEventListener('pointermove',e=>{if(e.pointerType==='mouse')SC.mouse=st.clock});
SC.play=play;SC.stop=cut;SC.choose=choose}
// Asking for a shader's uniforms stops everything until it is built, one after the other. So all are started together with that question held back, and asked once they are done.
const late=[];const learn=x=>{const p=x.p,u=p.getUniforms(),n=new u.constructor(ren.getContext(),p.program);u.seq=n.seq;u.map=n.map;for(const m of x.m){const q=ren.properties.get(m);q.uniformsList=u.constructor.seqWithValue(u.seq,q.uniforms)}};
let KP=null,spare=false;function begin(L){const gl=ren.getContext(),f=gl.getProgramParameter;if(!ren.properties||!ren.info.programs)return;KP=gl.getExtension('KHR_parallel_shader_compile');
  try{gl.getProgramParameter=function(p,n){return n===35718?0:f.call(gl,p,n)};(L||[[bg,bc,1],[scene,cam,1],[dust,cam,1],[BL.blur,bc,1],[BL.add,bc,1],[post,bc,0]]).forEach(([s,c,now])=>{ren.compile(s,c);s.traverse(o=>{const m=o.material;if(!m)return;const p=ren.properties.get(m).currentProgram;let x=late.find(x=>x.p===p);if(!x)late.push(x={p,m:[],now});if(!x.m.includes(m))x.m.push(m)})})}finally{delete gl.getProgramParameter}gl.flush()}
const done=x=>!KP||ren.getContext().getProgramParameter(x.p.program,37297),settle=all=>{for(let i=late.length;i--;)if(all||done(late[i]))learn(late.splice(i,1)[0])};
function warm(){if(lost)return;if(late.some(x=>x.now&&!done(x))){setTimeout(warm,12);return}for(let i=late.length;i--;)if(late[i].now)learn(late.splice(i,1)[0]);ready=true}
{const d0=draw;draw=()=>{if(late.length)settle(!KP||!!st.act||st.gl>0||Object.values(fx).some(v=>v>0));d0()}}
function frame(now){if(lost||!up&&!ready){was=now;requestAnimationFrame(frame);return}          // nothing is said before he can be seen
const ms=now-was;pace(ms);const dt=Math.min(.6,ms/1000||.016),n=Math.ceil(dt/.04);was=now;for(let i=0;i<n;i++)step(dt/n);draw();if(!up){up=true;shown(true)}else if(!spare&&!calm&&st.clock>4&&!late.length&&!st.act){spare=true;gyro=gyro||gyros();ribbon();begin([[gyro.s,cam,0],[NW.ring,cam,0]])}requestAnimationFrame(frame)}
begin();size();requestAnimationFrame(frame);
}
