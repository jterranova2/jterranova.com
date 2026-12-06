var mi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yf=0,Su=1,Zf=2;var Ao=1,$f=2,pa=3,Gi=0,Gn=1,Mn=2,dr=0,ma=1,Ro=2,bu=3,wu=4,Kf=5;var fr=100,Jf=101,jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,Eu=204,Tu=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,Dl=0,Ll=1,Nl=2,jr=3,Ul=4,Fl=5,Ol=6,Bl=7,Au=0,pp=1,mp=2,Vi=0,Ru=1,Cu=2,Pu=3,Iu=4,Du=5,Lu=6,Nu=7;var Uu=300,pr=301,ga=302,pc=303,mc=304,zl=1e3,zi=1001,kl=1002,tn=1003,gp=1004;var Co=1005;var yn=1006,gc=1007;var Vn=1008;var ai=1009,Fu=1010,Ou=1011,_a=1012,_c=1013,Pi=1014,oi=1015,Ii=1016,xc=1017,vc=1018,mr=1020,Bu=35902,zu=35899,ku=1021,Hu=1022,Di=1023,hs=1026,fs=1027,Po=1028,yc=1029,qs=1030,Mc=1031;var Sc=1033,Io=33776,Do=33777,Lo=33778,No=33779,bc=35840,wc=35841,Ec=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,Uo=37490,Dc=37491,Lc=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,kc=37815,Hc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,$c=36495,Kc=36283,Jc=36284,Fo=36285,jc=36286;var Ja=2300,Hl=2301,Pl=2302,uu=2303,du=2400,fu=2401,pu=2402;var _p=3200;var Gu=0,xp=1,an="",In="srgb",ja="srgb-linear",Qa="linear",Ae="srgb";var ki=7680,Oo=7681;var Bo=517;var vp=519,yp=512,Mp=513,Sp=514,Vu=515,bp=516,wp=517,Wu=518,Xu=519,qu=35044;var Yu="300 es",pi=2e3,to=2001;function Vg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=Qr("canvas");return n.style.display="block",n}var lf={},ta=null;function eo(...n){let t="THREE."+n.shift();ta?ta("log",t,...n):console.log(t,...n)}function Tp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Tp(n);let t="THREE."+n.shift();if(ta)ta("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=Tp(n);let t="THREE."+n.shift();if(ta)ta("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function qa(...n){let t=n.join(" ");t in lf||(lf[t]=!0,qt(...n))}function Ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Rp={[Dl]:Dl,[Nl]:Ol,[Ul]:Ul,[jr]:Fl,[Ll]:Ll,[Ol]:Nl,[Bl]:Bl,[Fl]:jr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Ya=Math.PI/180,ea=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Zu(n,t){return(n%t+t)%t}function Xg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qg(n,t,e){return n!==t?(e-n)/(t-n):0}function Za(n,t,e){return(1-e)*n+e*t}function Yg(n,t,e,i){return Za(n,t,1-Math.exp(-e*i))}function Zg(n,t=1){return t-Math.abs(Zu(n,t*2)-t)}function $g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jg(n,t){return n+Math.random()*(t-n)}function Qg(n){return n*(.5-Math.random())}function t0(n){n!==void 0&&(cf=n);let t=cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e0(n){return n*Ya}function n0(n){return n*ea}function i0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function s0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $u(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function r0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*u,o*h,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ku(n,t){if(t.constructor===Float32Array)return n;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ju(n,t){if(t.constructor===Float32Array)return n;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var zo={DEG2RAD:Ya,RAD2DEG:ea,generateUUID:ps,clamp:Qt,euclideanModulo:Zu,mapLinear:Xg,inverseLerp:qg,lerp:Za,damp:Yg,pingpong:Zg,smoothstep:$g,smootherstep:Kg,randInt:Jg,randFloat:jg,randFloatSpread:Qg,seededRandom:t0,degToRad:e0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:$u,setQuaternionFromProperEuler:r0,normalize:Ju,denormalize:Ku},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*_;m<0&&(d=-d,u=-u,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),b=Math.sin(S);g=Math.sin(g*S)/b,o=Math.sin(o*S)/b,l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new C,hf=new ti,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],_=s[0],m=s[3],g=s[6],S=s[1],b=s[4],y=s[7],w=s[2],T=s[5],x=s[8];return r[0]=a*_+o*S+l*w,r[3]=a*m+o*b+l*T,r[6]=a*g+o*y+l*x,r[1]=c*_+h*S+f*w,r[4]=c*m+h*b+f*T,r[7]=c*g+h*y+f*x,r[2]=d*_+u*S+p*w,r[5]=d*m+u*b+p*T,r[8]=d*g+u*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new te,uf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let n={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ja]:{primaries:t,whitePoint:i,transfer:Qa,toXYZ:uf,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:uf,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var de=a0();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ir===void 0&&(Ir=Qr("canvas")),Ir.width=t.width,Ir.height=t.height;let s=Ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vh(s[a].image)):r.push(Vh(s[a]))}else r=Vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var l0=0,Wh=new C,Dn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=yn,a=Vn,o=Di,l=ai,c=n.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ps(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zl:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zl:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Uu;Dn.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(u+1)/2,w=(g+1)/2,T=(h+d)/4,x=(f+_)/4,E=(p+m)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=x/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=E/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},no=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,d,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,_,m)}set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,i){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ds.crossVectors(i,jn),Ds.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ds.crossVectors(i,jn)),Ds.normalize(),nl.crossVectors(jn,Ds),s[0]=Ds.x,s[4]=nl.x,s[8]=jn.x,s[1]=Ds.y,s[5]=nl.y,s[9]=jn.y,s[2]=Ds.z,s[6]=nl.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],_=i[6],m=i[10],g=i[14],S=i[3],b=i[7],y=i[11],w=i[15],T=s[0],x=s[4],E=s[8],N=s[12],R=s[1],L=s[5],q=s[9],K=s[13],D=s[2],F=s[6],W=s[10],B=s[14],nt=s[3],O=s[7],J=s[11],X=s[15];return r[0]=a*T+o*R+l*D+c*nt,r[4]=a*x+o*L+l*F+c*O,r[8]=a*E+o*q+l*W+c*J,r[12]=a*N+o*K+l*B+c*X,r[1]=h*T+f*R+d*D+u*nt,r[5]=h*x+f*L+d*F+u*O,r[9]=h*E+f*q+d*W+u*J,r[13]=h*N+f*K+d*B+u*X,r[2]=p*T+_*R+m*D+g*nt,r[6]=p*x+_*L+m*F+g*O,r[10]=p*E+_*q+m*W+g*J,r[14]=p*N+_*K+m*B+g*X,r[3]=S*T+b*R+y*D+w*nt,r[7]=S*x+b*L+y*F+w*O,r[11]=S*E+b*q+y*W+w*J,r[15]=S*N+b*K+y*B+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],S=l*u-c*d,b=o*u-c*f,y=o*d-l*f,w=a*u-c*h,T=a*d-l*h,x=a*f-o*h;return e*(_*S-m*b+g*y)-i*(p*S-m*w+g*T)+s*(p*b-_*w+g*x)-r*(p*y-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],S=e*o-i*a,b=e*l-s*a,y=e*c-r*a,w=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=h*_-f*p,N=h*m-d*p,R=h*g-u*p,L=f*m-d*_,q=f*g-u*_,K=d*g-u*m,D=S*K-b*q+y*L+w*R-T*N+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(o*K-l*q+c*L)*F,t[1]=(s*q-i*K-r*L)*F,t[2]=(_*x-m*T+g*w)*F,t[3]=(d*T-f*x-u*w)*F,t[4]=(l*R-a*K-c*N)*F,t[5]=(e*K-s*R+r*N)*F,t[6]=(m*y-p*x-g*b)*F,t[7]=(h*x-d*y+u*b)*F,t[8]=(a*q-o*R+c*E)*F,t[9]=(i*R-e*q-r*E)*F,t[10]=(p*T-_*y+g*S)*F,t[11]=(f*y-h*T-u*S)*F,t[12]=(o*N-a*L-l*E)*F,t[13]=(e*L-i*N+s*E)*F,t[14]=(_*b-p*w-m*S)*F,t[15]=(h*w-f*b+d*S)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,_=a*h,m=a*f,g=o*f,S=l*c,b=l*h,y=l*f,w=i.x,T=i.y,x=i.z;return s[0]=(1-(_+g))*w,s[1]=(u+y)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(u-y)*T,s[5]=(1-(d+g))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(p+b)*x,s[9]=(m-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,f=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===to)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===pi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===to)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new C,bi=new Re,c0=new C(0,0,0),h0=new C(1,1,1),Ds=new C,nl=new C,jn=new C,ff=new Re,pf=new ti,Bs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bs.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,mf=new C,Lr=new ti,is=new Re,il=new C,Ba=new C,d0=new C,f0=new ti,gf=new C(1,0,0),_f=new C(0,1,0),xf=new C(0,0,1),vf={type:"added"},p0={type:"removed"},Nr={type:"childadded",child:null},Xh={type:"childremoved",child:null},Zn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new Bs,i=new ti,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new te}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ba,il,this.up):is.lookAt(il,Ba,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(is),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zn.DEFAULT_UP=new C(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},sl={h:0,s:0,l:0};function qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Zu(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qh(a,r,t+1/3),this.g=qh(a,r,t),this.b=qh(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let i=Cp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return de.workingToColorSpace(Pn.copy(this),t),Math.round(Qt(Pn.r*255,0,255))*65536+Math.round(Qt(Pn.g*255,0,255))*256+Math.round(Qt(Pn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Pn.copy(this),e);let i=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=In){de.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,i=Pn.g,s=Pn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(sl);let i=Za(Ls.h,sl.h,e),s=Za(Ls.s,sl.s,e),r=Za(Ls.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ue;ue.NAMES=Cp;var io=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bs,this.environmentIntensity=1,this.environmentRotation=new Bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new C,ss=new C,Yh=new C,rs=new C,Ur=new C,Fr=new C,yf=new C,Zh=new C,$h=new C,Kh=new C,Jh=new fe,jh=new fe,Qh=new fe,ls=class n{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),ss.subVectors(i,e),Yh.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(ss),l=wi.dot(Yh),c=ss.dot(ss),h=ss.dot(Yh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Jh.setScalar(0),jh.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector(jh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),ss.subVectors(t,e),wi.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,i),Fr.subVectors(r,i),Zh.subVectors(t,i);let l=Ur.dot(Zh),c=Fr.dot(Zh);if(l<=0&&c<=0)return e.copy(i);$h.subVectors(t,s);let h=Ur.dot($h),f=Fr.dot($h);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ur,a);Kh.subVectors(t,r);let u=Ur.dot(Kh),p=Fr.dot(Kh);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Fr,o);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return yf.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(yf,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(i).addScaledVector(Ur,a).addScaledVector(Fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(za),al.subVectors(this.max,za),Or.subVectors(t.a,za),Br.subVectors(t.b,za),zr.subVectors(t.c,za),Ns.subVectors(Br,Or),Us.subVectors(zr,Br),ir.subVectors(Or,zr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ir.z,ir.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ir.z,0,-ir.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ir.y,ir.x,0];return!tu(e,Or,Br,zr,al)||(e=[1,0,0,0,1,0,0,0,1],!tu(e,Or,Br,zr,al))?!1:(ol.crossVectors(Ns,Us),e=[ol.x,ol.y,ol.z],tu(e,Or,Br,zr,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new C,new C,new C,new C,new C,new C,new C,new C],Ei=new C,rl=new ni,Or=new C,Br=new C,zr=new C,Ns=new C,Us=new C,ir=new C,za=new C,al=new C,ol=new C,sr=new C;function tu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){sr.fromArray(n,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=i.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new C,ll=new pt,g0=0,ye=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ku(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ju(t,this.array)}};var so=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},_0=new ni,ka=new C,eu=new C,Ai=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(eu)),this.expandByPoint(ka.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},x0=0,fi=new Re,nu=new Zn,kr=new C,Qn=new ni,Ha=new ni,fn=new C,We=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vg(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Qn.min,Ha.min),Qn.expandByPoint(fn),fn.addVectors(Qn.max,Ha.max),Qn.expandByPoint(fn)):(Qn.expandByPoint(Ha.min),Qn.expandByPoint(Ha.max))}Qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(t,c),fn.add(kr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,l[N]=new C;let h=new C,f=new C,d=new C,u=new pt,p=new pt,_=new pt,m=new C,g=new C;function S(N,R,L){c[N]=c[R]=c[L]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),u.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let q=1/(p.x*_.y-_.x*p.y);isFinite(q)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(q),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(q),o[N].add(m),o[R].add(m),o[L].add(m),l[N].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,R=b.length;N<R;++N){let L=b[N],q=L.start,K=L.count;for(let D=q,F=q+K;D<F;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new C,w=new C,T=new C,x=new C;function E(N){T.fromBufferAttribute(s,N),x.copy(T);let R=o[N];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(x,R);let q=w.dot(l[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,q)}for(let N=0,R=i.count;N<R;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new ye(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ao=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ps()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var kn=new C,ii=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ku(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ju(t,this.data.array)}},iu=new C,v0=new C,y0=new te,vn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=iu.subVectors(i,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||y0.getNormalMatrix(t),s=this.coplanarPoint(iu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},M0=0,us=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=ma,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Tu,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ra=class extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,Ga=new C,Gr=new C,Vr=new C,Wr=new pt,Va=new pt,Pp=new Re,cl=new C,Wa=new C,hl=new C,Sf=new pt,su=new pt,bf=new pt,oo=class extends Zn{constructor(t=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ao(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new ii(i,3,0,!1)),Hr.setAttribute("uv",new ii(i,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ul(cl.set(-.5,-.5,0),Vr,a,Gr,s,r),ul(Wa.set(.5,-.5,0),Vr,a,Gr,s,r),ul(hl.set(.5,.5,0),Vr,a,Gr,s,r),Sf.set(0,0),su.set(1,0),bf.set(1,1);let o=t.ray.intersectTriangle(cl,Wa,hl,!1,Ga);if(o===null&&(ul(Wa.set(-.5,.5,0),Vr,a,Gr,s,r),su.set(0,1),o=t.ray.intersectTriangle(cl,hl,Wa,!1,Ga),o===null))return;let l=t.ray.origin.distanceTo(Ga);l<t.near||l>t.far||e.push({distance:l,point:Ga.clone(),uv:ls.getInterpolation(Ga,cl,Wa,hl,Sf,su,bf,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ul(n,t,e,i,s,r){Wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Va.x=r*Wr.x-s*Wr.y,Va.y=s*Wr.x+r*Wr.y):Va.copy(Wr),n.copy(t),n.x+=Va.x,n.y+=Va.y,n.applyMatrix4(Pp)}var os=new C,ru=new C,dl=new C,fl=new C,zs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ru.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),fl.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dl),o=fl.dot(this.direction),l=-fl.dot(dl),c=fl.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ru).addScaledVector(dl,d),u}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=i.x-a.x,S=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),x,E,N,R,L,q,K,D,F,W,B,nt;if(y>=w&&y>=T?(N=l,q=f,F=p,nt=g,l>=0?(x=c,E=h,R=d,L=u,K=_,D=m,W=S,B=b):(x=h,E=c,R=u,L=d,K=m,D=_,W=b,B=S)):w>=T?(N=c,q=d,F=_,nt=S,c>=0?(x=h,E=l,R=u,L=f,K=m,D=p,W=b,B=g):(x=l,E=h,R=f,L=u,K=p,D=m,W=g,B=b)):(N=h,q=u,F=m,nt=b,h>=0?(x=l,E=c,R=f,L=d,K=p,D=_,W=g,B=S):(x=c,E=l,R=d,L=f,K=_,D=p,W=S,B=g)),N===0)return null;let O=x/N,J=E/N,X=1/N,ht=R-O*q,It=L-J*q,Y=K-O*F,ot=D-J*F,Ct=W-O*nt,kt=B-J*nt,Tt=Ct*ot-kt*Y,jt=ht*kt-It*Ct,Ne=Y*It-ot*ht;if(s){if(Tt<0||jt<0||Ne<0)return null}else if((Tt<0||jt<0||Ne<0)&&(Tt>0||jt>0||Ne>0))return null;let Vt=Tt+jt+Ne;if(Vt===0)return null;let me=X*(Tt*q+jt*F+Ne*nt);return(Vt>0?me<0:me>0)?null:this.at(me/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ks=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new Re,rr=new zs,pl=new Ai,Ef=new C,ml=new C,gl=new C,_l=new C,au=new C,xl=new C,Tf=new C,vl=new C,Xe=class extends Zn{constructor(t=new We,e=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(au.fromBufferAttribute(f,t),a?xl.addScaledVector(au,h):xl.addScaledVector(au.sub(e),h))}e.add(xl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(pl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(pl,Ef)===null||rr.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(wf.copy(r).invert(),rr.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=S,w=b;y<w;y+=3){let T=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);s=yl(this,g,t,i,c,h,f,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let S=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=yl(this,a,t,i,c,h,f,S,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=S,w=b;y<w;y+=3){let T=y,x=y+1,E=y+2;s=yl(this,g,t,i,c,h,f,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let S=m,b=m+1,y=m+2;s=yl(this,a,t,i,c,h,f,S,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(n,t,e,i,s,r,a,o){let l;if(t.side===Gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;vl.copy(o),vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:n}}function yl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ml),n.getVertexPosition(l,gl),n.getVertexPosition(c,_l);let h=S0(n,t,e,i,ml,gl,_l,Tf);if(h){let f=new C;ls.getBarycoord(Tf,ml,gl,_l,f),s&&(h.uv=ls.getInterpolatedAttribute(s,o,l,c,f,new pt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,l,c,f,new pt)),a&&(h.normal=ls.getInterpolatedAttribute(a,o,l,c,f,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};ls.getNormal(ml,gl,_l,d.normal),h.face=d,h.barycoord=f}return h}var aa=class extends Dn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=tn,h=tn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ar=new Ai,b0=new pt(.5,.5),Ml=new C,or=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],S=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,u-h,g-p,w-S).normalize(),s[1].setComponents(c+a,u+h,g+p,w+S).normalize(),s[2].setComponents(c+o,u+f,g+_,w+b).normalize(),s[3].setComponents(c-o,u-f,g-_,w-b).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,g-m,w-y).normalize();else if(s[4].setComponents(c-l,u-d,g-m,w-y).normalize(),e===pi)s[5].setComponents(c+l,u+d,g+m,w+y).normalize();else if(e===to)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=b0.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Re,Xl=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new or),i[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ql=class extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rf=new Re,mu=new zs,Sl=new Ai,bl=new C,Ri=class extends Zn{constructor(t=new We,e=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;Rf.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,_=u;p<_;p++){let m=c.getX(p);bl.fromBufferAttribute(f,m),Cf(bl,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,_=u;p<_;p++)bl.fromBufferAttribute(f,p),Cf(bl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cf(n,t,e,i,s,r,a){let o=mu.distanceSqToPoint(n);if(o<e){let l=new C;mu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var lo=class extends Dn{constructor(t=[],e=pr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lr=class extends Dn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends Dn{constructor(t,e,i=Pi,s,r,a,o=tn,l=tn,c,h=hs,f=1){if(h!==hs&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends ds{constructor(t,e=Pi,i=pr,s,r,a=tn,o=tn,l,c=hs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oa=class n extends We{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(f,2));function p(_,m,g,S,b,y,w,T,x,E,N){let R=y/x,L=w/E,q=y/2,K=w/2,D=T/2,F=x+1,W=E+1,B=0,nt=0,O=new C;for(let J=0;J<W;J++){let X=J*L-K;for(let ht=0;ht<F;ht++){let It=ht*R-q;O[_]=It*S,O[m]=X*b,O[g]=D,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[g]=T>0?1:-1,h.push(O.x,O.y,O.z),f.push(ht/x),f.push(1-J/E),B+=1}}for(let J=0;J<E;J++)for(let X=0;X<x;X++){let ht=d+X+F*J,It=d+X+F*(J+1),Y=d+(X+1)+F*(J+1),ot=d+(X+1)+F*J;l.push(ht,It,ot),l.push(It,Y,ot),nt+=6}o.addGroup(u,nt,N),u+=nt,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,s=[],r=[],a=[],o=new C,l=new Re;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Qt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},la=class extends si{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends la{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Pf=new C,If=new C,ou=new ju,lu=new ju,cu=new ju,Zl=class extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),c=If);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ou.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,m),lu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,m),cu.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),lu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),cu.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(ou.calc(l),lu.calc(l),cu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Df(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function w0(n,t){let e=1-n;return e*e*t}function E0(n,t){return 2*(1-n)*n*t}function T0(n,t){return n*n*t}function $a(n,t,e,i){return w0(n,t)+E0(n,e)+T0(n,i)}function A0(n,t){let e=1-n;return e*e*e*t}function R0(n,t){let e=1-n;return 3*e*e*n*t}function C0(n,t){return 3*(1-n)*n*n*t}function P0(n,t){return n*n*n*t}function Ka(n,t,e,i,s){return A0(n,t)+R0(n,e)+C0(n,i)+P0(n,s)}var uo=class extends si{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends si{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y),Ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends si{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends si{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends si{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends si{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y),$a(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Df(o,l.x,c.x,h.x,f.x),Df(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Zl,CubicBezierCurve:uo,CubicBezierCurve3:$l,EllipseCurve:la,LineCurve:fo,LineCurve3:Kl,QuadraticBezierCurve:po,QuadraticBezierCurve3:Jl,SplineCurve:mo}),jl=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Lf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new po(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new uo(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new mo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new la(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ca=class extends go{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function I0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ip(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=F0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=n[d],p=n[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return _o(r,a,e,o,l,c,0),a}function Ip(n,t,e,i,s){let r;if(s===Y0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Nf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Nf(a/i|0,n[a],n[a+1],r);return r&&ha(r,r.next)&&(vo(r),r=r.next),r}function cr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ha(e,e.next)||Ze(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _o(n,t,e,i,s,r,a){if(!n)return;!a&&r&&H0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?L0(n,i,s,r):D0(n)){t.push(l.i,n.i,c.i),vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=N0(cr(n),t),_o(n,t,e,i,s,r,2)):a===2&&U0(n,t,e,i,s,r):_o(cr(n),t,e,i,s,r,1);break}}}function D0(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Xa(s,o,r,l,a,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),_=Math.max(o,l,c),m=Math.max(h,f,d),g=gu(u,p,t,e,i),S=gu(_,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=g&&y&&y.z<=S;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Xa(o,h,l,f,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Xa(o,h,l,f,c,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Xa(o,h,l,f,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Xa(o,h,l,f,c,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function N0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ha(i,s)&&Lp(i,e,e.next,s)&&xo(i,s)&&xo(s,i)&&(t.push(i.i,e.i,s.i),vo(e),vo(e.next),e=n=s),e=e.next}while(e!==n);return cr(e)}function U0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W0(a,o)){let l=Np(a,o);a=cr(a,a.next),l=cr(l,l.next),_o(a,t,e,i,s,r,0),_o(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function F0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Ip(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(V0(c))}s.sort(O0);for(let r=0;r<s.length;r++)e=B0(s[r],e);return e}function O0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function B0(n,t){let e=z0(n,t);if(!e)return t;let i=Np(e,n);return cr(i,i.next),cr(e,e.next)}function z0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ha(n,e))return e;do{if(ha(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Dp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);xo(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&k0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function k0(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function H0(n,t,e,i){let s=n;do s.z===0&&(s.z=gu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G0(s)}function G0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function gu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function V0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Xa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Dp(n,t,e,i,s,r,a,o)}function W0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!X0(n,t)&&(xo(n,t)&&xo(t,n)&&q0(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||ha(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ha(n,t){return n.x===t.x&&n.y===t.y}function Lp(n,t,e,i){let s=El(Ze(n,t,e)),r=El(Ze(n,t,i)),a=El(Ze(e,i,n)),o=El(Ze(e,i,t));return!!(s!==r&&a!==o||s===0&&wl(n,e,t)||r===0&&wl(n,i,t)||a===0&&wl(e,n,i)||o===0&&wl(e,t,i))}function wl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function El(n){return n>0?1:n<0?-1:0}function X0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xo(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function q0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Np(n,t){let e=_u(n.i,n.x,n.y),i=_u(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Nf(n,t,e,i){let s=_u(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var xu=class{static triangulate(t,e,i=2){return I0(t,e,i)}},Os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Uf(t),Ff(i,t);let a=t.length;e.forEach(Uf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ff(i,e[l]);let o=xu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ff(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hs=class n extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let b=0;b<c;b++){let y=b*f-r;p.push(y,-S,0),_.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let b=S+c*g,y=S+c*(g+1),w=S+1+c*(g+1),T=S+1+c*g;u.push(b,y,T),u.push(y,w,T)}this.setIndex(u),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yo=class n extends We{constructor(t=new ca([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Os.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let S=p[m];Os.isClockWise(S)===!0&&(p[m]=S.reverse())}let _=Os.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let S=p[m];u=u.concat(S)}for(let m=0,g=u.length;m<g;m++){let S=u[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,g=_.length;m<g;m++){let S=_[m],b=S[0]+f,y=S[1]+f,w=S[2]+f;i.push(b,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Z0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Mo=class extends We{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new C,r=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],d=f.start,u=f.count;for(let p=d,_=d+u;p<_;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),S=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,S),Of(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Of(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Me(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Of(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Bf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function Bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var ko={clone:gr,merge:Ln},K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ql=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tc=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends Gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=t,o=2*e-i;break;case pu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:a=t,l=2*i-e;break;case pu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-u)*m+(1.5+u)*_+.5*p,y=u*m-u*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+S*a[c+w]+b*a[l+w]+y*a[f+w];return r}},ic=class extends Gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},sc=class extends Gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends Gs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=u*d+p*2,S=f[g],b=f[g+1],y=t*d+p*2,w=h[y],T=h[y+1],x=Q0(i,e,S,w,s);r[p]=Up(x,_,b,T,m)}return r}};function Up(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function j0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Q0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Up(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=j0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Tl(t.settings)&&(i.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Tl(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Tl(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function kf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Hl;var Vs=class extends ri{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ja;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};ac.prototype.ValueTypeName="color";var oc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="number";var lc=class extends Gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},So=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends ri{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ja;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="vector";var Il={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Hf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Hf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new hc,ua=class{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,uc=class extends ua{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Il.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=qr.get(a);f===void 0&&(f=[],qr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Qr("img");function l(){h(),e&&e(this);let f=qr.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}qr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Il.remove(`image:${t}`);let d=qr.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(f)}qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Il.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var bo=class extends ua{constructor(t){super(t)}load(t,e,i,s){let r=new Dn,a=new uc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Al=new C,Rl=new ti,Bi=new C,wo=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,Rl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Al,Rl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new C,Gf=new pt,Vf=new pt,Hn=class extends wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Vf),e.subVectors(Vf,Gf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dc=class extends wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hr=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Yr=-90,Zr=1,da=class extends Zn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Yr,Zr,t,e);s.layers=this.layers,this.add(s);let r=new Hn(Yr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new Hn(Yr,Zr,t,e);a.layers=this.layers,this.add(a);let o=new Hn(Yr,Zr,t,e);o.layers=this.layers,this.add(o);let l=new Hn(Yr,Zr,t,e);l.layers=this.layers,this.add(l);let c=new Hn(Yr,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var td="\\[\\]\\.:\\/",t_=new RegExp("["+td+"]","g"),ed="[^"+td+"]",e_="[^"+td.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",ed),i_=/(WCOD+)?/.source.replace("WCOD",e_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),a_=new RegExp("^"+n_+i_+s_+r_+"$"),o_=["material","materials","bones","map"],vu=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(t){let e=a_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=vu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cb=new Float32Array(1);var Xs=class extends ao{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Wf=new Re,ur=class{constructor(t,e,i=0,s=1/0){this.ray=new zs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,i=[]){return yu(t,this,i,e),i.sort(Xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yu(t[s],this,i,e);return i.sort(Xf),i}};function Xf(n,t){return n.distance-t.distance}function yu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)yu(r[a],t,e,!0)}}var fa=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var qf=new C,Cl=new C,$r=new C,Kr=new C,hu=new C,l_=new C,c_=new C,Eo=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qf.subVectors(t,this.start),Cl.subVectors(this.end,this.start);let i=Cl.dot(Cl);if(i===0)return 0;let r=Cl.dot(qf)/i;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=l_,i=c_){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;$r.subVectors(c,o),Kr.subVectors(h,l),hu.subVectors(o,l);let f=$r.dot($r),d=Kr.dot(Kr),u=Kr.dot(hu);if(f<=s&&d<=s)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(f<=s)r=0,a=u/d,a=Qt(a,0,1);else{let p=$r.dot(hu);if(d<=s)a=0,r=Qt(-p/f,0,1);else{let _=$r.dot(Kr),m=f*d-_*_;m!==0?r=Qt((_*u-p*d)/m,0,1):r=0,a=(_*r+u)/d,a<0?(a=0,r=Qt(-p/f,0,1)):a>1&&(a=1,r=Qt((_-p)/f,0,1))}}return e.copy(o).addScaledVector($r,r),i.copy(l).addScaledVector(Kr,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var To=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function nd(n,t,e,i){let s=h_(i);switch(e){case ku:return n*t;case Po:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case qs:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case Hu:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case Sc:return n*t*4/s.components*s.byteLength;case Io:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case Tc:return Math.max(n,16)*Math.max(t,8)/4;case bc:case Ec:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case Rc:case Pc:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:case Uo:case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Zc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fo:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(n){switch(n){case ai:case Fu:return{byteLength:1,components:1};case _a:case Ou:case Ii:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case Pi:case _c:case oi:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d_(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],_=f[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let _=f[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,O_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ux=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ov=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ov=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:__,alphatest_pars_fragment:x_,aomap_fragment:v_,aomap_pars_fragment:y_,batching_pars_vertex:M_,batching_vertex:S_,begin_vertex:b_,beginnormal_vertex:w_,bsdfs:E_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:I_,color_fragment:D_,color_pars_fragment:L_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:z_,emissivemap_fragment:k_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:q_,envmap_pars_vertex:Y_,envmap_physical_pars_fragment:sx,envmap_vertex:Z_,fog_vertex:$_,fog_pars_vertex:K_,fog_fragment:J_,fog_pars_fragment:j_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:xx,map_fragment:vx,map_pars_fragment:yx,map_particle_fragment:Mx,map_particle_pars_fragment:Sx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Px,normal_fragment_maps:Ix,normal_pars_fragment:Dx,normal_pars_vertex:Lx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:zx,opaque_fragment:kx,packing:Hx,premultiplied_alpha_fragment:Gx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Yx,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:$x,shadowmap_vertex:Kx,shadowmask_pars_fragment:Jx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:_v,depth_vert:xv,depth_frag:vv,distance_vert:yv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:wv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Iv,meshnormal_vert:Dv,meshnormal_frag:Lv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:zv,points_vert:kv,points_frag:Hv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv},Et={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Wn={basic:{uniforms:Ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ln([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ln([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ue(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ln([Et.points,Et.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ln([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ln([Et.common,Et.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ln([Et.sprite,Et.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Ln([Et.common,Et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Ln([Et.lights,Et.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Wn.physical={uniforms:Ln([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var th={r:0,b:0,g:0},qv=new Re,rm=new te;rm.set(-1,0,0,0,1,0,0,0,1);function Yv(n,t,e,i,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=S.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(S){let b=!1,y=u(S);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,b){let y=u(b);y&&y.isCubeTexture?(c===void 0&&(c=new Xe(new oa(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:gr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=de.getTransfer(y.colorSpace)!==Ae,(h!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xe(new Hs(2,2),new $e({name:"BackgroundMaterial",uniforms:gr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==Ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,b){S.getRGB(th,Qu(n)),e.buffers.color.setClear(th.r,th.g,th.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:p,addToRenderList:_,dispose:g}}function Zv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,q,K,D,F){let W=!1,B=f(L,D,K,q);r!==B&&(r=B,c(r.object)),W=u(L,D,K,F),W&&p(L,D,K,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(L,q,K,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,q,K,D){let F=D.wireframe===!0,W=i[q.id];W===void 0&&(W={},i[q.id]=W);let B=L.isInstancedMesh===!0?L.id:0,nt=W[B];nt===void 0&&(nt={},W[B]=nt);let O=nt[K.id];O===void 0&&(O={},nt[K.id]=O);let J=O[F];return J===void 0&&(J=d(l()),O[F]=J),J}function d(L){let q=[],K=[],D=[];for(let F=0;F<e;F++)q[F]=0,K[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:K,attributeDivisors:D,object:L,attributes:{},index:null}}function u(L,q,K,D){let F=r.attributes,W=q.attributes,B=0,nt=K.getAttributes();for(let O in nt)if(nt[O].location>=0){let X=F[O],ht=W[O];if(ht===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),X===void 0||X.attribute!==ht||ht&&X.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(L,q,K,D){let F={},W=q.attributes,B=0,nt=K.getAttributes();for(let O in nt)if(nt[O].location>=0){let X=W[O];X===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let ht={};ht.attribute=X,X&&X.data&&(ht.data=X.data),F[O]=ht,B++}r.attributes=F,r.attributesNum=B,r.index=D}function _(){let L=r.newAttributes;for(let q=0,K=L.length;q<K;q++)L[q]=0}function m(L){g(L,0)}function g(L,q){let K=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;K[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),F[L]!==q&&(n.vertexAttribDivisor(L,q),F[L]=q)}function S(){let L=r.newAttributes,q=r.enabledAttributes;for(let K=0,D=q.length;K<D;K++)q[K]!==L[K]&&(n.disableVertexAttribArray(K),q[K]=0)}function b(L,q,K,D,F,W,B){B===!0?n.vertexAttribIPointer(L,q,K,F,W):n.vertexAttribPointer(L,q,K,D,F,W)}function y(L,q,K,D){_();let F=D.attributes,W=K.getAttributes(),B=q.defaultAttributeValues;for(let nt in W){let O=W[nt];if(O.location>=0){let J=F[nt];if(J===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let X=J.normalized,ht=J.itemSize,It=t.get(J);if(It===void 0)continue;let Y=It.buffer,ot=It.type,Ct=It.bytesPerElement,kt=ot===n.INT||ot===n.UNSIGNED_INT||J.gpuType===_c;if(J.isInterleavedBufferAttribute){let Tt=J.data,jt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ne=J.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Vt=0;Vt<O.locationSize;Vt++)g(O.location+Vt,Tt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Vt=0;Vt<O.locationSize;Vt++)m(O.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Vt=0;Vt<O.locationSize;Vt++)b(O.location+Vt,ht/O.locationSize,ot,X,jt*Ct,(Ne+ht/O.locationSize*Vt)*Ct,kt)}else{if(J.isInstancedBufferAttribute){for(let Tt=0;Tt<O.locationSize;Tt++)g(O.location+Tt,J.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Tt=0;Tt<O.locationSize;Tt++)m(O.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Tt=0;Tt<O.locationSize;Tt++)b(O.location+Tt,ht/O.locationSize,ot,X,ht*Ct,ht/O.locationSize*Tt*Ct,kt)}}else if(B!==void 0){let X=B[nt];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(O.location,X);break;case 3:n.vertexAttrib3fv(O.location,X);break;case 4:n.vertexAttrib4fv(O.location,X);break;default:n.vertexAttrib1fv(O.location,X)}}}}S()}function w(){N();for(let L in i){let q=i[L];for(let K in q){let D=q[K];for(let F in D){let W=D[F];for(let B in W)h(W[B].object),delete W[B];delete D[F]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let q=i[L.id];for(let K in q){let D=q[K];for(let F in D){let W=D[F];for(let B in W)h(W[B].object),delete W[B];delete D[F]}}delete i[L.id]}function x(L){for(let q in i){let K=i[q];for(let D in K){let F=K[D];if(F[L.id]===void 0)continue;let W=F[L.id];for(let B in W)h(W[B].object),delete W[B];delete F[L.id]}}}function E(L){for(let q in i){let K=i[q],D=L.isInstancedMesh===!0?L.id:0,F=K[D];if(F!==void 0){for(let W in F){let B=F[W];for(let nt in B)h(B[nt].object),delete B[nt];delete F[W]}delete K[D],Object.keys(K).length===0&&delete i[q]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function $v(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ai&&x!==oi&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:T}}function Jv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,b=S*4,y=g.clippingState||null;l.value=y,y=h(p,d,b,u);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=u;b!==_;++b,y+=4)a.copy(f[b]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Vo=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oa(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:dr});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=yn),new da(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Op=256,jv=3,Qv=20,am=256,om=16,ty=3,ey=new C,ny=new ue,nh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new da(1,10,null),this._boxMesh=new Xe(new oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}sceneToCubeUV(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ey}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ny));let m=new da(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Op,$u(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===ga?this._setSize(t.image.length===0?Op:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bp(t,!1,!1),i=Math.log2(t)-jv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iy(),this._integrationMaterial=sy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/om);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ty)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ry());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Bp(n,t,e){return new Vo(n,{minFilter:Vn,generateMipmaps:t,type:Ii,colorSpace:ja,depthBuffer:e})}function Wo(n,t,e){return new $e({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Gn,blending:dr,depthTest:!1,depthWrite:!1})}function iy(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sy(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ry(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zp(){return Wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kp(){return Wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ay(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===pc||u===mc)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Vo(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===pc||u===mc,_=u===pr||u===ga;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new nh(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new nh(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===pc?d.mapping=pr:u===mc&&(d.mapping=ga),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function oy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qa("WebGLRenderer: "+i+" extension not supported."),s}}}function ly(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?ro:so,y=new b(Math.ceil(S/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let E=0,N=0;E<S;E+=3){let R=x[E+0],L=x[E+1],q=x[E+2];w[N++]=R,w[N++]=L,w[N++]=L,w[N++]=q,w[N++]=q,w[N++]=R}}else{g=m.version;for(let x=0,E=0;x<S;x+=3){let N=x+0,R=x+1,L=x+2;w[E++]=N,w[E++]=R,w[E++]=R,w[E++]=L,w[E++]=L,w[E++]=N}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function cy(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*a,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let m=0;m<u;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function uy(n,t,e){let i=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*f),x=new no(T,y,w,f);x.type=oi,x.needsUpdate=!0;let E=b*4;for(let R=0;R<f;R++){let L=m[R],q=g[R],K=S[R],D=y*w*4*R;for(let F=0;F<L.count;F++){let W=F*E;u===!0&&(s.fromBufferAttribute(L,F),T[D+W+0]=s.x,T[D+W+1]=s.y,T[D+W+2]=s.z,T[D+W+3]=0),p===!0&&(s.fromBufferAttribute(q,F),T[D+W+4]=s.x,T[D+W+5]=s.y,T[D+W+6]=s.z,T[D+W+7]=0),_===!0&&(s.fromBufferAttribute(K,F),T[D+W+8]=s.x,T[D+W+9]=s.y,T[D+W+10]=s.z,T[D+W+11]=K.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new pt(y,w)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fy={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function py(n,t,e,i,s,r){let a=new ei(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let f=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,f),u=new dc(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,S=null,b=[],y=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let x=0;x<b.length;x++){let E=b[x];E.setSize&&E.setSize(w,T)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,x=a.height;b.length>0&&o===null&&(o=new ei(T,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new ei(T,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(N=>N.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ds(T,x),r===!0&&(c.format=fs,c.type=mr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let N=0;N<b.length;N++){let R=b[N];R.setSize&&R.setSize(T,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Vi&&b.length===0)return!1;if(S=T,T!==null){let x=T.width,E=T.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=g,m=!0;let x=a,E=o;for(let N=0;N<b.length;N++){let R=b[N];R.enabled!==!1&&(R.render(w,E,x,T),R.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},de.getTransfer(p)===Ae&&(f.defines.SRGB_TRANSFER="");let N=fy[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(S),w.render(d,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var lm=new Dn,cm=new ds(1,1),hm=new co(1),um=new no,dm=new Wl,fm=new lo,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function va(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sh(n,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function my(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function vy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),ln(e,i)}}function yy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),ln(e,i)}}function My(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;Vp.set(i),n.uniformMatrix4fv(this.addr,!1,Vp),ln(e,i)}}function Sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function Ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function rh(n){return n.version===0&&(n.compareFunction=Xu,n.needsUpdate=!0),n}function Py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rh(cm):r=lm,e.setTexture2D(t||r,s)}function Iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dm,s)}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rh(hm):r=fm,e.setTextureCube(t||r,s)}function Ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||um,s)}function Ny(n){switch(n){case 5126:return my;case 35664:return gy;case 35665:return _y;case 35666:return xy;case 35674:return vy;case 35675:return yy;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return by;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ly}}function Uy(n,t){n.uniform1fv(this.addr,t)}function Fy(n,t){let e=va(t,this.size,2);n.uniform2fv(this.addr,e)}function Oy(n,t){let e=va(t,this.size,3);n.uniform3fv(this.addr,e)}function By(n,t){let e=va(t,this.size,4);n.uniform4fv(this.addr,e)}function zy(n,t){let e=va(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ky(n,t){let e=va(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hy(n,t){let e=va(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gy(n,t){n.uniform1iv(this.addr,t)}function Vy(n,t){n.uniform2iv(this.addr,t)}function Wy(n,t){n.uniform3iv(this.addr,t)}function Xy(n,t){n.uniform4iv(this.addr,t)}function qy(n,t){n.uniform1uiv(this.addr,t)}function Yy(n,t){n.uniform2uiv(this.addr,t)}function Zy(n,t){n.uniform3uiv(this.addr,t)}function $y(n,t){n.uniform4uiv(this.addr,t)}function Ky(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rh(cm):a=lm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Jy(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dm,r[a])}function jy(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=rh(hm):a=fm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qy(n,t,e){let i=this.cache,s=t.length,r=sh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||um,r[a])}function tM(n){switch(n){case 5126:return Uy;case 35664:return Fy;case 35665:return Oy;case 35666:return By;case 35674:return zy;case 35675:return ky;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Vy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return Yy;case 36295:return Zy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}var rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ny(e.type)}},ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tM(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},id=/(\w+)(\])?(\[|\.)?/g;function qp(n,t){n.seq.push(t),n.map[t.id]=t}function eM(n,t,e){let i=n.name,s=i.length;for(id.lastIndex=0;;){let r=id.exec(i),a=id.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qp(e,c===void 0?new rd(o,n,t):new ad(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new od(o),qp(e,f)),e=f}}}var xa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);eM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var nM=37297,iM=0;function sM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zp=new te;function rM(n){de._getMatrix(Zp,de.workingColorSpace,n);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Qa:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sM(n.getShaderSource(t),o)}else return r}function aM(n,t){let e=rM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oM={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Iu]:"ACESFilmic",[Lu]:"AgX",[Nu]:"Neutral",[Du]:"Custom"};function lM(n,t){let e=oM[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new C;function cM(){de.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function uM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Go(n){return n!==""}function Kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(n){return n.replace(fM,pM)}function pM(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var mM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(mM,gM)}function gM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _M={[Ao]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function xM(n){return _M[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vM={[ga]:"ENVMAP_MODE_REFRACTION"};function yM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MM={[Au]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function SM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":MM[n.combine]||"ENVMAP_BLENDING_NONE"}function bM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yM(e),f=SM(e),d=hM(e),u=uM(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Go).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Go).join(`
`),m.length>0&&(m+=`
`)):(_=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Vi?lM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,aM("linearToOutputTexel",e.outputColorSpace),cM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),a=ld(a),a=Kp(a,e),a=Jp(a,e),o=ld(o),o=Kp(o,e),o=Jp(o,e),a=jp(a),o=jp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,b=g+m+o,y=Yp(s,s.VERTEX_SHADER,S),w=Yp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",q=s.getShaderInfoLog(y)||"",K=s.getShaderInfoLog(w)||"",D=L.trim(),F=q.trim(),W=K.trim(),B=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,w);else{let O=$p(s,y,"vertex"),J=$p(s,w,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+J)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(F===""||W==="")&&(nt=!1);nt&&(R.diagnostics={runnable:B,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(w),x=new xa(s,p),E=dM(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,nM)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var wM=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hd(t),e.set(t,i)),i}},hd=class{constructor(t){this.id=wM++,this.code=t,this.usedTimes=0}};function EM(n){return n===qs||n===Uo||n===Fo}function TM(n,t,e,i,s,r){let a=new ia,o=new cd,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,N,R,L,q){let K=R.fog,D=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||F,W),nt=d[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=J!==void 0?J.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let It,Y,ot,Ct;if(nt){let V=Wn[nt];It=V.vertexShader,Y=V.fragmentShader}else{It=x.vertexShader,Y=x.fragmentShader;let V=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,V,lt),ot=V.id,Ct=lt.id}let kt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),jt=L.isInstancedMesh===!0,Ne=L.isBatchedMesh===!0,Vt=!!x.map,me=!!x.matcap,ge=!!B,re=ge&&B.isPMREMTexture===!0,nn=!!x.aoMap,Ue=!!x.lightMap,gn=!!x.bumpMap&&x.wireframe===!1,Be=!!x.normalMap,Jn=!!x.displacementMap,we=!!x.emissiveMap,Bn=!!x.metalnessMap,zn=!!x.roughnessMap,An=x.anisotropy>0,U=x.clearcoat>0,Rn=x.diffuseRoughness>0,Ee=x.dispersion>0,Ie=x.retroreflectivity>0,bt=x.iridescence>0,Ke=x.sheen>0,Wt=x.transmission>0,Zt=An&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,ct=Rn&&!!x.diffuseRoughnessMap,st=bt&&!!x.iridescenceMap,mt=bt&&!!x.iridescenceThicknessMap,yt=Ke&&!!x.sheenColorMap,tt=Ke&&!!x.sheenRoughnessMap,et=!!x.specularMap,_t=!!x.specularColorMap,P=!!x.specularIntensityMap,it=Wt&&!!x.transmissionMap,j=Wt&&!!x.thicknessMap,xt=!!x.gradientMap,dt=!!x.alphaMap,gt=x.alphaTest>0,Z=!!x.alphaHash,at=!!x.extensions,z=Vi;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(z=n.toneMapping);let rt=re?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Q={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:Y,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Ne,batchingColor:Ne&&L._colorsTexture!==null,instancing:jt,instancingColor:jt&&L.instanceColor!==null,instancingMorph:jt&&L.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:me,envMap:ge,envMapMode:ge&&B.mapping,envMapPMREM:re,envMapMaxLod:re?rt.length-1:null,envMapSize:re?rt[0].width:null,aoMap:nn,lightMap:Ue,bumpMap:gn,normalMap:Be,displacementMap:Jn,emissiveMap:we,normalMapObjectSpace:Be&&x.normalMapType===xp,normalMapTangentSpace:Be&&x.normalMapType===Gu,packedNormalMap:Be&&x.normalMapType===Gu&&EM(x.normalMap.format),metalnessMap:Bn,roughnessMap:zn,anisotropy:An,anisotropyMap:Zt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Rn,diffuseRoughnessMap:ct,dispersion:Ee,retroreflection:Ie,iridescence:bt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Ke,sheenColorMap:yt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:P,transmission:Wt,transmissionMap:it,thicknessMap:j,gradientMap:xt,opaque:x.transparent===!1&&x.blending===ma&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Z,combine:x.combine,mapUv:Vt&&u(x.map.channel),aoMapUv:nn&&u(x.aoMap.channel),lightMapUv:Ue&&u(x.lightMap.channel),bumpMapUv:gn&&u(x.bumpMap.channel),normalMapUv:Be&&u(x.normalMap.channel),displacementMapUv:Jn&&u(x.displacementMap.channel),emissiveMapUv:we&&u(x.emissiveMap.channel),metalnessMapUv:Bn&&u(x.metalnessMap.channel),roughnessMapUv:zn&&u(x.roughnessMap.channel),anisotropyMapUv:Zt&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(x.sheenRoughnessMap.channel),specularMapUv:et&&u(x.specularMap.channel),specularColorMapUv:_t&&u(x.specularColorMap.channel),specularIntensityMapUv:P&&u(x.specularIntensityMap.channel),transmissionMapUv:it&&u(x.transmissionMap.channel),thicknessMapUv:j&&u(x.thicknessMap.channel),alphaMapUv:dt&&u(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||An),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Vt||dt),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ht,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:q.filter(V=>V.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mn,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)E.push(N),E.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=d[x.type],N;if(E){let R=Wn[E];N=ko.clone(R.uniforms)}else N=x.uniforms;return N}function b(x,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new bM(n,E,x,s),c.push(N),h.set(E,N)),N}function y(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function AM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function RM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function em(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,m,g){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[t]=S):(S.id=d.id,S.object=d,S.geometry=u,S.material=p,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,u,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let b=o(d,u,p,_,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,u,p,_,m,g){let S=o(d,u,p,_,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,u){e.length>1&&e.sort(d||RM),i.length>1&&i.sort(u||tm),s.length>1&&s.sort(u||tm)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function CM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new em,n.set(i,[a])):s>=r.length?(a=new em,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function PM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new ue};break;case"SpotLight":e={position:new C,direction:new C,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function IM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DM=0;function LM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function NM(n){let t=new PM,e=IM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new Re,a=new Re;function o(c){let h=0,f=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,S=0,b=0,y=0,w=0,T=0,x=0,E=0,N=0,R=0;c.sort(LM);for(let q=0,K=c.length;q<K;q++){let D=c[q],F=D.color,W=D.intensity,B=D.distance,nt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===qs?nt=D.shadow.map.texture:nt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*W,f+=F.g*W,d+=F.b*W;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],W);R++}else if(D.isSunLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=nt;let ht=J.getViewportCount();for(let It=0;It<ht;It++)i.sunShadowMatrix[_+It]=J.getMatrix(It),i.sunShadowCascade[_+It]=J._cascadeData[It];_+=ht,p++}i.sun[u]=O,u++}else if(D.isDirectionalLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=O,m++}else if(D.isSpotLight){let O=t.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(F).multiplyScalar(W),O.distance=B,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[S]=O;let J=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,J.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[S]=J.matrix,D.castShadow){let X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=nt,x++}S++}else if(D.isRectAreaLight){let O=t.get(D);O.color.copy(F).multiplyScalar(W),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=O,b++}else if(D.isPointLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=D.shadow.matrix,T++}i.point[g]=O,g++}else if(D.isHemisphereLight){let O=t.get(D);O.skyColor.copy(D.color).multiplyScalar(W),O.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[y]=O,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.sunLength!==u||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==S||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=u,i.directional.length=m,i.spot.length=S,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,L.sunLength=u,L.directionalLength=m,L.pointLength=g,L.spotLength=S,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=E,L.numLightProbes=R,i.version=DM++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let y=c[S];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function nm(n){let t=new NM(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function UM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nm(n),t.set(s,[o])):r>=a.length?(o=new nm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,BM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],zM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],im=new Re,Ho=new C,sd=new C;function kM(n,t,e){let i=new or,s=new pt,r=new pt,a=new fe,o=new tc,l=new ec,c={},h=e.maxTextureSize,f={[Gi]:Gn,[Gn]:Gi,[Mn]:Mn},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:FM,fragmentShader:OM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let g=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===$f&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),q=n.state;q.setBlending(dr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let K=g!==this.type;K&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=T.length;D<F;D++){let W=T[D],B=W.shadow;if(B===void 0){qt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let nt=B.getFrameExtents();s.multiply(nt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,B.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||K===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===pa){if(W.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ei(s.x,s.y,{format:qs,type:Ii,minFilter:yn,magFilter:yn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new ds(s.x,s.y,oi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=hs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn}else W.isPointLight?(B.map=new Vo(s.x),B.map.depthTexture=new co(s.x,Pi)):(B.map=new ei(s.x,s.y),B.map.depthTexture=new ds(s.x,s.y,Pi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=hs,this.type===Ao?(B.map.depthTexture.compareFunction=O?Wu:Vu,B.map.depthTexture.minFilter=yn,B.map.depthTexture.magFilter=yn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,E);let X=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let ht=0;ht<J;ht++){let It=B.getCamera(ht);if(W.isPointLight){let Y=B.camera,ot=B.matrix,Ct=W.distance||Y.far;Ct!==Y.far&&(Y.far=Ct,Y.updateProjectionMatrix()),Ho.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Ho),sd.copy(Y.position),sd.add(BM[ht]),Y.up.copy(zM[ht]),Y.lookAt(sd),Y.updateMatrixWorld(),ot.makeTranslation(-Ho.x,-Ho.y,-Ho.z),im.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(im,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ht),n.clear();else{ht===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(ht);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),q.viewport(a)}i=B.getFrustum(ht),y(x,E,It,W,X,this.type)}B.isPointLightShadow!==!0&&this.type===pa&&S(B,E),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,R,L)};function S(T,x){let E=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new ei(s.x,s.y,{format:qs,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,u,_,null)}function b(T,x,E,N){let R=null,L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=R.uuid,K=x.uuid,D=c[q];D===void 0&&(D={},c[q]=D);let F=D[K];F===void 0&&(F=R.clone(),D[K]=F,x.addEventListener("dispose",w)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,N===pa?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let q=n.properties.get(R);q.light=E}return R}function y(T,x,E,N,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===pa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let D=t.update(T),F=T.material;if(Array.isArray(F)){let W=D.groups;for(let B=0,nt=W.length;B<nt;B++){let O=W[B],J=F[O.materialIndex];if(J&&J.visible){let X=b(T,J,N,L);T.onBeforeShadow(n,T,x,E,D,X,O),n.renderBufferDirect(E,null,D,X,T,O),T.onAfterShadow(n,T,x,E,D,X,O)}}}else if(F.visible){let W=b(T,F,N,L);T.onBeforeShadow(n,T,x,E,D,W,null),n.renderBufferDirect(E,null,D,W,T,null),T.onAfterShadow(n,T,x,E,D,W,null)}}let K=T.children;for(let D=0,F=K.length;D<F;D++)y(K[D],x,E,N,R,L)}function w(T){T.target.removeEventListener("dispose",w);for(let E in c){let N=c[E],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function HM(n,t){function e(){let P=!1,it=new fe,j=null,xt=new fe(0,0,0,0);return{setMask:function(dt){j!==dt&&!P&&(n.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){P=dt},setClear:function(dt,gt,Z,at,z){z===!0&&(dt*=at,gt*=at,Z*=at),it.set(dt,gt,Z,at),xt.equals(it)===!1&&(n.clearColor(dt,gt,Z,at),xt.copy(it))},reset:function(){P=!1,j=null,xt.set(-1,0,0,0)}}}function i(){let P=!1,it=!1,j=null,xt=null,dt=null;return{setReversed:function(gt){if(it!==gt){let Z=t.get("EXT_clip_control");gt?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),it=gt;let at=dt;dt=null,this.setClear(at)}},getReversed:function(){return it},setTest:function(gt){gt?Tt(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(gt){j!==gt&&!P&&(n.depthMask(gt),j=gt)},setFunc:function(gt){if(it&&(gt=Rp[gt]),xt!==gt){switch(gt){case Dl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=gt}},setLocked:function(gt){P=gt},setClear:function(gt){dt!==gt&&(dt=gt,it&&(gt=1-gt),n.clearDepth(gt))},reset:function(){P=!1,j=null,xt=null,dt=null,it=!1}}}function s(){let P=!1,it=null,j=null,xt=null,dt=null,gt=null,Z=null,at=null,z=null;return{setTest:function(rt){P||(rt?Tt(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function(rt){it!==rt&&!P&&(n.stencilMask(rt),it=rt)},setFunc:function(rt,Q,V){(j!==rt||xt!==Q||dt!==V)&&(n.stencilFunc(rt,Q,V),j=rt,xt=Q,dt=V)},setOp:function(rt,Q,V){(gt!==rt||Z!==Q||at!==V)&&(n.stencilOp(rt,Q,V),gt=rt,Z=Q,at=V)},setLocked:function(rt){P=rt},setClear:function(rt){z!==rt&&(n.clearStencil(rt),z=rt)},reset:function(){P=!1,it=null,j=null,xt=null,dt=null,gt=null,Z=null,at=null,z=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,m=!1,g=null,S=null,b=null,y=null,w=null,T=null,x=null,E=new ue(0,0,0),N=0,R=!1,L=null,q=null,K=null,D=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,nt=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=nt>=1):O.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=nt>=2);let J=null,X={},ht=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Y=new fe().fromArray(ht),ot=new fe().fromArray(It);function Ct(P,it,j,xt){let dt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(P,gt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<j;Z++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(it+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return gt}let kt={};kt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(n.DEPTH_TEST),a.setFunc(jr),gn(!1),Be(Su),Tt(n.CULL_FACE),nn(dr);function Tt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function jt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ne(P,it){return d[P]!==it?(n.bindFramebuffer(P,it),d[P]=it,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=it),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Vt(P,it){let j=p,xt=!1;if(P){j=u.get(it),j===void 0&&(j=[],u.set(it,j));let dt=P.textures;if(j.length!==dt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Z=dt.length;gt<Z;gt++)j[gt]=n.COLOR_ATTACHMENT0+gt;j.length=dt.length,xt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,xt=!0);xt&&n.drawBuffers(j)}function me(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let ge={[fr]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[jf]:n.FUNC_REVERSE_SUBTRACT};ge[Qf]=n.MIN,ge[tp]=n.MAX;let re={[ep]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[Eu]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[ap]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[dp]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(P,it,j,xt,dt,gt,Z,at,z,rt){if(P===dr){m===!0&&(jt(n.BLEND),m=!1);return}if(m===!1&&(Tt(n.BLEND),m=!0),P!==Kf){if(P!==g||rt!==R){if((S!==fr||w!==fr)&&(n.blendEquation(n.FUNC_ADD),S=fr,w=fr),rt)switch(P){case ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bu:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}b=null,y=null,T=null,x=null,E.set(0,0,0),N=0,g=P,R=rt}return}dt=dt||it,gt=gt||j,Z=Z||xt,(it!==S||dt!==w)&&(n.blendEquationSeparate(ge[it],ge[dt]),S=it,w=dt),(j!==b||xt!==y||gt!==T||Z!==x)&&(n.blendFuncSeparate(re[j],re[xt],re[gt],re[Z]),b=j,y=xt,T=gt,x=Z),(at.equals(E)===!1||z!==N)&&(n.blendColor(at.r,at.g,at.b,z),E.copy(at),N=z),g=P,R=!1}function Ue(P,it){P.side===Mn?jt(n.CULL_FACE):Tt(n.CULL_FACE);let j=P.side===Gn;it&&(j=!j),gn(j),P.blending===ma&&P.transparent===!1?nn(dr):nn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xt=P.stencilWrite;o.setTest(xt),xt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),we(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gn(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function Be(P){P!==Yf?(Tt(n.CULL_FACE),P!==q&&(P===Su?n.cullFace(n.BACK):P===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),q=P}function Jn(P){P!==K&&(B&&n.lineWidth(P),K=P)}function we(P,it,j){P?(Tt(n.POLYGON_OFFSET_FILL),(D!==it||F!==j)&&(D=it,F=j,a.getReversed()&&(it=-it,j=-j),n.polygonOffset(it,j))):jt(n.POLYGON_OFFSET_FILL)}function Bn(P){P?Tt(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function zn(P){P===void 0&&(P=n.TEXTURE0+W-1),J!==P&&(n.activeTexture(P),J=P)}function An(P,it,j){j===void 0&&(J===null?j=n.TEXTURE0+W-1:j=J);let xt=X[j];xt===void 0&&(xt={type:void 0,texture:void 0},X[j]=xt),(xt.type!==P||xt.texture!==it)&&(J!==j&&(n.activeTexture(j),J=j),n.bindTexture(P,it||kt[P]),xt.type=P,xt.texture=it)}function U(){let P=X[J];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Rn(){try{n.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function bt(){try{n.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Zt(){try{n.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function A(){try{n.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ct(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function st(P,it){f[P]!==it&&(n.pixelStorei(P,it),f[P]=it)}function mt(P){Y.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function yt(P){ot.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function tt(P,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let xt=j.get(P);xt===void 0&&(xt=n.getUniformBlockIndex(it,P.name),n.uniformBlockBinding(it,xt,xt),j.set(P,xt))}function et(P,it,j){let dt=c.get(it).get(P);l[dt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,j),l[dt]=j)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,X={},d={},l={},u=new WeakMap,p=[],_=null,m=!1,g=null,S=null,b=null,y=null,w=null,T=null,x=null,E=new ue(0,0,0),N=0,R=!1,L=null,q=null,K=null,D=null,F=null,Y.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:jt,bindFramebuffer:Ne,drawBuffers:Vt,useProgram:me,setBlending:nn,setMaterial:Ue,setFlipSided:gn,setCullFace:Be,setLineWidth:Jn,setPolygonOffset:we,setScissorTest:Bn,activeTexture:zn,bindTexture:An,unbindTexture:U,compressedTexImage2D:Rn,compressedTexImage3D:Ee,texImage2D:M,texImage3D:H,pixelStorei:st,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Zt,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:bt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Wt,scissor:mt,viewport:yt,reset:_t}}function GM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):Qr("canvas")}function S(A,M,H){let ct=1,st=Zt(A);if((st.width>H||st.height>H)&&(ct=H/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(ct*st.width),yt=Math.floor(ct*st.height);d===void 0&&(d=g(mt,yt));let tt=M?g(mt,yt):d;return tt.width=mt,tt.height=yt,tt.getContext("2d").drawImage(A,0,0,mt,yt),qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+yt+")."),tt}else return"data"in A&&qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function b(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,M,H,ct,st,mt=!1){if(A!==null){if(n[A]!==void 0)return n[A];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=M;if(M===n.RED&&(H===n.FLOAT&&(tt=n.R32F),H===n.HALF_FLOAT&&(tt=n.R16F),H===n.UNSIGNED_BYTE&&(tt=n.R8),H===n.UNSIGNED_SHORT&&yt&&(tt=yt.R16_EXT),H===n.SHORT&&yt&&(tt=yt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.R8UI),H===n.UNSIGNED_SHORT&&(tt=n.R16UI),H===n.UNSIGNED_INT&&(tt=n.R32UI),H===n.BYTE&&(tt=n.R8I),H===n.SHORT&&(tt=n.R16I),H===n.INT&&(tt=n.R32I)),M===n.RG&&(H===n.FLOAT&&(tt=n.RG32F),H===n.HALF_FLOAT&&(tt=n.RG16F),H===n.UNSIGNED_BYTE&&(tt=n.RG8),H===n.UNSIGNED_SHORT&&yt&&(tt=yt.RG16_EXT),H===n.SHORT&&yt&&(tt=yt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RG8UI),H===n.UNSIGNED_SHORT&&(tt=n.RG16UI),H===n.UNSIGNED_INT&&(tt=n.RG32UI),H===n.BYTE&&(tt=n.RG8I),H===n.SHORT&&(tt=n.RG16I),H===n.INT&&(tt=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),H===n.UNSIGNED_INT&&(tt=n.RGB32UI),H===n.BYTE&&(tt=n.RGB8I),H===n.SHORT&&(tt=n.RGB16I),H===n.INT&&(tt=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),H===n.UNSIGNED_INT&&(tt=n.RGBA32UI),H===n.BYTE&&(tt=n.RGBA8I),H===n.SHORT&&(tt=n.RGBA16I),H===n.INT&&(tt=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&yt&&(tt=yt.RGB16_EXT),H===n.SHORT&&yt&&(tt=yt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),M===n.RGBA){let et=mt?Qa:de.getTransfer(st);H===n.FLOAT&&(tt=n.RGBA32F),H===n.HALF_FLOAT&&(tt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(tt=et===Ae?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&yt&&(tt=yt.RGBA16_EXT),H===n.SHORT&&yt&&(tt=yt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(A,M){let H;return A?M===null||M===Pi||M===mr?H=n.DEPTH24_STENCIL8:M===oi?H=n.DEPTH32F_STENCIL8:M===_a&&(H=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===mr?H=n.DEPTH_COMPONENT24:M===oi?H=n.DEPTH_COMPONENT32F:M===_a&&(H=n.DEPTH_COMPONENT16),H}function E(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==tn&&A.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function N(A){let M=new WeakRef(A);i.get(A).__ref=M,p.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function L(A){K(A.target)}function q(A){D(A.target)}function K(A){A.removeEventListener("dispose",L),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function D(A){A.removeEventListener("dispose",q),R(A),nt(A)}function F(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):K(M))}p.clear(),f.clear()}function W(A){let M=i.get(A);if(M.__webglInit===void 0)return;let H=A.source,ct=u.get(H);if(ct){let st=ct[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(A),Object.keys(ct).length===0&&u.delete(H)}i.remove(A)}function B(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let H=A.source,ct=u.get(H);delete ct[M.__cacheKey],a.memory.textures--}function nt(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&K(H),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let mt=0;mt<M.__webglFramebuffer[st].length;mt++)n.deleteFramebuffer(M.__webglFramebuffer[st][mt]);else n.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)n.deleteFramebuffer(M.__webglFramebuffer[st]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ct=A.textures;for(let st=0,mt=ct.length;st<mt;st++){let yt=i.get(ct[st]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(ct[st])}i.remove(A)}let O=0;function J(){O=0}function X(){return O}function ht(A){O=A}function It(){let A=O;return A>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function Y(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ot(A,M){let H=i.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ct=A.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function Ct(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Ue(H,A,M);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function kt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Ue(H,A,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function Tt(A,M){let H=i.get(A);if(A.version>0&&H.__version!==A.version){gn(H,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let jt={[zl]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},Ne={[tn]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[gc]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},Vt={[yp]:n.NEVER,[Xu]:n.ALWAYS,[Mp]:n.LESS,[Vu]:n.LEQUAL,[Sp]:n.EQUAL,[Wu]:n.GEQUAL,[bp]:n.GREATER,[wp]:n.NOTEQUAL};function me(A,M){if(M.type===oi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===gc||M.magFilter===Co||M.magFilter===Vn||M.minFilter===yn||M.minFilter===gc||M.minFilter===Co||M.minFilter===Vn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,jt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,jt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,jt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ne[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ne[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==Co&&M.minFilter!==Vn||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ge(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L),N(M));let ct=M.source,st=u.get(ct);st===void 0&&(st={},u.set(ct,st));let mt=Y(M);if(mt!==A.__cacheKey){st[mt]===void 0&&(st[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[mt].usedTimes++;let yt=st[A.__cacheKey];yt!==void 0&&(st[A.__cacheKey].usedTimes--,yt.usedTimes===0&&B(M)),A.__cacheKey=mt,A.__webglTexture=st[mt].texture}return H}function re(A,M,H){return Math.floor(Math.floor(A/H)/M)}function nn(A,M,H,ct){let mt=A.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,ct,M.data);else{mt.sort((P,it)=>P.start-it.start);let yt=0;for(let P=1;P<mt.length;P++){let it=mt[yt],j=mt[P],xt=it.start+it.count,dt=re(j.start,M.width,4),gt=re(it.start,M.width,4);j.start<=xt+1&&dt===gt&&re(j.start+j.count-1,M.width,4)===dt?it.count=Math.max(it.count,j.start+j.count-it.start):(++yt,mt[yt]=j)}mt.length=yt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,it=mt.length;P<it;P++){let j=mt[P],xt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),gt=xt%M.width,Z=Math.floor(xt/M.width),at=dt,z=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,gt,Z,at,z,H,ct,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Ue(A,M,H){let ct=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=n.TEXTURE_3D);let st=ge(A,M),mt=M.source;e.bindTexture(ct,A.__webglTexture,n.TEXTURE0+H);let yt=i.get(mt);if(mt.version!==yt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let z=de.getPrimaries(de.workingColorSpace),rt=M.colorSpace===an?null:de.getPrimaries(M.colorSpace),Q=M.colorSpace===an||z===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let et=S(M.image,!1,s.maxTextureSize);et=Wt(M,et);let _t=r.convert(M.format,M.colorSpace),P=r.convert(M.type),it=T(M.internalFormat,_t,P,M.normalized,M.colorSpace,M.isVideoTexture);me(ct,M);let j,xt=M.mipmaps,dt=M.isVideoTexture!==!0,gt=yt.__version===void 0||st===!0,Z=mt.dataReady,at=E(M,et);if(M.isDepthTexture)it=x(M.format===fs,M.type),gt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,_t,P,null));else if(M.isDataTexture)if(xt.length>0){dt&&gt&&e.texStorage2D(n.TEXTURE_2D,at,it,xt[0].width,xt[0].height);for(let z=0,rt=xt.length;z<rt;z++)j=xt[z],dt?Z&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,j.width,j.height,_t,P,j.data):e.texImage2D(n.TEXTURE_2D,z,it,j.width,j.height,0,_t,P,j.data);M.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(n.TEXTURE_2D,at,it,et.width,et.height),Z&&nn(M,et,_t,P)):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,_t,P,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,it,xt[0].width,xt[0].height,et.depth);for(let z=0,rt=xt.length;z<rt;z++)if(j=xt[z],M.format!==Di)if(_t!==null)if(dt){if(Z)if(M.layerUpdates.size>0){let Q=nd(j.width,j.height,M.format,M.type);for(let V of M.layerUpdates){let lt=j.data.subarray(V*Q/j.data.BYTES_PER_ELEMENT,(V+1)*Q/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,V,j.width,j.height,1,_t,lt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,j.width,j.height,et.depth,_t,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,it,j.width,j.height,et.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,j.width,j.height,et.depth,_t,P,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,z,it,j.width,j.height,et.depth,0,_t,P,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(n.TEXTURE_2D,at,it,xt[0].width,xt[0].height);for(let z=0,rt=xt.length;z<rt;z++)j=xt[z],M.format!==Di?_t!==null?dt?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(n.TEXTURE_2D,z,it,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Z&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,j.width,j.height,_t,P,j.data):e.texImage2D(n.TEXTURE_2D,z,it,j.width,j.height,0,_t,P,j.data)}else if(M.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,it,et.width,et.height,et.depth),Z)if(M.layerUpdates.size>0){let z=nd(et.width,et.height,M.format,M.type);for(let rt of M.layerUpdates){let Q=et.data.subarray(rt*z/et.data.BYTES_PER_ELEMENT,(rt+1)*z/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,et.width,et.height,1,_t,P,Q)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,P,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,_t,P,et.data);else if(M.isData3DTexture)dt?(gt&&e.texStorage3D(n.TEXTURE_3D,at,it,et.width,et.height,et.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,P,et.data)):e.texImage3D(n.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,_t,P,et.data);else if(M.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(n.TEXTURE_2D,at,it,et.width,et.height);else{let z=et.width,rt=et.height;for(let Q=0;Q<at;Q++)e.texImage2D(n.TEXTURE_2D,Q,it,z,rt,0,_t,P,null),z>>=1,rt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let z=n.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),et.parentNode!==z){z.appendChild(et),f.add(M),z.onpaint=rt=>{let Q=rt.changedElements;for(let V of f)Q.includes(V.image)&&(V.needsUpdate=!0)},z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let Q=n.RGBA,V=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Q,V,lt,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&gt){let z=Zt(xt[0]);e.texStorage2D(n.TEXTURE_2D,at,it,z.width,z.height)}for(let z=0,rt=xt.length;z<rt;z++)j=xt[z],dt?Z&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,_t,P,j):e.texImage2D(n.TEXTURE_2D,z,it,_t,P,j);M.generateMipmaps=!1}else if(dt){if(gt){let z=Zt(et);e.texStorage2D(n.TEXTURE_2D,at,it,z.width,z.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,P,et)}else e.texImage2D(n.TEXTURE_2D,0,it,_t,P,et);b(M)&&M.mipmapsAutoUpdate===!0&&y(ct),yt.__version=mt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gn(A,M,H){if(M.image.length!==6)return;let ct=ge(A,M),st=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let mt=i.get(st);if(st.version!==mt.__version||ct===!0){e.activeTexture(n.TEXTURE0+H);let yt=de.getPrimaries(de.workingColorSpace),tt=M.colorSpace===an?null:de.getPrimaries(M.colorSpace),et=M.colorSpace===an||yt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,it=[];for(let V=0;V<6;V++)!_t&&!P?it[V]=S(M.image[V],!0,s.maxCubemapSize):it[V]=P?M.image[V].image:M.image[V],it[V]=Wt(M,it[V]);let j=it[0],xt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),gt=T(M.internalFormat,xt,dt,M.normalized,M.colorSpace),Z=M.isVideoTexture!==!0,at=mt.__version===void 0||ct===!0,z=st.dataReady,rt=E(M,j);me(n.TEXTURE_CUBE_MAP,M);let Q;if(M.isDepthTexture){if(gt=x(M.format===fs,M.type),at)if(Z)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,j.width,j.height);else for(let V=0;V<6;V++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,gt,j.width,j.height,0,xt,dt,null)}else if(_t){Z&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,gt,j.width,j.height);for(let V=0;V<6;V++){Q=it[V].mipmaps;for(let lt=0;lt<Q.length;lt++){let Bt=Q[lt];M.format!==Di?xt!==null?Z?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt,0,0,Bt.width,Bt.height,xt,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt,gt,Bt.width,Bt.height,0,Bt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt,0,0,Bt.width,Bt.height,xt,dt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt,gt,Bt.width,Bt.height,0,xt,dt,Bt.data)}}}else{if(Q=M.mipmaps,Z&&at){Q.length>0&&rt++;let V=Zt(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,gt,V.width,V.height)}for(let V=0;V<6;V++)if(P){Z?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,it[V].width,it[V].height,xt,dt,it[V].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,gt,it[V].width,it[V].height,0,xt,dt,it[V].data);for(let lt=0;lt<Q.length;lt++){let zt=Q[lt].image[V].image;Z?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt+1,0,0,zt.width,zt.height,xt,dt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt+1,gt,zt.width,zt.height,0,xt,dt,zt.data)}}else{Z?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,xt,dt,it[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,gt,xt,dt,it[V]);for(let lt=0;lt<Q.length;lt++){let Bt=Q[lt];Z?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt+1,0,0,xt,dt,Bt.image[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt+1,gt,xt,dt,Bt.image[V])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),mt.__version=st.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Be(A,M,H,ct,st,mt){let yt=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),et=T(H.internalFormat,yt,tt,H.normalized,H.colorSpace),_t=i.get(M),P=i.get(H);if(P.__renderTarget=M,!_t.__hasExternalTextures){let it=Math.max(1,M.width>>mt),j=Math.max(1,M.height>>mt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,et,it,j,M.depth,0,yt,tt,null):e.texImage2D(st,mt,et,it,j,0,yt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,st,P.__webglTexture,0,Ie(M)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,st,P.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(A,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let ct=M.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,mt=x(M.stencilBuffer,st),yt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),mt,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),mt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,mt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,A)}else{let ct=M.textures;for(let st=0;st<ct.length;st++){let mt=ct[st],yt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=T(mt.internalFormat,yt,tt,mt.normalized,mt.colorSpace);bt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),et,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,M,H){let ct=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(M.depthTexture);st.__renderTarget=M;let mt=ct?M.depthTexture.image[0]:M.depthTexture.image;(!st.__webglTexture||mt.width!==M.width||mt.height!==M.height)&&(mt.width=M.width,mt.height=M.height,M.depthTexture.needsUpdate=!0),ct?Tt(M.depthTexture,0):ot(M.depthTexture,0);let yt=st.__webglTexture,tt=Ie(M),et=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_t=M.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===hs)bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,et,yt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,et,yt,0);else if(M.depthTexture.format===fs)bt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,et,yt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,et,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bn(A){let M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ct){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=ct}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)we(M.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?we(M.__webglFramebuffer[0],A,0):we(M.__webglFramebuffer,A,0);else if(H){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]===void 0)M.__webglDepthbuffer[ct]=n.createRenderbuffer(),Jn(M.__webglDepthbuffer[ct],A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Jn(M.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(A,M,H){let ct=i.get(A);M!==void 0&&Be(ct.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Bn(A)}function An(A){let M=A.texture,H=i.get(A),ct=i.get(M);A.addEventListener("dispose",q),N(A);let st=A.textures,mt=A.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=M.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let et=0;et<M.mipmaps.length;et++)H.__webglFramebuffer[tt][et]=n.createFramebuffer()}else H.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)H.__webglFramebuffer[tt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(yt)for(let tt=0,et=st.length;tt<et;tt++){let _t=i.get(st[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&bt(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];H.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),P=r.convert(et.type),it=T(et.internalFormat,_t,P,et.normalized,et.colorSpace,A.isXRRenderTarget===!0),j=Ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,it,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Jn(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),me(n.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)Be(H.__webglFramebuffer[tt][et],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Be(H.__webglFramebuffer[tt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let tt=0,et=st.length;tt<et;tt++){let _t=st[tt],P=i.get(_t),it=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,P.__webglTexture),me(it,_t),Be(H.__webglFramebuffer,A,_t,n.COLOR_ATTACHMENT0+tt,it,0),b(_t)&&y(it)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),me(tt,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)Be(H.__webglFramebuffer[et],A,M,n.COLOR_ATTACHMENT0,tt,et);else Be(H.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,tt,0);b(M)?y(tt):M.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Bn(A)}function U(A){let M=A.textures;for(let H=0,ct=M.length;H<ct;H++){let st=M[H];if(b(st)&&st.mipmapsAutoUpdate===!0){let mt=w(A),yt=i.get(st).__webglTexture;e.bindTexture(mt,yt),y(mt),e.unbindTexture()}}}let Rn=[];function Ee(A){if(A.samples>0){if(bt(A)===!1){let M=A.textures,H=A.width,ct=A.height,st=n.COLOR_BUFFER_BIT,mt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(A),tt=M.length>1;if(tt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let P=i.get(M[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,H,ct,0,0,H,ct,st,n.NEAREST),l===!0&&(Rn.length=0,Rn.push(n.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Rn.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let P=i.get(M[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,P,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function bt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ke(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Wt(A,M){let H=A.colorSpace,ct=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ja&&H!==an&&(de.getTransfer(H)===Ae?(ct!==Di||st!==ai)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",H)),M}function Zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=J,this.getTextureUnits=X,this.setTextureUnits=ht,this.setTexture2D=ot,this.setTexture2DArray=Ct,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=zn,this.setupRenderTarget=An,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Bn,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=bt,this.dispose=F}function VM(n,t){function e(i,s=an){let r,a=de.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===ku)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Di)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Po)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===Io||i===Do||i===Lo||i===No)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===wc||i===Ec||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Uo||i===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uo)return r.COMPRESSED_RG11_EAC;if(i===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===Jc||i===Fo||i===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new ud,g={},S=e.getContextAttributes(),b=null,y=null,w=[],T=[],x=new pt,E=null,N=null,R=new Hn;R.viewport=new fe;let L=new Hn;L.viewport=new fe;let q=[R,L],K=new fc,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=w[Y];return ot===void 0&&(ot=new sa,w[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=w[Y];return ot===void 0&&(ot=new sa,w[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=w[Y];return ot===void 0&&(ot=new sa,w[Y]=ot),ot.getHandSpace()};function W(Y){let ot=T.indexOf(Y.inputSource);if(ot===-1)return;let Ct=w[ot];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,c||a),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<w.length;Y++){let ot=T[Y];ot!==null&&(T[Y]=null,w[Y].disconnect(ot))}D=null,F=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(b),u=null,d=null,f=null,s=null,y=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),N!==null){let Y=N.camera;Y.fov=N.fov,Y.zoom=N.zoom,Y.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",nt),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,Tt=null;S.depth&&(Tt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=S.stencil?fs:hs,kt=S.stencil?mr:Pi);let jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ei(d.textureWidth,d.textureHeight,{format:Di,type:ai,depthTexture:new ds(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ei(u.framebufferWidth,u.framebufferHeight,{format:Di,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Y){for(let ot=0;ot<Y.removed.length;ot++){let Ct=Y.removed[ot],kt=T.indexOf(Ct);kt>=0&&(T[kt]=null,w[kt].disconnect(Ct))}for(let ot=0;ot<Y.added.length;ot++){let Ct=Y.added[ot],kt=T.indexOf(Ct);if(kt===-1){for(let jt=0;jt<w.length;jt++)if(jt>=T.length){T.push(Ct),kt=jt;break}else if(T[jt]===null){T[jt]=Ct,kt=jt;break}if(kt===-1)break}let Tt=w[kt];Tt&&Tt.connect(Ct)}}function O(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,Ct=Y.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),K.near=L.near=R.near=ot,K.far=L.far=R.far=Ct,(D!==K.near||F!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),D=K.near,F=K.far),K.layers.mask=Y.layers.mask|6,R.layers.mask=K.layers.mask&-5,L.layers.mask=K.layers.mask&-3;let kt=Y.parent,Tt=K.cameras;O(K,kt);for(let jt=0;jt<Tt.length;jt++)O(Tt[jt],kt);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Y.isPerspectiveCamera&&(N={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,K,kt)};function J(Y,ot,Ct){Ct===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ea*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(Y){return g[Y]};let X=null;function ht(Y,ot){if(h=ot.getViewerPose(c||a),p=ot,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let kt=!1;Ct.length!==K.cameras.length&&(K.cameras.length=0,kt=!0);for(let Vt=0;Vt<Ct.length;Vt++){let me=Ct[Vt],ge=null;if(u!==null)ge=u.getViewport(me);else{let nn=f.getViewSubImage(d,me);ge=nn.viewport,Vt===0&&(t.setRenderTargetTextures(y,nn.colorTexture,nn.depthStencilTexture),t.setRenderTarget(y))}let re=q[Vt];re===void 0&&(re=new Hn,re.layers.enable(Vt),re.viewport=new fe,q[Vt]=re),re.matrix.fromArray(me.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(me.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ge.x,ge.y,ge.width,ge.height),Vt===0&&(K.matrix.copy(re.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),kt===!0&&K.cameras.push(re)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Vt=f.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){let me=Ct[Vt].camera;if(me){let ge=g[me];ge||(ge=new ho,g[me]=ge);let re=f.getCameraImage(me);ge.sourceTexture=re}}}}for(let Ct=0;Ct<w.length;Ct++){let kt=T[Ct],Tt=w[Ct];kt!==null&&Tt!==void 0&&Tt.update(kt,ot,c||a)}X&&X(Y,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),p=null}let It=new sm;It.setAnimationLoop(ht),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}},qM=new Re,pm=new te;pm.set(-1,0,0,0,1,0,0,0,1);function YM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Qu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,y=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(qM.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZM(n,t,e,i){let s={},r={};function a(S,b){let y=b.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,b){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(S,w);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let b=n.createBuffer(),y=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,x=y.length;T<x;T++){let E=y[T];if(Array.isArray(E))for(let N=0,R=E.length;N<R;N++)h(E[N],T,N,w);else h(E,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,b,y,w){if(d(S,b,y,w)===!0){let T=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let N=0;N<x.length;N++){let R=x[N],L=_(R,!0);f(R,S.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function f(S,b,y){typeof S=="number"||typeof S=="boolean"?b[y]=S:S.isMatrix3?(b[y]=S.elements[0],b[y+1]=S.elements[1],b[y+2]=S.elements[2],b[y+3]=0,b[y+4]=S.elements[3],b[y+5]=S.elements[4],b[y+6]=S.elements[5],b[y+7]=0,b[y+8]=S.elements[6],b[y+9]=S.elements[7],b[y+10]=S.elements[8],b[y+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-y),y):S.toArray(b,y)}function d(S,b,y,w){let T=S.value,x=b+"_"+y;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let E=w[x],N=!1;for(let R=0;R<T.length;R++)u(T[R],E,R)===!0&&(N=!0);return N}return u(T,w,x)}function u(S,b,y){if(b[y]===void 0)return typeof S=="number"||typeof S=="boolean"?b[y]=S:ArrayBuffer.isView(S)?b[y]=S.slice():b[y]=S.clone(),!0;{let w=b[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return b[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){let b=S.uniforms,y=0,w=16;for(let x=0,E=b.length;x<E;x++){let N=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,L=N.length;R<L;R++){let q=N[R],K=Array.isArray(q.value)?q.value:[q.value],D=Array.isArray(b[x])||Array.isArray(q.value),F=y;for(let B=0,nt=K.length;B<nt;B++){let O=K[B],J=_(O,D),X=y%w,ht=X%J.boundary,It=X+ht;y+=ht,It!==0&&w-It<J.storage&&(y+=w-It),B===0&&(F=y),y+=J.storage}let W=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new W((y-F)/Float32Array.BYTES_PER_ELEMENT),q.__offset=F}}let T=y%w;return T>0&&(y+=w-T),S.__size=y,S.__cache={},this}function _(S,b){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){let b=S.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var $M=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function KM(){return Wi===null&&(Wi=new aa($M,16,16,qs,Ii),Wi.name="DFG_LUT",Wi.minFilter=yn,Wi.magFilter=yn,Wi.wrapS=zi,Wi.wrapT=zi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var ih=class{constructor(t={}){let{canvas:e=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=u,m=new Set([Sc,Mc,yc]),g=new Set([ai,Pi,_a,mr,xc,vc]),S=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,T=null,x=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,q=null,K=null,D=null,F=null;this._outputColorSpace=In;let W=0,B=0,nt=null,O=-1,J=null,X=new fe,ht=new fe,It=null,Y=new ue(0),ot=0,Ct=e.width,kt=e.height,Tt=1,jt=null,Ne=null,Vt=new fe(0,0,Ct,kt),me=new fe(0,0,Ct,kt),ge=!1,re=new or,nn=new Xl,Ue=!1,gn=!1,Be=new Re,Jn=new C,we=new fe,Bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function An(){return nt===null?Tt:1}let U=i;function Rn(v,I){return e.getContext(v,I)}let Ee,Ie,bt,Ke,Wt,Zt,A,M,H,ct,st,mt,yt,tt,et,_t,P,it,j,xt,dt,gt,Z;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",V,!1),U===null){let I="webgl2";if(U=Rn(I,v),U===null)throw Rn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(v){throw e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",V,!1),$t("WebGLRenderer: "+v.message),v}function at(){Ee=new oy(U),Ee.init(),dt=new VM(U,Ee),Ie=new Kv(U,Ee,t,dt),bt=new HM(U,Ee),Ie.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),K=U.createFramebuffer(),D=U.createFramebuffer(),F=U.createFramebuffer(),Ke=new hy(U),Wt=new AM,Zt=new GM(U,Ee,bt,Wt,Ie,dt,Ke),A=new ay(R),M=new d_(U),gt=new Zv(U,M),H=new ly(U,M,Ke,gt),ct=new dy(U,H,M,gt,Ke),it=new uy(U,Ie,Zt),et=new Jv(Wt),st=new TM(R,A,Ee,Ie,gt,et),mt=new YM(R,Wt),yt=new CM,tt=new UM(Ee),P=new Yv(R,A,bt,ct,p,l),_t=new kM(R,ct,Ie),Z=new ZM(U,Ke,Ie,bt),j=new $v(U,Ee,Ke),xt=new cy(U,Ee,Ke),Ke.programs=st.programs,R.capabilities=Ie,R.extensions=Ee,R.properties=Wt,R.renderLists=yt,R.shadowMap=_t,R.state=bt,R.info=Ke}_!==ai&&(N=new py(_,e.width,e.height,o,s,r));let z=new dd(R,U);this.xr=z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Ee.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ee.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(v){v!==void 0&&(Tt=v,this.setSize(Ct,kt,!1))},this.getSize=function(v){return v.set(Ct,kt)},this.setSize=function(v,I,$=!0){if(z.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=v,kt=I,e.width=Math.floor(v*Tt),e.height=Math.floor(I*Tt),$===!0&&(e.style.width=v+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Ct*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(v,I,$){Ct=v,kt=I,Tt=$,e.width=Math.floor(v*$),e.height=Math.floor(I*$),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(_===ai){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(X)},this.getViewport=function(v){return v.copy(Vt)},this.setViewport=function(v,I,$,k){v.isVector4?Vt.set(v.x,v.y,v.z,v.w):Vt.set(v,I,$,k),bt.viewport(X.copy(Vt).multiplyScalar(An()).round())},this.getScissor=function(v){return v.copy(me)},this.setScissor=function(v,I,$,k){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,I,$,k),bt.scissor(ht.copy(me).multiplyScalar(An()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(v){bt.setScissorTest(ge=v)},this.setOpaqueSort=function(v){jt=v},this.setTransparentSort=function(v){Ne=v},this.getClearColor=function(v){return v.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,$=!0){let k=0;if(v){let G=!1;if(nt!==null){let St=nt.texture.format;G=m.has(St)}if(G){let St=nt.texture.type,Ut=g.has(St),ft=P.getClearColor(),wt=P.getClearAlpha(),Lt=ft.r,Xt=ft.g,ie=ft.b;Ut?(S[0]=Lt,S[1]=Xt,S[2]=ie,S[3]=wt,U.clearBufferuiv(U.COLOR,0,S)):(b[0]=Lt,b[1]=Xt,b[2]=ie,b[3]=wt,U.clearBufferiv(U.COLOR,0,b))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),q=v},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",V,!1),P.dispose(),yt.dispose(),tt.dispose(),Zt.dispose(),Wt.dispose(),A.dispose(),ct.dispose(),H.dispose(),gt.dispose(),Z.dispose(),st.dispose(),z.dispose(),z.removeEventListener("sessionstart",Dt),z.removeEventListener("sessionend",Gt),Ht.stop()};function rt(v){v.preventDefault(),eo("WebGLRenderer: Context Lost."),L=!0}function Q(){eo("WebGLRenderer: Context Restored."),L=!1;let v=Ke.autoReset,I=_t.enabled,$=_t.autoUpdate,k=_t.needsUpdate,G=_t.type;at(),Ke.autoReset=v,_t.enabled=I,_t.autoUpdate=$,_t.needsUpdate=k,_t.type=G}function V(v){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function lt(v){let I=v.target;I.removeEventListener("dispose",lt),Bt(I)}function Bt(v){zt(v),Wt.remove(v)}function zt(v){let I=Wt.get(v).programs;I!==void 0&&(I.forEach(function($){st.releaseProgram($)}),v.isShaderMaterial&&st.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,$,k,G,St){I===null&&(I=Bn);let Ut=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=De(v,I,$,k,G);bt.setMaterial(k,Ut);let wt=$.index,Lt=1;if(k.wireframe===!0){if(wt=H.getWireframeAttribute($),wt===void 0)return;Lt=2}let Xt=$.drawRange,ie=$.attributes.position,Nt=Xt.start*Lt,se=(Xt.start+Xt.count)*Lt;St!==null&&(Nt=Math.max(Nt,St.start*Lt),se=Math.min(se,(St.start+St.count)*Lt)),wt!==null?(Nt=Math.max(Nt,0),se=Math.min(se,wt.count)):ie!=null&&(Nt=Math.max(Nt,0),se=Math.min(se,ie.count));let ke=se-Nt;if(ke<0||ke===1/0)return;gt.setup(G,k,ft,$,wt);let Ce,Te=j;if(wt!==null&&(Ce=M.get(wt),Te=xt,Te.setIndex(Ce)),G.isMesh)k.wireframe===!0?(bt.setLineWidth(k.wireframeLinewidth*An()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(G.isLine){let rn=k.linewidth;rn===void 0&&(rn=1),bt.setLineWidth(rn*An()),G.isLineSegments?Te.setMode(U.LINES):G.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else G.isPoints?Te.setMode(U.POINTS):G.isSprite&&Te.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let rn=G._multiDrawStarts,Ft=G._multiDrawCounts,_n=G._multiDrawCount,_e=wt?M.get(wt).bytesPerElement:1,es=Wt.get(k).currentProgram.getUniforms();for(let un=0;un<_n;un++)es.setValue(U,"_gl_DrawID",un),Te.render(rn[un]/_e,Ft[un])}else if(G.isInstancedMesh)Te.renderInstances(Nt,ke,G.count);else if($.isInstancedBufferGeometry){let rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ft=Math.min($.instanceCount,rn);Te.renderInstances(Nt,ke,Ft)}else Te.render(Nt,ke)};function Pt(v,I,$,k){q!==null&&v.isNodeMaterial&&q.setObject(k,v),Ue===!0&&et.setState(v,$,!1),v.transparent===!0&&v.side===Mn&&v.forceSinglePass===!1?(v.side=Gn,v.needsUpdate=!0,ae(v,I,k),v.side=Gi,v.needsUpdate=!0,ae(v,I,k),v.side=Mn):ae(v,I,k)}this.compile=function(v,I,$=null){$===null&&($=v),q!==null&&q.renderStart(v,I,$),T=tt.get($),T.init(I),E.push(T),$.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),v!==$&&v.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),gn=this.localClippingEnabled,Ue=et.init(this.clippingPlanes,gn),Ue===!0&&et.setGlobalState(this.clippingPlanes,I),q!==null&&_t.render(T.state.shadowsArray,$,I);let k=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let St=G.material;if(St)if(Array.isArray(St))for(let Ut=0;Ut<St.length;Ut++){let ft=St[Ut];Pt(ft,$,I,G),k.add(ft)}else Pt(St,$,I,G),k.add(St)}),T=E.pop(),q!==null&&q.renderEnd(),k},this.compileAsync=function(v,I,$=null){let k=this.compile(v,I,$);return new Promise(G=>{function St(){if(k.forEach(function(Ut){let wt=Wt.get(Ut).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Ut)}),k.size===0){G(v);return}setTimeout(St,10)}Ee.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ut=null;function Mt(v){ut&&ut(v)}function Dt(){Ht.stop()}function Gt(){Ht.start()}let Ht=new sm;Ht.setAnimationLoop(Mt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(v){ut=v,z.setAnimationLoop(v),v===null?Ht.stop():Ht.start()},z.addEventListener("sessionstart",Dt),z.addEventListener("sessionend",Gt),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;q!==null&&q.renderStart(v,I);let $=z.enabled===!0&&z.isPresenting===!0,k=N!==null&&(nt===null||$)&&N.begin(R,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(I),I=z.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,nt),T=tt.get(v,E.length),T.init(I),T.state.textureUnits=Zt.getTextureUnits(),E.push(T),Be.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?nn.setFromArrayCamera(I):re.setFromProjectionMatrix(Be,pi,I.reversedDepth),gn=this.localClippingEnabled,Ue=et.init(this.clippingPlanes,gn),w=yt.get(v,x.length),w.init(),x.push(w),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Ut=R.xr.getDepthSensingMesh();Ut!==null&&vt(Ut,I,-1/0,R.sortObjects)}vt(v,I,0,R.sortObjects),w.finish(),q!==null&&q.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(jt,Ne),zn=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,zn&&P.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&et.beginShadows();let G=T.state.shadowsArray;if(_t.render(G,v,I),Ue===!0&&et.endShadows(),(k&&N.hasRenderPass())===!1){let Ut=w.opaque,ft=w.transmissive;if(T.setupLights(),I.isArrayCamera){let wt=I.cameras;if(ft.length>0)for(let Lt=0,Xt=wt.length;Lt<Xt;Lt++){let ie=wt[Lt];Jt(Ut,ft,v,ie)}zn&&P.render(v);for(let Lt=0,Xt=wt.length;Lt<Xt;Lt++){let ie=wt[Lt];Ot(w,v,ie,ie.viewport)}}else ft.length>0&&Jt(Ut,ft,v,I),zn&&P.render(v),Ot(w,v,I)}nt!==null&&B===0&&(Zt.updateMultisampleRenderTarget(nt),Zt.updateRenderTargetMipmap(nt)),k&&N.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),gt.resetDefaultState(),O=-1,J=null,E.pop(),E.length>0?(T=E[E.length-1],Zt.setTextureUnits(T.state.textureUnits),Ue===!0&&et.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,q!==null&&q.renderEnd()};function vt(v,I,$,k){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)$=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Ut=I.isArrayCamera?nn:re;if(!v.frustumCulled||v.intersectsFrustum(Ut)){k&&we.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Be);let ft=ct.update(v),wt=v.material;wt.visible&&w.push(v,ft,wt,$,we.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Ut=I.isArrayCamera?nn:re;if(!v.frustumCulled||v.intersectsFrustum(Ut)){let ft=ct.update(v),wt=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),we.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),we.copy(ft.boundingSphere.center)),we.applyMatrix4(v.matrixWorld).applyMatrix4(Be)),Array.isArray(wt)){let Lt=ft.groups;for(let Xt=0,ie=Lt.length;Xt<ie;Xt++){let Nt=Lt[Xt],se=wt[Nt.materialIndex];se&&se.visible&&w.push(v,ft,se,$,we.z,Nt,I)}}else wt.visible&&w.push(v,ft,wt,$,we.z,null,I)}}}let St=v.children;for(let Ut=0,ft=St.length;Ut<ft;Ut++)vt(St[Ut],I,$,k)}function Ot(v,I,$,k){let{opaque:G,transmissive:St,transparent:Ut}=v;T.setupLightsView($),Ue===!0&&et.setGlobalState(R.clippingPlanes,$),k&&bt.viewport(X.copy(k)),G.length>0&&ee(G,I,$),St.length>0&&ee(St,I,$),Ut.length>0&&ee(Ut,I,$),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Jt(v,I,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Nt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new ei(1,1,{generateMipmaps:!0,type:Nt?Ii:ai,minFilter:Vn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let St=T.state.transmissionRenderTarget[k.id],Ut=k.viewport||X;St.setSize(Ut.z*R.transmissionResolutionScale,Ut.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),wt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(Y),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),zn&&P.render($);let Xt=R.toneMapping;R.toneMapping=Vi;let ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ue===!0&&et.setGlobalState(R.clippingPlanes,k),ee(v,$,k),Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let se=0,ke=I.length;se<ke;se++){let Ce=I[se],{object:Te,geometry:rn,material:Ft,group:_n}=Ce;if(Ft.side===Mn&&Te.layers.test(k.layers)){let _e=Ft.side;Ft.side=Gn,Ft.needsUpdate=!0,ce(Te,$,k,rn,Ft,_n),Ft.side=_e,Ft.needsUpdate=!0,Nt=!0}}Nt===!0&&(Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St))}R.setRenderTarget(ft,wt,Lt),R.setClearColor(Y,ot),ie!==void 0&&(k.viewport=ie),R.toneMapping=Xt}function ee(v,I,$){let k=I.isScene===!0?I.overrideMaterial:null;for(let G=0,St=v.length;G<St;G++){let Ut=v[G],{object:ft,geometry:wt,group:Lt}=Ut,Xt=Ut.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),ft.layers.test($.layers)&&ce(ft,I,$,wt,Xt,Lt)}}function ce(v,I,$,k,G,St){q!==null&&G.isNodeMaterial&&q.setObject(v,G),v.onBeforeRender(R,I,$,k,G,St),v.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(R,I,$,k,v,St),G.transparent===!0&&G.side===Mn&&G.forceSinglePass===!1?(G.side=Gn,G.needsUpdate=!0,R.renderBufferDirect($,I,k,G,v,St),G.side=Gi,G.needsUpdate=!0,R.renderBufferDirect($,I,k,G,v,St),G.side=Mn):R.renderBufferDirect($,I,k,G,v,St),v.onAfterRender(R,I,$,k,G,St)}function ne(v){let I=0;for(let $ of v)$.texture!==null&&I++;return I}function ae(v,I,$){I.isScene!==!0&&(I=Bn);let k=Wt.get(v),G=T.state.lights,St=T.state.shadowsArray,Ut=G.state.version,ft=st.getParameters(v,G.state,St,I,$,T.state.lightProbeGridArray),wt=st.getProgramCacheKey(ft),Lt=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let Xt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=A.get(v.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Lt===void 0&&(v.addEventListener("dispose",lt),Lt=new Map,k.programs=Lt,k.programVariants=new Map);let ie=Lt.get(wt);if(ie!==void 0){if(k.currentProgram===ie&&k.lightsStateVersion===Ut)return ze(v,ft),ie}else ft.uniforms=st.getUniforms(v),q!==null&&v.isNodeMaterial&&q.build(v,$,ft),v.onBeforeCompile(ft,R),ie=st.acquireProgram(ft,wt),Lt.set(wt,ie),k.uniforms=ft.uniforms;let Nt=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Nt.clippingPlanes=et.uniform),ze(v,ft),k.needsLights=Fe(v),k.lightsStateVersion=Ut,k.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.sunLights.value=G.state.sun,Nt.sunLightShadows.value=G.state.sunShadow,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.sunShadowMatrix.value=G.state.sunShadowMatrix,Nt.sunShadowCascade.value=G.state.sunShadowCascade,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=ne(T.state.lightProbeGridArray),k.currentProgram=ie,k.uniformsList=null,ie}function he(v,I,$,k,G){let St=Wt.get(v),Ut=St.currentProgram.id+","+k+","+G,ft=St.programVariants.get(Ut);return ft===void 0?(ft=ae(v,I,$),St.programVariants.set(Ut,ft)):(St.currentProgram=ft,St.uniformsList=null,St.outputColorSpace=k,St.toneMapping=G),ft}function Je(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=xa.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ze(v,I){let $=Wt.get(v);$.outputColorSpace=I.outputColorSpace,$.batching=I.batching,$.batchingColor=I.batchingColor,$.instancing=I.instancing,$.instancingColor=I.instancingColor,$.instancingMorph=I.instancingMorph,$.skinning=I.skinning,$.morphTargets=I.morphTargets,$.morphNormals=I.morphNormals,$.morphColors=I.morphColors,$.morphTargetsCount=I.morphTargetsCount,$.numClippingPlanes=I.numClippingPlanes,$.numIntersection=I.numClipIntersection,$.vertexAlphas=I.vertexAlphas,$.vertexTangents=I.vertexTangents,$.toneMapping=I.toneMapping}function De(v,I,$,k,G){I.isScene!==!0&&(I=Bn),Zt.resetTextureUnits();let St=I.fog,Ut=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,ft=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:de.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Lt=A.get(k.envMap||Ut,wt),Xt=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ie=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Nt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,ke=!!$.morphAttributes.color,Ce=Vi;k.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Te=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,rn=Te!==void 0?Te.length:0,Ft=Wt.get(k),_n=T.state.lights;if(Ue===!0&&(gn===!0||v!==J)){let Ye=v===J&&k.id===O;et.setState(k,v,Ye)}let _e=!1,es=!1;k.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==Lt||k.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==et.numPlanes||Ft.numIntersection!==et.numIntersection)||Ft.vertexAlphas!==Xt||Ft.vertexTangents!==ie||Ft.morphTargets!==Nt||Ft.morphNormals!==se||Ft.morphColors!==ke||Ft.morphTargetsCount!==rn||Ft.numLightProbeGrids!==ne(T.state.lightProbeGridArray)?_e=!0:(Ft.outputColorSpace!==ft||Ft.toneMapping!==Ce)&&(es=!0):(_e=!0,Ft.__version=k.version);let un=Ft.currentProgram;(_e===!0||es===!0)&&(un=es===!0?he(k,I,G,ft,Ce):ae(k,I,G),q&&k.isNodeMaterial&&q.onUpdateProgram(k,un,Ft));let Pr=!1,Is=!1,nr=!1,xe=un.getUniforms(),xn=Ft.uniforms;if(bt.useProgram(un.program)&&(Pr=!0,Is=!0,nr=!0),k.id!==O&&(O=k.id,Is=!0),Pr||J!==v){bt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),xe.setValue(U,"projectionMatrix",v.projectionMatrix),xe.setValue(U,"viewMatrix",v.matrixWorldInverse);let dn=xe.map.cameraPosition;dn!==void 0&&dn.setValue(U,Jn.setFromMatrixPosition(v.matrixWorld)),Ie.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&xe.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),J!==v&&(J=v,Is=!0,nr=!0)}if(Ft.needsLights&&(_n.state.sunShadowMap.length>0&&xe.setValue(U,"sunShadowMap",_n.state.sunShadowMap,Zt),_n.state.directionalShadowMap.length>0&&xe.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,Zt),_n.state.spotShadowMap.length>0&&xe.setValue(U,"spotShadowMap",_n.state.spotShadowMap,Zt),_n.state.pointShadowMap.length>0&&xe.setValue(U,"pointShadowMap",_n.state.pointShadowMap,Zt)),G.isSkinnedMesh){xe.setOptional(U,G,"bindMatrix"),xe.setOptional(U,G,"bindMatrixInverse");let Ye=G.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),xe.setValue(U,"boneTexture",Ye.boneTexture,Zt))}G.isBatchedMesh&&(xe.setOptional(U,G,"batchingTexture"),xe.setValue(U,"batchingTexture",G._matricesTexture,Zt),xe.setOptional(U,G,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",G._indirectTexture,Zt),xe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",G._colorsTexture,Zt));let Si=$.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&it.update(G,$,un),(Is||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,xe.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(xn.envMapIntensity.value=I.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=KM()),Is){if(xe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ft.needsLights&&Ve(xn,nr),St&&k.fog===!0&&mt.refreshFogUniforms(xn,St),mt.refreshMaterialUniforms(xn,k,Tt,kt,T.state.transmissionRenderTarget[v.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ye=y,dn=0;for(let ns of T.state.lightProbeGridArray)ns.texture!==null&&(Ye.textures[dn]=ns.texture,Ye.min[dn]=ns.boundingBox.min,Ye.max[dn]=ns.boundingBox.max,Ye.resolution[dn]=ns.resolution,dn++);for(let ns in Ye)Ye[ns].length=dn;xn.probesSH.value=Ye.textures,xn.probesMin.value=Ye.min,xn.probesMax.value=Ye.max,xn.probesResolution.value=Ye.resolution}xa.upload(U,Je(Ft),xn,Zt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(xa.upload(U,Je(Ft),xn,Zt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&xe.setValue(U,"center",G.center),xe.setValue(U,"modelViewMatrix",G.modelViewMatrix),xe.setValue(U,"normalMatrix",G.normalMatrix),xe.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Ye=k.uniformsGroups;for(let dn=0,ns=Ye.length;dn<ns;dn++){let of=Ye[dn];Z.update(of,un),Z.bind(of,un)}}return un}function Ve(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Fe(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,I,$){let k=Wt.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Wt.get(v.texture).__webglTexture=I,Wt.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let $=Wt.get(v);$.__webglFramebuffer=I,$.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,$=0){nt=v,W=I,B=$;let k=null,G=!1,St=!1;if(v){let ft=Wt.get(v);if(ft.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),X.copy(v.viewport),ht.copy(v.scissor),It=v.scissorTest,bt.viewport(X),bt.scissor(ht),bt.setScissorTest(It),O=-1;return}else if(ft.__webglFramebuffer===void 0)Zt.setupRenderTarget(v);else if(ft.__hasExternalTextures)Zt.rebindTextures(v,Wt.get(v.texture).__webglTexture,Wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Xt=v.depthTexture;if(ft.__boundDepthTexture!==Xt){if(Xt!==null&&Wt.has(Xt)&&(v.width!==Xt.image.width||v.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(v)}}let wt=v.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(St=!0);let Lt=Wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Lt[I])?k=Lt[I][$]:k=Lt[I],G=!0):v.samples>0&&Zt.useMultisampledRTT(v)===!1?k=Wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Lt)?k=Lt[$]:k=Lt,X.copy(v.viewport),ht.copy(v.scissor),It=v.scissorTest}else X.copy(Vt).multiplyScalar(Tt).floor(),ht.copy(me).multiplyScalar(Tt).floor(),It=ge;if($!==0&&(k=K),bt.bindFramebuffer(U.FRAMEBUFFER,k)&&bt.drawBuffers(v,k),bt.viewport(X),bt.scissor(ht),bt.setScissorTest(It),G){let ft=Wt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,$)}else if(St){let ft=I;for(let wt=0;wt<v.textures.length;wt++){let Lt=Wt.get(v.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Lt.__webglTexture,$,ft)}}else if(v!==null&&$!==0){let ft=Wt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,$)}O=-1};function sn(v){let I=Wt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Ie.textureFormatReadable(v.format),I.__typeReadable=Ie.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,$,k,G,St,Ut,ft=0){if(!(v&&v.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ut!==void 0&&(wt=wt[Ut],Array.isArray(wt)&&(wt=wt[0])),wt){bt.bindFramebuffer(U.FRAMEBUFFER,wt);try{let Lt=v.textures[ft],Xt=Lt.format,ie=Lt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Nt=sn(Lt);if(Nt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-k&&$>=0&&$<=v.height-G&&U.readPixels(I,$,k,G,dt.convert(Xt),dt.convert(ie),St)}finally{let Lt=nt!==null?Wt.get(nt).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(v,I,$,k,G,St,Ut,ft=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ut!==void 0&&(wt=wt[Ut],Array.isArray(wt)&&(wt=wt[0])),wt)if(I>=0&&I<=v.width-k&&$>=0&&$<=v.height-G){bt.bindFramebuffer(U.FRAMEBUFFER,wt);let Lt=v.textures[ft],Xt=Lt.format,ie=Lt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Nt=sn(Lt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),U.readPixels(I,$,k,G,dt.convert(Xt),dt.convert(ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ke=nt!==null?Wt.get(nt).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,ke);let Ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ap(U,Ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(se),U.deleteSync(Ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,$=0){let k=Math.pow(2,-$),G=Math.floor(v.image.width*k),St=Math.floor(v.image.height*k),Ut=I!==null?I.x:0,ft=I!==null?I.y:0;Zt.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ut,ft,G,St),bt.unbindTexture()},this.copyTextureToTexture=function(v,I,$=null,k=null,G=0,St=0){let Ut,ft,wt,Lt,Xt,ie,Nt,se,ke,Ce=v.isCompressedTexture?v.mipmaps[St]:v.image;if($!==null)Ut=$.max.x-$.min.x,ft=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Lt=$.min.x,Xt=$.min.y,ie=$.isBox3?$.min.z:0;else{let xe=Math.pow(2,-G);Ut=Math.floor(Ce.width*xe),ft=Math.floor(Ce.height*xe),v.isDataArrayTexture?wt=Ce.depth:v.isData3DTexture?wt=Math.floor(Ce.depth*xe):wt=1,Lt=0,Xt=0,ie=0}k!==null?(Nt=k.x,se=k.y,ke=k.z):(Nt=0,se=0,ke=0);let Te=dt.convert(I.format),rn=dt.convert(I.type),Ft;I.isData3DTexture?(Zt.setTexture3D(I,0),Ft=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Zt.setTexture2DArray(I,0),Ft=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(I,0),Ft=U.TEXTURE_2D),bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let _n=bt.getParameter(U.UNPACK_ROW_LENGTH),_e=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),es=bt.getParameter(U.UNPACK_SKIP_PIXELS),un=bt.getParameter(U.UNPACK_SKIP_ROWS),Pr=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Is=v.isDataArrayTexture||v.isData3DTexture,nr=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let xe=Wt.get(v),xn=Wt.get(I),Si=Wt.get(xe.__renderTarget),Ye=Wt.get(xn.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let dn=0;dn<wt;dn++)Is&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.get(v).__webglTexture,G,ie+dn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.get(I).__webglTexture,St,ke+dn)),U.blitFramebuffer(Lt,Xt,Lt+Ut,Xt+ft,Nt,se,Nt+Ut,se+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Wt.has(v)){let xe=Wt.get(v),xn=Wt.get(I);bt.bindFramebuffer(U.READ_FRAMEBUFFER,D),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Si=0;Si<wt;Si++)Is?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.__webglTexture,G,ie+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,G),nr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xn.__webglTexture,St,ke+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xn.__webglTexture,St),G!==0?U.blitFramebuffer(Lt,Xt,Lt+Ut,Xt+ft,Nt,se,Nt+Ut,se+ft,U.COLOR_BUFFER_BIT,U.NEAREST):nr?U.copyTexSubImage3D(Ft,St,Nt,se,ke+Si,Lt,Xt,Ut,ft):U.copyTexSubImage2D(Ft,St,Nt,se,Lt,Xt,Ut,ft);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else nr?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(Ft,St,Nt,se,ke,Ut,ft,wt,Te,rn,Ce.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,St,Nt,se,ke,Ut,ft,wt,Te,Ce.data):U.texSubImage3D(Ft,St,Nt,se,ke,Ut,ft,wt,Te,rn,Ce):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Nt,se,Ut,ft,Te,rn,Ce.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Nt,se,Ce.width,Ce.height,Te,Ce.data):U.texSubImage2D(U.TEXTURE_2D,St,Nt,se,Ut,ft,Te,rn,Ce);bt.pixelStorei(U.UNPACK_ROW_LENGTH,_n),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,es),bt.pixelStorei(U.UNPACK_SKIP_ROWS,un),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,Pr),St===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Ft),bt.unbindTexture()},this.initRenderTarget=function(v){Wt.get(v).__webglFramebuffer===void 0&&Zt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Zt.setTextureCube(v,0):v.isData3DTexture?Zt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Zt.setTexture2DArray(v,0):Zt.setTexture2D(v,0),bt.unbindTexture()},this.resetState=function(){W=0,B=0,nt=null,bt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var gm={type:"change"},pd={type:"start"},xm={type:"end"},ah=new zs,_m=new vn,JM=Math.cos(70*zo.DEG2RAD),cn=new C,$n=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fd=1e-6,oh=class extends To{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mi.ROTATE,MIDDLE:mi.DOLLY,RIGHT:mi.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new ti,this._lastTargetPosition=new C,this._quat=new ti().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fa,this._sphericalDelta=new fa,this._scale=1,this._panOffset=new C,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new C,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QM.bind(this),this._onPointerDown=jM.bind(this),this._onPointerUp=tS.bind(this),this._onContextMenu=oS.bind(this),this._onMouseWheel=iS.bind(this),this._onKeyDown=sS.bind(this),this._onTouchStart=rS.bind(this),this._onTouchMove=aS.bind(this),this._onMouseDown=eS.bind(this),this._onMouseMove=nS.bind(this),this._interceptControlDown=lS.bind(this),this._interceptControlUp=cS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gm),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=cn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ah.origin.copy(this.object.position),ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ah.direction))<JM?this.object.lookAt(this.target):(_m.setFromNormalAndCoplanarPoint(this.object.up,this.target),ah.intersectPlane(_m,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fd||this._lastTargetPosition.distanceToSquared(this.target)>fd?(this.dispatchEvent(gm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$n/60*this.autoRotateSpeed*t:$n/60/60*this.autoRotateSpeed}_getZoomFactor(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomFactor(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomFactor(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomFactor(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomFactor(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function jM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function QM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function tS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xm),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function eS(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Se.DOLLY;break;case mi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}break;case mi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(pd)}function nS(n){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function iS(n){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(n.preventDefault(),this.dispatchEvent(pd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(xm))}function sS(n){this.enabled!==!1&&this._handleKeyDown(n)}function rS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(n),this.state=Se.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(n),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Se.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(pd)}function aS(n){switch(this._trackPointer(n),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Se.NONE}}function oS(n){this.enabled!==!1&&n.preventDefault()}function lS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var md=new vn,lh=new ur,ya=new pt,gd=new C,ch=class extends oh{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:mi.PAN,MIDDLE:mi.DOLLY,RIGHT:mi.ROTATE},this.touches={ONE:Ci.PAN,TWO:Ci.DOLLY_ROTATE},this._panWorldStart=new C}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;md.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();ya.x=(t.clientX-i.left)/i.width*2-1,ya.y=-((t.clientY-i.top)/i.height)*2+1,lh.setFromCamera(ya,this.object),lh.ray.intersectPlane(md,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();ya.x=(t.clientX-i.left)/i.width*2-1,ya.y=-((t.clientY-i.top)/i.height)*2+1,lh.setFromCamera(ya,this.object),lh.ray.intersectPlane(md,gd)&&(gd.sub(this._panWorldStart),this._panOffset.copy(gd).negate(),this.update())}};var vm=new ni,hh=new C,ms=class extends hr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Me(t,3)),this.setAttribute("uv",new Me(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=new Xs(e,6,1);return this.setAttribute("instanceStart",new ii(i,3,0)),this.setAttribute("instanceEnd",new ii(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=new Xs(e,6,1);return this.setAttribute("instanceColorStart",new ii(i,3,0)),this.setAttribute("instanceColorEnd",new ii(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Mo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),vm.setFromBufferAttribute(e),this.boundingBox.union(vm))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hh.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hh)),hh.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Et.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Wn.line={uniforms:ko.merge([Et.common,Et.fog,Et.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var gs=class extends $e{constructor(t){super({type:"LineMaterial",uniforms:ko.clone(Wn.line.uniforms),vertexShader:Wn.line.vertexShader,fragmentShader:Wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var _d=new fe,ym=new C,Mm=new C,Sn=new fe,bn=new fe,Xi=new fe,xd=new C,vd=new Re,wn=new Eo,Sm=new C,uh=new ni,dh=new Ai,qi=new fe,Yi,_r;function bm(n,t,e){return qi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),qi.multiplyScalar(1/qi.w),qi.x=_r/e.width,qi.y=_r/e.height,qi.applyMatrix4(n.projectionMatrixInverse),qi.multiplyScalar(1/qi.w),Math.abs(Math.max(qi.x,qi.y))}function hS(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,l=a;o<l;o++){wn.start.fromBufferAttribute(s,o),wn.end.fromBufferAttribute(r,o),wn.applyMatrix4(e);let c=new C,h=new C;Yi.distanceSqToSegment(wn.start,wn.end,h,c),h.distanceTo(c)<_r*.5&&t.push({point:h,pointOnLine:c,distance:Yi.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function uS(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),f=-t.near;Yi.at(1,Xi),Xi.w=1,Xi.applyMatrix4(t.matrixWorldInverse),Xi.applyMatrix4(i),Xi.multiplyScalar(1/Xi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,Xi.z=0,xd.copy(Xi),vd.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,u=h;d<u;d++){if(Sn.fromBufferAttribute(l,d),bn.fromBufferAttribute(c,d),Sn.w=1,bn.w=1,Sn.applyMatrix4(vd),bn.applyMatrix4(vd),Sn.z>f&&bn.z>f)continue;if(Sn.z>f){let b=Sn.z-bn.z,y=(Sn.z-f)/b;Sn.lerp(bn,y)}else if(bn.z>f){let b=bn.z-Sn.z,y=(bn.z-f)/b;bn.lerp(Sn,y)}Sn.applyMatrix4(i),bn.applyMatrix4(i),Sn.multiplyScalar(1/Sn.w),bn.multiplyScalar(1/bn.w),Sn.x*=r.x/2,Sn.y*=r.y/2,bn.x*=r.x/2,bn.y*=r.y/2,wn.start.copy(Sn),wn.start.z=0,wn.end.copy(bn),wn.end.z=0;let _=wn.closestPointToPointParameter(xd,!0);wn.at(_,Sm);let m=zo.lerp(Sn.z,bn.z,_),g=m>=-1&&m<=1,S=xd.distanceTo(Sm)<_r*.5;if(g&&S){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(c,d),wn.start.applyMatrix4(a),wn.end.applyMatrix4(a);let b=new C,y=new C;Yi.distanceSqToSegment(wn.start,wn.end,y,b),e.push({point:y,pointOnLine:b,distance:Yi.origin.distanceTo(y),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var xr=class extends Xe{constructor(t=new ms,e=new gs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)ym.fromBufferAttribute(e,a),Mm.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+ym.distanceTo(Mm);let r=new Xs(s,2,1);return t.setAttribute("instanceDistanceStart",new ii(r,1,0)),t.setAttribute("instanceDistanceEnd",new ii(r,1,1)),this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Yi=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;_r=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),dh.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=_r*.5;else{let f=Math.max(s.near,dh.distanceToPoint(Yi.origin));c=bm(s,f,l.resolution)}if(dh.radius+=c,Yi.intersectsSphere(dh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),uh.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=_r*.5;else{let f=Math.max(s.near,uh.distanceToPoint(Yi.origin));h=bm(s,f,l.resolution)}uh.expandByScalar(h),Yi.intersectsBox(uh)!==!1&&(i?hS(this,e):uS(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(_d),this.material.uniforms.resolution.value.set(_d.z,_d.w))}};var Tm=(n,t,e)=>n<t?t:n>e?e:n,Ys=(n,t=0,e=n.length)=>{t=Math.max(0,t|0),e=Math.min(n.length,e|0);let i=t;for(let s=t;s<e;s++)n[s]>n[i]&&(i=s);return i},wm=(n,t=0,e=n.length)=>{t=Math.max(0,t|0),e=Math.min(n.length,e|0);let i=t;for(let s=t;s<e;s++)n[s]<n[i]&&(i=s);return i},gi=(n,t)=>Math.round(n/Math.max(1,t)*100),Em=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1],be={solar:"#f2b52c",wind:"#1fa37e",batt:"#8f52d6",gas:"#e0612f",hydro:"#3a64c9",nuc:"#3a64c9",geo:"#3a64c9",imp:"#8c96a3",alert:"#d0573a",night:"#5b6bb0",clean:"#3e9f62"},fh=[["overview","Overview","Everything at once: the real lines, the plants and the day's power mix."],["supply","Supply","Where the power is coming from right now. Brighter plants are working harder."],["demand","Demand","Where power is being used: each glow is one region's share of the grid."],["flow","Flow","How power moves, in a simple model: brighter lines carry more."],["storage","Storage","Battery yards soak up midday sun and give it back after dark."],["clean","Clean power","How much of the power made in California right now is carbon-free."],["who","Who runs what","Which utility delivers power to each part of the state, from the state energy commission's public map."]],dS=()=>1,ph={overview:{wash:0,pm:dS,pp:.85,lay:[1,1,0]},supply:{wash:.22,pm:()=>1.25,pp:.3,lay:[1,1,1]},demand:{wash:.38,pm:()=>.3,pp:.2,lay:[1,1,0]},flow:{wash:.3,pm:()=>.55,pp:1.25,lay:[1,1,0]},storage:{wash:.35,pm:n=>n==="B"?1.6:.15,pp:1,pf:"B",lay:[1,1,0]},clean:{wash:.25,pm:()=>1.1,pp:.45,lay:[1,1,0]},who:{wash:0,pm:()=>0,pp:0,lay:[1,0,0]}};function Xo(n,t,e){let i=n.reg.sh[t],s=Tm(e/12-.5,0,23),r=Math.floor(s),a=Math.min(23,r+1);return i[r]+(i[a]-i[r])*(s-r)}var Am=n=>{let t=n.s+n.w+n.o+n.h+n.n;return t/Math.max(1,t+n.g)},yd=[["n","Northern and Central California"],["s","Southern California"],["d","the San Diego area"]];function fS(n,t,e,i){let[s,r,a]=n,o=Math.round((Date.UTC(s,r-1,a)-Date.UTC(s,0,0))/864e5),l=2*Math.PI/365*(o-1+.25),c=Math.PI/180,h=229.18*(75e-6+.001868*Math.cos(l)-.032077*Math.sin(l)-.014615*Math.cos(2*l)-.040849*Math.sin(2*l)),f=.006918-.399912*Math.cos(l)+.070257*Math.sin(l)-.006758*Math.cos(2*l)+907e-6*Math.sin(2*l)-.002697*Math.cos(3*l)+.00148*Math.sin(3*l),d=Math.acos(Math.cos(90.833*c)/(Math.cos(t*c)*Math.cos(f))-Math.tan(t*c)*Math.tan(f))/c;return 720-4*(e-d)-h+i*60}function Rm(n,t,e,i,s,r){let a=[],o=n.solar,l=Ys(o),c=o[l],h=o.findIndex(g=>g>c*.04);h<0&&(h=72);let f=-1;for(let g=l;g<t;g++)if(o[g]<c*.04){f=g;break}let d=(g,S,b,y,w)=>{g>=0&&g<t&&a.push({i:g,title:S,text:b,col:y,keep:w})};n.storm?d(Math.max(0,h-12),"An atmospheric river","Feb 5, 2024 fell in the middle of a powerful winter storm. The day before, high winds cut power to more than 1.3 million customers. Here's California's main grid that day, hour by hour.",be.hydro,!0):d(Math.max(0,h-12),n.heat?"A record heat wave":"A winter weekday",n.heat?"Sept 6, 2022 was the peak of a long heat wave, and California set a record for electricity use. Here's that day, five minutes at a time.":`Short days, a low sun and a demand peak right after dark. Here's ${n.tabDate.replace(/, \d{4}$/,"")}, five minutes at a time.`,n.heat?be.alert:be.night,!0),d(h,n.storm?"A gray sunrise":"Sunrise",n.storm?"Under thick clouds, the solar fields barely get going.":"The sun clears the Sierra and solar fields in the deserts and the Central Valley start to climb.",be.solar);let u=wm(n.batt,h,Math.min(t,l+30));n.batt[u]<-300&&d(u,"Batteries charge",`Battery yards soak up ${r(n.batt[u])} of sunshine to save for the evening.`,be.batt),n.storm?d(l,c<.6*n.ref.solarPk?"Solar, cut in half":"Solar, held back",`Solar peaks at just ${r(c)}. Three days later, under clear skies, it hit ${r(n.ref.solarPk)}.`,be.solar,!0):d(l,"Solar peak",`Solar hits ${r(c)}. Renewables are covering ${Math.round(100*n.ren[l]/n.dem[l])}% of what the state is using.`,be.solar);let p=Ys(n.dem);if(n.heat){let g=i(p);d(p,"Peak demand",`Demand reaches ${r(g.d)}, the high point of the day. Gas plants are running at ${r(g.g)} and ${r(g.i)} is flowing in from other states.`,be.gas,!0),n.alert!=null&&n.alert+4<t&&(d(n.alert,"Emergency alert","An emergency alert goes out to millions of phones asking Californians to cut back on power.",be.alert,!0),d(n.alert+4,"The state answers",`Demand falls ${r(n.dem[n.alert+1]-n.dem[n.alert+4])} in the next 15 minutes.`,be.alert,!0))}else if(f>0){let g=wm(e,l,f),S=Ys(e,f,t);if(d(f,"Sunset",`Solar fades fast. The power the state needs from everything else climbs ${r(e[S]-e[g])} from the afternoon low.`,"#e88a3a"),n.storm){let b=Ys(n.gas,f,t);d(b,"Gas fills the gap",`Demand peaks at ${r(n.dem[p])} and gas plants climb to ${r(n.gas[b])}, about ${r(n.gas[b]-n.ref.gasPk)} more than their evening peak on clear Feb 8.`,be.gas,!0);let y=Ys(n.hydro);d(y,"Hydro steps up",`Hydro dams are making ${r(n.hydro[y])}, more than the ${r(n.ref.hydroPk)} they peaked at on clear Feb 8.`,be.hydro)}else p>f&&d(p,"Evening peak",`Demand peaks at ${r(n.dem[p])} as people get home and the lights come on.`,be.gas)}let _=Ys(n.batt,l,t);if(n.batt[_]>500&&d(_,n.storm?"Not much to give back":"Batteries take over",n.storm?`With so little sun to store, batteries give back only ${r(n.batt[_])}. On clear Feb 8 they gave back ${r(n.ref.battPk)}.`:`With the sun going down, battery yards feed ${r(n.batt[_])} back into the grid.`,be.batt),n.heat&&n.ymd){let g=fS(n.ymd,37.81,-122.48,n.tz),S=Math.floor(g/5),b=Math.floor(g/60),y=Math.floor(g%60);S>_+6&&S<t&&d(S,"Sunset over the Bay",`The sun sets behind the Golden Gate at ${b-12}:${String(y).padStart(2,"0")} PM. Solar is nearly gone, batteries are giving back ${r(n.batt[S])}, and Northern and Central California is still using ${r(n.dem[S]*Xo(n,"n",S))}.`,"#e88a3a")}n.heat&&t>264&&d(264,"Night",`By 10 PM demand is down to ${r(n.dem[264])} and the peak has passed.`,be.night),a.sort((g,S)=>g.i-S.i);let m=[];for(let g of a){let S=m[m.length-1];S&&g.i-S.i<6&&!g.keep||m.push(g)}return{list:m,rise:h}}function Cm(n,t,e,i,s,r,a,o,l){let c=Math.round(s/12),h=yd.map(([f,d])=>({name:d,mw:i.d*l(t,f,s)}));switch(n){case"supply":{let f=[["solar",i.s],["wind",i.w],["natural gas",i.g],["large hydro",i.h],["nuclear",i.n],["power from other states",i.i],["batteries",i.b],["other renewables",i.o]].filter(d=>d[1]>150).sort((d,u)=>u[1]-d[1]).slice(0,3);return{k:c,title:"Supply",col:be.solar,text:`The biggest sources right now are ${Em(f.map(([d,u])=>`${d} (${r(u)})`))}.`+(i.s>300?` Solar alone is covering ${gi(i.s,i.d)}% of demand.`:" The sun is down, so solar is out.")}}case"demand":{let f=t.dem[Math.min(e-1,Math.round(s)+6)]-t.dem[Math.max(0,Math.round(s)-6)],d=Ys(t.dem),u=t.reg&&t.reg.typical;return{k:c,title:"Demand",col:be.gas,text:`The grid is using ${r(i.d)}${f>500?" and climbing":f<-500?" and falling":""}.${u?" On a typical early-December weekday at this hour, Southern California takes about":" Southern California takes"} ${gi(h[1].mw,i.d)}%, Northern and Central California ${gi(h[0].mw,i.d)}% and the San Diego area ${gi(h[2].mw,i.d)}%. Today's peak: ${r(t.dem[d])} at ${a(d)}.`}}case"flow":return{k:c,title:"Flow, in a simple model",col:"#6b5fd0",text:(i.i>=0?`${r(i.i)} is flowing in from other states, ${gi(i.i,i.d)}% of what the grid is using.`:`California is sending ${r(i.i)} to other states.`)+" "+(i.s>2e3?"Solar from the deserts and the Central Valley rides the big 500 kV lines toward the cities.":"With the sun down, gas, hydro, batteries and power from other states carry the load toward the cities.")};case"storage":{let f=Ys(t.batt);return{k:c,title:"Storage",col:be.batt,text:(i.b<-80?`Batteries are charging at ${r(i.b)}, soaking up sun to use after dark.`:i.b>80?`Batteries are giving ${r(i.b)} back to the grid, ${gi(i.b,i.d)}% of what it's using.`:"Batteries are mostly idle right now.")+(t.battLumped?" In this day's federal data they share a category with a little else.":` They're roughly ${Math.round(o(s)*100)}% full.`)+` The day's biggest push back: ${r(t.batt[f])} at ${a(f)}.`}}case"clean":{let f=Am(i),d=[["solar",i.s],["wind",i.w],["hydro",i.h],["nuclear",i.n],["other renewables",i.o]].filter(u=>u[1]>150).sort((u,p)=>p[1]-u[1]).slice(0,3).map(u=>u[0]);return{k:c,title:"Clean power",col:be.clean,text:`${Math.round(f*100)}% of the power made in California right now is carbon-free, mostly ${Em(d)}. Gas makes the other ${r(i.g)}.`+(i.i>0?` Another ${r(i.i)} comes from other states, and this data doesn't say how it was made.`:"")+(t.battLumped?" Geothermal isn't broken out for this day.":"")}}case"who":return{k:c,title:"Who runs what",col:"#e6b25a",text:`Three investor-owned utilities serve most Californians: one in the north, one in the south, one around San Diego. Their areas are using ${t.reg&&t.reg.typical?"about ":""}${r(h[0].mw)}, ${r(h[1].mw)} and ${r(h[2].mw)} right now.`}}return{k:c,title:"At a glance",col:i.s>300?be.solar:be.night,text:(i.s>300?`Solar is covering ${gi(i.s,i.d)}% of demand and wind ${gi(i.w,i.d)}%. `:`The sun is down. Wind is covering ${gi(i.w,i.d)}% of demand. `)+(i.b<-80?`Batteries are charging at ${r(i.b)}.`:i.b>80?`Batteries are giving ${r(i.b)} back.`:"Batteries are mostly idle.")}}function Pm(n,t,e,i,s,r,a){let o=t.battLumped?`${gi(e.s+e.w,e.d)}% from solar and wind`:`${gi(e.s+e.w+e.o,e.d)}% from solar, wind and other renewables`,l=[[be.solar,e.s],[be.wind,e.w],[be.geo,e.o],[be.hydro,e.h],[be.nuc,e.n],[be.batt,Math.max(0,e.b)],[be.gas,e.g],[be.imp,Math.max(0,e.i)]],c=l.reduce((f,d)=>f+d[1],0)||1,h=l.map(([f,d])=>[f,d/c]);switch(n){case"storage":return t.battLumped?{lab:"Batteries and other",big:e.b<-80?"Charging "+r(e.b):e.b>80?"Giving "+r(e.b):"Idle",sub:"No charge-level estimate for this day",meter:[]}:{lab:"Batteries",big:e.b<-80?"Charging "+r(e.b):e.b>80?"Giving "+r(e.b):"Idle",sub:`About ${Math.round(s(i)*100)}% full`,meter:[[be.batt,s(i)]]};case"clean":{let f=Am(e);return{lab:"Carbon-free share",big:Math.round(f*100)+"%",sub:"of the power made in California right now",meter:[[be.clean,f],["#c9c2b6",1-f]]}}case"demand":{let f=yd.map(([d,u])=>[u,e.d*a(t,d,i)]).sort((d,u)=>u[1]-d[1])[0];return{lab:"Grid demand",big:r(e.d),sub:`Largest: ${f[0].replace(/^the /,"")}, ${r(f[1])}`,meter:[["#e2683c",Tm(e.d/52e3,0,1)]]}}case"who":{let f=yd.map(([d])=>r(e.d*a(t,d,i)));return{lab:"Grid demand",big:r(e.d),sub:`North ${f[0]} \xB7 South ${f[1]} \xB7 San Diego ${f[2]}`,meter:h}}case"flow":return{lab:"From other states",big:r(e.i),sub:`${gi(e.i,e.d)}% of what the grid is using`,meter:h}}return{lab:"Grid demand",big:r(e.d),sub:o,meter:h}}var Zs=(n,t,e)=>n<t?t:n>e?e:n,Li=(n,t,e)=>n+(t-n)*e;function Im({scene:n,D:t,hubY:e,inHub:i,HY:s,U:r,lineMats:a,auxImg:o}){let l=t.frame,c=l.x0,h=l.z0,f=(Z,at)=>[c+Z/1e3,h+at/1e3],d=3.3/1e3,u=2.6/1e3,p=2.2/1e3,_=(()=>{let Z=document.createElement("canvas"),at=o.width,z=o.height;Z.width=at,Z.height=z;let rt=Z.getContext("2d",{willReadFrequently:!0});rt.drawImage(o,0,0);let Q=rt.getImageData(0,0,at,z).data,V=l.w/at*l.tex,lt=(Bt,zt)=>{let Pt=Math.floor((Bt-c)/V),ut=Math.floor((zt-h)/V);return Pt<0||ut<0||Pt>=at||ut>=z?-99:(Q[(ut*at+Pt)*4]-128)*4};return lt.solar=(Bt,zt)=>{let Pt=Math.floor((Bt-c)/V),ut=Math.floor((zt-h)/V);if(Pt<0||ut<0||Pt>=at||ut>=z)return!1;let Mt=Q[(ut*at+Pt)*4+2];return Mt>90&&Mt<170},lt})(),m=new aa(s.a,s.nx,s.nz,Po,oi);m.minFilter=m.magFilter=tn,m.needsUpdate=!0;let g={uSun:{value:new C(-.5,.7,-.5).normalize()},uShDir:{value:new C(.5,1,.5)},uShA:{value:.3},uNight:r.uNight,uTint:r.uTint,uHaze:r.uHaze,uHazeD:r.uHazeD,uHazeC:r.uHazeC,uHY:{value:m},uHYB:{value:new fe(s.x0,s.z0,s.gm,0)},uRot:{value:0},uT:{value:0},uVis:{value:1}},S=`uniform vec3 uSun, uTint, uHazeC; uniform float uNight, uHaze; uniform vec2 uHazeD;
    vec3 lit(vec3 c, vec3 n, float d) {
      float df = max(dot(n, uSun), 0.);
      vec3 col = c * (.6 + .5 * df + .06 * n.y) * uTint;
      vec3 nc = c * vec3(.17, .2, .31) * (.7 + .5 * max(dot(n, normalize(vec3(-.4, .8, -.3))), 0.)) + vec3(.02, .025, .045);
      col = mix(col, nc, uNight);
      return mix(col, mix(uHazeC, vec3(.1, .12, .19), uNight), uHaze * smoothstep(uHazeD.x, uHazeD.y, d));
    }`,b=`uniform sampler2D uHY; uniform vec4 uHYB;
    float hy(vec2 p) {
      vec2 f = (p - uHYB.xy) / uHYB.z; ivec2 sz = textureSize(uHY, 0);
      f = clamp(f, vec2(0.), vec2(sz - 1) - .001); ivec2 i = ivec2(floor(f)); vec2 u = fract(f);
      float a = texelFetch(uHY, i, 0).r, b = texelFetch(uHY, i + ivec2(1, 0), 0).r, c = texelFetch(uHY, i + ivec2(0, 1), 0).r, e = texelFetch(uHY, i + ivec2(1, 1), 0).r;
      return mix(mix(a, b, u.x), mix(c, e, u.x), u.y);
    }`,y=`attribute vec3 iP; attribute vec4 iA; attribute vec2 iR; uniform float uRot;
    vec3 place(vec3 p) {
      #ifdef ROTOR
      float a = uRot * iR.y + iR.x, ca = cos(a), sa = sin(a);
      p = vec3(p.x, p.y * ca - p.z * sa, p.y * sa + p.z * ca);
      #endif
      p *= iA.yzw;
      float c = cos(iA.x), s = sin(iA.x);
      return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + iP;
    }
    vec3 turn(vec3 n) {
      #ifdef ROTOR
      float a = uRot * iR.y + iR.x, ca = cos(a), sa = sin(a);
      n = vec3(n.x, n.y * ca - n.z * sa, n.y * sa + n.z * ca);
      #endif
      float c = cos(iA.x), s = sin(iA.x);
      return vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
    }`;function w(Z,at){return new $e({uniforms:g,defines:{...Z?{INST:1}:{},...at?{ROTOR:1}:{}},side:at?Mn:Gi,vertexShader:`attribute vec3 color; varying vec3 vC; varying vec3 vN; varying float vD; uniform float uVis;
        ${Z?y:""}
        void main(){ vC = color;
          #ifdef INST
          vec3 p = place(position); vN = turn(normal);
          #else
          vec3 p = position; vN = normal;
          #endif
          vec4 mv = viewMatrix * vec4(p, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; if (uVis < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`${S} varying vec3 vC; varying vec3 vN; varying float vD;
        void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(lit(vC, n, vD), 1.); }`})}function T(Z,at){let z=new $e({uniforms:g,defines:{...Z?{INST:1}:{},...at?{ROTOR:1}:{}},transparent:!0,depthWrite:!1,side:Mn,vertexShader:`${b} uniform vec3 uShDir; uniform float uVis; attribute float aB; varying float vK;
        ${Z?y:""}
        void main(){
          #ifdef INST
          vec3 p = place(position); float b = iP.y;
          #else
          vec3 p = position; float b = aB;
          #endif
          float t = max(0., p.y - b);
          vec2 q = p.xz - uShDir.xz * t / uShDir.y;
          vK = 1.;
          vec4 mv = viewMatrix * vec4(q.x, hy(q) + .004, q.y, 1.);
          gl_Position = projectionMatrix * mv; if (uVis < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform float uShA; varying float vK; void main(){ gl_FragColor = vec4(.16, .13, .09, uShA); }",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return z.stencilWrite=!0,z.stencilRef=9,z.stencilFunc=Bo,z.stencilZPass=Oo,z.stencilFail=ki,z.stencilZFail=ki,z}function x(){let Z=[],at=[],z=[],rt=[],Q=(ut,Mt,Dt,Gt,Ht,vt)=>{Z.push(...ut,...Mt,...Dt);for(let Ot=0;Ot<3;Ot++)at.push(...Gt),z.push(...Ht),rt.push(vt)},V=(ut,Mt,Dt,Gt,Ht,vt)=>{let Ot=[Mt[0]-ut[0],Mt[1]-ut[1],Mt[2]-ut[2]],Jt=[Gt[0]-ut[0],Gt[1]-ut[1],Gt[2]-ut[2]],ee=[Ot[1]*Jt[2]-Ot[2]*Jt[1],Ot[2]*Jt[0]-Ot[0]*Jt[2],Ot[0]*Jt[1]-Ot[1]*Jt[0]],ce=Math.hypot(...ee)||1;ee=ee.map(ne=>ne/ce),Q(ut,Mt,Dt,ee,Ht,vt),Q(ut,Dt,Gt,ee,Ht,vt)},lt=(ut,Mt,Dt,Gt,Ht,vt,Ot,Jt,ee,ce,ne,ae=Dt)=>{let he=Math.cos(ee),Je=Math.sin(ee),ze=(Fe,sn,v)=>[ut+he*Fe+Je*sn,v,Mt-Je*Fe+he*sn],De=[ze(-Ht,-vt,Dt),ze(Ht,-vt,Dt),ze(Ht,vt,Dt),ze(-Ht,vt,Dt)],Ve=[ze(-Ot,-Jt,Gt),ze(Ot,-Jt,Gt),ze(Ot,Jt,Gt),ze(-Ot,Jt,Gt)];for(let Fe=0;Fe<4;Fe++){let sn=(Fe+1)%4;V(De[Fe],De[sn],Ve[sn],Ve[Fe],ce,ae)}V(Ve[0],Ve[1],Ve[2],Ve[3],ne||ce,ae)};return{tri:Q,quad:V,tbox:lt,box:(ut,Mt,Dt,Gt,Ht,vt,Ot,Jt,ee,ce)=>lt(ut,Mt,Dt,Dt+Gt,Ht/2,vt/2,Ht/2,vt/2,Ot,Jt,ee,ce),cyl:(ut,Mt,Dt,Gt,Ht,vt,Ot,Jt,ee,ce=Dt)=>{for(let ne=0;ne<Ot;ne++){let ae=ne/Ot*Math.PI*2,he=(ne+1)/Ot*Math.PI*2;V([ut+Math.cos(ae)*Ht,Dt,Mt+Math.sin(ae)*Ht],[ut+Math.cos(ae)*vt,Dt+Gt,Mt+Math.sin(ae)*vt],[ut+Math.cos(he)*vt,Dt+Gt,Mt+Math.sin(he)*vt],[ut+Math.cos(he)*Ht,Dt,Mt+Math.sin(he)*Ht],Jt,ce),ee&&Q([ut,Dt+Gt,Mt],[ut+Math.cos(he)*vt,Dt+Gt,Mt+Math.sin(he)*vt],[ut+Math.cos(ae)*vt,Dt+Gt,Mt+Math.sin(ae)*vt],[0,1,0],ee,ce)}},geo:()=>{let ut=new We;return ut.setAttribute("position",new Me(Z,3)),ut.setAttribute("normal",new Me(at,3)),ut.setAttribute("color",new Me(z,3)),ut.setAttribute("aB",new Me(rt,1)),ut.computeBoundingSphere(),ut},P:Z}}let E=11,N=()=>(E=E*16807%2147483647)/2147483647,R=x(),L=new Yn,q=[],K=[],D=Math.atan2(.38,-.92),F=[],W=[];for(let[Z,at,z]of t.turb){let[rt,Q]=f(Z,at);if(!i(rt,Q))continue;let V=e(rt,Q),lt=z*d,Bt=Math.max(.82*z,60)*d,zt=Math.atan2(-Math.sin(D),Math.cos(D))+(N()-.5)*.18,Pt=[.93,.93,.91];R.cyl(rt,Q,V-.002,Bt+.002,lt*.034,lt*.018,8,Pt,null,V);let ut=Math.cos(zt),Mt=Math.sin(zt);R.tbox(rt-ut*lt*.02,Q+Mt*lt*.02,V+Bt-lt*.018,V+Bt+lt*.03,lt*.075,lt*.024,lt*.07,lt*.02,zt,Pt,null,V);let Dt=rt+ut*lt*.07,Gt=Q-Mt*lt*.07;F.push(Dt,V+Bt+.006*lt,Gt,zt,lt,N()*6.28,.85+N()*.3,V),W.push(rt,V+Bt+lt*.045,Q)}let B=(()=>{let Z=x(),at=[.95,.95,.93];for(let z=0;z<3;z++){let rt=z*Math.PI*2/3,Q=Math.cos(rt),V=Math.sin(rt),lt=(Bt,zt)=>[0,Q*Bt-V*zt,V*Bt+Q*zt];Z.quad(lt(.03,-.028),lt(.03,.02),lt(.17,.03),lt(.17,-.012),at,0),Z.quad(lt(.17,-.012),lt(.17,.03),lt(.5,.006),lt(.5,-.004),at,0)}for(let z=0;z<6;z++){let rt=z/6*Math.PI*2,Q=(z+1)/6*Math.PI*2,V=.03;Z.tri([.05,0,0],[0,Math.cos(Q)*V,Math.sin(Q)*V],[0,Math.cos(rt)*V,Math.sin(rt)*V],[1,0,0],at,0),Z.quad([0,Math.cos(rt)*V,Math.sin(rt)*V],[0,Math.cos(Q)*V,Math.sin(Q)*V],[-.06,Math.cos(Q)*V*.9,Math.sin(Q)*V*.9],[-.06,Math.cos(rt)*V*.9,Math.sin(rt)*V*.9],at,0)}return Z.geo()})(),nt=F.length/8,O=new hr;O.index=null;for(let Z of["position","normal","color"])O.setAttribute(Z,B.getAttribute(Z));let J=new Float32Array(nt*3),X=new Float32Array(nt*4),ht=new Float32Array(nt*2);for(let Z=0;Z<nt;Z++){let at=F.slice(Z*8,Z*8+8);J.set([at[0],at[1],at[2]],Z*3),X.set([at[3],at[4],at[4],at[4]],Z*4),ht.set([at[5],at[6]],Z*2)}O.setAttribute("iP",new Hi(J,3)),O.setAttribute("iA",new Hi(X,4)),O.setAttribute("iR",new Hi(ht,2)),O.instanceCount=nt;let It=O.clone();It.instanceCount=nt;let Y=new Xe(O,w(!0,!0));Y.frustumCulled=!1,L.add(Y);let ot=new Xe(It,(()=>{let Z=T(!0,!0);return Z.vertexShader=Z.vertexShader.replace("float b = iP.y;","float b = iB;").replace("attribute vec3 iP;","attribute vec3 iP; attribute float iB;"),Z})());{let Z=new Float32Array(nt);for(let at=0;at<nt;at++)Z[at]=F[at*8+7];It.setAttribute("iB",new Hi(Z,1))}ot.frustumCulled=!1,ot.renderOrder=1,L.add(ot),q.push([`${nt} wind turbines`,...f(19e3,9e3),"hubp w"]);let Ct=Z=>Z>=400?{H:52,b:7.5,arm:30,armY:.74,lattice:!0}:Z>=200?{H:42,b:5.5,arm:18,armY:.7,lattice:!0}:Z>=100?{H:30,b:1.1,arm:9,armY:.9,lattice:!1}:{H:19,b:.6,arm:5.5,armY:.92,lattice:!1},kt=[.56,.57,.59],Tt=[.5,.45,.4],jt=[],Ne=[];t.lines.forEach(([Z,at,z],rt)=>{let Q=Ct(Z),V=Q.H*u,lt=[];for(let Pt=0;Pt<z.length;Pt+=2){let ut=f(z[Pt],z[Pt+1]);if(lt.length){let Mt=lt[lt.length-1],Dt=Math.hypot(ut[0]-Mt[0],ut[1]-Mt[1]);if(Dt<.06)continue;let Gt=Math.floor(Dt/.42);for(let Ht=1;Ht<=Gt;Ht++){let vt=Li(Mt[0],ut[0],Ht/(Gt+1)),Ot=Li(Mt[1],ut[1],Ht/(Gt+1));_(vt,Ot)<-8&&lt.push([vt,Ot])}}lt.push(ut)}let Bt=[];lt.forEach((Pt,ut)=>{let[Mt,Dt]=Pt;if(!i(Mt,Dt)||_(Mt,Dt)>6&&!(ut===0||ut===lt.length-1)){Bt.push(null);return}let Gt=lt[Math.max(0,ut-1)],Ht=lt[Math.min(lt.length-1,ut+1)],vt=Math.atan2(-(Ht[1]-Gt[1]),Ht[0]-Gt[0]),Ot=e(Mt,Dt);Q.lattice?(R.tbox(Mt,Dt,Ot-.002,Ot+V*Q.armY,Q.b*u,Q.b*u,Q.b*.3*u,Q.b*.3*u,vt,kt,null,Ot),R.tbox(Mt,Dt,Ot+V*Q.armY,Ot+V,Q.b*.3*u,Q.b*.3*u,Q.b*.08*u,Q.b*.08*u,vt,kt,null,Ot),R.box(Mt,Dt,Ot+V*Q.armY-V*.02,V*.04,Q.b*.5*u,Q.arm*u,vt,kt,null,Ot),Z<400&&R.box(Mt,Dt,Ot+V*.86,V*.03,Q.b*.4*u,Q.arm*.7*u,vt,kt,null,Ot)):(R.cyl(Mt,Dt,Ot-.002,V+.002,Q.b*u*1.4,Q.b*u,5,Z>=100?kt:Tt,null,Ot),R.box(Mt,Dt,Ot+V*Q.armY,V*.04,Q.b*1.6*u,Q.arm*u,vt,Z>=100?kt:Tt,null,Ot)),Bt.push({x:Mt,z:Dt,y:Ot,yaw:vt})});let zt=Z>=400?[[-.48,Q.armY],[0,Q.armY],[.48,Q.armY]]:Q.lattice?[[-.5,Q.armY],[.5,Q.armY],[-.35,.86]]:[[-.45,Q.armY+.04],[0,Q.armY+.04],[.45,Q.armY+.04]];for(let Pt=1;Pt<Bt.length;Pt++){let ut=Bt[Pt-1],Mt=Bt[Pt];if(!ut||!Mt)continue;let Dt=Math.hypot(Mt.x-ut.x,Mt.z-ut.z);if(Dt>2.4)continue;let Gt=Math.min(Dt*.07,V*.42),Ht=7;for(let[vt,Ot]of zt){let Jt=[ut.x+Math.sin(ut.yaw)*vt*Q.arm*u,ut.y+V*Ot,ut.z+Math.cos(ut.yaw)*vt*Q.arm*u],ee=[Mt.x+Math.sin(Mt.yaw)*vt*Q.arm*u,Mt.y+V*Ot,Mt.z+Math.cos(Mt.yaw)*vt*Q.arm*u],ce=Jt;for(let ne=1;ne<=Ht;ne++){let ae=ne/Ht,he=[Li(Jt[0],ee[0],ae),Li(Jt[1],ee[1],ae)-Gt*4*ae*(1-ae),Li(Jt[2],ee[2],ae)];jt.push(...ce,...he),Ne.push(rt),ce=he}}}});let Vt=new ms;Vt.setPositions(jt);let me=new Float32Array(Ne.length*6);Vt.setColors(me);let ge=new gs({vertexColors:!0,linewidth:1,worldUnits:!1,transparent:!0,opacity:.85});ge.depthWrite=!1,a.push(ge);let re=new xr(Vt,ge);re.frustumCulled=!1,re.renderOrder=2,L.add(re);let nn=t.lines.map(Z=>Z[0]),Ue=[],gn=[.9,.89,.85],Be=[.6,.64,.68],Jn=[.8,.77,.71],we=4.6/1e3,Bn=1.3;for(let Z of t.plants){let[at,z,rt,Q,V]=Z.r,[lt,Bt]=f(at,z),zt=e(lt,Bt),Pt=Math.cos(V),ut=Math.sin(V),Mt=-V,Dt=Z.f==="G",Gt=Dt?rt*Bn:rt,Ht=Dt?Q*Bn:Q,vt=(Jt,ee)=>[lt+(Pt*Jt-ut*ee)/1e3,Bt+(ut*Jt+Pt*ee)/1e3],Ot=Z.n.replace(/ Generating Station$/,"");if(Z.f==="G"){let Jt=Z.u||1,ee=Z.kind==="cc",ce=Gt*.8,ne=Ht*.8;for(let ae=0;ae<Jt;ae++){let he=-ce/2+ce*(ae+.5)/Jt,[Je,ze]=vt(he,-ne*.28),[De,Ve]=vt(he,ne*(ee?.02:-.06)),[Fe,sn]=vt(he,ne*(ee?.2:.08));R.box(Je,ze,zt,13*we,Math.min(ce/Jt*.55,34)/1e3,ne*.3/1e3,Mt,gn,null,zt),R.box(De,Ve,zt,(ee?30:16)*we,Math.min(ce/Jt*.7,42)/1e3,ne*(ee?.3:.16)/1e3,Mt,ee?Be:gn,null,zt),ee&&R.box(De,Ve,zt+22*we,3*we,Math.min(ce/Jt*.72,43)/1e3,ne*.31/1e3,Mt,[.48,.52,.56],null,zt);let v=(ee?52:34)*we,I=(ee?4.2:3.4)*we;R.cyl(Fe,sn,zt,v,I*1.08,I,10,[.88,.87,.84],[.3,.3,.3],zt),R.cyl(Fe,sn,zt+v*.9,v*.1,I*1.1,I*1.1,10,[.55,.53,.5],[.3,.3,.3],zt),Ue.push(Fe,zt+v,sn,ee?0:1)}if(ee){let[ae,he]=vt(0,-ne*.4);R.box(ae,he,zt,24*we,ce*.5/1e3,ne*.14/1e3,Mt,Jn,[.7,.69,.66],zt);let[Je,ze]=vt(0,ne*.44);R.box(Je,ze,zt,17*we,ce*.85/1e3,ne*.13/1e3,Mt,[.6,.63,.65],[.34,.37,.4],zt);for(let De=0;De<8;De++){let[Ve,Fe]=vt(-ce*.38+ce*.76*De/7,ne*.44);R.cyl(Ve,Fe,zt+17*we,3.2*we,ne*.045/1e3,ne*.04/1e3,8,[.5,.53,.55],[.22,.24,.26],zt)}}else{let[ae,he]=vt(-ce*.3,ne*.4);R.box(ae,he,zt,9*we,ce*.25/1e3,ne*.12/1e3,Mt,Jn,null,zt)}q.push([Ot,lt,Bt,"hubp g"])}else if(Z.f==="B"){let Jt=Math.max(2,Math.floor(Ht*.82/9)),ee=Math.max(2,Math.floor(Gt*.86/17));for(let ce=0;ce<Jt;ce++){let ne=-Ht*.41+Ht*.82*(ce+.5)/Jt;for(let Je=0;Je<ee;Je++){let[ze,De]=vt(-Gt*.43+Gt*.86*(Je+.5)/ee,ne);R.box(ze,De,zt,4.4*u,15/1e3,4/1e3,Mt,[.93,.92,.89],[.96,.95,.93],zt),R.box(ze,De,zt+4.4*u,.6*u,13/1e3,1.2/1e3,Mt,[.62,.66,.7],null,zt),K.push(ze,zt+5*u+8e-4,De)}let[ae,he]=vt(Gt*.47,ne);R.box(ae,he,zt,3.4*u,6/1e3,4.5/1e3,Mt,[.56,.6,.58],[.5,.53,.52],zt)}q.push([Ot,lt,Bt,"hubp b"])}else if(Z.f==="S"){let ce=.9*u,ne=3.4*u,ae=9,he=Math.max(rt,Q)*1.5,Je=Math.floor(he/15),ze=Math.floor(he/ae),De=Math.sign(Math.cos(V))||1,Ve=[.2,.27,.4],Fe=[.68,.7,.72];for(let sn=0;sn<Je;sn++){let v=-he/2+15*(sn+.5),I=null;for(let $=0;$<=ze;$++){let k=-he/2+ae*$,[G,St]=vt(k,v),Ut=$<ze&&_.solar(G,St);if(Ut&&I===null&&(I=k),(!Ut||$===ze)&&I!==null){let ft=I,wt=k;if(I=null,wt-ft<ae*1.5)continue;let Lt=e(...vt((ft+wt)/2,v)),Xt=(_n,_e,es)=>{let[un,Pr]=vt(_n,_e);return[un,Lt+es,Pr]},ie=Xt(ft,v+3.6*De,ce),Nt=Xt(wt,v+3.6*De,ce),se=Xt(ft,v-3.6*De,ne),ke=Xt(wt,v-3.6*De,ne),Ce=Xt(ft,v-3.6*De,0),Te=Xt(wt,v-3.6*De,0),rn=Xt(ft,v+3.6*De,0),Ft=Xt(wt,v+3.6*De,0);R.quad(ie,Nt,ke,se,Ve,Lt),R.quad(Nt,ie,se,ke,Ve,Lt),R.quad(rn,Ft,Nt,ie,Fe,Lt),R.quad(Ft,rn,ie,Nt,Fe,Lt),R.quad(Te,Ce,se,ke,[.42,.44,.46],Lt),R.quad(Ce,Te,ke,se,[.42,.44,.46],Lt)}}}q.push([Ot,lt,Bt,"hubp s"])}}for(let[Z,at,z,rt,Q,V,lt]of t.subs){let[Bt,zt]=f(z,rt);if(!i(Bt,zt))continue;let Pt=e(Bt,zt),ut=Math.cos(lt),Mt=Math.sin(lt),Dt=-lt,Gt=(vt,Ot)=>[Bt+(ut*vt-Mt*Ot)/1e3,zt+(Mt*vt+ut*Ot)/1e3],Ht=Zs(Math.round(Q*V/5e3),1,6);for(let vt=0;vt<Ht;vt++){let[Ot,Jt]=Gt(-Q*.3+Q*.6*(vt+.5)/Ht,-V*.15);R.box(Ot,Jt,Pt,7*u,9/1e3,6.5/1e3,Dt,[.46,.49,.47],[.4,.42,.41],Pt)}if(at>=100&&Q*V>2500){let vt=(at>=200?17:12)*u,Ot=Zs(Math.round(Q/45),2,5);for(let Jt=0;Jt<Ot;Jt++){let ee=-Q*.38+Q*.76*Jt/(Ot-1);for(let ae of[V*.12,V*.36]){let[he,Je]=Gt(ee,ae);R.box(he,Je,Pt,vt,1.2*u,1.2*u,Dt,kt,null,Pt)}let[ce,ne]=Gt(ee,V*.24);R.box(ce,ne,Pt+vt*.92,vt*.08,1*u,V*.26/1e3,Dt,kt,null,Pt)}}}for(let[Z,at,z]of t.tanks){let[rt,Q]=f(Z,at);if(!i(rt,Q)||z<3)continue;let V=e(rt,Q),lt=Zs(z*.8,6,15)*u;R.cyl(rt,Q,V,lt,z/1e3,z/1e3,z>15?16:10,[.9,.89,.86],[.94,.93,.9],V)}let zn=[[[.7,.73,.76],[.8,.82,.84]],[[.58,.64,.7],[.68,.74,.8]],[[.74,.72,.68],[.84,.82,.78]],[[.6,.62,.62],[.76,.78,.78]]];for(let Z of t.blds){let at=Z[0]/10,z=[];for(let Pt=1;Pt<Z.length;Pt+=2)z.push(f(Z[Pt],Z[Pt+1]));if(z.length<3)continue;let rt=1e9;for(let[Pt,ut]of z)rt=Math.min(rt,e(Pt,ut));if(rt>1e8)continue;if(z.length===4){let Pt=0;for(let vt=0;vt<4;vt++){let Ot=z[vt],Jt=z[(vt+1)%4];Pt+=Ot[0]*Jt[1]-Jt[0]*Ot[1]}Pt=Math.abs(Pt)/2*1e6;let ut=[0,1].map(vt=>[z[vt+1][0]-z[vt][0],z[vt+1][1]-z[vt][1]]),Mt=ut.map(vt=>Math.hypot(...vt)*1e3),Dt=Mt[0]>=Mt[1]?0:1,Gt=Mt[Dt],Ht=Mt[1-Dt];if(Pt>12e3&&Math.abs(Pt-Gt*Ht)<Pt*.12&&Ht>60){let vt=ut[Dt],Ot=Math.atan2(-vt[1],vt[0]),Jt=Math.sin(Ot),ee=Math.cos(Ot),ce=z.reduce((Ve,Fe)=>Ve+Fe[0],0)/4,ne=z.reduce((Ve,Fe)=>Ve+Fe[1],0)/4,ae=Math.max(2,Math.round(Ht/48)),he=Ht/ae,Je=Zs(at,6,22)*p,[ze,De]=zn[Math.floor(N()*zn.length)];for(let Ve=0;Ve<ae;Ve++){let Fe=(-Ht/2+he*(Ve+.5))/1e3,sn=ce+Jt*Fe,v=ne+ee*Fe;R.box(sn,v,rt-.002,Je+.002,Gt*.985/1e3,he*.97/1e3,Ot,ze,De,rt),R.tbox(sn,v,rt+Je,rt+Je+he*.16*p,Gt*.49/1e3,he*.485/1e3,Gt*.49/1e3,he*.03/1e3,Ot,De,De.map(I=>I*.9),rt)}continue}}let Q=Zs(at,3,40)*p,V=at>9?[.83,.84,.85]:[.88-N()*.06,.85-N()*.06,.8-N()*.05],lt=0;for(let Pt=0;Pt<z.length;Pt++){let ut=z[Pt],Mt=z[(Pt+1)%z.length];lt+=ut[0]*Mt[1]-Mt[0]*ut[1]}let Bt=lt>0?z:z.slice().reverse();for(let Pt=0;Pt<Bt.length;Pt++){let ut=Bt[Pt],Mt=Bt[(Pt+1)%Bt.length];R.quad([ut[0],rt-.002,ut[1]],[ut[0],rt+Q,ut[1]],[Mt[0],rt+Q,Mt[1]],[Mt[0],rt-.002,Mt[1]],V.map(Dt=>Dt*.92),rt)}let zt=Os.triangulateShape(Bt.map(([Pt,ut])=>new pt(Pt,ut)),[]);for(let[Pt,ut,Mt]of zt){let Dt=[Bt[Pt][0],rt+Q,Bt[Pt][1]],Gt=[Bt[ut][0],rt+Q,Bt[ut][1]],Ht=[Bt[Mt][0],rt+Q,Bt[Mt][1]];(Gt[0]-Dt[0])*(Ht[2]-Dt[2])-(Gt[2]-Dt[2])*(Ht[0]-Dt[0])<0?R.tri(Dt,Gt,Ht,[0,1,0],V,rt):R.tri(Dt,Ht,Gt,[0,1,0],V,rt)}}let An=R.geo(),U=new Xe(An,w(!1,!1));U.frustumCulled=!1,L.add(U);let Rn=new Xe(An,T(!1,!1));Rn.frustumCulled=!1,Rn.renderOrder=1,L.add(Rn);let Ee=26,Ie=Ue.length/4,bt=new We,Ke=new Float32Array(Ie*Ee*3),Wt=new Float32Array(Ie*Ee*3);for(let Z=0;Z<Ie;Z++)for(let at=0;at<Ee;at++){let z=Z*Ee+at;Ke.set([Ue[Z*4],Ue[Z*4+1],Ue[Z*4+2]],z*3),Wt.set([(at+N()*.5)/Ee,N()*2-1,Ue[Z*4+3]],z*3)}bt.setAttribute("position",new ye(Ke,3)),bt.setAttribute("aE",new ye(Wt,3));let Zt={...g,uLvl:{value:.5},uPx:{value:500},uWind:{value:new pt(Math.cos(D+Math.PI),Math.sin(D+Math.PI))},uDay:{value:1}},A=new $e({uniforms:Zt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aE; uniform float uT, uLvl, uPx, uVis; uniform vec2 uWind; varying float vA; varying float vY;
      void main(){
        float a = fract(uT * .055 + aE.x), lv = aE.z > .5 ? clamp((uLvl - .55) / .35, 0., 1.) : uLvl;
        vec3 p = position + vec3(0., a * (.16 + .3 * lv), 0.) + vec3(uWind.x, 0., uWind.y) * (a * a * (.45 + .35 * lv)) + vec3(-uWind.y, 0., uWind.x) * aE.y * a * .04;
        vec4 mv = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        float sz = (.03 + a * .15) * (.5 + .5 * lv);
        gl_PointSize = uVis > .5 && lv > .02 ? sz * uPx / -mv.z : 0.;
        vA = sqrt(lv) * smoothstep(0., .06, a) * pow(1. - a, 1.3) * .9; vY = a; }`,fragmentShader:`uniform float uNight; uniform vec3 uTint; varying float vA; varying float vY;
      void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard;
        float sh = .9 + .1 * (1. - gl_PointCoord.y);
        vec3 c = mix(vec3(.99, .985, .97) * sh * uTint, vec3(.36, .4, .5) * sh, uNight);
        gl_FragColor = vec4(c, vA * (1. - r) * (1. - r) * mix(1., .55, uNight)); }`}),M=new Ri(bt,A);M.frustumCulled=!1,M.renderOrder=8,L.add(M);function H(Z,at,z,rt){let Q=new We;Q.setAttribute("position",new Me(Z,3));let V=new $e({uniforms:rt,transparent:!0,depthWrite:!1,vertexShader:at,fragmentShader:z}),lt=new Ri(Q,V);return lt.frustumCulled=!1,lt.renderOrder=9,L.add(lt),lt}let ct={...g,uBattC:{value:new C(.5,.7,.8)},uBattI:{value:0},uDpr:{value:Math.min(devicePixelRatio||1,2)}};H(W,`uniform float uNight, uT, uVis, uDpr; varying float vA; void main(){ vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
      float on = step(.5, fract(uT * .5)); vA = uNight * on; gl_PointSize = uVis > .5 && vA > .01 ? 3.2 * uDpr : 0.; }`,"varying float vA; void main(){ float r = length(gl_PointCoord * 2. - 1.); if (r > 1.) discard; gl_FragColor = vec4(1., .16, .1, vA * (1. - r * r)); }",ct),H(K,`uniform float uBattI, uVis, uDpr, uNight; varying float vA; void main(){ vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
      vA = uBattI * mix(.75, 1., uNight); gl_PointSize = uVis > .5 && vA > .01 ? 2.2 * uDpr : 0.; }`,"uniform vec3 uBattC; varying float vA; void main(){ float r = length(gl_PointCoord * 2. - 1.); if (r > 1.) discard; gl_FragColor = vec4(uBattC, vA * (1. - r * r)); }",ct),n.add(L);let st=0,mt=0,yt="",tt=[.776,.753,.824],et=[.518,.404,.812],_t=[.204,.122,.525],P=Z=>Z.map(at=>Math.pow(at,2.2)),it=P([.42,.4,.37]),j=P([.72,.68,.6]);function xt(Z,at,z){let rt=(Z?Z.length:0)+":"+at.toFixed(2)+":"+z.toFixed(2)+":"+(Z?Z.reduce((V,lt)=>V+lt,0).toFixed(3):"");if(rt===yt)return;yt=rt;let Q=it.map((V,lt)=>Li(V,j[lt],z));for(let V=0;V<Ne.length;V++){let lt=Z?Z[Ne[V]]:0,Bt=lt<.5?tt.map((Pt,ut)=>Li(Pt,et[ut],lt*2)):et.map((Pt,ut)=>Li(Pt,_t[ut],(lt-.5)*2)),zt=P(Bt).map((Pt,ut)=>Li(Q[ut],Pt,at));me.set(zt,V*6),me.set(zt,V*6+3)}Vt.attributes.instanceColorStart.data.needsUpdate=!0}function dt({dt:Z,vis:at,sun:z,L:rt,MX:Q,night:V,flowA:lt,loads:Bt,pxPerUnit:zt,battMode:Pt}){if(L.visible=at,g.uVis.value=at?1:0,!at)return;mt+=Z,g.uT.value=mt;let ut=Zs(rt.w/Q.wind,0,1);st+=Z*Math.PI*2*(.05+.38*ut),g.uRot.value=st;let Mt=Math.max(z.el,6)*Math.PI/180,Dt=z.az*Math.PI/180,Gt=new C(Math.sin(Dt)*Math.cos(Mt),Math.sin(Mt),-Math.cos(Dt)*Math.cos(Mt));g.uSun.value.copy(z.el>-4?Gt:new C(-.4,.8,-.3).normalize());let Ht=Math.max(z.el,9)*Math.PI/180;g.uShDir.value.set(Math.sin(Dt)*Math.cos(Ht),Math.sin(Ht),-Math.cos(Dt)*Math.cos(Ht)),g.uShA.value=.3*Zs((z.el+1)/7,0,1)*(1-V),Zt.uLvl.value=Zs(rt.g/Q.gas,0,1),Zt.uPx.value=zt;let vt=rt.b/Q.batt;ct.uBattC.value.set(...vt<-.08?[.25,.7,1]:vt>.08?[1,.72,.2]:[.75,.8,.85]),ct.uBattI.value=Math.abs(vt)>.08?.55+.45*Math.min(1,Math.abs(vt)):.25,Pt&&(ct.uBattI.value=Math.max(ct.uBattI.value,.7)),ge.linewidth=Li(.75,2.1,lt),ge.opacity=Li(.6,1,lt),xt(Bt,lt,V*(1-lt))}let gt=t.lines.map(([,,Z])=>{let at=Math.floor(Z.length/4)*2;return f(Z[at],Z[at+1])});return{update:dt,labels:q,lineMid:gt,lineKv:nn,group:L,tris:An.attributes.position.count/3,wires:Ne.length}}var Rt=n=>document.getElementById(n),Pe=(n,t,e)=>n<t?t:n>e?e:n,Le=(n,t,e)=>n+(t-n)*e,pn=(n,t,e)=>{let i=Pe((e-n)/(t-n),0,1);return i*i*(3-2*i)},pS=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Jo=matchMedia("(prefers-reduced-motion: reduce)").matches,le=Math.PI/180,Km=37.2,mS=-119.4,gS=111.32*Math.cos(Km*le),_S=110.57,Oi=(n,t)=>[(t-mS)*gS,(Km-n)*_S],xS=6.5,ui=xS/1e3,vr=1,Qs=n=>{let t=Math.round(n*5),e=Math.floor(t/60)%24,i=String(t%60).padStart(2,"0");return(e%12||12)+":"+i+" "+(e<12?"AM":"PM")},yr=n=>(Math.abs(n)/1e3).toFixed(1)+" GW",Kn=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),Nn={S:"#f2b52c",W:"#1fa37e",G:"#e0612f",H:"#3a64c9",N:"#3a64c9",T:"#3a64c9",B:"#8f52d6",O:"#3a64c9",I:"#8c96a3"},Dm={S:"S",W:"W",G:"G",H:"H",N:"H",T:"H",O:"H",B:"B",I:"I"},Jm="SWGHNTBOI",vS=Rt("stage"),qn;try{qn=new ih({antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"})}catch(n){throw Rt("nogl").style.display="block",Rt("loading").classList.add("done"),n}var jo=Math.min(window.devicePixelRatio||1,2);qn.setPixelRatio(jo);qn.setClearColor(0,0);qn.outputColorSpace=In;vS.appendChild(qn.domElement);qn.domElement.setAttribute("role","img");qn.domElement.setAttribute("aria-label","3D model of California with terrain, high-voltage power lines, power plants and cities, animated by real grid data");var On=new io,Yt=new Hn(30,1,5,9e3),ve=new ch(Yt,qn.domElement);ve.enableDamping=!0;ve.dampingFactor=.12;ve.screenSpacePanning=!1;ve.minDistance=4;ve.maxDistance=3600;ve.maxPolarAngle=70*le;ve.zoomSpeed=1.1;ve.zoomToCursor=!0;var[Tn,yS,Mi,Ui,Da,Tr,jm,Qm,tg,MS,$s,SS,Ar,Rr]=await Promise.all([fetch("data.json").then(n=>n.json()),fetch("height.bin").then(n=>n.arrayBuffer()),_s("land.webp"),_s("shadow.png"),_s("aux-map.webp"),_s("bay.png"),_s("det.webp"),_s("hi.webp"),_s("detn.webp"),fetch("roads.json").then(n=>n.json()),fetch("hub.json").then(n=>n.json()),fetch("hubh.bin").then(n=>n.arrayBuffer()),_s("hub.webp"),_s("hubx.webp")]);function _s(n){return new Promise((t,e)=>new bo().load(n,t,void 0,e))}var At=Tn.mesh,Rd=new Int16Array(yS),eg=-32768;function Qi(n,t){let e=Pe((n-At.X0)/At.GM,0,At.NX-1.001),i=Pe((t-At.Z0)/At.GM,0,At.NZ-1.001),s=e|0,r=i|0,a=e-s,o=i-r,l=r*At.NX+s,c=h=>{let f=Rd[h];return f===eg?0:f};return a+o<=1?c(l)+(c(l+1)-c(l))*a+(c(l+At.NX)-c(l))*o:c(l+At.NX+1)+(c(l+At.NX)-c(l+At.NX+1))*(1-a)+(c(l+1)-c(l+At.NX+1))*(1-o)}var Ps=(n,t)=>Qi(n,t)*ui,Qo=At.W*At.S,tl=At.H*At.S;Mi.flipY=!1;Mi.colorSpace=an;Mi.anisotropy=Math.min(8,qn.capabilities.getMaxAnisotropy());Mi.generateMipmaps=!0;Mi.minFilter=Vn;Mi.needsUpdate=!0;Da.flipY=!1;Da.colorSpace=an;Da.anisotropy=Mi.anisotropy;Da.minFilter=Vn;Da.needsUpdate=!0;Tr.flipY=!1;Tr.colorSpace=an;Tr.anisotropy=Mi.anisotropy;Tr.minFilter=yn;Tr.generateMipmaps=!1;Tr.needsUpdate=!0;var Ma=Tn.bayhi;for(let n of[jm,Qm,tg])n.flipY=!1,n.colorSpace=an,n.anisotropy=Mi.anisotropy,n.minFilter=Vn,n.needsUpdate=!0;var xi=Tn.det,Sa=Tn.hi;function bS(){let n=At.NX,t=At.NZ,e=new Int32Array(n*t).fill(-1),i=0;for(let l=0;l<n*t;l++)Rd[l]!==eg&&(e[l]=i++);let s=new Float32Array(i*3),r=new Float32Array(i*2);for(let l=0;l<t;l++)for(let c=0;c<n;c++){let h=l*n+c,f=e[h];if(f<0)continue;let d=At.X0+c*At.GM,u=At.Z0+l*At.GM;s[f*3]=d,s[f*3+1]=Rd[h]*ui,s[f*3+2]=u,r[f*2]=(d-At.X0)/Qo,r[f*2+1]=(u-At.Z0)/tl}let a=[];for(let l=0;l<t-1;l++)for(let c=0;c<n-1;c++){let h=e[l*n+c],f=e[l*n+c+1],d=e[(l+1)*n+c],u=e[(l+1)*n+c+1];h<0||f<0||d<0||u<0||a.push(h,d,f,f,d,u)}let o=new We;return o.setAttribute("position",new ye(s,3)),o.setAttribute("uv",new ye(r,2)),o.setIndex(new ye(new Uint32Array(a),1)),o.computeBoundingSphere(),o}var ng=document.createElement("canvas"),Rh=new lr(ng);Rh.flipY=!1;Rh.colorSpace=an;var ig=document.createElement("canvas"),Ch=new lr(ig);Ch.flipY=!1;Ch.colorSpace=an;var je={map:{value:Mi},aux:{value:Da},bayHi:{value:Tr},uBayBox:{value:new fe(Ma.c0/At.W,Ma.r0/At.H,(Ma.c1-Ma.c0)/At.W,(Ma.r1-Ma.r0)/At.H)},det:{value:jm},uDetBox:{value:new fe(xi.c0/At.W,xi.r0/At.H,(xi.c1-xi.c0)/At.W,(xi.r1-xi.r0)/At.H)},hiMap:{value:Qm},detN:{value:tg},uHiBox:{value:new fe(Sa.c0/At.W,Sa.r0/At.H,(Sa.c1-Sa.c0)/At.W,(Sa.r1-Sa.r0)/At.H)},whoMap:{value:Rh},whoBay:{value:Ch},uWho:{value:0},uWash:{value:0},uTint:{value:new C(1,1,1)},uNight:{value:0},uHeat:{value:0},uStorm:{value:0},uLights:{value:1},hubMap:{value:Ar},hubAux:{value:Rr},uHubMix:{value:1},uTime:{value:0},uSolarLvl:{value:0},uHubBox:{value:new fe($s.frame.x0,$s.frame.z0,$s.frame.w*$s.frame.tex,$s.frame.h*$s.frame.tex)},uHaze:{value:0},uHazeD:{value:new pt(30,60)},uHazeC:{value:new C(.93,.9,.84)}};function sg(n){return new $e({uniforms:je,defines:n?{HUB:1}:{},vertexShader:`varying vec2 vUv; varying float vY; varying vec2 vXZ; varying float vDist; uniform float uHubMix;
    #ifdef HUB
    attribute float aY2;
    #endif
    void main(){
      vec3 p = position;
      #ifdef HUB
      vUv = vec2((position.x - (${At.X0.toFixed(4)})) / ${Qo.toFixed(5)}, (position.z - (${At.Z0.toFixed(4)})) / ${tl.toFixed(5)});
      p.y = mix(position.y, aY2, uHubMix);   // close up, the hub's gentler relief, so the models stand true on it
      #else
      vUv = uv;
      #endif
      vXZ = p.xz; vY = p.y; vec4 mv = modelViewMatrix * vec4(p, 1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map, aux, whoMap, whoBay, bayHi, det, hiMap, detN; uniform vec4 uBayBox, uDetBox, uHiBox; uniform float uWho, uWash, uNight, uHeat, uStorm, uLights; uniform vec3 uTint;
    uniform sampler2D hubMap, hubAux; uniform vec4 uHubBox; uniform float uHubMix, uTime, uSolarLvl, uHaze; uniform vec2 uHazeD; uniform vec3 uHazeC;
    varying vec2 vUv; varying float vY; varying vec2 vXZ; varying float vDist;
    void main(){
      #ifndef HUB
      // the Delta hub's own finer mesh draws its box
      if (vXZ.x > uHubBox.x && vXZ.y > uHubBox.y && vXZ.x < uHubBox.x + uHubBox.z && vXZ.y < uHubBox.y + uHubBox.w) discard;
      #endif
      vec4 t = texture2D(map, vUv);
      float w = max(fwidth(t.a), 1e-4);
      float a = clamp((t.a - .4) / w + .5, 0., 1.);   // the land reaches a hair past the wall's top, so no slit opens between them
      if (a < .01) discard;
      vec3 c = t.rgb;
      // inside the Bay Area's boxes, the finer maps, each faded in over its box's outer few kilometers
      // (sampled everywhere, weighted to zero outside, so the texture lookups never sit in a branch)
      vec2 dq = (vUv - uDetBox.xy) / uDetBox.zw, dc = clamp(dq, 0., 1.);
      float inDet = smoothstep(2., 26., min(min(dq.x, 1. - dq.x) * uDetBox.z * ${At.W}., min(dq.y, 1. - dq.y) * uDetBox.w * ${At.H}.));   // page texels from the box's edge
      c = mix(c, texture2D(det, dc).rgb, inDet);
      float nlt = texture2D(detN, dc).r, nlg = texture2D(detN, dc, 3.5).r;      // the lights, and the same blurred: a soft glow
      nlt *= nlt * inDet; nlg *= nlg * inDet;
      vec2 hq = (vUv - uHiBox.xy) / uHiBox.zw;
      float inHi = smoothstep(2., 18., min(min(hq.x, 1. - hq.x) * uHiBox.z * ${At.W}., min(hq.y, 1. - hq.y) * uHiBox.w * ${At.H}.));
      c = mix(c, texture2D(hiMap, clamp(hq, 0., 1.)).rgb, inHi);
      vec3 c0 = c;
      float l = dot(c, vec3(.3, .58, .12));
      // water: a sharp shoreline from the distance field, a light shallow band, deeper toward the middle
      vec4 x = texture2D(aux, vUv);
      float sd = (x.r - .5) * 1.6;                       // km, + in water
      vec2 bq = (vUv - uBayBox.xy) / uBayBox.zw;
      if (bq.x > 0. && bq.y > 0. && bq.x < 1. && bq.y < 1.) sd = (texture2D(bayHi, bq).r - .5) * 1.6;
      float aw = max(fwidth(sd), 1e-4);
      float wet = smoothstep(-aw * .75, aw * .75, sd);
      // a deeper, shaded blue: lighter in the shallows, darker toward the middle, and a crisp dark line at the shore
      vec3 wc = mix(vec3(.42, .67, .77), vec3(.25, .51, .67), smoothstep(.0, .3, sd));
      wc = mix(wc, vec3(.21, .45, .62), smoothstep(.5, 2.5, sd));
      wc = mix(wc, vec3(.14, .33, .47), (1. - smoothstep(aw * .2, aw * 1.3, sd)) * .62);
      c = mix(c, wc, wet);
      c = mix(c, vec3(l) * vec3(1.03, 1.0, .95) * .92 + .08, uWash * (1. - wet * .6));
      vec4 wm = mix(texture2D(whoMap, vUv), texture2D(whoBay, dc), inDet);
      c = mix(c, mix(c * .45, wm.rgb, .7) + l * .18, wm.a * uWho * (1. - wet * .92));
      c = mix(c, c * vec3(1.025, .99, .955), uHeat * (1. - uNight));
      c = mix(c, vec3(dot(c, vec3(.3, .58, .12))) * vec3(.93, .97, 1.03), uStorm * .42 * (1. - uNight));   // overcast: flatter, cooler color
      c *= uTint;
      // night: deep navy land that keeps its relief, dark water, small warm lights in the built-up areas
      float lum = dot(c0, vec3(.3, .58, .12));
      vec3 nc = vec3(.075, .095, .155) + vec3(.17, .2, .29) * lum * lum * 1.5;
      vec3 nw = mix(vec3(.16, .27, .42), vec3(.1, .19, .33), smoothstep(.02, .55, sd));
      nw = mix(nw, vec3(.55, .68, .82), (1. - smoothstep(0., aw * 1.6, sd)) * .55);   // a pale shoreline, so lakes and the bay read after dark
      nc = mix(nc, nw, wet);
      // lights: up close, the bright specks of the built-up areas cut crisp; from afar (a speck smaller than a pixel)
      // their density as a glow, so the cores read bright and warm white and the outskirts fade to a dim amber
      float lg = x.g * .4;
      float tpp = max(fwidth(vUv.x) * ${At.W}., fwidth(vUv.y) * ${At.H}.);     // texels per pixel
      float carpet = smoothstep(.03, .3, min(lg, .32));
      // sparse bright points over the built-up land: one cell in seven, about 0.6 km a cell
      vec2 cell = floor(vUv * vec2(${At.W}., ${At.H}.) / 2.28);
      float hsh = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
      vec2 cf = fract(vUv * vec2(${At.W}., ${At.H}.) / 2.28) - .5;
      float pt = step(.86, hsh) * smoothstep(.08, .16, lg) * (1. - smoothstep(.22, .42, length(cf)));
      float far = smoothstep(.7, 1.6, tpp);
      // from afar an even, crisp-edged carpet over the built-up land, only a little brighter downtown: no round blobs
      float glow = smoothstep(.03, .14, lg) * .5 + smoothstep(.14, .36, lg) * .2;
      float li = mix(carpet * .42 + pt, glow, far) * uLights;
      vec3 lc = mix(vec3(.88, .46, .16), vec3(1., .88, .62), mix(pt * (.7 + .3 * hsh), smoothstep(.16, .4, lg) * .55, far));
      // around the Bay, the finer lights: dim amber in the suburbs, warm white and brightest in the city cores, with a
      // soft glow around them instead of a flat wash
      // The street grid comes from the day map itself: its streets and main roads are its lightest texels.
      float core = smoothstep(.3, .78, nlg), fine = smoothstep(.6, .9, lum);
      float bl = clamp(nlt * (.22 + .78 * fine) * (.5 + .5 * core) * 1.15, 0., 1.);
      vec3 blc = mix(vec3(.80, .41, .15), vec3(1., .87, .64), smoothstep(.25, .75, core * .65 + bl * .45));
      li = mix(li, bl * uLights, inDet);
      lc = mix(lc, blc, inDet);
      nc = mix(nc, lc, clamp(li, 0., 1.) * .9);
      nc += vec3(1., .7, .4) * core * nlg * .3 * inDet * uLights;   // a soft glow over the cores only
      #ifdef HUB
      // ---- the Delta hub: its own painted map, about 10 m a texel, faded in over the box's outer 2 km and as the view closes in ----
      vec2 hbq = (vXZ - uHubBox.xy) / uHubBox.zw;
      float he = min(min(hbq.x, 1. - hbq.x) * uHubBox.z, min(hbq.y, 1. - hbq.y) * uHubBox.w);
      float hw = smoothstep(.25, 2.4, he) * uHubMix;
      vec3 hc = texture2D(hubMap, hbq).rgb;
      vec4 hx = texture2D(hubAux, hbq);
      float hsd = (hx.r * 255. - 128.) * 4.;                    // meters from the shore, + in the water
      float deck = step(.8, hx.b), sol = step(.3, hx.b) * (1. - deck);
      float hwet = smoothstep(-4., 4., hsd) * (1. - deck);
      vec2 wp = vXZ * 1000.;
      // the water: slow ripples catching the light, away from the shore
      float rip = sin(wp.x * .018 + uTime * .5 + sin(wp.y * .011) * 2.) * sin(wp.y * .024 - uTime * .4 + sin(wp.x * .008) * 1.5);
      hc += vec3(.012, .016, .018) * rip * hwet * smoothstep(40., 260., hsd);
      // solar panels: a cool sheen while the sun is up, by the state's solar output
      hc = mix(hc, hc * vec3(.86, .98, 1.16) + vec3(.07, .11, .17) * uSolarLvl, sol * .85);
      float hl = dot(hc, vec3(.3, .58, .12));
      vec3 hd = hc;
      hd = mix(hd, vec3(hl) * vec3(1.03, 1.0, .95) * .92 + .08, uWash * (1. - hwet * .6));
      hd = mix(hd, mix(hd * .45, wm.rgb, .7) + hl * .18, wm.a * uWho * (1. - hwet * .92));
      hd = mix(hd, hd * vec3(1.025, .99, .955), uHeat * (1. - uNight));
      hd = mix(hd, vec3(dot(hd, vec3(.3, .58, .12))) * vec3(.93, .97, 1.03), uStorm * .42 * (1. - uNight));
      hd *= uTint;
      vec3 hn = vec3(.075, .095, .155) + vec3(.17, .2, .29) * hl * hl * 1.5;
      vec3 hnw = mix(vec3(.16, .27, .42), vec3(.1, .19, .33), smoothstep(10., 400., hsd));
      hnw = mix(hnw, vec3(.55, .68, .82), (1. - smoothstep(0., 30., hsd)) * .5);
      hn = mix(hn, hnw, hwet);
      // after dark: warm light over the built-up land, brighter on the main roads, and scattered lamps
      vec2 hcell = floor(wp / 24.); float hs = fract(sin(dot(hcell, vec2(127.1, 311.7))) * 43758.5453);
      float hpt = step(.78, hs) * smoothstep(.12, .4, hx.g) * (1. - smoothstep(.12, .32, length(fract(wp / 24.) - .5)));
      vec3 hlc = mix(vec3(.84, .44, .15), vec3(1., .87, .6), smoothstep(.35, .85, hx.g) * .7 + hpt * .3);
      hn = mix(hn, hlc, clamp(hx.g * hx.g * .7 + hpt * .85, 0., 1.) * uLights);
      c = mix(c, hd, hw); nc = mix(nc, hn, hw);
      #endif
      c = mix(c, nc, uNight);
      // a soft warm haze far off in the close views, as over a real tabletop
      c = mix(c, mix(uHazeC, vec3(.1, .12, .19), uNight), uHaze * smoothstep(uHazeD.x, uHazeD.y, vDist));
      gl_FragColor = vec4(c, a);
    }`,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2})}var Bd=sg(!1);Bd.extensions={derivatives:!0};Bd.alphaToCoverage=!0;var rg=new Xe(bS(),Bd);rg.renderOrder=0;On.add(rg);var Cr=$s.frame,wS=new Int16Array(SS),Oe=Cr.nx,hi=Cr.nz,Cs=Cr.gm,Ta=Cr.x0,Aa=Cr.z0,ag=Cr.x0+(Oe-1)*Cs,og=Cr.z0+(hi-1)*Cs,ES=2/1e3,zd=new Float32Array(Oe*hi),Ph=new Float32Array(Oe*hi);for(let n=0;n<hi;n++)for(let t=0;t<Oe;t++){let e=n*Oe+t,i=Ta+t*Cs,s=Aa+n*Cs,r=wS[e]/10,a=Math.min(i-Ta,ag-i,s-Aa,og-s),o=Qi(i,s)*ui;zd[e]=Le(o,r*ui,pn(0,1.2,a)),Ph[e]=Le(o,r*Le(ui,ES,pn(.3,4.5,a)),pn(0,1.2,a))}function lg(n,t,e){let i=Pe((t-Ta)/Cs,0,Oe-1.001),s=Pe((e-Aa)/Cs,0,hi-1.001),r=i|0,a=s|0,o=i-r,l=s-a,c=a*Oe+r;return o+l<=1?n[c]+(n[c+1]-n[c])*o+(n[c+Oe]-n[c])*l:n[c+Oe+1]+(n[c+Oe]-n[c+Oe+1])*(1-o)+(n[c+1]-n[c+Oe+1])*(1-l)}var kd=(n,t)=>n>Ta&&n<ag&&t>Aa&&t<og,La=(n,t)=>kd(n,t)?lg(Ph,n,t):Qi(n,t)*ui;Ps=(n,t)=>kd(n,t)?lg(zd,n,t):Qi(n,t)*ui;function TS(){let n=Oe*hi,t=2*(Oe+hi-2),e=new Float32Array((n+t)*3),i=new Float32Array(n+t),s=[];for(let o=0;o<hi;o++)for(let l=0;l<Oe;l++){let c=o*Oe+l;e[c*3]=Ta+l*Cs,e[c*3+1]=zd[c],e[c*3+2]=Aa+o*Cs,i[c]=Ph[c]}for(let o=0;o<hi-1;o++)for(let l=0;l<Oe-1;l++){let c=o*Oe+l,h=c+1,f=c+Oe,d=f+1;s.push(c,f,h,h,f,d)}let r=[];for(let o=0;o<Oe-1;o++)r.push(o);for(let o=0;o<hi-1;o++)r.push(o*Oe+Oe-1);for(let o=Oe-1;o>0;o--)r.push((hi-1)*Oe+o);for(let o=hi-1;o>0;o--)r.push(o*Oe);r.forEach((o,l)=>{let c=n+l;e[c*3]=e[o*3],e[c*3+1]=e[o*3+1]-.06,e[c*3+2]=e[o*3+2],i[c]=i[o]-.06});for(let o=0;o<r.length;o++){let l=r[o],c=r[(o+1)%r.length],h=n+o,f=n+(o+1)%r.length;s.push(l,c,h,c,f,h)}let a=new We;return a.setAttribute("position",new ye(e,3)),a.setAttribute("aY2",new ye(i,1)),a.setIndex(new ye(new Uint32Array(s),1)),a.computeBoundingSphere(),a}Ar.flipY=!1;Ar.colorSpace=an;Ar.anisotropy=Mi.anisotropy;Ar.generateMipmaps=!0;Ar.minFilter=Vn;Ar.needsUpdate=!0;Rr.flipY=!1;Rr.colorSpace=an;Rr.anisotropy=Mi.anisotropy;Rr.minFilter=Vn;Rr.needsUpdate=!0;var Ih=sg(!0);Ih.extensions={derivatives:!0};Ih.alphaToCoverage=!0;Ih.side=Mn;var Hd=new Xe(TS(),Ih);Hd.renderOrder=0;Hd.frustumCulled=!1;On.add(Hd);var en=[],Mh=[];{let n=new Set(Tn.rimw||[]);for(let e=0;e<Tn.rim.length;e+=2)en.push([Tn.rim[e]/20,Tn.rim[e+1]/20]),Mh.push(n.has(e/2));let t=0;for(let e=0;e<en.length;e++){let i=en[e],s=en[(e+1)%en.length];t+=i[0]*s[1]-s[0]*i[1]}t<0&&(en.reverse(),Mh.reverse())}var Gd=[],cg=[];for(let n=0;n<en.length;n++){let t=en[n],e=en[(n+1)%en.length],i=Math.max(1,Math.ceil(Math.hypot(e[0]-t[0],e[1]-t[1])/.4));for(let s=0;s<i;s++)Gd.push([t[0]+(e[0]-t[0])*s/i,t[1]+(e[1]-t[1])*s/i]),cg.push(Mh[n]&&(s===0||Mh[(n+1)%en.length]))}var AS=(()=>{let t=document.createElement("canvas"),e=Math.ceil(Qo/.5),i=Math.ceil(tl/.5);t.width=e,t.height=i;let s=t.getContext("2d");s.beginPath(),en.forEach(([a,o],l)=>l?s.lineTo((a-At.X0)/.5,(o-At.Z0)/.5):s.moveTo((a-At.X0)/.5,(o-At.Z0)/.5)),s.closePath(),s.fillStyle="#fff",s.fill();let r=s.getImageData(0,0,e,i).data;return(a,o)=>{let l=Math.floor((a-At.X0)/.5),c=Math.floor((o-At.Z0)/.5);return l>=0&&c>=0&&l<e&&c<i&&r[(c*e+l)*4]>127}})(),Cd=new Map;for(let[n,t]of Gd){let e=Math.floor(n/6)+","+Math.floor(t/6);(Cd.get(e)||Cd.set(e,[]).get(e)).push([n,t])}function hg(n,t){let e=1e9,i=Math.floor(n/6),s=Math.floor(t/6);for(let r=i-1;r<=i+1;r++)for(let a=s-1;a<=s+1;a++)for(let o of Cd.get(r+","+a)||[])e=Math.min(e,Math.hypot(o[0]-n,o[1]-t));return e}var Ki=(n,t,e=.35)=>AS(n,t)&&hg(n,t)>e;function RS(){let n=[],t=[],e=[],i=Gd,s=cg,r=Kn("#a48d6e"),a=Kn("#8c7659"),o=Kn("#f4efe6"),l=Kn("#4b443d"),c=Kn("#2f2a26"),h=Kn("#4f86ad"),f=Kn("#2c5f8c"),d=i.length,u=i.map(([w,T])=>Math.max(0,Qi(w,T))*ui),p=[];for(let w=0;w<d;w++){let T=i[w],x=i[(w+1)%d];p.push([x[1]-T[1],-(x[0]-T[0])])}let _=[];for(let w=0;w<d;w++){let T=0,x=0,E=0;for(let R=1;R<d&&E<1.6;R++){let L=p[(w-R+d)%d];T+=L[0],x+=L[1],E+=Math.hypot(L[0],L[1])}E=0;for(let R=0;R<d&&E<1.6;R++){let L=p[(w+R)%d];T+=L[0],x+=L[1],E+=Math.hypot(L[0],L[1])}let N=Math.hypot(T,x)||1;_.push([T/N,x/N])}let m=(w,T,x,E,N,R,L)=>{let q=(w+1)%d,K=i[w],D=i[q],F=_[w],W=_[q],B=[[K[0],T,K[1],F,R],[D[0],x,D[1],W,R],[D[0],N,D[1],W,L],[K[0],E,K[1],F,L]];for(let nt of[0,1,2,0,2,3]){let O=B[nt];n.push(O[0],O[1],O[2]),t.push(O[3][0],0,O[3][1]),e.push(...O[4])}},g=-.004,S=-.2,b=-.55;for(let w=0;w<d;w++){let T=(w+1)%d,x=s[w]&&s[T],E=u[w],N=u[T];if(x&&Math.max(E,N)>.6){m(w,E+g,N+g,E+b,N+b,h,f),m(w,E+b,N+b,0,0,r,a),m(w,g,g,S,S,o,o),m(w,S,S,-vr,-vr,l,c);continue}!x&&(E>.02||N>.02)&&m(w,E-.01,N-.01,0,0,r,a),x?(m(w,g,g,b,b,h,f),m(w,b,b,-vr,-vr,l,c)):(m(w,g,g,S,S,o,o),m(w,S,S,-vr,-vr,l,c))}let y=new We;return y.setAttribute("position",new Me(n,3)),y.setAttribute("normal",new Me(t,3)),y.setAttribute("color",new Me(e,3)),y}var ug={uTint:je.uTint,uBase:{value:3},uNight:je.uNight},CS=new $e({uniforms:ug,vertexShader:`attribute vec3 color; uniform float uBase; varying vec3 vC; varying vec3 vN; varying float vY;
    void main(){ vC = color; vN = normal; vec3 p = position; if (p.y < 0.) p.y *= uBase; vY = p.y;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 uTint; uniform float uNight; varying vec3 vC; varying vec3 vN;
    void main(){ vec3 L = normalize(vec3(-.55, .35, .75)); float d = dot(normalize(vN), L);
      vec3 c = vC * (.80 + .27 * d) * mix(vec3(1.), uTint, .8);
      c = mix(c, vec3(.12, .15, .23) + c * vec3(.2, .22, .3), uNight);   // at night the cut edge stays a shade lighter than the room
      gl_FragColor = vec4(c, 1.); }`,side:Mn});On.add(new Xe(RS(),CS));var PS=(()=>{let n=new ca(en.map(([i,s])=>new pt(i,-s))),t=new yo(n,1);t.rotateX(-Math.PI/2);let e=new Xe(t,new ks({color:2762274,side:Mn}));return On.add(e),e})(),Vd=[];{let n=Tn.shadow,t=Ui.image.width*At.S/n.scale,e=Ui.image.height*At.S/n.scale,i=At.X0+(Ui.image.width/2-n.pad)*At.S/n.scale,s=At.Z0+(Ui.image.height/2-n.pad)*At.S/n.scale;Ui.colorSpace=an;for(let[r,a,o]of[[1,7,.34],[1.06,22,.14]]){let l=new ks({color:3812380,transparent:!0,opacity:o,alphaMap:Ui,depthWrite:!1}),c=new Xe(new Hs(t*r,e*r),l);c.rotation.x=-Math.PI/2,c.position.set(i+a,-3,s+a*1.1),c.renderOrder=-1,c.userData.a=o,On.add(c),Vd.push(c)}}var Wd=[];{let n=Tn.shadow,t=Ui.image.width*At.S/n.scale,e=Ui.image.height*At.S/n.scale,i=At.X0+(Ui.image.width/2-n.pad)*At.S/n.scale,s=At.Z0+(Ui.image.height/2-n.pad)*At.S/n.scale;for(let[r,a]of[[1.02,.5],[1.1,.22]]){let o=new ks({color:9348822,transparent:!0,opacity:0,alphaMap:Ui,depthWrite:!1,blending:Ro}),l=new Xe(new Hs(t*r,e*r),o);l.rotation.x=-Math.PI/2,l.position.set(i,-3,s),l.renderOrder=-1,l.userData.a=a,On.add(l),Wd.push(l)}}function dg(n){return Pe(n*.0016,.9,4.2)}function IS(n){let t=dg(n);ug.uBase.value=t,PS.position.y=-t;for(let e of Vd)e.position.y=-t-.25;for(let e of Wd)e.position.y=-t-.3}var Xn=Tn.layers,tr=n=>Xn.nodes[n*2]/10,er=n=>Xn.nodes[n*2+1]/10,ts=.45;function Na(n,t=1.1,e=ts){let i=[];for(let s=0;s<n.length-1;s++){let[r,a]=n[s],[o,l]=n[s+1],c=Math.max(1,Math.ceil(Math.hypot(o-r,l-a)/t));for(let h=s?1:0;h<=c;h++){let f=r+(o-r)*h/c,d=a+(l-a)*h/c;i.push(f,Ps(f,d)+e,d)}}return i}var DS=(n,t)=>{for(let e=0;e+5<n.length;e+=3)t.push(n[e],n[e+1],n[e+2],n[e+3],n[e+4],n[e+5])},Dh=[];function Lh(n,t,e,i=1,s=2){let r=new ms;r.setPositions(n);let a=new gs({color:t,linewidth:e,transparent:i<1,opacity:i,worldUnits:!1,alphaToCoverage:i>=1});a.depthWrite=!1,Dh.push(a);let o=new xr(r,a);return o.renderOrder=s,o.frustumCulled=!1,o}var _h={5:[],3:[],2:[],c5:[]};{let t=new Map,e=(o,l)=>Math.floor(o/2.5)+","+Math.floor(l/2.5),i=(o,l,c,h,f)=>{let d=Math.floor(o/2.5),u=Math.floor(l/2.5);for(let p=d-1;p<=d+1;p++)for(let _=u-1;_<=u+1;_++){let m=t.get(p+","+_);if(m){for(let g of m)if(Math.hypot(g[0]-o,g[1]-l)<f&&Math.abs(g[2]*c+g[3]*h)>.82)return!0}}return!1},s=(o,l,c)=>{let h=null,f=c,d=Math.floor(o/2.5),u=Math.floor(l/2.5);for(let p=d-2;p<=d+2;p++)for(let _=u-2;_<=u+2;_++)for(let m of t.get(p+","+_)||[]){let g=m[4],S=m[5],b=m[6],y=m[7],w=b-g,T=y-S,x=w*w+T*T||1,E=Pe(((o-g)*w+(l-S)*T)/x,0,1),N=g+w*E,R=S+T*E,L=Math.hypot(N-o,R-l);L<f&&(f=L,h=[N,R])}return h},r=Xn.lines.map(([o,...l])=>{let c=0;for(let h=1;h<l.length;h++)c+=Math.hypot(tr(l[h])-tr(l[h-1]),er(l[h])-er(l[h-1]));return c}),a=Xn.lines.map((o,l)=>l).sort((o,l)=>Xn.lines[l][0]-Xn.lines[o][0]||r[l]-r[o]);for(let o of a){let[l,...c]=Xn.lines[o],h=Na(c.map(m=>[tr(m),er(m)])),f=_h[l]||_h[2],d=[],u=[],p=null,_=!1;for(let m=0;m+5<h.length;m+=3){let g=(h[m]+h[m+3])/2,S=(h[m+2]+h[m+5])/2,b=h[m+3]-h[m],y=h[m+5]-h[m+2],w=Math.hypot(b,y)||1,T=!Ki(h[m],h[m+2],.25)||!Ki(h[m+3],h[m+5],.25),x=!T&&i(g,S,b/w,y/w,l===5?2.4:1.5);if(T||x){p&&(p.ej=x,p=null),_=x;continue}p||(p={a:m,b:m,sj:_,ej:!1},u.push(p)),p.b=m,_=!1}for(let m of u){let g=(m.b-m.a)/3+1;if(m.sj&&m.ej&&g*1.1<2)continue;let S=(b,y,w,T,x,E)=>{f.push(b,y,w,T,x,E),l===5&&hg((b+T)/2,(w+E)/2)>3.5&&_h.c5.push(b,y,w,T,x,E);let N=T-b,R=E-w,L=Math.hypot(N,R)||1;d.push([(b+T)/2,(w+E)/2,N/L,R/L,b,w,T,E])};for(let b=m.a;b<=m.b;b+=3)S(h[b],h[b+1],h[b+2],h[b+3],h[b+4],h[b+5]);for(let[b,y]of[[m.a,m.sj],[m.b+3,m.ej]]){if(!y)continue;let w=s(h[b],h[b+2],3.2);if(w){let T=Ps(w[0],w[1])+ts;S(h[b],h[b+1],h[b+2],w[0],T,w[1])}}}for(let m of d){let g=e(m[0],m[1]);(t.get(g)||t.set(g,[]).get(g)).push(m)}}}var $i={c5:{w:3,day:["#fbf7ef",.5],night:["#141b2b",.45]},l5:{w:1.35,day:["#4d453c",1],night:["#fff0d4",.66]},l3:{w:1,day:["#665d54",.8],night:["#f2dfbf",.44]},l2:{w:.8,day:["#7d736a",.6],night:["#e4d2b2",.3]}},bs={};for(let[n,t]of[["c5","c5"],["l5",5],["l3",3],["l2",2]])bs[n]=Lh(_h[t],$i[n].day[0],$i[n].w,$i[n].day[1],n==="c5"?2:3);var fg=new Yn;fg.add(bs.c5,bs.l2,bs.l3,bs.l5);function pg(n,t){n.transparent=!0,n.stencilWrite=!0,n.stencilRef=t,n.stencilFunc=Bo,n.stencilZPass=Oo,n.stencilFail=ki,n.stencilZFail=ki}[[bs.l5,3],[bs.l3,3.1],[bs.l2,3.2]].forEach(([n,t])=>{pg(n.material,1),n.renderOrder=t});On.add(fg);var rT=Object.fromEntries(Object.entries($i).map(([n,t])=>[n,[t.day[1],t.day[0]]])),mg=[];for(let n of Xn.gas){let t=[];for(let i=1;i<n.length;i+=2)t.push([n[i]/10,n[i+1]/10]);let e=Na(t,1.4,ts*.8);for(let i=0;i+5<e.length;i+=3)Ki(e[i],e[i+2],.25)&&Ki(e[i+3],e[i+5],.25)&&mg.push(e[i],e[i+1],e[i+2],e[i+3],e[i+4],e[i+5])}var Xd=Lh(mg,"#c9772f",1.3,.75,2);Xd.visible=!1;On.add(Xd);var Sh={1:[],2:[],3:[],4:[]};for(let n of MS){let t=n[0],e=[],i=0,s=0;for(let r=1;r<n.length;r+=2)i+=n[r],s+=n[r+1],e.push([i/10,s/10]);DS(Na(e,t===1||t===4?.6:.45,ts*.45),Sh[t]||Sh[2])}var Zo={1:{w:1.65,day:"#fffdf8",night:"#f6c27a"},4:{w:1.15,day:"#fbf6ec",night:"#ecbb78"},2:{w:.85,day:"#f8f2e6",night:"#e9b874"},3:{w:.6,day:"#f6f0e4",night:"#d9aa6c"}},Pd={value:0};function gg(n){return n.material.onBeforeCompile=t=>{t.uniforms.uZB=Pd,t.vertexShader=`uniform float uZB;
`+t.vertexShader.replace("gl_Position = clip;","gl_Position = clip; gl_Position.z -= uZB * gl_Position.w;")},n.material.customProgramCacheKey=()=>"roadpull",n}var xh=gg(Lh(Sh[1],"#8a7e70",3.5,.3,1)),Mr={};for(let n of[1,4,2,3])Mr[n]=gg(Lh(Sh[n],Zo[n].day,Zo[n].w,.9,1)),pg(Mr[n].material,1+n);var _g=new Yn;_g.add(xh,Mr[3],Mr[2],Mr[4],Mr[1]);On.add(_g);var bh=[];{let n=new Map,t=new Map;for(let[e,...i]of Xn.lines)for(let s of[i[0],i[i.length-1]])n.set(s,Math.max(n.get(s)||0,e)),t.set(s,(t.get(s)||0)+1);for(let[e,i]of n){let s=tr(e),r=er(e);!Ki(s,r,.3)||bh.some(a=>Math.hypot(a[0]-s,a[1]-r)<.7)||bh.push([s,r,i])}}var qd=new We;qd.setAttribute("position",new Me(bh.flatMap(([n,t])=>[n,Ps(n,t)+ts+.2,t]),3));qd.setAttribute("aK",new Me(bh.map(n=>n[2]),1));var xg={uDpr:{value:jo},uA:{value:0},uNight:je.uNight},LS=new $e({uniforms:xg,transparent:!0,depthWrite:!1,vertexShader:`attribute float aK; uniform float uDpr, uA; varying float vK;
    void main(){ vK = aK; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z -= .002 * gl_Position.w; gl_PointSize = (aK > 4. ? 6.5 : 5.) * uDpr * (uA > .01 ? 1. : 0.); }`,fragmentShader:`uniform float uA, uNight; varying float vK;
    void main(){ vec2 q = abs(gl_PointCoord * 2. - 1.); float m = max(q.x, q.y);
      if (m > 1.) discard;
      vec3 c = mix(vec3(.30, .27, .235), vec3(.98, .965, .935), smoothstep(.58, .7, m));
      c = mix(c, mix(vec3(.62, .58, .5), vec3(.1, .13, .2), smoothstep(.58, .7, m)), uNight);   // after dark a dim square, not a lamp
      gl_FragColor = vec4(c, uA * (1. - .35 * uNight)); }`}),Yd=new Ri(qd,LS);Yd.renderOrder=5;Yd.frustumCulled=!1;On.add(Yd);var br=Tn.layers.whatif,vg=[...br.fuels],NS=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e},US=vg.map((n,t)=>{let e=NS(br.sc.base.q[t]),i=br.sc.base.s[t]/255,s=new Float32Array(e.length);for(let r=0;r<e.length;r++)s[r]=e[r]*i;return s}),Id=new Map;for(let n=0;n<br.e.length;n+=2){let t=br.e[n],e=br.e[n+1];Id.set(Math.min(t,e)+","+Math.max(t,e),n/2)}var Dd=new Map,FS=(n,t)=>Math.round(n/2)+","+Math.round(t/2);function OS(n,t,e,i){let s=Math.round(n/2),r=Math.round(t/2);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let l of Dd.get(s+a+","+(r+o))||[])if(Math.hypot(l[0]-n,l[1]-t)<1.5&&Math.abs(l[2]*e+l[3]*i)>.8)return!0;return!1}var yg={value:0};function Mg(n,t){let e=[],i=[];for(let[c,...h]of Xn.lines)if(n===5==(c===5))for(let f=1;f<h.length;f++){let d=h[f-1],u=h[f],p=Id.has(Math.min(d,u)+","+Math.max(d,u))?Id.get(Math.min(d,u)+","+Math.max(d,u)):-1,_=Na([[tr(d),er(d)],[tr(u),er(u)]],1.1,ts+.1);for(let m=0;m+5<_.length;m+=3){let g=(_[m]+_[m+3])/2,S=(_[m+2]+_[m+5])/2,b=_[m+3]-_[m],y=_[m+5]-_[m+2],w=Math.hypot(b,y)||1;if(!(!Ki(_[m],_[m+2],.25)||!Ki(_[m+3],_[m+5],.25))){if(n===5){let T=FS(g,S);(Dd.get(T)||Dd.set(T,[]).get(T)).push([g,S,b/w,y/w])}else if(OS(g,S,b/w,y/w))continue;e.push(_[m],_[m+1],_[m+2],_[m+3],_[m+4],_[m+5]),i.push(p)}}}let s=new ms;s.setPositions(e);let r=new Float32Array(i.length*6);s.setColors(r);let a=new Float32Array(i.length);s.setAttribute("instLoad",new Hi(a,1));let o=new gs({vertexColors:!0,linewidth:t,worldUnits:!1});o.onBeforeCompile=c=>{c.uniforms.uFZ=yg,c.vertexShader=`attribute float instLoad;
uniform float uFZ;
`+c.vertexShader.replace("gl_Position = clip;","gl_Position = clip; gl_Position.z -= (.2 + instLoad) * uFZ * gl_Position.w;")},o.customProgramCacheKey=()=>"flowpull",Dh.push(o);let l=new xr(s,o);return l.renderOrder=n===5?4:3,l.frustumCulled=!1,l.visible=!1,On.add(l),{o:l,g:s,m:o,edge:i,cols:r,ld:a,segs:e}}var BS=Mg(5,2.5),Zd=[Mg(2,1.3),BS],Ra=Im({scene:On,D:$s,hubY:La,inHub:kd,HY:{a:Ph,nx:Oe,nz:hi,x0:Ta,z0:Aa,gm:Cs},U:je,lineMats:Dh,auxImg:Rr.image}),zS=Ra.lineMid.map(([n,t],e)=>{let i=-1,s=Ra.lineKv[e]>=200?3:1.5;for(let r of Zd)for(let a=0;a<r.edge.length;a++){let o=r.segs,l=a*6,c=o[l],h=o[l+2],f=o[l+3],d=o[l+5],u=f-c,p=d-h,_=u*u+p*p||1,m=Pe(((n-c)*u+(t-h)*p)/_,0,1),g=Math.hypot(c+u*m-n,h+p*m-t);g<s&&r.edge[a]>=0&&(s=g,i=r.edge[a])}return i}),Sg=null,$o=Xn.plants.map(([n,t,e,i])=>({f:n,mw:t,x:e/10,z:i/10})).sort((n,t)=>t.mw-n.mw),Nh=[];{let n=new Set;for(let t of $o){if(n.has(t))continue;let e=$o.filter(a=>!n.has(a)&&Dm[a.f]===Dm[t.f]&&Math.hypot(a.x-t.x,a.z-t.z)<15),i=0,s=0,r=0;for(let a of e)n.add(a),i+=a.mw,s+=a.x*a.mw,r+=a.z*a.mw;Nh.push({f:t.f,mw:i,x:s/i,z:r/i,n:e.length})}}function bg(n){let t=new We,e=n.length,i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e);return n.forEach((l,c)=>{i.set([l.x,Ps(l.x,l.z)+ts+.3,l.z],c*3),s.set(Kn(Nn[l.f]||Nn.O),c*3),r[c]=wg(l.mw),a[c]=Math.max(0,Jm.indexOf(l.f)),o[c]=l.mw}),t.setAttribute("position",new ye(i,3)),t.setAttribute("aCol",new ye(s,3)),t.setAttribute("aSize",new ye(r,1)),t.setAttribute("aFuel",new ye(a,1)),t.setAttribute("aMw",new ye(o,1)),t}function wg(n){return Pe(4.2+Math.sqrt(n)*.22,7,17)}var Fi={uDpr:{value:jo},uLvl:{value:new Array(9).fill(1)},uScale:{value:1},uAlpha:{value:1},uGray:{value:new Array(9).fill(0)},uBattC:{value:new C(...Kn(Nn.B))},uZoom:{value:1},uMinMw:{value:0},uNight:je.uNight};function Eg(n){return new $e({uniforms:{...Fi,uGrp:n},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aCol; attribute float aSize; attribute float aFuel; attribute float aMw;
      uniform float uDpr, uLvl[9], uScale, uGray[9], uZoom, uMinMw, uGrp; uniform vec3 uBattC;
      varying vec3 vC; varying float vF; varying float vR; varying float vA; varying float vD;
      void main(){ int fi = int(aFuel + .5); float u = clamp(uLvl[fi], 0., 1.); vD = fi == 6 ? 1. : 0.;
        vC = mix(aCol, vec3(.62, .6, .57), uGray[fi]); if (fi == 6) vC = mix(vC, uBattC, 1. - uGray[fi]);
        vF = sqrt(u);
        vA = uGrp * smoothstep(uMinMw * .8, uMinMw, aMw);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_Position.z -= .003 * gl_Position.w;   // keep the whole marker in front of the ground it sits on
        float px = max(6.5, aSize * uScale * uZoom * (.58 + .42 * vF)) * (1. + .22 * vD);   // a diamond reads smaller than a disc
        vR = px * uDpr * .5;                      // radius in device pixels
        gl_PointSize = vA > .01 ? px * uDpr + 2. : 0.; }`,fragmentShader:`uniform float uAlpha, uNight, uDpr; varying vec3 vC; varying float vF; varying float vR; varying float vA; varying float vD;
      void main(){ float hw = vR + 1.; vec2 q = gl_PointCoord * 2. - 1.;
        float d = mix(length(q), (abs(q.x) + abs(q.y)) * .94, vD) * hw;   // device px from the center (batteries: a diamond)
        if (d > vR + .5 || vA <= .01) discard;
        float hp = uDpr, rp = max(1.45 * uDpr, vR * .17), ri = vR - hp - rp, rf = vF * ri;
        rf = vF < .14 ? 0. : (ri - rf < 1.6 * uDpr ? ri + 1. : max(rf, 1.6 * uDpr));   // no hairline gap by the ring, no speck in the middle
        float cov = 1. - smoothstep(vR - .5, vR + .5, d);
        float halo = smoothstep(vR - hp - .5, vR - hp + .5, d);
        float ring = smoothstep(ri - .5, ri + .5, d) * (1. - halo);
        float fill = rf > 0. ? 1. - smoothstep(rf - .5, rf + .5, d) : 0.;
        vec3 bg = mix(vec3(.995, .98, .95), vec3(.1, .12, .19), uNight);
        vec3 hc = mix(vec3(1.), vec3(.07, .09, .15), uNight * .85);
        vec3 col = mix(bg, vC, max(fill, ring));
        col = mix(col, hc, halo);
        float solid = max(max(fill, ring), halo);
        gl_FragColor = vec4(col, cov * uAlpha * vA * mix(.62, 1., solid)); }`})}var Ca={one:{value:0},all:{value:1}},$d=new Yn,kS=new Ri(bg($o),Eg(Ca.all)),HS=new Ri(bg(Nh),Eg(Ca.one));for(let n of[kS,HS])n.renderOrder=6,n.frustumCulled=!1,$d.add(n);On.add($d);function GS(n){let t=pn(700,1150,n);Ca.one.value=t,Ca.all.value=1-t,Fi.uMinMw.value=t>.5?Le(0,260,pn(1150,1900,n)):0}var Kd=[];function Tg(n,t,e){let i=[];for(;n>=0;)i.push([tr(n),er(n)]),n=Xn.pred[n];for(;i.length>1&&!Ki(i[0][0],i[0][1],.5);)i.shift();for(;i.length>1&&!Ki(i[i.length-1][0],i[i.length-1][1],.5);)i.pop();if(i.length<2)return;let s=Na(i,2,ts+.5),r=[0];for(let o=3;o<s.length;o+=3)r.push(r[r.length-1]+Math.hypot(s[o]-s[o-3],s[o+2]-s[o-1]));let a=r[r.length-1];a>6&&Kd.push({f:t,mw:e,flat:s,cum:r,len:a})}for(let[n,t,e]of Xn.routes)Tg(e,n,t);for(let n of Xn.ties)Tg(n,"I",1e3);var Ld={};for(let n of Kd)Ld[n.f]=(Ld[n.f]||0)+n.mw;var Ea=6,wr=[];{let n=7,t=()=>(n=n*16807%2147483647)/2147483647,e=Kd.slice().sort((i,s)=>s.mw-i.mw);for(let i of e){let s=Math.round(i.len/240*Pe(Math.sqrt(i.mw/500),.6,1.8));for(let r=0;r<Math.max(s,i.mw>300?1:0);r++)wr.length<72&&wr.push({r:i,ph:(r+t()*.6)/Math.max(1,s),u:t(),sp:.85+t()*.3})}}var Uh=wr.length*Ea,Er=new We,Ag=new Float32Array(Uh*3),Rg=new Float32Array(Uh*3),Cg=new Float32Array(Uh),Pg=new Float32Array(Uh);wr.forEach((n,t)=>{for(let e=0;e<Ea;e++)Rg.set(Kn(Nn[n.r.f]||Nn.O),(t*Ea+e)*3),Pg[t*Ea+e]=e?Math.max(.4,.78-e*.08):1});Er.setAttribute("position",new ye(Ag,3));Er.setAttribute("aCol",new ye(Rg,3));Er.setAttribute("aA",new ye(Cg,1));Er.setAttribute("aS",new ye(Pg,1));var Jd={uDpr:{value:jo},uSize:{value:5.2},uZoom:{value:1},uHot:{value:0},uNight:je.uNight},VS=new $e({uniforms:Jd,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aCol; attribute float aA; attribute float aS; uniform float uDpr, uSize, uZoom, uHot; varying vec3 vC; varying float vA; varying float vS; varying float vPx;
    void main(){ vC = aCol; vA = aA; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z -= .004 * gl_Position.w;
      vPx = max(2.5, uSize * aS * uZoom * (1. + .25 * uHot)) * uDpr; gl_PointSize = aA > 0. ? vPx + 1. : 0.; }`,fragmentShader:`uniform float uHot, uNight; varying vec3 vC; varying float vA; varying float vS; varying float vPx;
    void main(){ float d = length(gl_PointCoord * 2. - 1.) * (vPx + 1.) * .5, R = vPx * .5;
      float cov = 1. - smoothstep(R - .6, R + .4, d); if (cov <= 0.) discard;
      vec3 base = mix(vC, vec3(1., .99, .96), uHot);   // Flow: white pulses with a dark rim, so they read on any line color
      float rim = step(.99, vS) * smoothstep(R - 1.6 - uHot * .5, R - .8 - uHot * .5, d);
      vec3 c = mix(base, mix(mix(vec3(1.), vec3(.08, .1, .16), uNight * .6), vec3(.12, .14, .2), uHot), rim);
      gl_FragColor = vec4(c, vA * cov); }`}),Fh=new Ri(Er,VS);Fh.renderOrder=7;Fh.frustumCulled=!1;On.add(Fh);function WS(n,t){let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,n),s.addColorStop(.35,t),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,128,128);let r=new lr(e);return r.colorSpace=In,r}var XS=WS("rgba(255,120,60,.95)","rgba(255,150,70,.42)"),jd=[{k:"n",name:"Northern and Central California",lab:[37.6,-120.9],a:[[37.7,-122.2,.3],[37.33,-121.88,.18],[38.3,-122.4,.08],[37.8,-121.1,.12],[36.75,-119.8,.12],[36.62,-121.7,.07],[35.4,-119.1,.07],[39.72,-121.84,.06]]},{k:"s",name:"Southern California",lab:[34.55,-117.4],a:[[33.8,-118.1,.28],[34.1,-118.05,.2],[34.02,-117.35,.24],[34.25,-119.1,.1],[34.6,-117.6,.07],[33.75,-116.3,.06],[36.33,-119.3,.05]]},{k:"d",name:"San Diego area",lab:[32.95,-116.75],a:[[32.8,-117.1,.85],[33.4,-117.55,.15]]}],Oh=new Yn;for(let n of jd)n.sp=n.a.map(([t,e,i])=>{let[s,r]=Oi(t,e),a=new oo(new ra({map:XS,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0}));return a.position.set(s,Ps(s,r)+3,r),a.renderOrder=5,a.userData.w=i,Oh.add(a),a});Oh.visible=!1;On.add(Oh);var Ms=Tn.terr,Lm=["#e6b25a","#a593d8","#86bd84","#e0907a","#6dbab2","#cfa3cf","#b8c27a","#d99cbf","#c9b48a","#8cc4a2","#d6c46c","#c2ae9a","#bfcf90"],Ig="#d5636e",Ss=n=>n[2]==="POU"&&n[3]<2100&&!/ ID$/.test(n[0]),Nd=Tn.cityu||{};function qS(){let n=[[ng,Rh,0,0,Qo,tl,1792,2.2],[ig,Ch,xi.c0*At.S,xi.r0*At.S,(xi.c1-xi.c0)*At.S,(xi.r1-xi.r0)*At.S,2048,2.4]];for(let[t,e,i,s,r,a,o,l]of n){let c=Math.round(o*a/r);t.width=o,t.height=c;let h=t.getContext("2d"),f=o/r,d=c/a;h.clearRect(0,0,o,c);let u=_=>{h.beginPath();for(let m of _){for(let g=0;g<m.length;g+=2){let S=(m[g]/10-At.X0-i)*f,b=(m[g+1]/10-At.Z0-s)*d;g?h.lineTo(S,b):h.moveTo(S,b)}h.closePath()}};h.lineJoin="round",h.beginPath(),en.forEach(([_,m],g)=>{let S=(_-At.X0-i)*f,b=(m-At.Z0-s)*d;g?h.lineTo(S,b):h.moveTo(S,b)}),h.closePath(),h.fillStyle="#e6dece",h.fill(),Ms.forEach((_,m)=>{_.css=Ss(_)?Ig:m<Lm.length?Lm[m]:["#b8c4b0","#c9b6a6","#c2c0a0","#cdb9cc"][m%4]});let p=Ms.reduce((_,m)=>m[3]>_[3]?m:_,Ms[0]);for(let _ of Ms.filter(m=>!Ss(m)).concat(Ms.filter(Ss))){let m=Ss(_)&&Nd[_[0]]?Nd[_[0]]:_[6];u(m),h.globalAlpha=_===p?.42:1,h.fillStyle=_.css,h.fill("evenodd"),h.globalAlpha=1,_!==p&&(h.lineWidth=Ss(_)?l*.6:l,h.strokeStyle="rgba(255,255,255,.95)",h.stroke())}e.needsUpdate=!0}}qS();var YS=Rt("labels"),qo=[];function Ji(n,t,e,i,s,r){let a=document.createElement("div");a.className="lb "+i,a.innerHTML=n,YS.appendChild(a);let o={el:a,x:t,z:e,y:Ps(t,e)+1.2,prio:s,w:0,h:0,on:!0,cls:i,...r};return qo.push(o),o}var ZS=[["Los Angeles",34.05,-118.25,1],["San Francisco",37.775,-122.42,1],["San Diego",32.72,-117.16,1],["Sacramento",38.58,-121.49,1],["San Jose",37.34,-121.89,1],["Fresno",36.74,-119.79,2],["Bakersfield",35.37,-119.02,2],["Redding",40.59,-122.39,3],["Eureka",40.8,-124.16,3],["Santa Barbara",34.42,-119.7,3],["Palm Springs",33.83,-116.55,3],["Stockton",37.96,-121.29,3],["Riverside",33.98,-117.38,3],["Oakland",37.8,-122.27,4],["Modesto",37.64,-121,4],["Barstow",34.9,-117.02,4]];for(let[n,t,e,i]of ZS){let[s,r]=Oi(t,e);Ji(n,s,r,"city pl r"+i,i,{kind:"city",phPref:n==="San Francisco"?["pSE","pR","pb"]:null})}var $S=[["Santa Rosa",38.44,-122.71,5],["Napa",38.3,-122.29,6],["Walnut Creek",37.91,-122.06,6],["Fremont",37.55,-121.99,6],["Palo Alto",37.44,-122.14,6],["Berkeley",37.87,-122.27,6],["Hayward",37.67,-122.08,6],["San Mateo",37.56,-122.32,6],["Concord",37.98,-122.03,6],["Vallejo",38.1,-122.26,6],["San Rafael",37.97,-122.53,6],["Livermore",37.68,-121.77,6],["Antioch",38,-121.81,6],["Santa Cruz",36.97,-122.03,5],["Petaluma",38.23,-122.64,6],["Fairfield",38.25,-122.04,6],["Davis",38.54,-121.74,6],["Monterey",36.6,-121.89,5],["Gilroy",37.01,-121.57,6],["Tracy",37.74,-121.43,6],["Long Beach",33.77,-118.19,5],["Pasadena",34.15,-118.14,6],["Anaheim",33.84,-117.91,6],["Santa Clarita",34.39,-118.54,6],["Ontario",34.06,-117.65,6],["San Bernardino",34.11,-117.29,5],["Irvine",33.68,-117.83,6],["Oxnard",34.2,-119.18,5],["Lancaster",34.7,-118.14,5],["Escondido",33.12,-117.09,6],["Oceanside",33.2,-117.38,6],["Chula Vista",32.64,-117.08,6],["Temecula",33.49,-117.15,6],["Chico",39.73,-121.84,5],["Merced",37.3,-120.48,5],["Visalia",36.33,-119.29,5],["San Luis Obispo",35.28,-120.66,5],["Santa Maria",34.95,-120.44,6],["El Centro",32.79,-115.56,5],["Bishop",37.36,-118.4,5],["South Lake Tahoe",38.94,-119.98,6],["Ukiah",39.15,-123.21,5],["Crescent City",41.76,-124.2,5],["Victorville",34.54,-117.29,6],["Indio",33.72,-116.22,6]],KS=new Set(["Santa Rosa","Napa","Walnut Creek","Fremont","Palo Alto"]);for(let[n,t,e,i]of $S){let[s,r]=Oi(t,e);Ji(n,s,r,"city town",i,{kind:"city",req:KS.has(n)})}var JS=[["Sierra Nevada",37.75,-119.25],["Central Valley",36.9,-120.35],["Mojave Desert",35.45,-116.15],["Coast Ranges",36,-121],["Cascades",41.1,-121.85],["Salton Sea",33.31,-115.82],["Lake Tahoe",39.09,-120.03]];for(let[n,t,e]of JS){let[i,s]=Oi(t,e);Ji(n,i,s,"feat",5,{kind:"feat"})}for(let n of jd){let[t,e]=Oi(...n.lab);n.lo=Ji("",t,e,"reg",0,{kind:"reg"})}var wh=(n,t,e)=>{let i=!1;for(let s of e)for(let r=0,a=s.length-2;r<s.length;a=r,r+=2){let o=s[r]/10,l=s[r+1]/10,c=s[a]/10,h=s[a+1]/10;l>t!=h>t&&n<(c-o)*(t-l)/(h-l)+o&&(i=!i)}return i};Ms.forEach(n=>{if(Ss(n)||n[3]<600&&n[2]!=="IOU")return;let t=n[3]>9e3,e=Ji(n[0],n[4]/10,n[5]/10,"ut"+(t?" big":""),t?0:2,{kind:"ut",area:n[3],grp:n[0]});if(e.y+=1,!t)return;let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o of n[6])for(let l=0;l<o.length;l+=2)i=Math.min(i,o[l]/10),s=Math.max(s,o[l]/10),r=Math.min(r,o[l+1]/10),a=Math.max(a,o[l+1]/10);for(let o=r+20;o<a;o+=40)for(let l=i+20;l<s;l+=40){if(!Ki(l,o,.5)||!wh(l,o,n[6])||[[12,0],[-12,0],[0,12],[0,-12]].some(([h,f])=>!wh(l+h,o+f,n[6])))continue;let c=Ji(n[0],l,o,"ut big",0,{kind:"ut",area:n[3],grp:n[0],alt:!0});c.y+=1}});{let n=Ms.filter(Ss).map(e=>[e[4]/10,e[5]/10]),t=new Set;n.forEach((e,i)=>{if(t.has(i))return;let s=n.map((l,c)=>[l,c]).filter(([l,c])=>!t.has(c)&&Math.hypot(l[0]-e[0],l[1]-e[1])<45);s.forEach(([,l])=>t.add(l));let r=s.reduce((l,[c])=>l+c[0],0)/s.length,a=s.reduce((l,[c])=>l+c[1],0)/s.length,o=Ji("City utilities",r,a,"ut cu",3,{kind:"ut",area:100});o.y+=1})}var jS=[["Pittsburg",38.022,-121.889,"hubt"],["Antioch",38,-121.806,"hubt"],["Bay Point",38.026,-121.958,"hubt"],["Oakley",37.995,-121.712,"hubt"],["Collinsville",38.079,-121.85,"hubt"],["Rio Vista",38.158,-121.694,"hubt"],["Honker Bay",38.071,-121.94,"hubw"],["Sacramento River",38.103,-121.77,"hubw"],["San Joaquin River",38.024,-121.75,"hubw"],["New York Slough",38.034,-121.858,"hubw"],["Montezuma Hills",38.125,-121.82,"hubf"],["Sherman Island",38.05,-121.775,"hubf"]];for(let[n,t,e,i]of jS){let[s,r]=Oi(t,e),a=Ji(n,s,r,"hub "+i,i==="hubt"?1:3,{kind:"hub",spots:[[0,0],[0,16],[0,-16],[30,0],[-30,0]]});a.y=La(s,r)+.04}for(let[n,t,e,i]of Ra.labels){let s=Ji(n,t,e,"hub "+i,i.startsWith("hubp")?2:4,{kind:"hub",spots:[[0,-30],[0,26],[60,-10],[-60,-10],[0,-50]]});s.y=La(t,e)+(i.startsWith("hubp g")?.14:.05)}var ba=Ji("",0,0,"ut big",0,{kind:"utc"}),hn=new C,QS=(()=>{let t=document.createElement("canvas"),e=At.X0,i=At.Z0;t.width=Math.ceil(Qo/2),t.height=Math.ceil(tl/2);let s=t.getContext("2d");s.beginPath(),en.forEach(([l,c],h)=>h?s.lineTo((l-e)/2,(c-i)/2):s.moveTo((l-e)/2,(c-i)/2)),s.closePath(),s.fillStyle="#fff",s.fill();let r=s.getImageData(0,0,t.width,t.height).data,a=t.width,o=t.height;return(l,c)=>{let h=Math.floor((l-e)/2),f=Math.floor((c-i)/2);return h>=0&&f>=0&&h<a&&f<o&&r[(f*a+h)*4]>127}})(),Nm=new ur,tb=new vn(new C(0,1,0),-.3),Md=new C,Um=new pt;function mh(n,t){return Um.set(n/innerWidth*2-1,1-t/innerHeight*2),Nm.setFromCamera(Um,Yt),Nm.ray.intersectPlane(tb,Md)?QS(Md.x,Md.z):!1}var Dg=[];for(let[n,...t]of Xn.lines)Dg.push({p:Na(t.map(e=>[tr(e),er(e)]),3,ts),v:n===5?3:2});var En=4,eb=new Re,_i=0,Ks=0,wa=new Uint8Array(1),vh=new Uint8Array(1),Fm="";function nb(){let n=innerWidth,t=innerHeight,i=Yt.matrixWorld.elements.map(c=>c.toFixed(2)).join()+n+"x"+t+Un.lines+Un.plants+Kt+Fi.uMinMw.value.toFixed(0)+Ca.one.value.toFixed(1)+Fi.uZoom.value.toFixed(2);if(i===Fm)return;Fm=i,_i=Math.ceil(n/En),Ks=Math.ceil(t/En),wa.length!==_i*Ks?(wa=new Uint8Array(_i*Ks),vh=new Uint8Array(_i*Ks)):(wa.fill(0),vh.fill(0));let s=eb.multiplyMatrices(Yt.projectionMatrix,Yt.matrixWorldInverse).elements,r=[0,0],a=[0,0],o=(c,h,f,d)=>{let u=s[3]*c+s[7]*h+s[11]*f+s[15];return u<=.001?!1:(d[0]=((s[0]*c+s[4]*h+s[8]*f+s[12])/u+1)/2*n,d[1]=(1-(s[1]*c+s[5]*h+s[9]*f+s[13])/u)/2*t,!0)},l=(c,h,f)=>{let d=c/En|0,u=h/En|0;if(c>=0&&h>=0&&d<_i&&u<Ks){let p=u*_i+d;wa[p]<f&&(wa[p]=f)}};if(Un.lines&&Kt!=="who")for(let c of Dg){let h=c.p,f=!1;for(let d=0;d<h.length;d+=3){let u=o(h[d],h[d+1],h[d+2],r);if(u&&f){let p=r[0]-a[0],_=r[1]-a[1],m=Math.min(400,Math.ceil(Math.hypot(p,_)/(En*.6)));for(let g=0;g<=m;g++)l(a[0]+p*g/m,a[1]+_*g/m,c.v)}f=u,a[0]=r[0],a[1]=r[1]}}if(Un.plants&&Kt!=="who"){let c=Ca.one.value>.5,h=c?Nh:$o,f=c?Fi.uMinMw.value:0;for(let d of h){if(d.mw<f||!o(d.x,Ps(d.x,d.z)+ts,d.z,r))continue;let u=wg(d.mw)*Fi.uZoom.value*.5+1;for(let p=-u;p<=u;p+=En*.7)for(let _=-u;_<=u;_+=En*.7)if(_*_+p*p<=u*u){l(r[0]+_,r[1]+p,2);let m=(r[0]+_)/En|0,g=(r[1]+p)/En|0;r[0]+_>=0&&r[1]+p>=0&&m<_i&&g<Ks&&(vh[g*_i+m]=1)}}}}function Om(n,t,e,i){let s=0,r=Math.max(0,n/En|0),a=Math.min(_i-1,(n+e)/En|0),o=Math.max(0,t/En|0),l=Math.min(Ks-1,(t+i)/En|0);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++)s+=vh[c*_i+h];return s}function Bm(n,t,e,i){let s=0,r=Math.max(0,n/En|0),a=Math.min(_i-1,(n+e)/En|0),o=Math.max(0,t/En|0),l=Math.min(Ks-1,(t+i)/En|0);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++)s+=wa[c*_i+h];return s}var ib=[[0,0],[24,0],[-24,0],[0,-14],[0,14],[36,-12],[-36,12],[-36,-12],[36,12],[60,0],[-60,0],[0,-28],[0,28],[60,-24],[-60,24],[-60,-24],[60,24],[90,0],[-90,0]];function sb(){let n=innerWidth,t=innerHeight,e=[];nb();let i=Yt.position.distanceTo(ve.target),s=t/(2*Math.tan(Yt.fov*le/2)*i),r={city:Kt!=="who"&&vi<.5,feat:(Kt==="overview"||Kt==="supply")&&vi<.5,reg:Kt==="demand"&&vi<.5,ut:Kt==="who"&&vi<.5,utc:Kt==="who"&&vi>=.5,hub:vi>=.5},a=n<=700,o=a?s>3?6:s>1.3?5:s>.75?4:s>.5?2:1:s>2.3?6:s>1.4?5:s>1?4:s>.78?3:s>.42?2:1,l=ve.target.x,c=ve.target.z,h=new Set;if(r.utc){let u=Ms.find(_=>Ss(_)&&wh(l,c,Nd[_[0]]||_[6]))||Ms.find(_=>!Ss(_)&&wh(l,c,_[6])),p=u?u[0]:"";ba.el.textContent!==p&&(ba.el.textContent=p,ba.w=0),ba.x=l,ba.z=c,ba.y=La(l,c)+.05,r.utc=!!p}for(let u of qo)u.grp&&(u.dt=Math.hypot(u.x-l,u.z-c));let f=qo.filter(u=>r[u.kind]&&!(u.alt&&As==="state")&&(u.kind!=="city"||u.prio<=o)&&(u.kind!=="ut"||u.area>9e3||i<1300)&&(u.kind!=="feat"||s<2.2)).sort((u,p)=>u.prio-(u.req?.5:0)-(p.prio-(p.req?.5:0))||(u.grp&&p.grp?u.dt-p.dt:0));for(let u of qo)u.vis=!1;let d=u=>e.some(p=>u.x<p.x+p.w&&p.x<u.x+u.w&&u.y<p.y+p.h&&p.y<u.y+u.h)||yi.some(p=>u.x<p.x+p.w&&p.x<u.x+u.w&&u.y<p.y+p.h&&p.y<u.y+u.h);for(let u of f){if(u.grp&&h.has(u.grp)||(hn.set(u.x,u.y,u.z).project(Yt),hn.z>1))continue;let p=(hn.x+1)/2*n,_=(1-hn.y)/2*t;if(!u.w){let g=u.el.getBoundingClientRect();u.w=g.width,u.h=g.height}let m=null;if(u.kind==="city"){let g=!u.el.classList.contains("pl"),S=g?4:6,b=g?2:3;if(g){let y=p-u.w/2,w=_-S/2-b-u.h;if(y>=4&&y+u.w<=n-4&&w>=4&&_+S<=t-4){let T={x:y-3,y:w-2,w:u.w+6,h:u.h+b+S+4},x=Bm(y,w+1,u.w,u.h-2);!d(T)&&Om(y+3,w+2,u.w-6,u.h-4)<=3&&x<=(u.req?12:3)&&(m={x:y,ly:w,b:T,cost:x})}}else{let y=S/2+1,w=[["",p-u.w/2,_-S/2-b-u.h],["pb",p-u.w/2,_+S/2+b],["pL",p-S/2-b-u.w,_-u.h/2],["pR",p+S/2+b,_-u.h/2],["pNE",p+y,_-y-u.h],["pNW",p-y-u.w,_-y-u.h],["pSE",p+y,_+y],["pSW",p-y-u.w,_+y]],T=null;a&&u.phPref&&w.sort((x,E)=>(u.phPref.indexOf(x[0])+1||9)-(u.phPref.indexOf(E[0])+1||9));for(let[x,E,N]of w){if(E<4||E+u.w>n-4||N<4||N+u.h>t-4||_-S<4||_+S>t-4)continue;let R={x:Math.min(E,p-S)-2,y:Math.min(N,_-S)-2,w:0,h:0};if(R.w=Math.max(E+u.w,p+S)+2-R.x,R.h=Math.max(N+u.h,_+S)+2-R.y,d(R))continue;let L=Om(E-1,N-1,u.w+2,u.h+2);if(L===0){m={x:E,ly:N,b:R,cost:0,cls:x};break}u.prio<=1&&(!T||L<T.cost)&&(T={x:E,ly:N,b:R,cost:L,cls:x})}!m&&T&&(m=T),u.el.classList.remove("pb","pL","pR","pNE","pNW","pSE","pSW"),m&&m.cls&&u.el.classList.add(m.cls)}}else{let g=u.kind==="feat"?ib:u.spots||[[0,0]];for(let[S,b]of g){let y=p-u.w/2+S,w=_-u.h/2+b;if(y<4||y+u.w>n-4||w<4||w+u.h>t-4)continue;let T={x:y-4,y:w-2,w:u.w+8,h:u.h+4};if(d(T)||(u.kind==="feat"||u.kind==="reg"||u.alt)&&!(mh(y,w)&&mh(y+u.w,w)&&mh(y,w+u.h)&&mh(y+u.w,w+u.h)))continue;let x=u.kind==="feat"?Bm(y,w+2,u.w,u.h-4)+Math.hypot(S,b)*.02:0;if((!m||x<m.cost)&&(m={x:y,ly:w,b:T,cost:x}),x<.5)break}m&&u.kind==="feat"&&m.cost>3&&(m=null)}m&&(u.grp&&h.add(u.grp),e.push(m.b),u.vis=!0,u.el.style.transform=`translate(${m.x.toFixed(1)}px,${m.ly.toFixed(1)}px)`)}for(let u of qo)u.vis||(u.el.style.transform="translate(-9999px,0)")}var yi=[];function Ua(){let n=Rt("title").getBoundingClientRect();if(innerWidth>700&&(Rt("mode").style.top=n.bottom+8+"px",Rt("mode").style.left=n.left+"px"),yi=["title","cap","bar","ctl","credits","keypop","fkey","mode"].map(t=>Rt(t)).filter(t=>t&&t.getClientRects().length&&getComputedStyle(t).display!=="none"&&!t.hidden).map(t=>{let e=t.getBoundingClientRect();return{id:t.id,x:e.left-4,y:e.top-4,w:e.width+8,h:e.height+8}}),innerWidth<=700){let t=Rt("cap").getBoundingClientRect();yi.push({id:"dock",x:0,y:t.top-4,w:innerWidth,h:innerHeight})}}var Fn=new URLSearchParams(location.hash.slice(1)),rb=[];for(let n=0;n<en.length;n+=6){let[t,e]=en[n];rb.push(new C(t,Math.max(0,Qi(t,e))*ui,e),new C(t,-vr,e))}var Qd=new C;{let n=1e9,t=-1e9,e=1e9,i=-1e9;for(let[s,r]of en)n=Math.min(n,s),t=Math.max(t,s),e=Math.min(e,r),i=Math.max(i,r);Qd.set((n+t)/2,0,(e+i)/2)}function Fa(n,t,e,i){let s=Math.sin(e);Yt.position.set(n.x+t*s*Math.sin(i),n.y+t*Math.cos(e),n.z+t*s*Math.cos(i)),Yt.lookAt(n),Yt.updateMatrixWorld()}var gh={ph:[24,0],dk:[52,-7]};function Lg(){if(Fn.get("az"))return{polar:+(Fn.get("pol")||40)*le,az:+Fn.get("az")*le};let n=innerWidth/innerHeight;return n<.8?{polar:gh.ph[0]*le,az:gh.ph[1]*le}:n<1.25?{polar:30*le,az:0}:{polar:gh.dk[0]*le,az:gh.dk[1]*le}}var ab=[[42,-124.21,"or"],[42,-122,"or"],[42,-120,"or"],[40.5,-120,"or"],[39,-120],[38,-118.66],[37,-117.3],[36,-115.97],[35,-114.63,"ce"],[34.3,-114.13,"ce"],[33.4,-114.72,"ce"],[32.72,-114.72,"se"],[32.6,-116],[32.53,-117.12],[32.72,-117.16,"sd"],[33.46,-117.7],[33.75,-118.2],[34,-118.8],[34.27,-119.29],[34.45,-120.47],[34.58,-120.65],[35,-120.65],[36,-121.45],[36.6,-121.9],[37.77,-122.5],[38,-123],[38.95,-123.73],[40.44,-124.41,"cw"],[40.8,-124.16,"eu"],[41.76,-124.2,"or"]].map(([n,t,e])=>{let[i,s]=Oi(n,t);return{t:e,p:new C(i,Math.max(0,Qi(i,s))*ui,s)}});function ob(n,t){let e=innerWidth,i=innerHeight,s=e<=700,r=s?6:12,a=yi.filter(p=>p.id==="title"||p.id==="cap").reduce((p,_)=>Math.max(p,_.y+_.h),0),o=yi.filter(p=>p.id==="title"||p.id==="cap"||p.id==="mode").reduce((p,_)=>Math.max(p,_.y+_.h),0),l=s?yi.filter(p=>p.id==="title").reduce((p,_)=>Math.max(p,_.y+_.h),0)+8:r,c=s?yi.filter(p=>p.id==="dock"||p.id==="cap").reduce((p,_)=>Math.min(p,_.y),i)-8:i-r,h=ab.map(p=>{let _=[r,l,e-r,c],m=!0;return!s&&p.t==="or"&&(_=[r,o+6,e-r,i-r]),!s&&p.t==="eu"&&(_=[30,a+34,e-r,i-r]),!s&&(p.t==="se"||p.t==="ce")&&(_[2]=e-26),!s&&(p.t==="sd"||p.t==="se")&&(_[3]=i-24),{...p,b:_,clear:m}}),f=yi.filter(p=>!(s&&p.id==="ctl")&&p.id!=="keypop"&&p.id!=="mode").map(p=>({x:p.x-4,y:p.y-4,w:p.w+8,h:p.h+8})),d=Qd.clone(),u=2600;for(let p=0;p<5;p++){Fa(d,u,n,t);let _=h.map(F=>(hn.copy(F.p).project(Yt),[(hn.x+1)/2*e,(1-hn.y)/2*i])),m=e/2,g=i/2,S=F=>{let W=-1e9,B=1e9,nt=-1e9,O=1e9;return h.forEach((J,X)=>{let ht=m+(_[X][0]-m)*F,It=g+(_[X][1]-g)*F;W=Math.max(W,J.b[0]-ht),B=Math.min(B,J.b[2]-ht),nt=Math.max(nt,J.b[1]-It),O=Math.min(O,J.b[3]-It)}),W<=B&&nt<=O?[W,B,nt,O]:null},b=(F,W,B)=>h.every((nt,O)=>{if(!nt.clear)return!0;let J=m+(_[O][0]-m)*F+W,X=g+(_[O][1]-g)*F+B;return!f.some(ht=>J>ht.x&&J<ht.x+ht.w&&X>ht.y&&X<ht.y+ht.h)}),y=F=>{let W=S(F);if(!W)return null;let[B,nt,O,J]=W,X=16,ht=[];for(let ot=0;ot<=X;ot++)for(let Ct=0;Ct<=X;Ct++)ht.push([Le(B,nt,ot/X),Le(O,J,Ct/X)]);let It=(B+nt)/2,Y=(O+J)/2;ht.sort((ot,Ct)=>Math.hypot(ot[0]-It,ot[1]-Y)-Math.hypot(Ct[0]-It,Ct[1]-Y));for(let[ot,Ct]of ht)if(b(F,ot,Ct))return[ot,Ct];return null},w=.2,T=6,x=null;for(let F=0;F<20;F++){let W=Math.sqrt(w*T),B=y(W);B?(w=W,x=[W,...B]):T=W}if(!x)return Eh(n,t);let[E,N,R]=x,L=Math.tan(Yt.fov*le/2)*u,q=L*Yt.aspect,K=new C().setFromMatrixColumn(Yt.matrixWorld,0).setY(0).normalize(),D=new C().setFromMatrixColumn(Yt.matrixWorld,1).setY(0).normalize().multiplyScalar(1/Math.max(.2,Math.cos(n)));d.addScaledVector(K,-N/E/(e/2)*q).addScaledVector(D,R/E/(i/2)*L),u/=E}return{target:d,dist:u,polar:n,az:t}}var tf=[];for(let n=0;n<en.length;n+=3)tf.push(en[n]);function lb(n){let t=[],e=[];for(let[i,s]of tf)hn.set(i,Math.max(0,Qi(i,s))*ui,s).project(Yt),t.push([(hn.x+1)/2*innerWidth,(1-hn.y)/2*innerHeight]),hn.set(i,-dg(n)-.5,s).project(Yt),e.push([(hn.x+1)/2*innerWidth,(1-hn.y)/2*innerHeight]);return[t,e]}function zm(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let a=e[s],o=e[r];a[1]>t!=o[1]>t&&n<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function Eh(n,t){let e=innerWidth,i=innerHeight,s=e<=700,r=s?6:8,a=yi.filter(c=>!(s&&c.id==="ctl")&&c.id!=="keypop"&&c.id!=="mode").map(c=>({x:c.x-(s?2:6),y:c.y-(s?2:6),w:c.w+(s?4:12),h:(c.id==="cap"&&!s?Math.max(c.h,72):c.h)+(s?4:12)})),o=Qd.clone(),l=2600;for(let c=0;c<4;c++){Fa(o,l,n,t);let[h,f]=lb(l),d=h.concat(f),u=1e9,p=-1e9,_=1e9,m=-1e9;for(let[F,W]of d)u=Math.min(u,F),p=Math.max(p,F),_=Math.min(_,W),m=Math.max(m,W);let g=e/2,S=i/2,b=(F,W,B)=>{let nt=([X,ht])=>[g+(X-g)*F+W,S+(ht-S)*F+B],O=h.map(nt),J=f.map(nt);for(let X of[O,J])for(let[ht,It]of X){if(ht<r||ht>e-r||It<r||It>i-r)return!1;for(let Y of a)if(ht>Y.x&&ht<Y.x+Y.w&&It>Y.y&&It<Y.y+Y.h)return!1}for(let X of a)for(let[ht,It]of[[X.x,X.y],[X.x+X.w,X.y],[X.x,X.y+X.h],[X.x+X.w,X.y+X.h],[X.x+X.w/2,X.y+X.h],[X.x,X.y+X.h/2],[X.x+X.w,X.y+X.h/2],[X.x+X.w/2,X.y]])if(zm(ht,It,O)||zm(ht,It,J))return!1;return!0},y=F=>{let W=r-(g+(u-g)*F),B=e-r-(g+(p-g)*F),nt=r-(S+(_-S)*F),O=i-r-(S+(m-S)*F);if(W>B||nt>O)return null;let J=22,X=[];for(let Y=0;Y<=J;Y++)for(let ot=0;ot<=J;ot++)X.push([Le(W,B,Y/J),Le(nt,O,ot/J)]);let ht=(W+B)/2,It=(nt+O)/2;X.sort((Y,ot)=>Math.hypot(Y[0]-ht,(Y[1]-It)*1.3)-Math.hypot(ot[0]-ht,(ot[1]-It)*1.3));for(let[Y,ot]of X)if(b(F,Y,ot))return[Y,ot];return null},w=.2,T=6,x=null;for(let F=0;F<18;F++){let W=Math.sqrt(w*T),B=y(W);B?(w=W,x=[W,...B]):T=W}if(!x)break;if(c===3){let F=x[0]*.97,W=r-(g+(u-g)*F),B=e-r-(g+(p-g)*F),nt=r-(S+(_-S)*F),O=i-r-(S+(m-S)*F),J=24,X=[];for(let ht=0;ht<=J;ht++)for(let It=0;It<=J;It++){let Y=Le(W,B,ht/J),ot=Le(nt,O,It/J);b(F,Y,ot)&&X.push([Y,ot])}if(X.length){let ht=X.reduce((Y,ot)=>Y+ot[0],0)/X.length,It=X.reduce((Y,ot)=>Y+ot[1],0)/X.length;X.sort((Y,ot)=>Math.hypot(Y[0]-ht,Y[1]-It)-Math.hypot(ot[0]-ht,ot[1]-It)),x=[F,...X[0]]}}let[E,N,R]=x,L=Math.tan(Yt.fov*le/2)*l,q=L*Yt.aspect,K=new C().setFromMatrixColumn(Yt.matrixWorld,0).setY(0).normalize(),D=new C().setFromMatrixColumn(Yt.matrixWorld,1).setY(0).normalize().multiplyScalar(1/Math.max(.2,Math.cos(n)));o.addScaledVector(K,-N/E/(e/2)*q).addScaledVector(D,R/E/(i/2)*L),l/=E}return{target:o,dist:l,polar:n,az:t}}function cb(){let{polar:n,az:t}=Lg(),e=innerWidth/innerHeight;return Fn.get("az")||e>=.8&&e<1.25?Eh(n,t):ob(n,t)}var Ud=([n,t])=>{let[e,i]=Oi(n,t);return new C(e,Math.max(0,Qi(e,i))*ui,i)},km=[[38.3,-122.29],[38,-121.81],[38.16,-121.69],[37.34,-121.89],[36.97,-122.03],[37.46,-122.44],[37.76,-122.51],[37.81,-122.48]].map(Ud),Sd={ph:[Ud([38.44,-122.71]),...km],dk:[Ud([38.23,-122.64]),...km]};function hb(){if(Fn.get("baz"))return{polar:+(Fn.get("bpol")||40)*le,az:+Fn.get("baz")*le};let n=innerWidth/innerHeight;return n<.8?{polar:27*le,az:32*le}:n<1.25?{polar:34*le,az:0}:{polar:38*le,az:-58*le}}function bd(n,t,e,i,s){let r=innerWidth,a=innerHeight,o=e.reduce((c,h)=>c.add(h),new C).multiplyScalar(1/e.length),l=700;for(let c=0;c<9;c++){Fa(o,l,n,t);let h=1e9,f=-1e9,d=1e9,u=-1e9;for(let N of e){hn.copy(N).project(Yt);let R=(hn.x+1)/2*r,L=(1-hn.y)/2*a;h=Math.min(h,R),f=Math.max(f,R),d=Math.min(d,L),u=Math.max(u,L)}let p=Math.min((i[2]-i[0])/(f-h),(i[3]-i[1])/(u-d)),_=(f-h)*p,m=(u-d)*p,g=i[0]+(i[2]-i[0]-_)*(s[0]+1)/2+_/2,S=i[1]+(i[3]-i[1]-m)*(s[1]+1)/2+m/2,b=g-(r/2+((h+f)/2-r/2)*p),y=S-(a/2+((d+u)/2-a/2)*p),w=Math.tan(Yt.fov*le/2)*l,T=w*Yt.aspect,x=new C().setFromMatrixColumn(Yt.matrixWorld,0).setY(0).normalize(),E=new C().setFromMatrixColumn(Yt.matrixWorld,1).setY(0).normalize().multiplyScalar(1/Math.max(.2,Math.cos(n)));o.addScaledVector(x,-b/p/(r/2)*T).addScaledVector(E,y/p/(a/2)*w),l/=p}return{target:o,dist:l,polar:n,az:t}}function ub(){let{polar:n,az:t}=hb(),e=innerWidth,i=innerHeight,s=e<=700,r=o=>yi.filter(l=>l.id===o).reduce((l,c)=>Math.max(l,c.y+c.h),0),a=o=>yi.filter(l=>l.id===o).reduce((l,c)=>Math.min(l,c.y),i);return s?bd(n,t,Sd.ph,[6,r("title")+6,e-6,Math.min(a("cap"),a("dock"))-10],[-1,0]):e/i<1.25?bd(n,t,Sd.ph,[20,Math.max(r("title"),r("cap"))+10,e-70,i-120],[0,0]):bd(n,t,Sd.dk,[22,64,e-70,i-18],[0,1])}var wd={dk:{ll:[38.0212,-121.8408],dist:9.5,pol:60,az:-72},tab:{ll:[38.026,-121.846],dist:12.5,pol:56,az:-60},ph:{ll:[38.037,-121.852],dist:16.5,pol:50,az:-35}};function db(){let n=innerWidth/innerHeight,t=n<.8?wd.ph:n<1.25?wd.tab:wd.dk,[e,i]=Oi(...t.ll);return{target:new C(e,La(e,i),i),dist:t.dist,polar:t.pol*le,az:t.az*le}}var Ng=["hub","bay","state"],As=Ng.includes(Fn.get("mode"))?Fn.get("mode"):"hub";function Pa(){let n=As==="hub"?db():As==="bay"?ub():cb();return ve.maxDistance=Math.max(3600,n.dist*1.3),n}var fb={bay:{ll:[37.84,-121.9],span:138,az:0,pol:42,ph:{ll:[37.84,-122.12],span:125,pol:26}},la:{ll:[34,-117.95],span:190},sd:{ll:[32.85,-117],span:120},valley:{ll:[36.9,-120.2],span:420},sierra:{ll:[37.6,-119.2],span:260},north:{ll:[40.4,-122.2],span:360},desert:{ll:[34.9,-116.4],span:380}};function Ug(n){let t=fb[n];if(!t)return Pa();t.ph&&innerWidth/innerHeight<.8&&(t={...t,...t.ph});let e=t.az!=null?t.az*le:Lg().az,[i,s]=Oi(...t.ll),r=Ps(i,s),a=(t.pol||48)*le,o=new C(i,r,s),l=t.span/2/Math.tan(Yt.fov*le/2)/Math.min(1,Yt.aspect)*1.05;return{target:o,dist:l,polar:a,az:e}}var Zi=null,ws=!1;function Fg(){let n=Yt.position.clone().sub(ve.target),t=n.length();return{target:ve.target.clone(),dist:t,polar:Math.acos(Pe(n.y/t,-1,1)),az:Math.atan2(n.x,n.z)}}function Js(n,t=1400){if(Jo||t<=0){ve.target.copy(n.target),Fa(n.target,n.dist,n.polar,n.az),ve.update(),Zi=null,di();return}let e=Fg(),i=n.az-e.az;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;Zi={a:e,b:{...n,az:e.az+i},t0:performance.now(),ms:t},di()}function pb(n){if(!Zi)return!1;let t=pS(Pe((n-Zi.t0)/Zi.ms,0,1)),e=Zi.a,i=Zi.b,s=e.target.clone().lerp(i.target,t),r=Math.exp(Le(Math.log(e.dist),Math.log(i.dist),t));return ve.target.copy(s),Fa(s,r,Le(e.polar,i.polar,t),Le(e.az,i.az,t)),t>=1&&(Zi=null,ve.update()),!0}ve.addEventListener("start",()=>{Zi=null,ws=!0,di()});ve.addEventListener("change",()=>{Ia=!0});function mb(){let n=ve.target,t=Pe(n.x,-470,490),e=Pe(n.z,-560,540);if(t!==n.x||e!==n.z){let i=t-n.x,s=e-n.z;n.x=t,n.z=e,Yt.position.x+=i,Yt.position.z+=s}n.y=Pe(n.y,0,30)}function Og(n){let t=Fg();t.dist=Pe(t.dist*n,ve.minDistance,ve.maxDistance),Js(t,420)}var pe,mn,Ge=0,Es=!Jo,Ko=[],Bh=72,Sr=[],Hm=[],vi=0,Kt="overview",js=ph.overview,Un={lines:!0,plants:!0,gas:!1},xs=(n,t)=>{let e=pe[n],i=Pe(t,0,mn-1),s=Math.floor(i),r=Math.min(mn-1,s+1);return e[s]+(e[r]-e[s])*(i-s)};function zh(n=Ge){let t=Math.max(0,xs("solar",n)),e=xs("wind",n),i=xs("batt",n),s=xs("gas",n),r=xs("hydro",n),a=xs("nuc",n),o=xs("imp",n),l=Math.max(0,xs("ren",n)-t-e),c=xs("dem",n);return{s:t,w:e,b:i,g:s,h:r,n:a,i:o,o:l,d:c}}var Bg=n=>{let t=Pe(n,0,mn-1),e=Math.floor(t),i=Math.min(mn-1,e+1);return Sr[e]+(Sr[i]-Sr[e])*(t-e)};function zg(n){let[t,e,i]=pe.ymd,s=n*5/60,r=Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,0))/864e5),a=2*Math.PI/365*(r-1+(s-12)/24),o=229.18*(75e-6+.001868*Math.cos(a)-.032077*Math.sin(a)-.014615*Math.cos(2*a)-.040849*Math.sin(2*a)),l=.006918-.399912*Math.cos(a)+.070257*Math.sin(a)-.006758*Math.cos(2*a)+907e-6*Math.sin(2*a)-.002697*Math.cos(3*a)+.00148*Math.sin(3*a),c=36.8*le,h=((s*60+o+4*-119.4-60*pe.tz)/4-180)*le,f=Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(h);return 90-Math.acos(Pe(f,-1,1))/le}function gb(n){let[t,e,i]=pe.ymd,s=n*5/60,r=Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,0))/864e5),a=2*Math.PI/365*(r-1+(s-12)/24),o=229.18*(75e-6+.001868*Math.cos(a)-.032077*Math.sin(a)-.014615*Math.cos(2*a)-.040849*Math.sin(2*a)),l=.006918-.399912*Math.cos(a)+.070257*Math.sin(a)-.006758*Math.cos(2*a)+907e-6*Math.sin(2*a)-.002697*Math.cos(3*a)+.00148*Math.sin(3*a),c=38*le,h=((s*60+o+4*-121.8-60*pe.tz)/4-180)*le;return Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(c)-Math.tan(l)*Math.cos(c))/le+180}var ci={};function ef(n){pe=Tn.scenes.find(r=>r.id===n)||Tn.scenes[0],mn=pe.n,Sr=[];{let r=0,a=0,o=0;for(let l=0;l<mn;l++)r+=-pe.batt[l]/12,Sr.push(r),a=Math.min(a,r),o=Math.max(o,r);for(let l=0;l<mn;l++)Sr[l]=.1+.82*(Sr[l]-a)/(o-a||1)}Hm=pe.dem.map((r,a)=>r-Math.max(0,pe.solar[a])-pe.wind[a]);for(let r of["solar","wind","gas","hydro","nuc","imp","dem"])ci[r]=Math.max(1,...pe[r]);ci.batt=Math.max(1,...pe.batt.map(Math.abs)),ci.o=Math.max(1,...pe.ren.map((r,a)=>r-Math.max(0,pe.solar[a])-pe.wind[a]));let t=Rm(pe,mn,Hm,zh,Qs,yr);Ko=t.list,Bh=t.rise,Rt("dayname").textContent=pe.tab,Rt("daydate").textContent=pe.tabDate,Rt("dayname").dataset.short=pe.tabDate.replace(/, \d{4}$/,""),Rt("dayname").textContent=innerWidth<=700?Rt("dayname").dataset.short:pe.tab,Rt("date").innerHTML=pe.when.replace(/^(\w+, )/,'<span class="wd">$1</span>'),Rt("ticks").innerHTML=Ko.filter(r=>r.i>0).map(r=>`<b style="left:${(r.i/(mn-1)*100).toFixed(2)}%" title="${r.title}"></b>`).join("");let e=-1,i=-1;for(let r=0;r<mn;r++){let a=zg(r);a>-2&&e<0&&(e=r),a>-2&&(i=r)}let s=Rt("dayband").firstElementChild;s.style.left=e/(mn-1)*100+"%",s.style.width=(i-e)/(mn-1)*100+"%",Rt("src").textContent=pe.src||`Grid data: California ISO, Today's Outlook (supply, renewables and demand trends), 5-minute averages for ${pe.when} Pacific time. Informational data, not official settlement values. California ISO's demand figures leave out battery charging.`,Rt("notes").textContent=pe.notes.join(" ");for(let r of document.querySelectorAll("#daymenu .opt"))r.setAttribute("aria-checked",String(r.dataset.id===pe.id));je.uHeat.value=pe.heat?.6:0,je.uStorm.value=pe.storm?1:0,Rs="",Th="",di()}function nf(n){ph[n]||(n="overview"),Kt=n,js=ph[n],Un.lines=!!js.lay[0],Un.plants=!!js.lay[1],Un.gas=!!js.lay[2],Rt("viewname").textContent=fh.find(t=>t[0]===n)[1];for(let t of document.querySelectorAll("#viewmenu .opt"))t.setAttribute("aria-checked",String(t.dataset.v===n));sf(),document.body.classList.toggle("who",n==="who"),Rs="",Th="",Ua(),di()}function sf(){for(let n of document.querySelectorAll("[data-layer]"))n.setAttribute("aria-pressed",String(Un[n.dataset.layer]))}var qe={wash:0,who:0,plantA:1,lineA:1,dotA:1,flow:0,dem:0,roadA:1,run:1};function _b(n,t,e){let i=1-Math.exp(-t*5),s={wash:js.wash,who:Kt==="who"?1:0,plantA:Un.plants?Kt==="who"?0:1:0,lineA:Un.lines?Kt==="flow"?0:Kt==="who"?.55:1:0,roadA:Kt==="who"||Kt==="flow"?0:Kt==="overview"?1:.6,dotA:js.pp,flow:Kt==="flow"?1:0,dem:Kt==="demand"?1:0,run:Es?1:0};for(let b in s)qe[b]+=(s[b]-qe[b])*i;je.uWash.value=qe.wash,je.uWho.value=qe.who;let r=Fi.uLvl.value,a=Fi.uGray.value,o={S:n.s/ci.solar,W:n.w/ci.wind,G:n.g/ci.gas,H:n.h/ci.hydro,N:n.n/ci.nuc,T:n.o/ci.o,B:(Kt==="storage"?Math.abs(n.b):Math.max(0,n.b))/ci.batt,O:n.o/ci.o,I:1},l=1-Math.exp(-t*9);Jm.split("").forEach((b,y)=>{let w=Pe(o[b],0,1);r[y]+=(w-r[y])*l;let T=Kt==="clean"&&b==="G"?1:Kt==="storage"&&b!=="B"?.85:Kt==="demand"?.7:Kt==="flow"?.8:0;a[y]+=(T-a[y])*i}),Fi.uBattC.value.set(...Kn(Kt!=="storage"?Nn.B:n.b<-80?"#1f9bd1":n.b>80?"#eeb12e":"#7fb6d1"));let c=1-vi;Fi.uAlpha.value=qe.plantA*c,$d.visible=qe.plantA*c>.02;for(let b in Ed){let y=Ed[b];y.material.transparent=!0,y.visible=qe.lineA*c>.02}Xd.visible=Un.gas&&Kt!=="who"&&c>.5;for(let b of Zd)b.o.visible=qe.flow*c>.02,b.m.opacity=qe.flow*c,b.m.transparent=qe.flow*c<.99;Oh.visible=qe.dem>.02;let h=Kt==="who"?0:1-pn(-7.5,.5,e.el),f=pn(-6,1,e.el)*(1-pn(6,20,e.el));je.uNight.value=h;let d=je.uTint.value,u=pn(-6,-.5,e.el)*(1-pn(-.5,4,e.el)),p=1-.1*u;d.set(Le(1,1.06,f)*p,Le(1,.94,f)*p,Le(1,.8,f)*p);for(let b of Vd)b.material.opacity=b.userData.a*(1-h*.8);for(let b of Wd)b.material.opacity=b.userData.a*h;let _=innerHeight/(2*Math.tan(Yt.fov*le/2)*Yt.position.distanceTo(ve.target)),m=pn(1.3,3.2,_),g=pn(2.6,5,_),S=pn(1.7,3,_);Pd.value=10*1.5/Math.pow(Yt.position.distanceTo(ve.target),2),yg.value=Pd.value*2,xh.material.opacity=.34*m*qe.roadA*(1-h)*c,xh.visible=xh.material.opacity>.01;for(let b of[1,4,2,3]){let y=Mr[b],w=Zo[b],T=(b===1?Le(.4,.95,m):b===4?.6*S:b===2?.5*m:.4*g)*qe.roadA*Le(1,b===1?.6:.45,h);y.material.color.set(w.day).lerp(Gm.set(w.night),h),y.material.linewidth=w.w*(b===1?Le(.55,1.15,m):b===4?Le(.6,1,m):1)*(innerWidth<700?.8:1),y.material.opacity=T*c,y.visible=T*c>.01}xg.uA.value=pn(1.8,3.4,_)*(Un.lines?1:0)*(Kt==="who"?.6:1)*c,document.body.classList.toggle("night",h>.5),document.body.classList.toggle("close",vi>.5),Rt("sky").style.opacity=h.toFixed(3);for(let b in $i){let y=Ed[b],w=$i[b];y.material.color.set(w.day[0]).lerp(Gm.set(w.night[0]),h),y.material.opacity=Math.min(1,Le(w.day[1],w.night[1],h)*(1+.3*m))*qe.lineA*c,y.material.linewidth=w.w*Le(1,b==="l2"?1.7:1.45,m)*(innerWidth<700?.85:1)*Le(1,b==="c5"?.8:.72,h)}}var Ed=bs,Gm=new ue;function xb(n){for(let t of jd){let e=n.d*Xo(pe,t.k,Ge);for(let i of t.sp)i.scale.setScalar(30+Math.sqrt(e*i.userData.w)*2.6),i.material.opacity=.62*qe.dem;t.lo.el.innerHTML=`${t.name} <b>${yr(e)}</b>`,t.lo.w=0}}var Th="",ys={lo:"#c6c0d2",mid:"#8467cf",hi:"#341f86"};function vb(n){let t=Math.round(Ge*2)+pe.id;if(t===Th)return;Th=t;let e={S:n.s,W:n.w,G:n.g,H:n.h,N:n.n,T:n.o*.6,O:n.o*.4,B:Math.max(0,n.b),I:Math.max(0,n.i)},i=br.e.length/2,s=new Float32Array(i);vg.forEach((h,f)=>{let d=e[h]||0;if(!d)return;let u=US[f];for(let p=0;p<i;p++)s[p]+=u[p]*d});let r=Array.from(s).filter(h=>h>0).sort((h,f)=>h-f),a=Math.max(1,r.length?r[Math.floor(r.length*.92)]:1),o=Kn(ys.lo),l=Kn(ys.mid),c=Kn(ys.hi);Sg=zS.map(h=>h<0?0:Math.min(1,Math.pow(s[h]/a,.55)));for(let h of Zd){for(let f=0;f<h.edge.length;f++){let d=h.edge[f]<0?0:Math.min(1,Math.pow(s[h.edge[f]]/a,.55)),u=d<.5?o.map((p,_)=>Le(p,l[_],d*2)):l.map((p,_)=>Le(p,c[_],(d-.5)*2));for(let p=0;p<3;p++)u[p]=Math.pow(u[p],2.2);h.cols.set(u,f*6),h.cols.set(u,f*6+3),h.ld[f]=d}h.g.attributes.instanceColorStart.data.needsUpdate=!0,h.g.attributes.instLoad.needsUpdate=!0}}var Vm=0;function yb(n,t,e,i){let s=0,r=n.cum.length-1;for(;r-s>1;){let l=s+r>>1;n.cum[l]<=t?s=l:r=l}let a=(t-n.cum[s])/(n.cum[r]-n.cum[s]||1),o=n.flat;e[i]=Le(o[s*3],o[r*3],a),e[i+1]=Le(o[s*3+1],o[r*3+1],a),e[i+2]=Le(o[s*3+2],o[r*3+2],a)}function Mb(n,t){Vm+=t;let e={S:n.s,W:n.w,G:n.g,H:n.h,N:n.n,T:n.o*.6,O:n.o*.4,B:Math.max(0,n.b),I:Math.max(0,n.i)},i={};for(let o in e)i[o]=Pe(e[o]/Math.max(1,Ld[o]||1)*1.6,0,1);let s=qe.dotA*(1-vi);Jd.uHot.value=qe.flow;let r=innerHeight/(2*Math.tan(Yt.fov*le/2)*Yt.position.distanceTo(ve.target)),a=Pe(2.6/r,.2,1.7);for(let o=0;o<wr.length;o++){let l=wr[o],c=l.r,h=l.u<i[c.f]&&(!js.pf||c.f===js.pf),f=((l.ph+Vm*42*l.sp/c.len)%1+1)%1,d=f*c.len,u=(h?s:0)*pn(0,.05,f)*(1-pn(.93,1,f));for(let p=0;p<Ea;p++){let _=o*Ea+p;yb(c,Math.max(0,d-p*a),Ag,_*3),Cg[_]=u*(p?.55*Math.pow(.7,p-1)*qe.run:Kt==="flow"?1:qe.run)}}Er.attributes.position.needsUpdate=!0,Er.attributes.aA.needsUpdate=!0,Fh.visible=s>.02}var Wm={},Yo=(n,t)=>{Wm[n]!==t&&(Wm[n]=t,Rt(n).textContent=t)};function Sb(n){let t=Pm(Kt,pe,n,Ge,Bg,yr,Xo);Yo("rlab",t.lab),Yo("rbig",t.big),Yo("rsub",t.sub),innerWidth<=700&&Rt("dayname").textContent!==Rt("dayname").dataset.short?Rt("dayname").textContent=Rt("dayname").dataset.short:innerWidth>700&&Rt("dayname").textContent!==pe.tab&&(Rt("dayname").textContent=pe.tab),Yo("pdem",Kt==="clean"?t.big+" carbon-free":Kt==="storage"?n.b<-80?"Batteries charging":n.b>80?"Batteries "+yr(n.b):"Batteries idle":Kt==="flow"?yr(n.i)+" imported":yr(n.d)+" demand");let e=Rt("rmeter"),i=t.meter.map(s=>s[0]+(s[1]*100).toFixed(0)).join();e.dataset.k!==i&&(e.dataset.k=i,e.innerHTML=t.meter.map(([s,r])=>`<i style="background:${s};width:${(r*100).toFixed(1)}%"></i>`).join(""))}var Ni=(n,t,e="")=>`<span class="${e}"><i class="dot" style="--c:${n}"></i>${t}</span>`,li=(n,t,e=3,i="",s=!1)=>`<span class="${i}"><i class="ln" style="--c:${n};height:${e}px${s?";box-shadow:0 0 0 1px #0004":""}"></i>${t}</span>`,Xm={S:"Solar",W:"Wind",G:"Gas",H:"Hydro, geothermal, nuclear",B:"Batteries"},vs=(n,t,e="")=>`<span class="${e}"><i class="dot dm" style="--c:${n}"></i>${t}</span>`,Td='<span class="w"><span class="sz"><i style="width:5px;height:5px"></i><i style="width:8px;height:8px"></i><i style="width:11px;height:11px"></i></span>Bigger ring: more capacity. Filled: making power now; empty ring: idle</span>',qm="",bb=()=>'<span class="w"><b>Up close: the Delta hub, modeled</b></span>'+Ni(Nn.G,"Gas plant: stacks steam with the state's gas output","w")+Ni(Nn.W,"Wind turbine: turns with the state's wind output","w")+vs(Nn.B,"Battery yard: blue charging, amber giving back","w")+Ni(Nn.S,"Solar panels: a sheen while the sun is up","w")+'<span class="w"><i class="ln" style="--c:#6b665f;height:1.5px"></i>Towers and conductors at their real places</span>';function wb(){let n=je.uNight.value>.5,t=vi>.5,e=Kt+n+t;if(qm===e)return;qm=e;let i=h=>h==="B"?vs(Nn.B,Xm.B):Ni(Nn[h],Xm[h],h==="H"?"w":""),s=n?$i.l5.night[0]:$i.l5.day[0],r=n?$i.l3.night[0]:$i.l3.day[0],a=li(s,"500 kV line",2.5,"",n)+li(r,"220 to 345 kV",1.5,"",n),o=li(n?Zo[1].night:Zo[1].day,"Freeway",2.5,"",!0)+'<span><i class="sq"></i>Line end (substation)</span>',l={overview:"GSWBH".split("").map(i).join("")+a+o+Td+'<span class="w">Moving pulses: the power mix on its way to the cities</span>',supply:"GSWBH".split("").map(i).join("")+Td,demand:Ni("#ff7a3c","Bigger glow: more demand in that region","w")+Ni("#ffc98a","City lights after dark","w"),flow:'<span class="w"><b>Line color: how much power the model sends over it</b></span>'+li(ys.hi,"Heavy",3)+li(ys.mid,"Medium",3)+li(ys.lo,"Light or none",3)+'<span class="w"><b>Line width: voltage</b></span>'+li("#59606b","500 kV",3.5)+li("#59606b","220 to 345 kV",1.5)+'<span class="w">White pulses: power on the move. A simple model, not measured flows</span>',storage:vs("#1f9bd1","Charging")+vs("#eeb12e","Giving back")+vs("#7fb6d1","Idle")+Td,clean:"SWBH".split("").map(i).join("")+Ni("#9e9991","Gas (grayed)"),who:`<span class="w">Each color: one utility's service area, from the state energy commission's public map</span>`+Ni(Ig,"City utilities (city-run, such as Palo Alto and Santa Clara)","w")+a}[Kt]||"";Rt("capK").innerHTML=t&&Kt!=="who"&&Kt!=="flow"&&Kt!=="demand"?bb():l;let c=Rt("fkey");c.dataset.base||(c.dataset.base=c.innerHTML),c.innerHTML=Kt==="flow"?'<h3>Power lines</h3><span class="wr"><em>Color: how much power the model sends over it</em></span>'+li(ys.hi,"Heavy",3)+li(ys.mid,"Medium",3)+li(ys.lo,"Light or none",3)+'<span class="wr"><em>Width: voltage</em></span>'+li("#59606b","500 kV",3.5)+li("#59606b","220 to 345 kV",1.5)+(t?'<div class="fk2"><span class="wr"><em>Up close, each conductor takes the color of the nearest line in the model. A simple model, not measured flows</em></span></div>':'<div class="fk2"><span class="wr"><em>White dots: power on the move. A simple model, not measured flows</em></span></div>'):Kt==="storage"?"<h3>Batteries</h3>"+vs("#1f9bd1","Charging")+vs("#eeb12e","Giving back")+vs("#7fb6d1","Idle")+'<div class="fk2"><span class="wr"><em>Bigger diamond: more capacity</em></span></div>':t&&Kt!=="demand"&&Kt!=="who"?"<h3>Up close</h3>"+Ni(Nn.G,"Gas plant")+Ni(Nn.W,"Wind turbine")+vs(Nn.B,"Battery yard")+Ni(Nn.S,"Solar")+`<div class="fk2"><span class="wr"><em>Stacks steam with the state's gas output, rotors turn with its wind output, at the replayed moment</em></span></div>`:c.dataset.base,Rt("keyh").textContent="Map key \xB7 "+fh.find(h=>h[0]===Kt)[1]}function Eb(){let n=null;for(let e of Ko)e.i<=Ge+1e-6&&(n=e);if(!n)return null;let t=Ge-n.i;return t<=9?{c:n,earlier:!1}:t<=24?{c:n,earlier:!0}:null}var Rs="",Ym=0;function kg(n){let t=zh(),e=Kt==="overview"?Eb():null,i,s,r,a,o="#eeb12e";if(e){let d=e.c;i="c"+d.i+e.earlier,s=(e.earlier?"<em>Earlier</em>":"")+Qs(d.i),r=d.title,a=d.text,o=d.col||o}else{let d=Cm(Kt,pe,mn,t,Ge,yr,Qs,Bg,Xo);i="v"+Kt+"|"+d.k,s=Qs(Ge),r=d.title,a=d.text,o=d.col||o}if(wb(),i===Rs&&!n)return;let l=i.split("|")[0].replace(/true|false$/,"")!==Rs.split("|")[0].replace(/true|false$/,"");Rs=i;let c=++Ym,h=Rt("cap"),f=()=>{c===Ym&&(Rt("capTime").innerHTML=s,Rt("capTitle").textContent=r,Rt("capText").textContent=a,h.style.borderLeftColor=o,Ua())};l&&!Jo&&!n?(h.classList.add("fade"),setTimeout(()=>{f(),h.classList.remove("fade")},250)):f()}function Ts(){let n=zh();Yo("clock",Qs(Ge)),Sb(n);let t=Rt("scrub");document.activeElement!==t&&(t.value=Ge.toFixed(2)),kg()}var Tb='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',Ab='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>';function ji(n){Es=n,Rt("play").innerHTML=n?Ab:Tb,Rt("play").setAttribute("aria-label",n?"Pause":"Play the day"),di()}Rt("daymenu").innerHTML="<h3>Replay a real day</h3>"+Tn.scenes.map(n=>`<button class="opt" role="menuitemradio" data-id="${n.id}" aria-checked="false"><b>${n.tab}</b><span>${n.tabDate}</span></button>`).join("");Rt("viewmenu").innerHTML="<h3>Look at one side of the grid</h3>"+fh.map(([n,t,e])=>`<button class="opt" role="menuitemradio" data-v="${n}" aria-checked="false"><b>${t}</b><span>${e}</span></button>`).join("")+'<h3>Layers</h3><div class="lays"><button class="tog" data-layer="lines" style="--c:#35302b" aria-pressed="true"><i></i>Power lines</button><button class="tog" data-layer="plants" style="--c:#e2683c" aria-pressed="true"><i></i>Power plants</button><button class="tog" data-layer="gas" style="--c:#c9772f" aria-pressed="false"><i></i>Gas pipelines</button></div>';var Ah=null;function Rb(n,t){if(innerWidth<=700){n.style.left="",n.style.top="",n.style.bottom="";return}let e=t.getBoundingClientRect(),i=300;n.style.left=Pe(e.right-i,10,innerWidth-i-10)+"px",n.style.top="auto",n.style.bottom=innerHeight-e.top+8+"px"}function Hg(n,t){let e=Ah===n;el(),!e&&(n.classList.add("open"),t.setAttribute("aria-expanded","true"),Rb(n,t),Ah=n,Rt("scrim").classList.add("on"))}function el(){for(let n of document.querySelectorAll(".menu"))n.classList.remove("open");for(let n of document.querySelectorAll(".sel"))n.setAttribute("aria-expanded","false");Ah=null,Rt("info").classList.contains("open")||Rt("scrim").classList.remove("on")}Rt("daybtn").onclick=()=>Hg(Rt("daymenu"),Rt("daybtn"));Rt("viewbtn").onclick=()=>Hg(Rt("viewmenu"),Rt("viewbtn"));Rt("daymenu").onclick=n=>{let t=n.target.closest(".opt");t&&(ef(t.dataset.id),Ge=Math.max(0,Bh-12),ji(!Jo),el(),Ts())};Rt("viewmenu").onclick=n=>{let t=n.target.closest(".tog");if(t){Un[t.dataset.layer]=!Un[t.dataset.layer],sf(),di();return}let e=n.target.closest(".opt");e&&(nf(e.dataset.v),el(),Ts())};function Oa(n){Rt("info").classList.toggle("open",n),Rt("infobtn").setAttribute("aria-expanded",String(n)),Rt("scrim").classList.toggle("on",n||!!Ah),n&&Rt("infox").focus()}function kh(n){let t=Rt("keypop"),e=Rt("keybtn");if(t.classList.toggle("open",n),e.setAttribute("aria-expanded",String(n)),n&&innerWidth>700){let i=Rt("cap").getBoundingClientRect();t.style.left=Math.max(10,Math.min(i.right-300,innerWidth-310))+"px",t.style.top=i.bottom+8+"px"}Ua(),Ia=!0,di()}Rt("keybtn").onclick=n=>{n.stopPropagation(),kh(!Rt("keypop").classList.contains("open"))};Rt("cap").onclick=n=>{n.target.closest("#keybtn")||(Rt("cap").classList.toggle("open"),Ua(),Rt("keypop").classList.contains("open")&&kh(!0))};Rt("scrim").onclick=()=>{el(),Oa(!1)};Rt("infobtn").onclick=()=>Oa(!Rt("info").classList.contains("open"));Rt("srcbtn").onclick=()=>Oa(!0);Rt("infox").onclick=()=>Oa(!1);addEventListener("keydown",n=>{if(n.key==="Escape"){el(),Oa(!1),kh(!1);return}n.target.closest&&n.target.closest("input,button,select,textarea")&&n.target.id!=="scrub"||n.key===" "&&(n.preventDefault(),ji(!Es))});Rt("play").onclick=()=>{!Es&&Ge>=mn-1.01&&(Ge=Math.max(0,Bh-12),Rs=""),ji(!Es)};Rt("scrub").addEventListener("input",n=>{Ge=+n.target.value,ji(!1),Rs="",Ts(),di()});Rt("zin").onclick=()=>Og(.6);Rt("zout").onclick=()=>Og(1/.6);Rt("reset").onclick=()=>{ws=!1,Js(Pa(),1200)};function rf(n){As=Ng.includes(n)?n:"hub";for(let t of document.querySelectorAll("#mode button"))t.setAttribute("aria-pressed",String(t.dataset.m===As));document.body.classList.toggle("state",As==="state"),Ua(),Ia=!0}Rt("mode").onclick=n=>{let t=n.target.closest("button");!t||t.dataset.m===As||(rf(t.dataset.m),ws=!1,Js(Pa(),1500))};var Zm=0,$m=0,Ia=!0,Fd=!0,Od=performance.now(),yh=0,Ad=0;function Gg(){let n=innerWidth,t=innerHeight;if(!(n===Zm&&t===$m)){Zm=n,$m=t,qn.setSize(n,t),Yt.aspect=n/t,Yt.updateProjectionMatrix();for(let e of Dh)e.resolution.set(n,t);if(Ua(),!ws&&!Zi){let e=Pa();ve.target.copy(e.target),Fa(e.target,e.dist,e.polar,e.az),ve.update()}Ia=!0,di()}}function di(){yh=0,Fd||(Fd=!0,Od=performance.now(),requestAnimationFrame(af))}function af(n){let t=Math.min(.6,Math.max(0,(n-Od)/1e3)),e=Math.min(.05,t);Od=n,Gg(),Es&&(Ge+=e*288/70,Ge>=mn-1&&(Ge=mn-1,ji(!1)));let i=pb(n);i||(ve.update(),mb());let s=zh(),r={el:zg(Ge)},a=Yt.position.distanceTo(ve.target);vi=1-pn(34,62,a);let o=Pe(a*.025,.06,5),l=Pe(a*30,300,9e3);(Math.abs(Yt.near/o-1)>.05||Math.abs(Yt.far/l-1)>.05)&&(Yt.near=o,Yt.far=l,Yt.updateProjectionMatrix()),_b(s,t,r),je.uHubMix.value=1-pn(56,100,a),je.uHaze.value=vi*.8,je.uHazeD.value.set(a*1.5,a*4.2),je.uTime.value+=e,je.uSolarLvl.value=Pe(s.s/ci.solar,0,1)*(1-je.uNight.value);let c=a<60;Ra.update({dt:t,vis:c,sun:{el:r.el,az:gb(Ge)},L:s,MX:ci,night:je.uNight.value,flowA:qe.flow,loads:Sg,pxPerUnit:innerHeight*jo/(2*Math.tan(Yt.fov*le/2)),battMode:Kt==="storage"}),qe.dem>.02&&xb(s),qe.flow>.02&&vb(s),Mb(s,Es?e:e*.6);let h=Yt.position.distanceTo(ve.target),f=Pe(Math.pow(900/h,.28),.8,1.55);if(Fi.uZoom.value=f,Jd.uZoom.value=f,GS(h),IS(h),qn.render(On,Yt),sb(),Ad+=e,(Ad>.1||!Es)&&(Ad=0,Ts()),yh=Es||i||Ia||c?0:yh+e,Ia=!1,yh>2.5&&(qe.dotA<.02||qe.run<.01&&Kt!=="flow")){Fd=!1;return}requestAnimationFrame(af)}ef(Fn.get("day")||"heat");nf(Fn.get("view")||"overview");rf(As);if(Fn.get("t")){let[n,t]=Fn.get("t").split(":").map(Number);Ge=Pe((n*60+(t||0))/5,0,mn-1),ji(!1)}else Ge=Math.max(0,Bh-12),ji(!Jo);Fn.get("play")==="0"&&ji(!1);Ts();kg(!0);Gg();Fn.get("shot")&&(ws=!0,Js(Ug(Fn.get("shot")),0));Rt("loading").classList.add("done");requestAnimationFrame(af);window.__grid={setT:(n,t=0)=>(Ge=Pe((n*60+t)/5,0,mn-1),ji(!1),Rs="",Ts(),di(),Qs(Ge)),view:n=>(nf(n),Ts(),Kt),day:n=>(ef(n),Ts(),pe.id),shot:n=>(ws=!0,Js(n==="home"?Pa():Ug(n),0),n),mode:n=>(rf(n),ws=!1,Js(Pa(),0),As),layer:(n,t)=>(Un[n]=t,sf(),di(),Un),info:n=>(Oa(!!n),n),fit:(n,t)=>{let e=Eh(n*le,t*le);return Math.round(e.dist)},cov:()=>{let n=innerWidth,t=innerHeight,e=4,i=Math.ceil(n/e),s=Math.ceil(t/e),r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d");a.fillStyle="#fff",a.beginPath(),tf.forEach(([h,f],d)=>{hn.set(h,Math.max(0,Qi(h,f))*ui,f).project(Yt);let u=(hn.x+1)/2*i,p=(1-hn.y)/2*s;d?a.lineTo(u,p):a.moveTo(u,p)}),a.closePath(),a.fill();let o=a.getImageData(0,0,i,s).data,l=0,c=0;for(let h=0;h<s;h++)for(let f=0;f<i;f++){let d=f*e+e/2,u=h*e+e/2;yi.some(p=>p.id!=="ctl"&&d>p.x&&d<p.x+p.w&&u>p.y&&u<p.y+p.h)||(l++,o[(h*i+f)*4]>127&&c++)}return Math.round(c/l*1e3)/10+"% of free, free "+Math.round(l/(i*s)*100)+"% of screen"},home:(n,t)=>(ws=!0,Js(Eh(n*le,t*le),0),[n,t]),cam:(n,t,e,i,s)=>{ws=!0;let[r,a]=Oi(n,t);return Js({target:new C(r,La(r,a),a),dist:e,polar:i*le,az:s*le},0),e},key:n=>(kh(!!n),n),chap:()=>Ko.map(n=>[n.i,Qs(n.i),n.title]),toChap:n=>{let t=Ko.find(e=>e.title===n);return t?(Ge=t.i,ji(!1),Rs="",Ts(),di(),Qs(Ge)):null},stats:()=>({tris:qn.info.render.triangles,calls:qn.info.render.calls,tex:qn.info.memory.textures,geo:qn.info.memory.geometries,plants:$o.length,groups:Nh.length,dots:wr.length,dist:Math.round(Yt.position.distanceTo(ve.target)),hubTris:Ra.tris,hubWires:Ra.wires})};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
