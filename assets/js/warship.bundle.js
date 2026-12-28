(()=>{var Hl="187",bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mf=0,qh=1,gf=2;var zs=1,xf=2,Or=3,Ci=0,vn=1,In=2,Hs=0,Ss=1,ji=2,Xh=3,Yh=4,_f=5;var Gs=100,vf=101,yf=102,bf=103,Mf=104,Sf=200,wf=201,Ef=202,Tf=203,Zh=204,jh=205,Af=206,Rf=207,Cf=208,Pf=209,If=210,Lf=211,Df=212,Nf=213,kf=214,nl=0,il=1,sl=2,yr=3,rl=4,al=5,ol=6,ll=7,Jh=0,Ff=1,Uf=2,Pi=0,Kh=1,Qh=2,tu=3,Xa=4,eu=5,nu=6,iu=7;var su=300,Vs=301,zr=302,Gl=303,Vl=304,Wi=1e3,Ti=1001,cl=1002,fn=1003,Bf=1004;var Ya=1005;var Cn=1006,Wl=1007;var Ji=1008;var On=1009,ru=1010,au=1011,Hr=1012,$l=1013,fi=1014,pi=1015,jn=1016,ql=1017,Xl=1018,Ws=1020,ou=35902,lu=35899,cu=1021,hu=1022,mi=1023,$i=1026,Ki=1027,uu=1028,Yl=1029,ws=1030,Zl=1031;var jl=1033,Za=33776,ja=33777,Ja=33778,Ka=33779,Jl=35840,Kl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,rc=37489,Qa=37490,ac=37491,oc=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,vc=37820,yc=37821,bc=36492,Mc=36494,Sc=36495,wc=36283,Ec=36284,to=36285,Tc=36286;var ga=2300,hl=2301,Qo=2302,Nh=2303,kh=2400,Fh=2401,Uh=2402;var Of=3200;var Ac=0,zf=1,gi="",tn="srgb",xa="srgb-linear",_a="linear",Fe="srgb";var tl=7680;var Hf=519,Gf=512,Vf=513,Wf=514,du=515,$f=516,qf=517,fu=518,pu=519,mu=35044;var gu="300 es",ii=2e3,br=2001;function D0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function N0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){let n=Mr("canvas");return n.style.display="block",n}var Rd={},Sr=null;function va(...n){let t="THREE."+n.shift();Sr?Sr("log",t,...n):console.log(t,...n)}function Yf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=Yf(n);let t="THREE."+n.shift();if(Sr)Sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=Yf(n);let t="THREE."+n.shift();if(Sr)Sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ua(...n){let t=n.join(" ");t in Rd||(Rd[t]=!0,oe(...n))}function Zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jf={[nl]:nl,[sl]:ol,[rl]:rl,[yr]:al,[il]:il,[ol]:sl,[ll]:ll,[al]:yr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,da=Math.PI/180,wr=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function xu(n,t){return(n%t+t)%t}function k0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function fa(n,t,e){return(1-e)*n+e*t}function U0(n,t,e,i){return fa(n,t,1-Math.exp(-e*i))}function B0(n,t=1){return t-Math.abs(xu(n,t*2)-t)}function O0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function H0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function G0(n,t){return n+Math.random()*(t-n)}function V0(n){return n*(.5-Math.random())}function W0(n){n!==void 0&&(Cd=n);let t=Cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $0(n){return n*da}function q0(n){return n*wr}function X0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _u(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Z0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(n,t){if(t.constructor===Float32Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yu(n,t){if(t.constructor===Float32Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var be={DEG2RAD:da,RAD2DEG:wr,generateUUID:Qi,clamp:ge,euclideanModulo:xu,mapLinear:k0,inverseLerp:F0,lerp:fa,damp:U0,pingpong:B0,smoothstep:O0,smootherstep:z0,randInt:H0,randFloat:G0,randFloatSpread:V0,seededRandom:W0,degToRad:$0,radToDeg:q0,isPowerOfTwo:X0,ceilPowerOfTwo:Y0,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Z0,normalize:yu,denormalize:vu},Tu=class Tu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tu.prototype.isVector2=!0;var Tt=Tu,qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Au=class Au{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Au.prototype.isVector3=!0;var V=Au,ch=new V,Pd=new qn,Ru=class Ru{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],T=s[4],y=s[7],S=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*T+l*M,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+u*S,r[4]=c*g+h*T+u*M,r[7]=c*m+h*y+u*_,r[2]=d*x+f*v+p*S,r[5]=d*g+f*T+p*M,r[8]=d*m+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ru.prototype.isMatrix3=!0;var fe=Ru,hh=new fe,Id=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var Ee=j0();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=Mr("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var K0=0,dh=new V,En=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Cn,a=Ji,o=mi,l=On,c=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Qi(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=su;En.DEFAULT_ANISOTROPY=1;var Cu=class Cu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(f+1)/2,S=(m+1)/2,M=(h+d)/4,_=(u+x)/4,E=(p+g)/4;return T>y&&T>S?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=_/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cu.prototype.isVector4=!0;var Ge=Cu,dl=class extends hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends dl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,tg)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),hs.crossVectors(i,Vn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),hs.crossVectors(i,Vn)),hs.normalize(),To.crossVectors(Vn,hs),s[0]=hs.x,s[4]=To.x,s[8]=Vn.x,s[1]=hs.y,s[5]=To.y,s[9]=Vn.y,s[2]=hs.z,s[6]=To.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],T=i[7],y=i[11],S=i[15],M=s[0],_=s[4],E=s[8],F=s[12],R=s[1],N=s[5],z=s[9],k=s[13],w=s[2],P=s[6],I=s[10],b=s[14],A=s[3],L=s[7],O=s[11],H=s[15];return r[0]=a*M+o*R+l*w+c*A,r[4]=a*_+o*N+l*P+c*L,r[8]=a*E+o*z+l*I+c*O,r[12]=a*F+o*k+l*b+c*H,r[1]=h*M+u*R+d*w+f*A,r[5]=h*_+u*N+d*P+f*L,r[9]=h*E+u*z+d*I+f*O,r[13]=h*F+u*k+d*b+f*H,r[2]=p*M+x*R+g*w+m*A,r[6]=p*_+x*N+g*P+m*L,r[10]=p*E+x*z+g*I+m*O,r[14]=p*F+x*k+g*b+m*H,r[3]=v*M+T*R+y*w+S*A,r[7]=v*_+T*N+y*P+S*L,r[11]=v*E+T*z+y*I+S*O,r[15]=v*F+T*k+y*b+S*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*f-c*d,T=o*f-c*u,y=o*d-l*u,S=a*f-c*h,M=a*d-l*h,_=a*u-o*h;return e*(x*v-g*T+m*y)-i*(p*v-g*S+m*M)+s*(p*T-x*S+m*_)-r*(p*y-x*M+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,T=e*l-s*a,y=e*c-r*a,S=i*l-s*o,M=i*c-r*o,_=s*c-r*l,E=h*x-u*p,F=h*g-d*p,R=h*m-f*p,N=u*g-d*x,z=u*m-f*x,k=d*m-f*g,w=v*k-T*z+y*N+S*R-M*F+_*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=(o*k-l*z+c*N)*P,t[1]=(s*z-i*k-r*N)*P,t[2]=(x*_-g*M+m*S)*P,t[3]=(d*M-u*_-f*S)*P,t[4]=(l*R-a*k-c*F)*P,t[5]=(e*k-s*R+r*F)*P,t[6]=(g*y-p*_-m*T)*P,t[7]=(h*_-d*y+f*T)*P,t[8]=(a*z-o*R+c*E)*P,t[9]=(i*R-e*z-r*E)*P,t[10]=(p*M-x*y+m*v)*P,t[11]=(u*y-h*M-f*v)*P,t[12]=(o*F-a*N-l*E)*P,t[13]=(e*N-i*F+s*E)*P,t[14]=(x*T-p*S-g*v)*P,t[15]=(h*S-u*T+d*v)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,v=l*c,T=l*h,y=l*u,S=i.x,M=i.y,_=i.z;return s[0]=(1-(x+m))*S,s[1]=(f+y)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+T)*_,s[9]=(g-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,u=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ii,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ii)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ii)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zl.prototype.isMatrix4=!0;var Ie=zl,nr=new V,oi=new Ie,Q0=new V(0,0,0),tg=new V(1,1,1),hs=new V,To=new V,Vn=new V,Dd=new Ie,Nd=new qn,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,kd=new V,ir=new qn,Ui=new Ie,Ao=new V,na=new V,ng=new V,ig=new qn,Fd=new V(1,0,0),Ud=new V(0,1,0),Bd=new V(0,0,1),Od={type:"added"},sg={type:"removed"},sr={type:"childadded",child:null},fh={type:"childremoved",child:null},pn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new qi,i=new qn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new fe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Bd,t)}translateOnAxis(t,e){return kd.copy(t).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(na,Ao,this.up):Ui.lookAt(Ao,na,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ui),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),sr.child=t,this.dispatchEvent(sr),sr.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new V(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=xu(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=Jf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Ee.workingToColorSpace(wn.copy(this),t),Math.round(ge(wn.r*255,0,255))*65536+Math.round(ge(wn.g*255,0,255))*256+Math.round(ge(wn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=tn){Ee.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Ro);let i=fa(us.h,Ro.h,e),s=fa(us.s,Ro.s,e),r=fa(us.l,Ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new re;re.NAMES=Jf;var Rr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new V,Bi=new V,mh=new V,Oi=new V,rr=new V,ar=new V,zd=new V,gh=new V,xh=new V,_h=new V,vh=new Ge,yh=new Ge,bh=new Ge,Gi=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Bi.subVectors(i,e),mh.subVectors(t,e);let a=li.dot(li),o=li.dot(Bi),l=li.dot(mh),c=Bi.dot(Bi),h=Bi.dot(mh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return vh.setScalar(0),yh.setScalar(0),bh.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Bi.subVectors(t,e),li.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),li.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,i),ar.subVectors(r,i),gh.subVectors(t,i);let l=rr.dot(gh),c=ar.dot(gh);if(l<=0&&c<=0)return e.copy(i);xh.subVectors(t,s);let h=rr.dot(xh),u=ar.dot(xh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);_h.subVectors(t,r);let f=rr.dot(_h),p=ar.dot(_h);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ar,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return zd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(zd,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),Po.subVectors(this.max,ia),or.subVectors(t.a,ia),lr.subVectors(t.b,ia),cr.subVectors(t.c,ia),ds.subVectors(lr,or),fs.subVectors(cr,lr),Is.subVectors(or,cr);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Is.z,Is.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Is.z,0,-Is.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Is.y,Is.x,0];return!Mh(e,or,lr,cr,Po)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,or,lr,cr,Po))?!1:(Io.crossVectors(ds,fs),e=[Io.x,Io.y,Io.z],Mh(e,or,lr,cr,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,Co=new ui,or=new V,lr=new V,cr=new V,ds=new V,fs=new V,Is=new V,ia=new V,Po=new V,Io=new V,Ls=new V;function Mh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=new V,Lo=new Tt,ag=0,$n=class extends hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.array)}};var ba=class extends $n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ma=class extends $n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends $n{constructor(t,e,i){super(new Float32Array(t),e,i)}},og=new ui,sa=new V,Sh=new V,ks=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):og.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(Sh)),this.expandByPoint(sa.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,ni=new Ie,wh=new pn,hr=new V,Wn=new ui,ra=new ui,dn=new V,Ne=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D0(t)?Ma:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Wn.min,ra.min),Wn.expandByPoint(dn),dn.addVectors(Wn.max,ra.max),Wn.expandByPoint(dn)):(Wn.expandByPoint(ra.min),Wn.expandByPoint(ra.max))}Wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),dn.add(hr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new V,l[F]=new V;let h=new V,u=new V,d=new V,f=new Tt,p=new Tt,x=new Tt,g=new V,m=new V;function v(F,R,N){c[F]=c[R]=c[N]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(z),o[F].add(g),o[R].add(g),o[N].add(g),l[F].add(m),l[R].add(m),l[N].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,R=T.length;F<R;++F){let N=T[F],z=N.start,k=N.count;for(let w=z,P=z+k;w<P;w+=3)v(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let y=new V,S=new V,M=new V,_=new V;function E(F){M.fromBufferAttribute(s,F),_.copy(M);let R=o[F];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),S.crossVectors(_,R);let z=S.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,z)}for(let F=0,R=i.count;F<R;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new $n(d,h,u)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Hd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Rn=new V,Cr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.data.array)}},Eh=new V,cg=new V,hg=new fe,xn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eh.subVectors(i,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hg.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ug=0,Ri=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Ss,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=jh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new xn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,aa=new V,dr=new V,fr=new V,pr=new Tt,oa=new Tt,Kf=new Ie,Do=new V,la=new V,No=new V,Gd=new Tt,Th=new Tt,Vd=new Tt,Pr=class extends pn{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sa(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Cr(i,3,0,!1)),ur.setAttribute("uv",new Cr(i,2,3,!1))}this.geometry=ur,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ko(Do.set(-.5,-.5,0),fr,a,dr,s,r),ko(la.set(.5,-.5,0),fr,a,dr,s,r),ko(No.set(.5,.5,0),fr,a,dr,s,r),Gd.set(0,0),Th.set(1,0),Vd.set(1,1);let o=t.ray.intersectTriangle(Do,la,No,!1,aa);if(o===null&&(ko(la.set(-.5,.5,0),fr,a,dr,s,r),Th.set(0,1),o=t.ray.intersectTriangle(Do,No,la,!1,aa),o===null))return;let l=t.ray.origin.distanceTo(aa);l<t.near||l>t.far||e.push({distance:l,point:aa.clone(),uv:Gi.getInterpolation(aa,Do,la,No,Gd,Th,Vd,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ko(n,t,e,i,s,r){pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(oa.x=r*pr.x-s*pr.y,oa.y=s*pr.x+r*pr.y):oa.copy(pr),n.copy(t),n.x+=oa.x,n.y+=oa.y,n.applyMatrix4(Kf)}var Hi=new V,Ah=new V,Fo=new V,Uo=new V,ms=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ah.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fo),o=Uo.dot(this.direction),l=-Uo.dot(Fo),c=Uo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ah).addScaledVector(Fo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,E,F,R,N,z,k,w,P,I,b,A;if(y>=S&&y>=M?(F=l,z=u,P=p,A=m,l>=0?(_=c,E=h,R=d,N=f,k=x,w=g,I=v,b=T):(_=h,E=c,R=f,N=d,k=g,w=x,I=T,b=v)):S>=M?(F=c,z=d,P=x,A=v,c>=0?(_=h,E=l,R=f,N=u,k=g,w=p,I=T,b=m):(_=l,E=h,R=u,N=f,k=p,w=g,I=m,b=T)):(F=h,z=f,P=g,A=T,h>=0?(_=l,E=c,R=u,N=d,k=p,w=x,I=m,b=v):(_=c,E=l,R=d,N=u,k=x,w=p,I=v,b=m)),F===0)return null;let L=_/F,O=E/F,H=1/F,B=R-L*z,$=N-O*z,U=k-L*P,X=w-O*P,Z=I-L*A,it=b-O*A,rt=Z*X-it*U,nt=B*it-$*Z,at=U*$-X*B;if(s){if(rt<0||nt<0||at<0)return null}else if((rt<0||nt<0||at<0)&&(rt>0||nt>0||at>0))return null;let yt=rt+nt+at;if(yt===0)return null;let gt=H*(rt*z+nt*P+at*A);return(yt>0?gt<0:gt>0)?null:this.at(gt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wd=new Ie,Ds=new ms,Bo=new ks,$d=new V,Oo=new V,zo=new V,Ho=new V,Rh=new V,Go=new V,qd=new V,Vo=new V,Re=class extends pn{constructor(t=new Ne,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rh.fromBufferAttribute(u,t),a?Go.addScaledVector(Rh,h):Go.addScaledVector(Rh.sub(e),h))}e.add(Go)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Bo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Bo,$d)===null||Ds.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Wd.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){let M=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=Wo(this,m,t,i,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);s=Wo(this,a,t,i,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){let M=y,_=y+1,E=y+2;s=Wo(this,m,t,i,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,T=g+1,y=g+2;s=Wo(this,a,t,i,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dg(n,t,e,i,s,r,a,o){let l;if(t.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:n}}function Wo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Oo),n.getVertexPosition(l,zo),n.getVertexPosition(c,Ho);let h=dg(n,t,e,i,Oo,zo,Ho,qd);if(h){let u=new V;Gi.getBarycoord(qd,Oo,zo,Ho,u),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,l,c,u,new Tt)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,l,c,u,new Tt)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Gi.getNormal(Oo,zo,Ho,d.normal),h.face=d,h.barycoord=u}return h}var pl=class extends En{constructor(t=null,e=1,i=1,s,r,a,o,l,c=fn,h=fn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new ks,fg=new Tt(.5,.5),$o=new V,gs=class{constructor(t=new xn,e=new xn,i=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],T=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-p,S-v).normalize(),s[1].setComponents(c+a,f+h,m+p,S+v).normalize(),s[2].setComponents(c+o,f+u,m+x,S+T).normalize(),s[3].setComponents(c-o,f-u,m-x,S-T).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,S-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-y).normalize(),e===ii)s[5].setComponents(c+l,f+d,m+g,S+y).normalize();else if(e===br)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=fg.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Ie,ml=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ir=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gl=new V,xl=new V,Yd=new Ie,ca=new ms,qo=new ks,Ch=new V,Zd=new V,_l=class extends pn{constructor(t=new Ne,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)gl.fromBufferAttribute(e,s-1),xl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=gl.distanceTo(xl);t.setAttribute("lineDistance",new de(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Yd.copy(s).invert(),ca.copy(t.ray).applyMatrix4(Yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),T=Xo(this,t,ca,l,m,v,x);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Xo(this,t,ca,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Xo(this,t,ca,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Xo(this,t,ca,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(gl.fromBufferAttribute(o,s),xl.fromBufferAttribute(o,r),e.distanceSqToSegment(gl,xl,Ch,Zd)>i)return;Ch.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ch);if(!(c<t.near||c>t.far))return{distance:c,point:Zd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var jd=new V,Jd=new V,Us=class extends _l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)jd.fromBufferAttribute(e,s),Jd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+jd.distanceTo(Jd);t.setAttribute("lineDistance",new de(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wa=class extends En{constructor(t=[],e=Vs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends En{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends En{constructor(t,e,i=fi,s,r,a,o=fn,l=fn,c,h=$i,u=1){if(h!==$i&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Yi{constructor(t,e=fi,i=Vs,s,r,a=fn,o=fn,l,c=$i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function p(x,g,m,v,T,y,S,M,_,E,F){let R=y/_,N=S/E,z=y/2,k=S/2,w=M/2,P=_+1,I=E+1,b=0,A=0,L=new V;for(let O=0;O<I;O++){let H=O*N-k;for(let B=0;B<P;B++){let $=B*R-z;L[x]=$*v,L[g]=H*T,L[m]=w,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[m]=M>0?1:-1,h.push(L.x,L.y,L.z),u.push(B/_),u.push(1-O/E),b+=1}}for(let O=0;O<E;O++)for(let H=0;H<_;H++){let B=d+H+P*O,$=d+H+P*(O+1),U=d+(H+1)+P*(O+1),X=d+(H+1)+P*O;l.push(B,$,X),l.push($,U,X),A+=6}o.addGroup(f,A,F),f+=A,d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class n extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xs=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function v(){let y=new V,S=new V,M=0,_=(e-t)/i;for(let E=0;E<=r;E++){let F=[],R=E/r,N=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,w=k*l+o,P=Math.sin(w),I=Math.cos(w);S.x=N*P,S.y=-R*i+g,S.z=N*I,u.push(S.x,S.y,S.z),y.set(P,_,I).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-R),F.push(p++)}x.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){let R=x[F][E],N=x[F+1][E],z=x[F+1][E+1],k=x[F][E+1];(t>0||F!==0)&&(h.push(R,N,k),M+=3),(e>0||F!==r-1)&&(h.push(N,z,k),M+=3)}c.addGroup(m,M,0),m+=M}function T(y){let S=p,M=new Tt,_=new V,E=0,F=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let w=z/s*l+o,P=Math.cos(w),I=Math.sin(w);_.x=F*I,_.y=g*R,_.z=F*P,u.push(_.x,_.y,_.z),d.push(0,R,0),M.x=P*.5+.5,M.y=I*.5*R+.5,f.push(M.x,M.y),p++}for(let z=0;z<s;z++){let k=S+z,w=N+z;y===!0?h.push(w,w+1,k):h.push(w+1,w,k),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class n extends xs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new Ie;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends Dr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Kd=new V,Qd=new V,Ph=new bu,Ih=new bu,Lh=new bu,yl=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qd.subVectors(s[0],s[1]).add(s[0]),c=Qd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ph.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ph.calc(l),Ih.calc(l),Lh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function pg(n,t){let e=1-n;return e*e*t}function mg(n,t){return 2*(1-n)*n*t}function gg(n,t){return n*n*t}function pa(n,t,e,i){return pg(n,t)+mg(n,e)+gg(n,i)}function xg(n,t){let e=1-n;return e*e*e*t}function _g(n,t){let e=1-n;return 3*e*e*n*t}function vg(n,t){return 3*(1-n)*n*n*t}function yg(n,t){return n*n*n*t}function ma(n,t,e,i,s){return xg(n,t)+_g(n,e)+vg(n,i)+yg(n,s)}var Ra=class extends Xn{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends Xn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Xn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends Xn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Xn{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Xn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(tf(o,l.x,c.x,h.x,u.x),tf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:yl,CubicBezierCurve:Ra,CubicBezierCurve3:bl,EllipseCurve:Dr,LineCurve:Ca,LineCurve3:Ml,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Sl,SplineCurve:Ia}),wl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},La=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ca(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Pa(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ra(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Dr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends La{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new La().fromJSON(s))}return this}};function bg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Tg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,e,o,l,c,0),a}function Qf(n,t,e,i,s){let r;if(s===Ug(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=ef(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=ef(a/i|0,n[a],n[a+1],r);return r&&Nr(r,r.next)&&(ka(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ka(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ig(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sg(n,i,s,r):Mg(n)){t.push(l.i,n.i,c.i),ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=wg(Bs(n),t),Da(n,t,e,i,s,r,2)):a===2&&Eg(n,t,e,i,s,r):Da(Bs(n),t,e,i,s,r,1);break}}}function Mg(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ha(s,o,r,l,a,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Oh(f,p,t,e,i),v=Oh(x,g,t,e,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=m&&y&&y.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ha(o,h,l,u,c,d,T.x,T.y)&&Ke(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ha(o,h,l,u,c,d,T.x,T.y)&&Ke(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Nr(i,s)&&ep(i,e,e.next,s)&&Na(i,s)&&Na(s,i)&&(t.push(i.i,e.i,s.i),ka(e),ka(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function Eg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ng(a,o)){let l=np(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Da(a,t,e,i,s,r,0),Da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Tg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Qf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dg(c))}s.sort(Ag);for(let r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Ag(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Rg(n,t){let e=Cg(n,t);if(!e)return t;let i=np(e,n);return Bs(i,i.next),Bs(e,e.next)}function Cg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Nr(n,e))return e;do{if(Nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&tp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Na(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Pg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Pg(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function Ig(n,t,e,i){let s=n;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Oh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Dg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function tp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ha(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&tp(n,t,e,i,s,r,a,o)}function Ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!kg(n,t)&&(Na(n,t)&&Na(t,n)&&Fg(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||Nr(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Nr(n,t){return n.x===t.x&&n.y===t.y}function ep(n,t,e,i){let s=Zo(Ke(n,t,e)),r=Zo(Ke(n,t,i)),a=Zo(Ke(e,i,n)),o=Zo(Ke(e,i,t));return!!(s!==r&&a!==o||s===0&&Yo(n,e,t)||r===0&&Yo(n,i,t)||a===0&&Yo(e,n,i)||o===0&&Yo(e,t,i))}function Yo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zo(n){return n>0?1:n<0?-1:0}function kg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ep(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Na(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function Fg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function np(n,t){let e=zh(n.i,n.x,n.y),i=zh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ef(n,t,e,i){let s=zh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Hh=class{static triangulate(t,e,i=2){return bg(t,e,i)}},Ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];nf(t),sf(i,t);let a=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,sf(i,e[l]);let o=Hh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends Ne{constructor(t=new Zi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bg,T,y=!1,S,M,_,E;if(m){T=m.getSpacedPoints(h),y=!0,d=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,Y),M=new V,_=new V,E=new V}d||(g=0,f=0,p=0,x=0);let F=o.extractPoints(c),R=F.shape,N=F.holes;if(!Ai.isClockWise(R)){R=R.reverse();for(let Y=0,ot=N.length;Y<ot;Y++){let st=N[Y];Ai.isClockWise(st)&&(N[Y]=st.reverse())}}function k(Y){let st=10000000000000001e-36,Et=Y[0];for(let bt=1;bt<=Y.length;bt++){let Ut=bt%Y.length,Dt=Y[Ut],Vt=Dt.x-Et.x,Ht=Dt.y-Et.y,se=Vt*Vt+Ht*Ht,tt=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Et.x),Math.abs(Et.y)),ye=st*tt*tt;if(se<=ye){Y.splice(Ut,1),bt--;continue}Et=Dt}}k(R),N.forEach(k);let w=N.length,P=R;for(let Y=0;Y<w;Y++){let ot=N[Y];R=R.concat(ot)}function I(Y,ot,st){return ot||ue("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ot,st)}let b=R.length;function A(Y,ot,st){let Et,bt,Ut,Dt=Y.x-ot.x,Vt=Y.y-ot.y,Ht=st.x-Y.x,se=st.y-Y.y,tt=Dt*Dt+Vt*Vt,ye=Dt*se-Vt*Ht;if(Math.abs(ye)>Number.EPSILON){let ee=Math.sqrt(tt),he=Math.sqrt(Ht*Ht+se*se),Rt=ot.x-Vt/ee,xe=ot.y+Dt/ee,Zt=st.x-se/he,te=st.y+Ht/he,G=((Zt-Rt)*se-(te-xe)*Ht)/(Dt*se-Vt*Ht);Et=Rt+Dt*G-Y.x,bt=xe+Vt*G-Y.y;let C=Et*Et+bt*bt;if(C<=2)return new Tt(Et,bt);Ut=Math.sqrt(C/2)}else{let ee=!1;Dt>Number.EPSILON?Ht>Number.EPSILON&&(ee=!0):Dt<-Number.EPSILON?Ht<-Number.EPSILON&&(ee=!0):Math.sign(Vt)===Math.sign(se)&&(ee=!0),ee?(Et=-Vt,bt=Dt,Ut=Math.sqrt(tt)):(Et=Dt,bt=Vt,Ut=Math.sqrt(tt/2))}return new Tt(Et/Ut,bt/Ut)}let L=[];for(let Y=0,ot=P.length,st=ot-1,Et=Y+1;Y<ot;Y++,st++,Et++)st===ot&&(st=0),Et===ot&&(Et=0),L[Y]=A(P[Y],P[st],P[Et]);let O=[],H,B=L.concat();for(let Y=0,ot=w;Y<ot;Y++){let st=N[Y];H=[];for(let Et=0,bt=st.length,Ut=bt-1,Dt=Et+1;Et<bt;Et++,Ut++,Dt++)Ut===bt&&(Ut=0),Dt===bt&&(Dt=0),H[Et]=A(st[Et],st[Ut],st[Dt]);O.push(H),B=B.concat(H)}let $;if(g===0)$=Ai.triangulateShape(P,N);else{let Y=[],ot=[];for(let st=0;st<g;st++){let Et=st/g,bt=f*Math.cos(Et*Math.PI/2),Ut=p*Math.sin(Et*Math.PI/2)+x;for(let Dt=0,Vt=P.length;Dt<Vt;Dt++){let Ht=I(P[Dt],L[Dt],Ut);nt(Ht.x,Ht.y,-bt),Et===0&&Y.push(Ht)}for(let Dt=0,Vt=w;Dt<Vt;Dt++){let Ht=N[Dt];H=O[Dt];let se=[];for(let tt=0,ye=Ht.length;tt<ye;tt++){let ee=I(Ht[tt],H[tt],Ut);nt(ee.x,ee.y,-bt),Et===0&&se.push(ee)}Et===0&&ot.push(se)}}$=Ai.triangulateShape(Y,ot)}let U=$.length,X=p+x;for(let Y=0;Y<b;Y++){let ot=d?I(R[Y],B[Y],X):R[Y];y?(_.copy(S.normals[0]).multiplyScalar(ot.x),M.copy(S.binormals[0]).multiplyScalar(ot.y),E.copy(T[0]).add(_).add(M),nt(E.x,E.y,E.z)):nt(ot.x,ot.y,0)}for(let Y=1;Y<=h;Y++)for(let ot=0;ot<b;ot++){let st=d?I(R[ot],B[ot],X):R[ot];y?(_.copy(S.normals[Y]).multiplyScalar(st.x),M.copy(S.binormals[Y]).multiplyScalar(st.y),E.copy(T[Y]).add(_).add(M),nt(E.x,E.y,E.z)):nt(st.x,st.y,u/h*Y)}for(let Y=g-1;Y>=0;Y--){let ot=Y/g,st=f*Math.cos(ot*Math.PI/2),Et=p*Math.sin(ot*Math.PI/2)+x;for(let bt=0,Ut=P.length;bt<Ut;bt++){let Dt=I(P[bt],L[bt],Et);nt(Dt.x,Dt.y,u+st)}for(let bt=0,Ut=N.length;bt<Ut;bt++){let Dt=N[bt];H=O[bt];for(let Vt=0,Ht=Dt.length;Vt<Ht;Vt++){let se=I(Dt[Vt],H[Vt],Et);y?nt(se.x,se.y+T[h-1].y,T[h-1].x+st):nt(se.x,se.y,u+st)}}}Z(),it();function Z(){let Y=s.length/3;if(d){let ot=0,st=b*ot;for(let Et=0;Et<U;Et++){let bt=$[Et];at(bt[2]+st,bt[1]+st,bt[0]+st)}ot=h+g*2,st=b*ot;for(let Et=0;Et<U;Et++){let bt=$[Et];at(bt[0]+st,bt[1]+st,bt[2]+st)}}else{for(let ot=0;ot<U;ot++){let st=$[ot];at(st[2],st[1],st[0])}for(let ot=0;ot<U;ot++){let st=$[ot];at(st[0]+b*h,st[1]+b*h,st[2]+b*h)}}i.addGroup(Y,s.length/3-Y,0)}function it(){let Y=s.length/3,ot=0;rt(P,ot),ot+=P.length;for(let st=0,Et=N.length;st<Et;st++){let bt=N[st];rt(bt,ot),ot+=bt.length}i.addGroup(Y,s.length/3-Y,1)}function rt(Y,ot){let st=Y.length;for(;--st>=0;){let Et=st,bt=st-1;bt<0&&(bt=Y.length-1);for(let Ut=0,Dt=h+g*2;Ut<Dt;Ut++){let Vt=b*Ut,Ht=b*(Ut+1),se=ot+Et+Vt,tt=ot+bt+Vt,ye=ot+bt+Ht,ee=ot+Et+Ht;yt(se,tt,ye,ee)}}}function nt(Y,ot,st){l.push(Y),l.push(ot),l.push(st)}function at(Y,ot,st){gt(Y),gt(ot),gt(st);let Et=s.length/3,bt=v.generateTopUV(i,s,Et-3,Et-2,Et-1);lt(bt[0]),lt(bt[1]),lt(bt[2])}function yt(Y,ot,st,Et){gt(Y),gt(ot),gt(Et),gt(ot),gt(st),gt(Et);let bt=s.length/3,Ut=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);lt(Ut[0]),lt(Ut[1]),lt(Ut[3]),lt(Ut[1]),lt(Ut[2]),lt(Ut[3])}function gt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function lt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Og(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bh[s.type]().fromJSON(s)),new n(i,t.options)}},Bg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-u),new Tt(d,1-p),new Tt(x,1-m)]:[new Tt(o,1-l),new Tt(h,1-u),new Tt(f,1-p),new Tt(g,1-m)]}};function Og(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class n extends Ne{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new V,d=new Tt,f=new V,p=new V,x=new V,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let T=i+v*h*s,y=Math.sin(T),S=Math.cos(T);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*S,a.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);let _=l[3*M+0]*y,E=l[3*M+1],F=l[3*M+0]*S;c.push(_,E,F)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let y=T+v*t.length,S=y,M=y+t.length,_=y+t.length+1,E=y+1;r.push(S,M,E),r.push(_,E,M)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let y=T*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),M=v+1+c*m;f.push(T,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ua=class n extends Ne{constructor(t=new Zi([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ai.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ai.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],T=v[0]+u,y=v[1]+u,S=v[2]+u;i.push(T,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function zg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Yn=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],T=m/i,y=a+T*o,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let F=E/e,R=s+F*r;u.x=-M*Math.cos(R),u.y=S,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(F+_,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let T=h[m][v+1],y=h[m][v],S=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&f.push(T,y,M),(m!==i-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(rf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function rf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var qs={clone:$s,merge:Tn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},El=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tl=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,o=2*e-i;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=t,l=2*i-e;break;case Uh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[c+S]+T*a[l+S]+y*a[u+S];return r}},Cl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Pl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],T=u[m+1],y=t*d+p*2,S=h[y],M=h[y+1],_=$g(i,e,v,S,s);r[p]=ip(_,x,T,M,g)}return r}};function ip(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Wg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $g(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ip(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Wg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),jo(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;jo(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;jo(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=hl;var vs=class extends Zn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ga;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ba=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Zn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ga;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="vector";var el={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(lf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!lf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function lf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sp=new Fl,kr=class{constructor(t){this.manager=t!==void 0?t:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new WeakMap,Ul=class extends kr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=el.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=gr.get(a);u===void 0&&(u=[],gr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Mr("img");function l(){h(),e&&e(this);let u=gr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),el.remove(`image:${t}`);let d=gr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}gr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),el.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Oa=class extends kr{constructor(t){super(t)}load(t,e,i,s){let r=new En,a=new Ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},za=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ha=class extends za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dh=new Ie,cf=new V,hf=new V,Bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new V,Ko=new qn,Ei=new V,Ga=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Ko,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jo,Ko,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new V,uf=new Tt,df=new Tt,_n=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,uf,df),e.subVectors(df,uf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Va=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends Bl{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,_r=1,Ur=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(xr,_r,t,e);s.layers=this.layers,this.add(s);let r=new _n(xr,_r,t,e);r.layers=this.layers,this.add(r);let a=new _n(xr,_r,t,e);a.layers=this.layers,this.add(a);let o=new _n(xr,_r,t,e);o.layers=this.layers,this.add(o);let l=new _n(xr,_r,t,e);l.layers=this.layers,this.add(l);let c=new _n(xr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ol=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=qg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qg(){this._document.hidden===!1&&this.reset()}var Su="\\[\\]\\.:\\/",Xg=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Yg="[^"+Su.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",wu),jg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Qg=new RegExp("^"+Zg+jg+Jg+Kg+"$"),tx=["material","materials","bones","map"],Vh=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Qg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Vh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);var ff=new Ie,$a=class{constructor(t,e,i=0,s=1/0){this.ray=new ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(pf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,i,e);return i.sort(pf),i}};function pf(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Wh(r[a],t,e,!0)}}var Br=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pu=class Pu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Pu.prototype.isMatrix2=!0;var $h=Pu;var qa=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Eu(n,t,e,i){let s=ex(i);switch(e){case cu:return n*t;case uu:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case ws:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case hu:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case jl:return n*t*4/s.components*s.byteLength;case Za:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:case tc:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case ec:case nc:case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:case Qa:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bc:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(n){switch(n){case On:case ru:return{byteLength:1,components:1};case Hr:case au:case jn:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case fi:case $l:case pi:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window!="undefined"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function Tp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ax(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,s_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,x_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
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
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,P_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,j_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform float backgroundBlurriness;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Uv=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:hx,alphatest_fragment:ux,alphatest_pars_fragment:dx,aomap_fragment:fx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:_x,bsdfs:vx,iridescence_fragment:yx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Ex,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:kx,colorspace_fragment:Fx,colorspace_pars_fragment:Ux,envmap_fragment:Bx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:zx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Kx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:$x,fog_pars_fragment:qx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:jx,lights_pars_begin:Jx,lights_toon_fragment:Qx,lights_toon_pars_fragment:t_,lights_phong_fragment:e_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:s_,lights_fragment_begin:r_,lights_fragment_maps:a_,lights_fragment_end:o_,lightprobes_pars_fragment:l_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:d_,map_fragment:f_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:x_,metalnessmap_pars_fragment:__,morphinstance_vertex:v_,morphcolor_vertex:y_,morphnormal_vertex:b_,morphtarget_pars_vertex:M_,morphtarget_vertex:S_,normal_fragment_begin:w_,normal_fragment_maps:E_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:P_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:N_,packing:k_,premultiplied_alpha_fragment:F_,project_vertex:U_,dithering_fragment:B_,dithering_pars_fragment:O_,roughnessmap_fragment:z_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:V_,shadowmap_vertex:W_,shadowmask_pars_fragment:$_,skinbase_vertex:q_,skinning_pars_vertex:X_,skinning_vertex:Y_,skinnormal_vertex:Z_,specularmap_fragment:j_,specularmap_pars_fragment:J_,tonemapping_fragment:K_,tonemapping_pars_fragment:Q_,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:rv,background_vert:av,background_frag:ov,backgroundCube_vert:lv,backgroundCube_frag:cv,cube_vert:hv,cube_frag:uv,depth_vert:dv,depth_frag:fv,distance_vert:pv,distance_frag:mv,equirect_vert:gv,equirect_frag:xv,linedashed_vert:_v,linedashed_frag:vv,meshbasic_vert:yv,meshbasic_frag:bv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:wv,meshmatcap_frag:Ev,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Pv,meshphysical_frag:Iv,meshtoon_vert:Lv,meshtoon_frag:Dv,points_vert:Nv,points_frag:kv,shadow_vert:Fv,shadow_frag:Uv,sprite_vert:Bv,sprite_frag:Ov},Gt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Li={basic:{uniforms:Tn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Tn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Tn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Tn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Tn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Tn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Tn([Gt.points,Gt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Tn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Tn([Gt.common,Gt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Tn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Tn([Gt.sprite,Gt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Tn([Gt.common,Gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Tn([Gt.lights,Gt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Li.physical={uniforms:Tn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Cc={r:0,b:0,g:0},zv=new Ie,Ap=new fe;Ap.set(-1,0,0,0,1,0,0,0,1);function Hv(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=t.get(T,y)}return T}function p(v){let T=!1,y=f(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,T){let y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new Re(new ne(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:$s(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Re(new Ce(2,2),new Bn({name:"BackgroundMaterial",uniforms:$s(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(Cc,Mu(n)),e.buffers.color.setClear(Cc.r,Cc.g,Cc.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,z,k,w,P){let I=!1,b=u(N,w,k,z);r!==b&&(r=b,c(r.object)),I=f(N,w,k,P),I&&p(N,w,k,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(N,z,k,w),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,z,k,w){let P=w.wireframe===!0,I=i[z.id];I===void 0&&(I={},i[z.id]=I);let b=N.isInstancedMesh===!0?N.id:0,A=I[b];A===void 0&&(A={},I[b]=A);let L=A[k.id];L===void 0&&(L={},A[k.id]=L);let O=L[P];return O===void 0&&(O=d(l()),L[P]=O),O}function d(N){let z=[],k=[],w=[];for(let P=0;P<e;P++)z[P]=0,k[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:w,object:N,attributes:{},index:null}}function f(N,z,k,w){let P=r.attributes,I=z.attributes,b=0,A=k.getAttributes();for(let L in A)if(A[L].location>=0){let H=P[L],B=I[L];if(B===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),H===void 0||H.attribute!==B||B&&H.data!==B.data)return!0;b++}return r.attributesNum!==b||r.index!==w}function p(N,z,k,w){let P={},I=z.attributes,b=0,A=k.getAttributes();for(let L in A)if(A[L].location>=0){let H=I[L];H===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let B={};B.attribute=H,H&&H.data&&(B.data=H.data),P[L]=B,b++}r.attributes=P,r.attributesNum=b,r.index=w}function x(){let N=r.newAttributes;for(let z=0,k=N.length;z<k;z++)N[z]=0}function g(N){m(N,0)}function m(N,z){let k=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;k[N]=1,w[N]===0&&(n.enableVertexAttribArray(N),w[N]=1),P[N]!==z&&(n.vertexAttribDivisor(N,z),P[N]=z)}function v(){let N=r.newAttributes,z=r.enabledAttributes;for(let k=0,w=z.length;k<w;k++)z[k]!==N[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function T(N,z,k,w,P,I,b){b===!0?n.vertexAttribIPointer(N,z,k,P,I):n.vertexAttribPointer(N,z,k,w,P,I)}function y(N,z,k,w){x();let P=w.attributes,I=k.getAttributes(),b=z.defaultAttributeValues;for(let A in I){let L=I[A];if(L.location>=0){let O=P[A];if(O===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){let H=O.normalized,B=O.itemSize,$=t.get(O);if($===void 0)continue;let U=$.buffer,X=$.type,Z=$.bytesPerElement,it=X===n.INT||X===n.UNSIGNED_INT||O.gpuType===$l;if(O.isInterleavedBufferAttribute){let rt=O.data,nt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,at=O.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let yt=0;yt<L.locationSize;yt++)m(L.location+yt,rt.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let yt=0;yt<L.locationSize;yt++)g(L.location+yt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let yt=0;yt<L.locationSize;yt++)T(L.location+yt,B/L.locationSize,X,H,nt*Z,(at+B/L.locationSize*yt)*Z,it)}else{if(O.isInstancedBufferAttribute){for(let rt=0;rt<L.locationSize;rt++)m(L.location+rt,O.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let rt=0;rt<L.locationSize;rt++)g(L.location+rt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let rt=0;rt<L.locationSize;rt++)T(L.location+rt,B/L.locationSize,X,H,B*Z,B/L.locationSize*rt*Z,it)}}else if(b!==void 0){let H=b[A];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(L.location,H);break;case 3:n.vertexAttrib3fv(L.location,H);break;case 4:n.vertexAttrib4fv(L.location,H);break;default:n.vertexAttrib1fv(L.location,H)}}}}v()}function S(){F();for(let N in i){let z=i[N];for(let k in z){let w=z[k];for(let P in w){let I=w[P];for(let b in I)h(I[b].object),delete I[b];delete w[P]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let k in z){let w=z[k];for(let P in w){let I=w[P];for(let b in I)h(I[b].object),delete I[b];delete w[P]}}delete i[N.id]}function _(N){for(let z in i){let k=i[z];for(let w in k){let P=k[w];if(P[N.id]===void 0)continue;let I=P[N.id];for(let b in I)h(I[b].object),delete I[b];delete P[N.id]}}}function E(N){for(let z in i){let k=i[z],w=N.isInstancedMesh===!0?N.id:0,P=k[w];if(P!==void 0){for(let I in P){let b=P[I];for(let A in b)h(b[A].object),delete b[A];delete P[I]}delete k[w],Object.keys(k).length===0&&delete i[z]}}}function F(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Vv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==On&&_!==pi&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function $v(n){let t=this,e=null,i=0,s=!1,r=!1,a=new xn,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,T=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,T,f);for(let S=0;S!==T;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=f;T!==x;++T,y+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var io=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Hs});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Cn),new Ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},rp=256,qv=3,Xv=20,Rp=256,Cp=16,Yv=3,Zv=new V,jv=new re,Vr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new Re(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Zv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(jv));let g=new Ur(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,_u(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===zr?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ap(t,!1,!1),i=Math.log2(t)-qv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ap(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vs||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=Kv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Yv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function ap(n,t,e){return new io(n,{minFilter:Ji,generateMipmaps:t,type:jn,colorSpace:xa,depthBuffer:e})}function so(n,t,e){return new Bn({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:vn,blending:Hs,depthTest:!1,depthWrite:!1})}function Jv(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rp}u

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
	`)}function Kv(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function Qv(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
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
	`)}function op(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ty(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gl||f===Vl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new io(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Gl||f===Vl,x=f===Vs||f===zr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Vr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Vr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Gl?d.mapping=Vs:f===Vl&&(d.mapping=zr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ey(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ua("WebGLRenderer: "+i+" extension not supported."),s}}}function ny(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?Ma:ba,y=new T(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,F=0;E<v;E+=3){let R=_[E+0],N=_[E+1],z=_[E+2];S[F++]=R,S[F++]=N,S[F++]=N,S[F++]=z,S[F++]=z,S[F++]=R}}else{m=g.version;for(let _=0,E=0;_<v;_+=3){let F=_+0,R=_+1,N=_+2;S[E++]=F,S[E++]=R,S[E++]=R,S[E++]=N,S[E++]=N,S[E++]=F}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function iy(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ry(n,t,e){let i=new WeakMap,s=new Ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let F=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let y=o.attributes.position.count*T,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),_=new ya(M,y,S,u);_.type=pi,_.needsUpdate=!0;let E=T*4;for(let R=0;R<u;R++){let N=g[R],z=m[R],k=v[R],w=y*S*4*R;for(let P=0;P<N.count;P++){let I=P*E;f===!0&&(s.fromBufferAttribute(N,P),M[w+I+0]=s.x,M[w+I+1]=s.y,M[w+I+2]=s.z,M[w+I+3]=0),p===!0&&(s.fromBufferAttribute(z,P),M[w+I+4]=s.x,M[w+I+5]=s.y,M[w+I+6]=s.z,M[w+I+7]=0),x===!0&&(s.fromBufferAttribute(k,P),M[w+I+8]=s.x,M[w+I+9]=s.y,M[w+I+10]=s.z,M[w+I+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Tt(y,S)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ay(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var oy={[Kh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[Xa]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function ly(n,t,e,i,s,r){let a=new Pn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new Va(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,T=[],y=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let _=0;_<T.length;_++){let E=T[_];E.setSize&&E.setSize(S,M)}},this.setEffects=function(S){T=S,y=T.length>0&&T[0].isRenderPass===!0;let M=a.width,_=a.height;T.length>0&&o===null&&(o=new Pn(M,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(M,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&T.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Yi(M,_),r===!0&&(c.format=Ki,c.type=Ws)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<T.length;F++){let R=T[F];R.setSize&&R.setSize(M,_),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Pi&&T.length===0)return!1;if(v=M,M!==null){let _=M.width,E=M.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Pi,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=m,g=!0;let _=a,E=o;for(let F=0;F<T.length;F++){let R=T[F];R.enabled!==!1&&(R.render(S,E,_,M),R.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ee.getTransfer(p)===Fe&&(u.defines.SRGB_TRANSFER="");let F=oy[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Pp=new En,Ip=new Yi(1,1),Lp=new Ea(1),Dp=new ya,Np=new fl,kp=new wa,cp=[],hp=[],up=new Float32Array(16),dp=new Float32Array(9),fp=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cp[s];if(r===void 0&&(r=new Float32Array(s),cp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lc(n,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),ln(e,i)}}function py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;dp.set(i),n.uniformMatrix3fv(this.addr,!1,dp),ln(e,i)}}function my(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;up.set(i),n.uniformMatrix4fv(this.addr,!1,up),ln(e,i)}}function gy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function yy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function Dc(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc(Ip):r=Pp,e.setTexture2D(t||r,s)}function Ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Np,s)}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(Lp):r=kp,e.setTextureCube(t||r,s)}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dp,s)}function Ry(n){switch(n){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return _y;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return by;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(n,t){n.uniform1fv(this.addr,t)}function Py(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function Iy(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ly(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function Dy(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ny(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ky(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fy(n,t){n.uniform1iv(this.addr,t)}function Uy(n,t){n.uniform2iv(this.addr,t)}function By(n,t){n.uniform3iv(this.addr,t)}function Oy(n,t){n.uniform4iv(this.addr,t)}function zy(n,t){n.uniform1uiv(this.addr,t)}function Hy(n,t){n.uniform2uiv(this.addr,t)}function Gy(n,t){n.uniform3uiv(this.addr,t)}function Vy(n,t){n.uniform4uiv(this.addr,t)}function Wy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc(Ip):a=Pp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $y(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function qy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dc(Lp):a=kp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Xy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dp,r[a])}function Yy(n){switch(n){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return ky;case 5124:case 35670:return Fy;case 35667:case 35671:return Uy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return Hy;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Xy}}var Du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ry(e.type)}},Nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function pp(n,t){n.seq.push(t),n.map[t.id]=t}function Zy(n,t,e){let i=n.name,s=i.length;for(Iu.lastIndex=0;;){let r=Iu.exec(i),a=Iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pp(e,c===void 0?new Du(o,n,t):new Nu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ku(o),pp(e,u)),e=u}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Zy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function mp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jy=37297,Jy=0;function Ky(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var gp=new fe;function Qy(n){Ee._getMatrix(gp,Ee.workingColorSpace,n);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ky(n.getShaderSource(t),o)}else return r}function t1(n,t){let e=Qy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[Kh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[Xa]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[eu]:"Custom"};function n1(n,t){let e=e1[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new V;function i1(){Ee.getLuminanceCoefficients(Pc);let n=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function r1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function no(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(o1,l1)}function l1(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fu(e)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(n){return n.replace(c1,h1)}function h1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var u1={[zs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function d1(n){return u1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f1={[zr]:"ENVMAP_MODE_REFRACTION"};function p1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m1={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function g1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":m1[n.combine]||"ENVMAP_BLENDING_NONE"}function x1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=d1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p1(e),u=g1(e),d=s1(e),f=r1(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),g.length>0&&(g+=`
`)):(x=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Pi?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=Fu(a),a=_p(a,e),a=vp(a,e),o=Fu(o),o=_p(o,e),o=vp(o,e),a=yp(a),o=yp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,T=m+g+o,y=mp(s,s.VERTEX_SHADER,v),S=mp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",w=N.trim(),P=z.trim(),I=k.trim(),b=!0,A=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(b=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,S);else{let L=xp(s,y,"vertex"),O=xp(s,S,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+L+`
`+O)}else w!==""?oe("WebGLProgram: Program Info Log:",w):(P===""||I==="")&&(A=!1);A&&(R.diagnostics={runnable:b,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:I,prefix:g}})}s.deleteShader(y),s.deleteShader(S),_=new Gr(s,p),E=a1(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,jy)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var _1=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bu(t),e.set(t,i)),i}},Bu=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};function v1(n){return n===ws||n===Qa||n===to}function y1(n,t,e,i,s,r){let a=new Tr,o=new Uu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,F,R,N,z){let k=R.fog,w=N.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,b=t.get(_.envMap||P,I),A=d[_.type],L=i.precision;_.precision!==null&&(L=i.getMaxPrecision(_.precision),L!==_.precision&&oe("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let O=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,H=O!==void 0?O.length:0,B=0;w.morphAttributes.position!==void 0&&(B=1),w.morphAttributes.normal!==void 0&&(B=2),w.morphAttributes.color!==void 0&&(B=3);let $,U,X,Z;if(A){let wt=Li[A];$=wt.vertexShader,U=wt.fragmentShader}else{$=_.vertexShader,U=_.fragmentShader;let wt=o.getVertexShaderStage(_),Wt=o.getFragmentShaderStage(_);o.update(_,wt,Wt),X=wt.id,Z=Wt.id}let it=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),nt=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,yt=!!_.map,gt=!!_.matcap,lt=!!b,Y=lt&&b.isPMREMTexture===!0,ot=!!_.aoMap,st=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,Ut=!!_.displacementMap,Dt=!!_.emissiveMap,Vt=!!_.metalnessMap,Ht=!!_.roughnessMap,se=_.anisotropy>0,tt=_.clearcoat>0,ye=_.diffuseRoughness>0,ee=_.dispersion>0,he=_.retroreflectivity>0,Rt=_.iridescence>0,xe=_.sheen>0,Zt=_.transmission>0,te=se&&!!_.anisotropyMap,G=tt&&!!_.clearcoatMap,C=tt&&!!_.clearcoatNormalMap,ct=tt&&!!_.clearcoatRoughnessMap,Pt=ye&&!!_.diffuseRoughnessMap,St=Rt&&!!_.iridescenceMap,Nt=Rt&&!!_.iridescenceThicknessMap,kt=xe&&!!_.sheenColorMap,_t=xe&&!!_.sheenRoughnessMap,vt=!!_.specularMap,Lt=!!_.specularColorMap,J=!!_.specularIntensityMap,Mt=Zt&&!!_.transmissionMap,xt=Zt&&!!_.thicknessMap,W=!!_.gradientMap,Q=!!_.alphaMap,ht=_.alphaTest>0,ft=!!_.alphaHash,Ct=!!_.extensions,mt=Pi;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(mt=n.toneMapping);let Ft=Y?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Bt={shaderID:A,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:U,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:nt,instancingColor:nt&&N.instanceColor!==null,instancingMorph:nt&&N.morphTexture!==null,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:gt,envMap:lt,envMapMode:lt&&b.mapping,envMapPMREM:Y,envMapMaxLod:Y?Ft.length-1:null,envMapSize:Y?Ft[0].width:null,aoMap:ot,lightMap:st,bumpMap:Et,normalMap:bt,displacementMap:Ut,emissiveMap:Dt,normalMapObjectSpace:bt&&_.normalMapType===zf,normalMapTangentSpace:bt&&_.normalMapType===Ac,packedNormalMap:bt&&_.normalMapType===Ac&&v1(_.normalMap.format),metalnessMap:Vt,roughnessMap:Ht,anisotropy:se,anisotropyMap:te,clearcoat:tt,clearcoatMap:G,clearcoatNormalMap:C,clearcoatRoughnessMap:ct,diffuseRoughness:ye,diffuseRoughnessMap:Pt,dispersion:ee,retroreflection:he,iridescence:Rt,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:xe,sheenColorMap:kt,sheenRoughnessMap:_t,specularMap:vt,specularColorMap:Lt,specularIntensityMap:J,transmission:Zt,transmissionMap:Mt,thicknessMap:xt,gradientMap:W,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:ht,alphaHash:ft,combine:_.combine,mapUv:yt&&f(_.map.channel),aoMapUv:ot&&f(_.aoMap.channel),lightMapUv:st&&f(_.lightMap.channel),bumpMapUv:Et&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:Ut&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:Vt&&f(_.metalnessMap.channel),roughnessMapUv:Ht&&f(_.roughnessMap.channel),anisotropyMapUv:te&&f(_.anisotropyMap.channel),clearcoatMapUv:G&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:St&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&f(_.sheenRoughnessMap.channel),specularMapUv:vt&&f(_.specularMap.channel),specularColorMapUv:Lt&&f(_.specularColorMap.channel),specularIntensityMapUv:J&&f(_.specularIntensityMap.channel),transmissionMapUv:Mt&&f(_.transmissionMap.channel),thicknessMapUv:xt&&f(_.thicknessMap.channel),alphaMapUv:Q&&f(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(bt||se),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!w.attributes.uv&&(yt||Q),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:B,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let E=d[_.type],F;if(E){let R=Li[E];F=qs.clone(R.uniforms)}else F=_.uniforms;return F}function T(_,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new x1(n,E,_,s),c.push(F),h.set(E,F)),F}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function b1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function M1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Mp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function l(d,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(d,f,p,x,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(d,f,p,x,g,m){let v=o(d,f,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||M1),i.length>1&&i.sort(f||Mp),s.length>1&&s.sort(f||Mp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function S1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sp,n.set(i,[a])):s>=r.length?(a=new Sp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function w1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new re};break;case"SpotLight":e={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function E1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T1=0;function A1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function R1(n){let t=new w1,e=E1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Ie,a=new Ie;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,T=0,y=0,S=0,M=0,_=0,E=0,F=0,R=0;c.sort(A1);for(let z=0,k=c.length;z<k;z++){let w=c[z],P=w.color,I=w.intensity,b=w.distance,A=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ws?A=w.shadow.map.texture:A=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=P.r*I,u+=P.g*I,d+=P.b*I;else if(w.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(w.sh.coefficients[L],I);R++}else if(w.isSunLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=A;let B=O.getViewportCount();for(let $=0;$<B;$++)i.sunShadowMatrix[x+$]=O.getMatrix($),i.sunShadowCascade[x+$]=O._cascadeData[$];x+=B,p++}i.sun[f]=L,f++}else if(w.isDirectionalLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=A,i.directionalShadowMatrix[g]=w.shadow.matrix,S++}i.directional[g]=L,g++}else if(w.isSpotLight){let L=t.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(P).multiplyScalar(I),L.distance=b,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,i.spot[v]=L;let O=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,O.updateMatrices(w),w.castShadow&&F++),i.spotLightMatrix[v]=O.matrix,w.castShadow){let H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=A,_++}v++}else if(w.isRectAreaLight){let L=t.get(w);L.color.copy(P).multiplyScalar(I),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),i.rectArea[T]=L,T++}else if(w.isPointLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=A,i.pointShadowMatrix[m]=w.shadow.matrix,M++}i.point[m]=L,m++}else if(w.isHemisphereLight){let L=t.get(w);L.skyColor.copy(w.color).multiplyScalar(I),L.groundColor.copy(w.groundColor).multiplyScalar(I),i.hemi[y]=L,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==T||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==_||N.numSpotMaps!==E||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=R,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=v,N.rectAreaLength=T,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=_,N.numSpotMaps=E,N.numLightProbes=R,i.version=T1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function wp(n){let t=new R1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wp(n),t.set(s,[o])):r>=a.length?(o=new wp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`,L1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],D1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ep=new Ie,eo=new V,Lu=new V;function N1(n,t,e){let i=new gs,s=new Tt,r=new Tt,a=new Ge,o=new Tl,l=new Al,c={},h=e.maxTextureSize,u={[Ci]:vn,[vn]:Ci,[In]:In},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let m=this.type;this.render=function(M,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===xf&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let F=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Hs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=M.length;w<P;w++){let I=M[w],b=I.shadow;if(b===void 0){oe("WebGLShadowMap:",I,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let A=b.getFrameExtents();s.multiply(A),r.copy(b.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/A.x),s.x=r.x*A.x,b.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/A.y),s.y=r.y*A.y,b.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(b.camera._reversedDepth=L,b.map===null||k===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===Or){if(I.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Pn(s.x,s.y,{format:ws,type:jn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),b.map.texture.name=I.name+".shadowMap",b.map.depthTexture=new Yi(s.x,s.y,pi),b.map.depthTexture.name=I.name+".shadowMapDepth",b.map.depthTexture.format=$i,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=fn,b.map.depthTexture.magFilter=fn}else I.isPointLight?(b.map=new io(s.x),b.map.depthTexture=new Ea(s.x,fi)):(b.map=new Pn(s.x,s.y),b.map.depthTexture=new Yi(s.x,s.y,fi)),b.map.depthTexture.name=I.name+".shadowMap",b.map.depthTexture.format=$i,this.type===zs?(b.map.depthTexture.compareFunction=L?fu:du,b.map.depthTexture.minFilter=Cn,b.map.depthTexture.magFilter=Cn):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=fn,b.map.depthTexture.magFilter=fn);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let O=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();I.isPointLight!==!0&&b.updateMatrices(I,E);let H=b.camera.layers.mask&4294967294?b.camera.layers:E.layers;for(let B=0;B<O;B++){let $=b.getCamera(B);if(I.isPointLight){let U=b.camera,X=b.matrix,Z=I.distance||U.far;Z!==U.far&&(U.far=Z,U.updateProjectionMatrix()),eo.setFromMatrixPosition(I.matrixWorld),U.position.copy(eo),Lu.copy(U.position),Lu.add(L1[B]),U.up.copy(D1[B]),U.lookAt(Lu),U.updateMatrixWorld(),X.makeTranslation(-eo.x,-eo.y,-eo.z),Ep.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Ep,U.coordinateSystem,U.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)n.setRenderTarget(b.map,B),n.clear();else{B===0&&(n.setRenderTarget(b.map),n.clear());let U=b.getViewport(B);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),z.viewport(a)}i=b.getFrustum(B),y(_,E,$,I,H,this.type)}b.isPointLightShadow!==!0&&this.type===Or&&v(b,E),b.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,R,N)};function v(M,_){let E=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:ws,type:jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,E,f,x,null)}function T(M,_,E,F){let R=null,N=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=R.uuid,k=_.uuid,w=c[z];w===void 0&&(w={},c[z]=w);let P=w[k];P===void 0&&(P=R.clone(),w[k]=P,_.addEventListener("dispose",S)),R=P}if(R.visible=_.visible,R.wireframe=_.wireframe,F===Or?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=E}return R}function y(M,_,E,F,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Or)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let w=t.update(M),P=M.material;if(Array.isArray(P)){let I=w.groups;for(let b=0,A=I.length;b<A;b++){let L=I[b],O=P[L.materialIndex];if(O&&O.visible){let H=T(M,O,F,N);M.onBeforeShadow(n,M,_,E,w,H,L),n.renderBufferDirect(E,null,w,H,M,L),M.onAfterShadow(n,M,_,E,w,H,L)}}}else if(P.visible){let I=T(M,P,F,N);M.onBeforeShadow(n,M,_,E,w,I,null),n.renderBufferDirect(E,null,w,I,M,null),M.onAfterShadow(n,M,_,E,w,I,null)}}let k=M.children;for(let w=0,P=k.length;w<P;w++)y(k[w],_,E,F,R,N)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let F=c[E],R=M.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function k1(n,t){function e(){let J=!1,Mt=new Ge,xt=null,W=new Ge(0,0,0,0);return{setMask:function(Q){xt!==Q&&!J&&(n.colorMask(Q,Q,Q,Q),xt=Q)},setLocked:function(Q){J=Q},setClear:function(Q,ht,ft,Ct,mt){mt===!0&&(Q*=Ct,ht*=Ct,ft*=Ct),Mt.set(Q,ht,ft,Ct),W.equals(Mt)===!1&&(n.clearColor(Q,ht,ft,Ct),W.copy(Mt))},reset:function(){J=!1,xt=null,W.set(-1,0,0,0)}}}function i(){let J=!1,Mt=!1,xt=null,W=null,Q=null;return{setReversed:function(ht){if(Mt!==ht){let ft=t.get("EXT_clip_control");ht?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),Mt=ht;let Ct=Q;Q=null,this.setClear(Ct)}},getReversed:function(){return Mt},setTest:function(ht){ht?rt(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(ht){xt!==ht&&!J&&(n.depthMask(ht),xt=ht)},setFunc:function(ht){if(Mt&&(ht=jf[ht]),W!==ht){switch(ht){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=ht}},setLocked:function(ht){J=ht},setClear:function(ht){Q!==ht&&(Q=ht,Mt&&(ht=1-ht),n.clearDepth(ht))},reset:function(){J=!1,xt=null,W=null,Q=null,Mt=!1}}}function s(){let J=!1,Mt=null,xt=null,W=null,Q=null,ht=null,ft=null,Ct=null,mt=null;return{setTest:function(Ft){J||(Ft?rt(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ft){Mt!==Ft&&!J&&(n.stencilMask(Ft),Mt=Ft)},setFunc:function(Ft,Bt,wt){(xt!==Ft||W!==Bt||Q!==wt)&&(n.stencilFunc(Ft,Bt,wt),xt=Ft,W=Bt,Q=wt)},setOp:function(Ft,Bt,wt){(ht!==Ft||ft!==Bt||Ct!==wt)&&(n.stencilOp(Ft,Bt,wt),ht=Ft,ft=Bt,Ct=wt)},setLocked:function(Ft){J=Ft},setClear:function(Ft){mt!==Ft&&(n.clearStencil(Ft),mt=Ft)},reset:function(){J=!1,Mt=null,xt=null,W=null,Q=null,ht=null,ft=null,Ct=null,mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,y=null,S=null,M=null,_=null,E=new re(0,0,0),F=0,R=!1,N=null,z=null,k=null,w=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,A=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(L)[1]),b=A>=1):L.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),b=A>=2);let O=null,H={},B=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),U=new Ge().fromArray(B),X=new Ge().fromArray($);function Z(J,Mt,xt,W){let Q=new Uint8Array(4),ht=n.createTexture();n.bindTexture(J,ht),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<xt;ft++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(Mt+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return ht}let it={};it[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(yr),Et(!1),bt(qh),rt(n.CULL_FACE),ot(Hs);function rt(J){h[J]!==!0&&(n.enable(J),h[J]=!0)}function nt(J){h[J]!==!1&&(n.disable(J),h[J]=!1)}function at(J,Mt){return d[J]!==Mt?(n.bindFramebuffer(J,Mt),d[J]=Mt,J===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Mt),J===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function yt(J,Mt){let xt=p,W=!1;if(J){xt=f.get(Mt),xt===void 0&&(xt=[],f.set(Mt,xt));let Q=J.textures;if(xt.length!==Q.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,ft=Q.length;ht<ft;ht++)xt[ht]=n.COLOR_ATTACHMENT0+ht;xt.length=Q.length,W=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,W=!0);W&&n.drawBuffers(xt)}function gt(J){return x!==J?(n.useProgram(J),x=J,!0):!1}let lt={[Gs]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[yf]:n.FUNC_REVERSE_SUBTRACT};lt[bf]=n.MIN,lt[Mf]=n.MAX;let Y={[Sf]:n.ZERO,[wf]:n.ONE,[Ef]:n.SRC_COLOR,[Zh]:n.SRC_ALPHA,[If]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[Af]:n.DST_ALPHA,[Tf]:n.ONE_MINUS_SRC_COLOR,[jh]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Rf]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Df]:n.ONE_MINUS_CONSTANT_COLOR,[Nf]:n.CONSTANT_ALPHA,[kf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(J,Mt,xt,W,Q,ht,ft,Ct,mt,Ft){if(J===Hs){g===!0&&(nt(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),J!==_f){if(J!==m||Ft!==R){if((v!==Gs||S!==Gs)&&(n.blendEquation(n.FUNC_ADD),v=Gs,S=Gs),Ft)switch(J){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",J);break}else switch(J){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",J);break}T=null,y=null,M=null,_=null,E.set(0,0,0),F=0,m=J,R=Ft}return}Q=Q||Mt,ht=ht||xt,ft=ft||W,(Mt!==v||Q!==S)&&(n.blendEquationSeparate(lt[Mt],lt[Q]),v=Mt,S=Q),(xt!==T||W!==y||ht!==M||ft!==_)&&(n.blendFuncSeparate(Y[xt],Y[W],Y[ht],Y[ft]),T=xt,y=W,M=ht,_=ft),(Ct.equals(E)===!1||mt!==F)&&(n.blendColor(Ct.r,Ct.g,Ct.b,mt),E.copy(Ct),F=mt),m=J,R=!1}function st(J,Mt){J.side===In?nt(n.CULL_FACE):rt(n.CULL_FACE);let xt=J.side===vn;Mt&&(xt=!xt),Et(xt),J.blending===Ss&&J.transparent===!1?ot(Hs):ot(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let W=J.stencilWrite;o.setTest(W),W&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Dt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(J){N!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),N=J)}function bt(J){J!==mf?(rt(n.CULL_FACE),J!==z&&(J===qh?n.cullFace(n.BACK):J===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),z=J}function Ut(J){J!==k&&(b&&n.lineWidth(J),k=J)}function Dt(J,Mt,xt){J?(rt(n.POLYGON_OFFSET_FILL),(w!==Mt||P!==xt)&&(w=Mt,P=xt,a.getReversed()&&(Mt=-Mt,xt=-xt),n.polygonOffset(Mt,xt))):nt(n.POLYGON_OFFSET_FILL)}function Vt(J){J?rt(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Ht(J){J===void 0&&(J=n.TEXTURE0+I-1),O!==J&&(n.activeTexture(J),O=J)}function se(J,Mt,xt){xt===void 0&&(O===null?xt=n.TEXTURE0+I-1:xt=O);let W=H[xt];W===void 0&&(W={type:void 0,texture:void 0},H[xt]=W),(W.type!==J||W.texture!==Mt)&&(O!==xt&&(n.activeTexture(xt),O=xt),n.bindTexture(J,Mt||it[J]),W.type=J,W.texture=Mt)}function tt(){let J=H[O];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(J){ue("WebGLState:",J)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(J){ue("WebGLState:",J)}}function he(){try{n.texSubImage2D(...arguments)}catch(J){ue("WebGLState:",J)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(J){ue("WebGLState:",J)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(J){ue("WebGLState:",J)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(J){ue("WebGLState:",J)}}function te(){try{n.texStorage2D(...arguments)}catch(J){ue("WebGLState:",J)}}function G(){try{n.texStorage3D(...arguments)}catch(J){ue("WebGLState:",J)}}function C(){try{n.texImage2D(...arguments)}catch(J){ue("WebGLState:",J)}}function ct(){try{n.texImage3D(...arguments)}catch(J){ue("WebGLState:",J)}}function Pt(J){return u[J]!==void 0?u[J]:n.getParameter(J)}function St(J,Mt){u[J]!==Mt&&(n.pixelStorei(J,Mt),u[J]=Mt)}function Nt(J){U.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),U.copy(J))}function kt(J){X.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),X.copy(J))}function _t(J,Mt){let xt=c.get(Mt);xt===void 0&&(xt=new WeakMap,c.set(Mt,xt));let W=xt.get(J);W===void 0&&(W=n.getUniformBlockIndex(Mt,J.name),n.uniformBlockBinding(Mt,W,W),xt.set(J,W))}function vt(J,Mt,xt){let Q=c.get(Mt).get(J);l[Q]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Q,xt),l[Q]=xt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,H={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,y=null,S=null,M=null,_=null,E=new re(0,0,0),F=0,R=!1,N=null,z=null,k=null,w=null,P=null,U.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:nt,bindFramebuffer:at,drawBuffers:yt,useProgram:gt,setBlending:ot,setMaterial:st,setFlipSided:Et,setCullFace:bt,setLineWidth:Ut,setPolygonOffset:Dt,setScissorTest:Vt,activeTexture:Ht,bindTexture:se,unbindTexture:tt,compressedTexImage2D:ye,compressedTexImage3D:ee,texImage2D:C,texImage3D:ct,pixelStorei:St,getParameter:Pt,updateUBOMapping:_t,uniformBlockBinding:vt,texStorage2D:te,texStorage3D:G,texSubImage2D:he,texSubImage3D:Rt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Zt,scissor:Nt,viewport:kt,reset:Lt}}function F1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(G=>p.delete(G)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,C){return g?new OffscreenCanvas(G,C):Mr("canvas")}function v(G,C,ct){let Pt=1,St=te(G);if((St.width>ct||St.height>ct)&&(Pt=ct/Math.max(St.width,St.height)),Pt<1)if(typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&G instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&G instanceof ImageBitmap||typeof VideoFrame!="undefined"&&G instanceof VideoFrame){let Nt=Math.floor(Pt*St.width),kt=Math.floor(Pt*St.height);d===void 0&&(d=m(Nt,kt));let _t=C?m(Nt,kt):d;return _t.width=Nt,_t.height=kt,_t.getContext("2d").drawImage(G,0,0,Nt,kt),oe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Nt+"x"+kt+")."),_t}else return"data"in G&&oe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),G;return G}function T(G){return G.generateMipmaps}function y(G){n.generateMipmap(G)}function S(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,C,ct,Pt,St,Nt=!1){if(G!==null){if(n[G]!==void 0)return n[G];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let kt;Pt&&(kt=t.get("EXT_texture_norm16"),kt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===n.RED&&(ct===n.FLOAT&&(_t=n.R32F),ct===n.HALF_FLOAT&&(_t=n.R16F),ct===n.UNSIGNED_BYTE&&(_t=n.R8),ct===n.UNSIGNED_SHORT&&kt&&(_t=kt.R16_EXT),ct===n.SHORT&&kt&&(_t=kt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(ct===n.UNSIGNED_BYTE&&(_t=n.R8UI),ct===n.UNSIGNED_SHORT&&(_t=n.R16UI),ct===n.UNSIGNED_INT&&(_t=n.R32UI),ct===n.BYTE&&(_t=n.R8I),ct===n.SHORT&&(_t=n.R16I),ct===n.INT&&(_t=n.R32I)),C===n.RG&&(ct===n.FLOAT&&(_t=n.RG32F),ct===n.HALF_FLOAT&&(_t=n.RG16F),ct===n.UNSIGNED_BYTE&&(_t=n.RG8),ct===n.UNSIGNED_SHORT&&kt&&(_t=kt.RG16_EXT),ct===n.SHORT&&kt&&(_t=kt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(ct===n.UNSIGNED_BYTE&&(_t=n.RG8UI),ct===n.UNSIGNED_SHORT&&(_t=n.RG16UI),ct===n.UNSIGNED_INT&&(_t=n.RG32UI),ct===n.BYTE&&(_t=n.RG8I),ct===n.SHORT&&(_t=n.RG16I),ct===n.INT&&(_t=n.RG32I)),C===n.RGB_INTEGER&&(ct===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),ct===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),ct===n.UNSIGNED_INT&&(_t=n.RGB32UI),ct===n.BYTE&&(_t=n.RGB8I),ct===n.SHORT&&(_t=n.RGB16I),ct===n.INT&&(_t=n.RGB32I)),C===n.RGBA_INTEGER&&(ct===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),ct===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),ct===n.UNSIGNED_INT&&(_t=n.RGBA32UI),ct===n.BYTE&&(_t=n.RGBA8I),ct===n.SHORT&&(_t=n.RGBA16I),ct===n.INT&&(_t=n.RGBA32I)),C===n.RGB&&(ct===n.UNSIGNED_SHORT&&kt&&(_t=kt.RGB16_EXT),ct===n.SHORT&&kt&&(_t=kt.RGB16_SNORM_EXT),ct===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),ct===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),C===n.RGBA){let vt=Nt?_a:Ee.getTransfer(St);ct===n.FLOAT&&(_t=n.RGBA32F),ct===n.HALF_FLOAT&&(_t=n.RGBA16F),ct===n.UNSIGNED_BYTE&&(_t=vt===Fe?n.SRGB8_ALPHA8:n.RGBA8),ct===n.UNSIGNED_SHORT&&kt&&(_t=kt.RGBA16_EXT),ct===n.SHORT&&kt&&(_t=kt.RGBA16_SNORM_EXT),ct===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),ct===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function _(G,C){let ct;return G?C===null||C===fi||C===Ws?ct=n.DEPTH24_STENCIL8:C===pi?ct=n.DEPTH32F_STENCIL8:C===Hr&&(ct=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fi||C===Ws?ct=n.DEPTH_COMPONENT24:C===pi?ct=n.DEPTH_COMPONENT32F:C===Hr&&(ct=n.DEPTH_COMPONENT16),ct}function E(G,C){return T(G)===!0||G.isFramebufferTexture&&G.minFilter!==fn&&G.minFilter!==Cn?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function F(G){let C=new WeakRef(G);i.get(G).__ref=C,p.add(C),x.register(G,C,C)}function R(G){let C=i.get(G).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function N(G){k(G.target)}function z(G){w(G.target)}function k(G){G.removeEventListener("dispose",N),R(G),I(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function w(G){G.removeEventListener("dispose",z),R(G),A(G)}function P(){for(let G of p){let C=G.deref();C!==void 0&&(C.isRenderTarget===!0?w(C):k(C))}p.clear(),u.clear()}function I(G){let C=i.get(G);if(C.__webglInit===void 0)return;let ct=G.source,Pt=f.get(ct);if(Pt){let St=Pt[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&b(G),Object.keys(Pt).length===0&&f.delete(ct)}i.remove(G)}function b(G){let C=i.get(G);n.deleteTexture(C.__webglTexture);let ct=G.source,Pt=f.get(ct);delete Pt[C.__cacheKey],a.memory.textures--}function A(G){let C=i.get(G);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ct=G.depthTexture;if(ct&&ct.renderTarget===G&&k(ct),G.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(C.__webglFramebuffer[St]))for(let Nt=0;Nt<C.__webglFramebuffer[St].length;Nt++)n.deleteFramebuffer(C.__webglFramebuffer[St][Nt]);else n.deleteFramebuffer(C.__webglFramebuffer[St]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[St])}else{if(Array.isArray(C.__webglFramebuffer))for(let St=0;St<C.__webglFramebuffer.length;St++)n.deleteFramebuffer(C.__webglFramebuffer[St]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let St=0;St<C.__webglColorRenderbuffer.length;St++)C.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[St]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Pt=G.textures;for(let St=0,Nt=Pt.length;St<Nt;St++){let kt=i.get(Pt[St]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),a.memory.textures--),i.remove(Pt[St])}i.remove(G)}let L=0;function O(){L=0}function H(){return L}function B(G){L=G}function $(){let G=L;return G>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,G}function U(G){let C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.mipmapsAutoUpdate),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function X(G,C){let ct=i.get(G);if(G.isVideoTexture&&xe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ct.__version!==G.version){let Pt=G.image;if(Pt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{st(ct,G,C);return}}else G.isExternalTexture&&(ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture,n.TEXTURE0+C)}function Z(G,C){let ct=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ct.__version!==G.version){st(ct,G,C);return}else G.isExternalTexture&&(ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ct.__webglTexture,n.TEXTURE0+C)}function it(G,C){let ct=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ct.__version!==G.version){st(ct,G,C);return}e.bindTexture(n.TEXTURE_3D,ct.__webglTexture,n.TEXTURE0+C)}function rt(G,C){let ct=i.get(G);if(G.version>0&&ct.__version!==G.version){Et(ct,G,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture,n.TEXTURE0+C)}let nt={[Wi]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},at={[fn]:n.NEAREST,[Bf]:n.NEAREST_MIPMAP_NEAREST,[Ya]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},yt={[Gf]:n.NEVER,[pu]:n.ALWAYS,[Vf]:n.LESS,[du]:n.LEQUAL,[Wf]:n.EQUAL,[fu]:n.GEQUAL,[$f]:n.GREATER,[qf]:n.NOTEQUAL};function gt(G,C){if(C.type===pi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Cn||C.magFilter===Wl||C.magFilter===Ya||C.magFilter===Ji||C.minFilter===Cn||C.minFilter===Wl||C.minFilter===Ya||C.minFilter===Ji)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,nt[C.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,nt[C.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,nt[C.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,at[C.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,at[C.minFilter]),C.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,yt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==Ya&&C.minFilter!==Ji||C.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function lt(G,C){let ct=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",N),F(C));let Pt=C.source,St=f.get(Pt);St===void 0&&(St={},f.set(Pt,St));let Nt=U(C);if(Nt!==G.__cacheKey){St[Nt]===void 0&&(St[Nt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ct=!0),St[Nt].usedTimes++;let kt=St[G.__cacheKey];kt!==void 0&&(St[G.__cacheKey].usedTimes--,kt.usedTimes===0&&b(C)),G.__cacheKey=Nt,G.__webglTexture=St[Nt].texture}return ct}function Y(G,C,ct){return Math.floor(Math.floor(G/ct)/C)}function ot(G,C,ct,Pt){let Nt=G.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,ct,Pt,C.data);else{Nt.sort((J,Mt)=>J.start-Mt.start);let kt=0;for(let J=1;J<Nt.length;J++){let Mt=Nt[kt],xt=Nt[J],W=Mt.start+Mt.count,Q=Y(xt.start,C.width,4),ht=Y(Mt.start,C.width,4);xt.start<=W+1&&Q===ht&&Y(xt.start+xt.count-1,C.width,4)===Q?Mt.count=Math.max(Mt.count,xt.start+xt.count-Mt.start):(++kt,Nt[kt]=xt)}Nt.length=kt+1;let _t=e.getParameter(n.UNPACK_ROW_LENGTH),vt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let J=0,Mt=Nt.length;J<Mt;J++){let xt=Nt[J],W=Math.floor(xt.start/4),Q=Math.ceil(xt.count/4),ht=W%C.width,ft=Math.floor(W/C.width),Ct=Q,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ht,ft,Ct,mt,ct,Pt,C.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function st(G,C,ct){let Pt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Pt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Pt=n.TEXTURE_3D);let St=lt(G,C),Nt=C.source;e.bindTexture(Pt,G.__webglTexture,n.TEXTURE0+ct);let kt=i.get(Nt);if(Nt.version!==kt.__version||St===!0){if(e.activeTexture(n.TEXTURE0+ct),(typeof ImageBitmap!="undefined"&&C.image instanceof ImageBitmap)===!1){let mt=Ee.getPrimaries(Ee.workingColorSpace),Ft=C.colorSpace===gi?null:Ee.getPrimaries(C.colorSpace),Bt=C.colorSpace===gi||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let vt=v(C.image,!1,s.maxTextureSize);vt=Zt(C,vt);let Lt=r.convert(C.format,C.colorSpace),J=r.convert(C.type),Mt=M(C.internalFormat,Lt,J,C.normalized,C.colorSpace,C.isVideoTexture);gt(Pt,C);let xt,W=C.mipmaps,Q=C.isVideoTexture!==!0,ht=kt.__version===void 0||St===!0,ft=Nt.dataReady,Ct=E(C,vt);if(C.isDepthTexture)Mt=_(C.format===Ki,C.type),ht&&(Q?e.texStorage2D(n.TEXTURE_2D,1,Mt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Mt,vt.width,vt.height,0,Lt,J,null));else if(C.isDataTexture)if(W.length>0){Q&&ht&&e.texStorage2D(n.TEXTURE_2D,Ct,Mt,W[0].width,W[0].height);for(let mt=0,Ft=W.length;mt<Ft;mt++)xt=W[mt],Q?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Lt,J,xt.data):e.texImage2D(n.TEXTURE_2D,mt,Mt,xt.width,xt.height,0,Lt,J,xt.data);C.generateMipmaps=!1}else Q?(ht&&e.texStorage2D(n.TEXTURE_2D,Ct,Mt,vt.width,vt.height),ft&&ot(C,vt,Lt,J)):e.texImage2D(n.TEXTURE_2D,0,Mt,vt.width,vt.height,0,Lt,J,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Q&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Mt,W[0].width,W[0].height,vt.depth);for(let mt=0,Ft=W.length;mt<Ft;mt++)if(xt=W[mt],C.format!==mi)if(Lt!==null)if(Q){if(ft)if(C.layerUpdates.size>0){let Bt=Eu(xt.width,xt.height,C.format,C.type);for(let wt of C.layerUpdates){let Wt=xt.data.subarray(wt*Bt/xt.data.BYTES_PER_ELEMENT,(wt+1)*Bt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,wt,xt.width,xt.height,1,Lt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,vt.depth,Lt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Mt,xt.width,xt.height,vt.depth,0,xt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,vt.depth,Lt,J,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Mt,xt.width,xt.height,vt.depth,0,Lt,J,xt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Q&&ht&&e.texStorage2D(n.TEXTURE_2D,Ct,Mt,W[0].width,W[0].height);for(let mt=0,Ft=W.length;mt<Ft;mt++)xt=W[mt],C.format!==mi?Lt!==null?Q?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Lt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Mt,xt.width,xt.height,0,xt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Lt,J,xt.data):e.texImage2D(n.TEXTURE_2D,mt,Mt,xt.width,xt.height,0,Lt,J,xt.data)}else if(C.isDataArrayTexture)if(Q){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Mt,vt.width,vt.height,vt.depth),ft)if(C.layerUpdates.size>0){let mt=Eu(vt.width,vt.height,C.format,C.type);for(let Ft of C.layerUpdates){let Bt=vt.data.subarray(Ft*mt/vt.data.BYTES_PER_ELEMENT,(Ft+1)*mt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,vt.width,vt.height,1,Lt,J,Bt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Lt,J,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,vt.width,vt.height,vt.depth,0,Lt,J,vt.data);else if(C.isData3DTexture)Q?(ht&&e.texStorage3D(n.TEXTURE_3D,Ct,Mt,vt.width,vt.height,vt.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Lt,J,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,vt.width,vt.height,vt.depth,0,Lt,J,vt.data);else if(C.isFramebufferTexture){if(ht)if(Q)e.texStorage2D(n.TEXTURE_2D,Ct,Mt,vt.width,vt.height);else{let mt=vt.width,Ft=vt.height;for(let Bt=0;Bt<Ct;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Mt,mt,Ft,0,Lt,J,null),mt>>=1,Ft>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),vt.parentNode!==mt){mt.appendChild(vt),u.add(C),mt.onpaint=Ft=>{let Bt=Ft.changedElements;for(let wt of u)Bt.includes(wt.image)&&(wt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,vt);else{let Bt=n.RGBA,wt=n.RGBA,Wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Bt,wt,Wt,vt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Q&&ht){let mt=te(W[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Mt,mt.width,mt.height)}for(let mt=0,Ft=W.length;mt<Ft;mt++)xt=W[mt],Q?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Lt,J,xt):e.texImage2D(n.TEXTURE_2D,mt,Mt,Lt,J,xt);C.generateMipmaps=!1}else if(Q){if(ht){let mt=te(vt);e.texStorage2D(n.TEXTURE_2D,Ct,Mt,mt.width,mt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,J,vt)}else e.texImage2D(n.TEXTURE_2D,0,Mt,Lt,J,vt);T(C)&&C.mipmapsAutoUpdate===!0&&y(Pt),kt.__version=Nt.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function Et(G,C,ct){if(C.image.length!==6)return;let Pt=lt(G,C),St=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ct);let Nt=i.get(St);if(St.version!==Nt.__version||Pt===!0){e.activeTexture(n.TEXTURE0+ct);let kt=Ee.getPrimaries(Ee.workingColorSpace),_t=C.colorSpace===gi?null:Ee.getPrimaries(C.colorSpace),vt=C.colorSpace===gi||kt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,J=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let wt=0;wt<6;wt++)!Lt&&!J?Mt[wt]=v(C.image[wt],!0,s.maxCubemapSize):Mt[wt]=J?C.image[wt].image:C.image[wt],Mt[wt]=Zt(C,Mt[wt]);let xt=Mt[0],W=r.convert(C.format,C.colorSpace),Q=r.convert(C.type),ht=M(C.internalFormat,W,Q,C.normalized,C.colorSpace),ft=C.isVideoTexture!==!0,Ct=Nt.__version===void 0||Pt===!0,mt=St.dataReady,Ft=E(C,xt);gt(n.TEXTURE_CUBE_MAP,C);let Bt;if(C.isDepthTexture){if(ht=_(C.format===Ki,C.type),Ct)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,xt.width,xt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ht,xt.width,xt.height,0,W,Q,null)}else if(Lt){ft&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ht,xt.width,xt.height);for(let wt=0;wt<6;wt++){Bt=Mt[wt].mipmaps;for(let Wt=0;Wt<Bt.length;Wt++){let ie=Bt[Wt];C.format!==mi?W!==null?ft?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,0,0,ie.width,ie.height,W,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,ht,ie.width,ie.height,0,ie.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,0,0,ie.width,ie.height,W,Q,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,ht,ie.width,ie.height,0,W,Q,ie.data)}}}else{if(Bt=C.mipmaps,ft&&Ct){Bt.length>0&&Ft++;let wt=te(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ht,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(J){ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Mt[wt].width,Mt[wt].height,W,Q,Mt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ht,Mt[wt].width,Mt[wt].height,0,W,Q,Mt[wt].data);for(let Wt=0;Wt<Bt.length;Wt++){let _e=Bt[Wt].image[wt].image;ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,0,0,_e.width,_e.height,W,Q,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,ht,_e.width,_e.height,0,W,Q,_e.data)}}else{ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,W,Q,Mt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ht,W,Q,Mt[wt]);for(let Wt=0;Wt<Bt.length;Wt++){let ie=Bt[Wt];ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,0,0,W,Q,ie.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,ht,W,Q,ie.image[wt])}}}T(C)&&C.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Nt.__version=St.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function bt(G,C,ct,Pt,St,Nt){let kt=r.convert(ct.format,ct.colorSpace),_t=r.convert(ct.type),vt=M(ct.internalFormat,kt,_t,ct.normalized,ct.colorSpace),Lt=i.get(C),J=i.get(ct);if(J.__renderTarget=C,!Lt.__hasExternalTextures){let Mt=Math.max(1,C.width>>Nt),xt=Math.max(1,C.height>>Nt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,Nt,vt,Mt,xt,C.depth,0,kt,_t,null):e.texImage2D(St,Nt,vt,Mt,xt,0,kt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Rt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,St,J.__webglTexture,0,he(C)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Pt,St,J.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(G,C,ct){if(n.bindRenderbuffer(n.RENDERBUFFER,G),C.depthBuffer){let Pt=C.depthTexture,St=Pt&&Pt.isDepthTexture?Pt.type:null,Nt=_(C.stencilBuffer,St),kt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(C),Nt,C.width,C.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(C),Nt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,G)}else{let Pt=C.textures;for(let St=0;St<Pt.length;St++){let Nt=Pt[St],kt=r.convert(Nt.format,Nt.colorSpace),_t=r.convert(Nt.type),vt=M(Nt.internalFormat,kt,_t,Nt.normalized,Nt.colorSpace);Rt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(C),vt,C.width,C.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(C),vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,vt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(G,C,ct){let Pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=i.get(C.depthTexture);St.__renderTarget=C;let Nt=Pt?C.depthTexture.image[0]:C.depthTexture.image;(!St.__webglTexture||Nt.width!==C.width||Nt.height!==C.height)&&(Nt.width=C.width,Nt.height=C.height,C.depthTexture.needsUpdate=!0),Pt?rt(C.depthTexture,0):X(C.depthTexture,0);let kt=St.__webglTexture,_t=he(C),vt=Pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ct:n.TEXTURE_2D,Lt=C.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===$i)Rt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,vt,kt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,vt,kt,0);else if(C.depthTexture.format===Ki)Rt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,vt,kt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,vt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(G){let C=i.get(G),ct=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){let Pt=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Pt){let St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Pt.removeEventListener("dispose",St)};Pt.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=Pt}if(G.depthTexture&&!C.__autoAllocateDepthBuffer)if(ct)for(let Pt=0;Pt<6;Pt++)Dt(C.__webglFramebuffer[Pt],G,Pt);else G.texture.mipmaps.length>0?Dt(C.__webglFramebuffer[0],G,0):Dt(C.__webglFramebuffer,G,0);else if(ct){C.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Pt]),C.__webglDepthbuffer[Pt]===void 0)C.__webglDepthbuffer[Pt]=n.createRenderbuffer(),Ut(C.__webglDepthbuffer[Pt],G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=C.__webglDepthbuffer[Pt];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Nt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ut(C.__webglDepthbuffer,G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(G,C,ct){let Pt=i.get(G);C!==void 0&&bt(Pt.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ct!==void 0&&Vt(G)}function se(G){let C=G.texture,ct=i.get(G),Pt=i.get(C);G.addEventListener("dispose",z),F(G);let St=G.textures,Nt=G.isWebGLCubeRenderTarget===!0,kt=St.length>1;if(kt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture()),Pt.__version=C.version,a.memory.textures++),Nt){ct.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0){ct.__webglFramebuffer[_t]=[];for(let vt=0;vt<C.mipmaps.length;vt++)ct.__webglFramebuffer[_t][vt]=n.createFramebuffer()}else ct.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(C.mipmaps.length>0){ct.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)ct.__webglFramebuffer[_t]=n.createFramebuffer()}else ct.__webglFramebuffer=n.createFramebuffer();if(kt)for(let _t=0,vt=St.length;_t<vt;_t++){let Lt=i.get(St[_t]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(G.samples>0&&Rt(G)===!1){ct.__webglMultisampledFramebuffer=n.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let _t=0;_t<St.length;_t++){let vt=St[_t];ct.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ct.__webglColorRenderbuffer[_t]);let Lt=r.convert(vt.format,vt.colorSpace),J=r.convert(vt.type),Mt=M(vt.internalFormat,Lt,J,vt.normalized,vt.colorSpace,G.isXRRenderTarget===!0),xt=he(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,Mt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,ct.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ct.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(ct.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,Pt.__webglTexture),gt(n.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)bt(ct.__webglFramebuffer[_t][vt],G,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,vt);else bt(ct.__webglFramebuffer[_t],G,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);T(C)?y(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let _t=0,vt=St.length;_t<vt;_t++){let Lt=St[_t],J=i.get(Lt),Mt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Mt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,J.__webglTexture),gt(Mt,Lt),bt(ct.__webglFramebuffer,G,Lt,n.COLOR_ATTACHMENT0+_t,Mt,0),T(Lt)&&y(Mt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(_t=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Pt.__webglTexture),gt(_t,C),C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)bt(ct.__webglFramebuffer[vt],G,C,n.COLOR_ATTACHMENT0,_t,vt);else bt(ct.__webglFramebuffer,G,C,n.COLOR_ATTACHMENT0,_t,0);T(C)?y(_t):C.mipmaps.length>0&&n.texParameteri(_t,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Vt(G)}function tt(G){let C=G.textures;for(let ct=0,Pt=C.length;ct<Pt;ct++){let St=C[ct];if(T(St)&&St.mipmapsAutoUpdate===!0){let Nt=S(G),kt=i.get(St).__webglTexture;e.bindTexture(Nt,kt),y(Nt),e.unbindTexture()}}}let ye=[];function ee(G){if(G.samples>0){if(Rt(G)===!1){let C=G.textures,ct=G.width,Pt=G.height,St=n.COLOR_BUFFER_BIT,Nt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(G),_t=C.length>1;if(_t)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let J=i.get(C[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,ct,Pt,0,0,ct,Pt,St,n.NEAREST),l===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+Lt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&ye.push(Nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let J=i.get(C[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,J,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let C=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function he(G){return Math.min(s.maxSamples,G.samples)}function Rt(G){let C=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(G){let C=a.render.frame;h.get(G)!==C&&(h.set(G,C),G.update())}function Zt(G,C){let ct=G.colorSpace,Pt=G.format,St=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ct!==xa&&ct!==gi&&(Ee.getTransfer(ct)===Fe?(Pt!==mi||St!==On)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",ct)),C}function te(G){return typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame!="undefined"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=O,this.getTextureUnits=H,this.setTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=it,this.setTextureCube=rt,this.rebindTextures=Ht,this.setupRenderTarget=se,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Rt,this.dispose=P}function U1(n,t){function e(i,s=gi){let r,a=Ee.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ru)return n.BYTE;if(i===au)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===cu)return n.ALPHA;if(i===hu)return n.RGB;if(i===mi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===uu)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===Za||i===ja||i===Ja||i===Ka)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Kl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===nc||i===ic||i===sc||i===rc||i===Qa||i===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===nc)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sc)return r.COMPRESSED_R11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return r.COMPRESSED_RG11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wc||i===Ec||i===to||i===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:B1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new Ou,m={},v=e.getContextAttributes(),T=null,y=null,S=[],M=[],_=new Tt,E=null,F=null,R=new _n;R.viewport=new Ge;let N=new _n;N.viewport=new Ge;let z=[R,N],k=new Ol,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=S[U];return X===void 0&&(X=new Ar,S[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=S[U];return X===void 0&&(X=new Ar,S[U]=X),X.getGripSpace()},this.getHand=function(U){let X=S[U];return X===void 0&&(X=new Ar,S[U]=X),X.getHandSpace()};function I(U){let X=M.indexOf(U.inputSource);if(X===-1)return;let Z=S[X];Z!==void 0&&(Z.update(U.inputSource,U.frame,c||a),Z.dispatchEvent({type:U.type,data:U.inputSource}))}function b(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",A);for(let U=0;U<S.length;U++){let X=M[U];X!==null&&(M[U]=null,S[U].disconnect(X))}w=null,P=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,y=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),F!==null){let U=F.camera;U.fov=F.fov,U.zoom=F.zoom,U.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",b),s.addEventListener("inputsourceschange",A),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,it=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Ki:$i,it=v.stencil?Ws:fi);let nt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Pn(d.textureWidth,d.textureHeight,{format:mi,type:On,depthTexture:new Yi(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function A(U){for(let X=0;X<U.removed.length;X++){let Z=U.removed[X],it=M.indexOf(Z);it>=0&&(M[it]=null,S[it].disconnect(Z))}for(let X=0;X<U.added.length;X++){let Z=U.added[X],it=M.indexOf(Z);if(it===-1){for(let nt=0;nt<S.length;nt++)if(nt>=M.length){M.push(Z),it=nt;break}else if(M[nt]===null){M[nt]=Z,it=nt;break}if(it===-1)break}let rt=S[it];rt&&rt.connect(Z)}}function L(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let X=U.near,Z=U.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),k.near=N.near=R.near=X,k.far=N.far=R.far=Z,(w!==k.near||P!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),w=k.near,P=k.far),k.layers.mask=U.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let it=U.parent,rt=k.cameras;L(k,it);for(let nt=0;nt<rt.length;nt++)L(rt[nt],it);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&U.isPerspectiveCamera&&(F={camera:U,fov:U.fov,zoom:U.zoom}),O(U,k,it)};function O(U,X,Z){Z===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(Z.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=wr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(U){return m[U]};let H=null;function B(U,X){if(h=X.getViewerPose(c||a),p=X,h!==null){let Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;Z.length!==k.cameras.length&&(k.cameras.length=0,it=!0);for(let yt=0;yt<Z.length;yt++){let gt=Z[yt],lt=null;if(f!==null)lt=f.getViewport(gt);else{let ot=u.getViewSubImage(d,gt);lt=ot.viewport,yt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let Y=z[yt];Y===void 0&&(Y=new _n,Y.layers.enable(yt),Y.viewport=new Ge,z[yt]=Y),Y.matrix.fromArray(gt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(gt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(lt.x,lt.y,lt.width,lt.height),yt===0&&(k.matrix.copy(Y.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),it===!0&&k.cameras.push(Y)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let yt=u.getDepthInformation(Z[0]);yt&&yt.isValid&&yt.texture&&g.init(yt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let yt=0;yt<Z.length;yt++){let gt=Z[yt].camera;if(gt){let lt=m[gt];lt||(lt=new Ta,m[gt]=lt);let Y=u.getCameraImage(gt);lt.sourceTexture=Y}}}}for(let Z=0;Z<S.length;Z++){let it=M[Z],rt=S[Z];it!==null&&rt!==void 0&&rt.update(it,X,c||a)}H&&H(U,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let $=new Tp;$.setAnimationLoop(B),this.setAnimationLoop=function(U){H=U},this.dispose=function(){}}},z1=new Ie,Fp=new fe;Fp.set(-1,0,0,0,1,0,0,0,1);function H1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Mu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,y=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G1(n,t,e,i){let s={},r={};function a(v,T){let y=T.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,T){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let S=T.program;i.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=n.createBuffer(),y=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,_=y.length;M<_;M++){let E=y[M];if(Array.isArray(E))for(let F=0,R=E.length;F<R;F++)h(E[F],M,F,S);else h(E,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,y,S){if(d(v,T,y,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let F=0;F<_.length;F++){let R=_[F],N=x(R,!0);u(R,v.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function d(v,T,y,S){let M=v.value,_=T+"_"+y;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let E=S[_],F=!1;for(let R=0;R<M.length;R++)f(M[R],E,R)===!0&&(F=!0);return F}return f(M,S,_)}function f(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let S=T[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let T=v.uniforms,y=0,S=16;for(let _=0,E=T.length;_<E;_++){let F=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,N=F.length;R<N;R++){let z=F[R],k=Array.isArray(z.value)?z.value:[z.value],w=Array.isArray(T[_])||Array.isArray(z.value),P=y;for(let b=0,A=k.length;b<A;b++){let L=k[b],O=x(L,w),H=y%S,B=H%O.boundary,$=H+B;y+=B,$!==0&&S-$<O.storage&&(y+=S-$),b===0&&(P=y),y+=O.storage}let I=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new I((y-P)/Float32Array.BYTES_PER_ELEMENT),z.__offset=P}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function x(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let T=v.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function W1(){return Ii===null&&(Ii=new pl(V1,16,16,ws,jn),Ii.name="DFG_LUT",Ii.minFilter=Cn,Ii.magFilter=Cn,Ii.wrapS=Ti,Ii.wrapT=Ti,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Ic=class{constructor(t={}){let{canvas:e=Xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([jl,Zl,Yl]),m=new Set([On,fi,Hr,Ws,ql,Xl]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,_=[],E=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,k=null,w=null,P=null;this._outputColorSpace=tn;let I=0,b=0,A=null,L=-1,O=null,H=new Ge,B=new Ge,$=null,U=new re(0),X=0,Z=e.width,it=e.height,rt=1,nt=null,at=null,yt=new Ge(0,0,Z,it),gt=new Ge(0,0,Z,it),lt=!1,Y=new gs,ot=new ml,st=!1,Et=!1,bt=new Ie,Ut=new V,Dt=new Ge,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function se(){return A===null?rt:1}let tt=i;function ye(D,et){return e.getContext(D,et)}let ee,he,Rt,xe,Zt,te,G,C,ct,Pt,St,Nt,kt,_t,vt,Lt,J,Mt,xt,W,Q,ht,ft;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hl}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),tt===null){let et="webgl2";if(tt=ye(et,D),tt===null)throw ye(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(D){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ue("WebGLRenderer: "+D.message),D}function Ct(){ee=new ey(tt),ee.init(),Q=new U1(tt,ee),he=new Wv(tt,ee,t,Q),Rt=new k1(tt,ee),he.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),k=tt.createFramebuffer(),w=tt.createFramebuffer(),P=tt.createFramebuffer(),xe=new sy(tt),Zt=new b1,te=new F1(tt,ee,Rt,Zt,he,Q,xe),G=new ty(R),C=new ax(tt),ht=new Gv(tt,C),ct=new ny(tt,C,xe,ht),Pt=new ay(tt,ct,C,ht,xe),Mt=new ry(tt,he,te),vt=new $v(Zt),St=new y1(R,G,ee,he,ht,vt),Nt=new H1(R,Zt),kt=new S1,_t=new C1(ee),J=new Hv(R,G,Rt,Pt,p,l),Lt=new N1(R,Pt,he),ft=new G1(tt,xe,he,Rt),xt=new Vv(tt,ee,xe),W=new iy(tt,ee,xe),xe.programs=St.programs,R.capabilities=he,R.extensions=ee,R.properties=Zt,R.renderLists=kt,R.shadowMap=Lt,R.state=Rt,R.info=xe}x!==On&&(F=new ly(x,e.width,e.height,o,s,r));let mt=new zu(R,tt);this.xr=mt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let D=ee.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ee.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(D){D!==void 0&&(rt=D,this.setSize(Z,it,!1))},this.getSize=function(D){return D.set(Z,it)},this.setSize=function(D,et,pt=!0){if(mt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=D,it=et,e.width=Math.floor(D*rt),e.height=Math.floor(et*rt),pt===!0&&(e.style.width=D+"px",e.style.height=et+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,D,et)},this.getDrawingBufferSize=function(D){return D.set(Z*rt,it*rt).floor()},this.setDrawingBufferSize=function(D,et,pt){Z=D,it=et,rt=pt,e.width=Math.floor(D*pt),e.height=Math.floor(et*pt),this.setViewport(0,0,D,et)},this.setEffects=function(D){if(x===On){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let et=0;et<D.length;et++)if(D[et].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(yt)},this.setViewport=function(D,et,pt,ut){D.isVector4?yt.set(D.x,D.y,D.z,D.w):yt.set(D,et,pt,ut),Rt.viewport(H.copy(yt).multiplyScalar(se()).round())},this.getScissor=function(D){return D.copy(gt)},this.setScissor=function(D,et,pt,ut){D.isVector4?gt.set(D.x,D.y,D.z,D.w):gt.set(D,et,pt,ut),Rt.scissor(B.copy(gt).multiplyScalar(se()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(D){Rt.setScissorTest(lt=D)},this.setOpaqueSort=function(D){nt=D},this.setTransparentSort=function(D){at=D},this.getClearColor=function(D){return D.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(D=!0,et=!0,pt=!0){let ut=0;if(D){let dt=!1;if(A!==null){let zt=A.texture.format;dt=g.has(zt)}if(dt){let zt=A.texture.type,jt=m.has(zt),Ot=J.getClearColor(),$t=J.getClearAlpha(),Qt=Ot.r,me=Ot.g,Se=Ot.b;jt?(v[0]=Qt,v[1]=me,v[2]=Se,v[3]=$t,tt.clearBufferuiv(tt.COLOR,0,v)):(T[0]=Qt,T[1]=me,T[2]=Se,T[3]=$t,tt.clearBufferiv(tt.COLOR,0,T))}else ut|=tt.COLOR_BUFFER_BIT}et&&(ut|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ut|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&tt.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),z=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),J.dispose(),kt.dispose(),_t.dispose(),te.dispose(),Zt.dispose(),G.dispose(),Pt.dispose(),ct.dispose(),ht.dispose(),ft.dispose(),St.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Le),mt.removeEventListener("sessionend",Oe),nn.stop()};function Ft(D){D.preventDefault(),va("WebGLRenderer: Context Lost."),N=!0}function Bt(){va("WebGLRenderer: Context Restored."),N=!1;let D=xe.autoReset,et=Lt.enabled,pt=Lt.autoUpdate,ut=Lt.needsUpdate,dt=Lt.type;Ct(),xe.autoReset=D,Lt.enabled=et,Lt.autoUpdate=pt,Lt.needsUpdate=ut,Lt.type=dt}function wt(D){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Wt(D){let et=D.target;et.removeEventListener("dispose",Wt),ie(et)}function ie(D){_e(D),Zt.remove(D)}function _e(D){let et=Zt.get(D).programs;et!==void 0&&(et.forEach(function(pt){St.releaseProgram(pt)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,et,pt,ut,dt,zt){et===null&&(et=Vt);let jt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Ot=P0(D,et,pt,ut,dt);Rt.setMaterial(ut,jt);let $t=pt.index,Qt=1;if(ut.wireframe===!0){if($t=ct.getWireframeAttribute(pt),$t===void 0)return;Qt=2}let me=pt.drawRange,Se=pt.attributes.position,Jt=me.start*Qt,we=(me.start+me.count)*Qt;zt!==null&&(Jt=Math.max(Jt,zt.start*Qt),we=Math.min(we,(zt.start+zt.count)*Qt)),$t!==null?(Jt=Math.max(Jt,0),we=Math.min(we,$t.count)):Se!=null&&(Jt=Math.max(Jt,0),we=Math.min(we,Se.count));let sn=we-Jt;if(sn<0||sn===1/0)return;ht.setup(dt,ut,Ot,pt,$t);let We,He=xt;if($t!==null&&(We=C.get($t),He=W,He.setIndex(We)),dt.isMesh)ut.wireframe===!0?(Rt.setLineWidth(ut.wireframeLinewidth*se()),He.setMode(tt.LINES)):He.setMode(tt.TRIANGLES);else if(dt.isLine){let bn=ut.linewidth;bn===void 0&&(bn=1),Rt.setLineWidth(bn*se()),dt.isLineSegments?He.setMode(tt.LINES):dt.isLineLoop?He.setMode(tt.LINE_LOOP):He.setMode(tt.LINE_STRIP)}else dt.isPoints?He.setMode(tt.POINTS):dt.isSprite&&He.setMode(tt.TRIANGLES);if(dt.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))He.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let bn=dt._multiDrawStarts,Kt=dt._multiDrawCounts,An=dt._multiDrawCount,De=$t?C.get($t).bytesPerElement:1,Cs=Zt.get(ut).currentProgram.getUniforms();for(let Mn=0;Mn<An;Mn++)Cs.setValue(tt,"_gl_DrawID",Mn),He.render(bn[Mn]/De,Kt[Mn])}else if(dt.isInstancedMesh)He.renderInstances(Jt,sn,dt.count);else if(pt.isInstancedBufferGeometry){let bn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Kt=Math.min(pt.instanceCount,bn);He.renderInstances(Jt,sn,Kt)}else He.render(Jt,sn)};function ze(D,et,pt,ut){z!==null&&D.isNodeMaterial&&z.setObject(ut,D),st===!0&&vt.setState(D,pt,!1),D.transparent===!0&&D.side===In&&D.forceSinglePass===!1?(D.side=vn,D.needsUpdate=!0,ea(D,et,ut),D.side=Ci,D.needsUpdate=!0,ea(D,et,ut),D.side=In):ea(D,et,ut)}this.compile=function(D,et,pt=null){pt===null&&(pt=D),z!==null&&z.renderStart(D,et,pt),M=_t.get(pt),M.init(et),E.push(M),pt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(et.layers)&&(M.pushLight(dt),dt.castShadow&&M.pushShadow(dt))}),D!==pt&&D.traverseVisible(function(dt){dt.isLight&&dt.layers.test(et.layers)&&(M.pushLight(dt),dt.castShadow&&M.pushShadow(dt))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Et=this.localClippingEnabled,st=vt.init(this.clippingPlanes,Et),st===!0&&vt.setGlobalState(this.clippingPlanes,et),z!==null&&Lt.render(M.state.shadowsArray,pt,et);let ut=new Set;return D.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let zt=dt.material;if(zt)if(Array.isArray(zt))for(let jt=0;jt<zt.length;jt++){let Ot=zt[jt];ze(Ot,pt,et,dt),ut.add(Ot)}else ze(zt,pt,et,dt),ut.add(zt)}),M=E.pop(),z!==null&&z.renderEnd(),ut},this.compileAsync=function(D,et,pt=null){let ut=this.compile(D,et,pt);return new Promise(dt=>{function zt(){if(ut.forEach(function(jt){let $t=Zt.get(jt).currentProgram;($t===void 0||$t.isReady())&&ut.delete(jt)}),ut.size===0){dt(D);return}setTimeout(zt,10)}ee.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ye=null;function Ve(D){Ye&&Ye(D)}function Le(){nn.stop()}function Oe(){nn.start()}let nn=new Tp;nn.setAnimationLoop(Ve),typeof self!="undefined"&&nn.setContext(self),this.setAnimationLoop=function(D){Ye=D,mt.setAnimationLoop(D),D===null?nn.stop():nn.start()},mt.addEventListener("sessionstart",Le),mt.addEventListener("sessionend",Oe),this.render=function(D,et){if(et!==void 0&&et.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(D,et);let pt=mt.enabled===!0&&mt.isPresenting===!0,ut=F!==null&&(A===null||pt)&&F.begin(R,A);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(et),et=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(R,D,et,A),M=_t.get(D,E.length),M.init(et),M.state.textureUnits=te.getTextureUnits(),E.push(M),bt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?ot.setFromArrayCamera(et):Y.setFromProjectionMatrix(bt,ii,et.reversedDepth),Et=this.localClippingEnabled,st=vt.init(this.clippingPlanes,Et),S=kt.get(D,_.length),S.init(),_.push(S),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&Un(jt,et,-1/0,R.sortObjects)}Un(D,et,0,R.sortObjects),S.finish(),z!==null&&z.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(nt,at),Ht=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ht&&J.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),st===!0&&vt.beginShadows();let dt=M.state.shadowsArray;if(Lt.render(dt,D,et),st===!0&&vt.endShadows(),(ut&&F.hasRenderPass())===!1){let jt=S.opaque,Ot=S.transmissive;if(M.setupLights(),et.isArrayCamera){let $t=et.cameras;if(Ot.length>0)for(let Qt=0,me=$t.length;Qt<me;Qt++){let Se=$t[Qt];tr(jt,Ot,D,Se)}Ht&&J.render(D);for(let Qt=0,me=$t.length;Qt<me;Qt++){let Se=$t[Qt];wi(S,D,Se,Se.viewport)}}else Ot.length>0&&tr(jt,Ot,D,et),Ht&&J.render(D),wi(S,D,et)}A!==null&&b===0&&(te.updateMultisampleRenderTarget(A),te.updateRenderTargetMipmap(A)),ut&&F.end(R),D.isScene===!0&&D.onAfterRender(R,D,et),ht.resetDefaultState(),L=-1,O=null,E.pop(),E.length>0?(M=E[E.length-1],te.setTextureUnits(M.state.textureUnits),st===!0&&vt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,z!==null&&z.renderEnd()};function Un(D,et,pt,ut){if(D.visible===!1)return;if(D.layers.test(et.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(et);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){let jt=et.isArrayCamera?ot:Y;if(!D.frustumCulled||D.intersectsFrustum(jt)){ut&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(bt);let Ot=Pt.update(D),$t=D.material;$t.visible&&S.push(D,Ot,$t,pt,Dt.z,null,et)}}else if(D.isMesh||D.isLine||D.isPoints){let jt=et.isArrayCamera?ot:Y;if(!D.frustumCulled||D.intersectsFrustum(jt)){let Ot=Pt.update(D),$t=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Dt.copy(Ot.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(bt)),Array.isArray($t)){let Qt=Ot.groups;for(let me=0,Se=Qt.length;me<Se;me++){let Jt=Qt[me],we=$t[Jt.materialIndex];we&&we.visible&&S.push(D,Ot,we,pt,Dt.z,Jt,et)}}else $t.visible&&S.push(D,Ot,$t,pt,Dt.z,null,et)}}}let zt=D.children;for(let jt=0,Ot=zt.length;jt<Ot;jt++)Un(zt[jt],et,pt,ut)}function wi(D,et,pt,ut){let{opaque:dt,transmissive:zt,transparent:jt}=D;M.setupLightsView(pt),st===!0&&vt.setGlobalState(R.clippingPlanes,pt),ut&&Rt.viewport(H.copy(ut)),dt.length>0&&ei(dt,et,pt),zt.length>0&&ei(zt,et,pt),jt.length>0&&ei(jt,et,pt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function tr(D,et,pt,ut){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ut.id]===void 0){let Jt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ut.id]=new Pn(1,1,{generateMipmaps:!0,type:Jt?jn:On,minFilter:Ji,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let zt=M.state.transmissionRenderTarget[ut.id],jt=ut.viewport||H;zt.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Ot=R.getRenderTarget(),$t=R.getActiveCubeFace(),Qt=R.getActiveMipmapLevel();R.setRenderTarget(zt),R.getClearColor(U),X=R.getClearAlpha(),X<1&&R.setClearColor(16777215,.5),R.clear(),Ht&&J.render(pt);let me=R.toneMapping;R.toneMapping=Pi;let Se=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),M.setupLightsView(ut),st===!0&&vt.setGlobalState(R.clippingPlanes,ut),ei(D,pt,ut),te.updateMultisampleRenderTarget(zt),te.updateRenderTargetMipmap(zt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let we=0,sn=et.length;we<sn;we++){let We=et[we],{object:He,geometry:bn,material:Kt,group:An}=We;if(Kt.side===In&&He.layers.test(ut.layers)){let De=Kt.side;Kt.side=vn,Kt.needsUpdate=!0,Md(He,pt,ut,bn,Kt,An),Kt.side=De,Kt.needsUpdate=!0,Jt=!0}}Jt===!0&&(te.updateMultisampleRenderTarget(zt),te.updateRenderTargetMipmap(zt))}R.setRenderTarget(Ot,$t,Qt),R.setClearColor(U,X),Se!==void 0&&(ut.viewport=Se),R.toneMapping=me}function ei(D,et,pt){let ut=et.isScene===!0?et.overrideMaterial:null;for(let dt=0,zt=D.length;dt<zt;dt++){let jt=D[dt],{object:Ot,geometry:$t,group:Qt}=jt,me=jt.material;me.allowOverride===!0&&ut!==null&&(me=ut),Ot.layers.test(pt.layers)&&Md(Ot,et,pt,$t,me,Qt)}}function Md(D,et,pt,ut,dt,zt){z!==null&&dt.isNodeMaterial&&z.setObject(D,dt),D.onBeforeRender(R,et,pt,ut,dt,zt),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),dt.onBeforeRender(R,et,pt,ut,D,zt),dt.transparent===!0&&dt.side===In&&dt.forceSinglePass===!1?(dt.side=vn,dt.needsUpdate=!0,R.renderBufferDirect(pt,et,ut,dt,D,zt),dt.side=Ci,dt.needsUpdate=!0,R.renderBufferDirect(pt,et,ut,dt,D,zt),dt.side=In):R.renderBufferDirect(pt,et,ut,dt,D,zt),D.onAfterRender(R,et,pt,ut,dt,zt)}function Sd(D){let et=0;for(let pt of D)pt.texture!==null&&et++;return et}function ea(D,et,pt){et.isScene!==!0&&(et=Vt);let ut=Zt.get(D),dt=M.state.lights,zt=M.state.shadowsArray,jt=dt.state.version,Ot=St.getParameters(D,dt.state,zt,et,pt,M.state.lightProbeGridArray),$t=St.getProgramCacheKey(Ot),Qt=ut.programs;ut.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?et.environment:null,ut.fog=et.fog;let me=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ut.envMap=G.get(D.envMap||ut.environment,me),ut.envMapRotation=ut.environment!==null&&D.envMap===null?et.environmentRotation:D.envMapRotation,Qt===void 0&&(D.addEventListener("dispose",Wt),Qt=new Map,ut.programs=Qt,ut.programVariants=new Map);let Se=Qt.get($t);if(Se!==void 0){if(ut.currentProgram===Se&&ut.lightsStateVersion===jt)return Ed(D,Ot),Se}else Ot.uniforms=St.getUniforms(D),z!==null&&D.isNodeMaterial&&z.build(D,pt,Ot),D.onBeforeCompile(Ot,R),Se=St.acquireProgram(Ot,$t),Qt.set($t,Se),ut.uniforms=Ot.uniforms;let Jt=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Jt.clippingPlanes=vt.uniform),Ed(D,Ot),ut.needsLights=L0(D),ut.lightsStateVersion=jt,ut.needsLights&&(Jt.ambientLightColor.value=dt.state.ambient,Jt.lightProbe.value=dt.state.probe,Jt.sunLights.value=dt.state.sun,Jt.sunLightShadows.value=dt.state.sunShadow,Jt.directionalLights.value=dt.state.directional,Jt.directionalLightShadows.value=dt.state.directionalShadow,Jt.spotLights.value=dt.state.spot,Jt.spotLightShadows.value=dt.state.spotShadow,Jt.rectAreaLights.value=dt.state.rectArea,Jt.ltc_1.value=dt.state.rectAreaLTC1,Jt.ltc_2.value=dt.state.rectAreaLTC2,Jt.pointLights.value=dt.state.point,Jt.pointLightShadows.value=dt.state.pointShadow,Jt.hemisphereLights.value=dt.state.hemi,Jt.sunShadowMatrix.value=dt.state.sunShadowMatrix,Jt.sunShadowCascade.value=dt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=dt.state.spotLightMatrix,Jt.spotLightMap.value=dt.state.spotLightMap,Jt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ut.numLightProbeGrids=Sd(M.state.lightProbeGridArray),ut.currentProgram=Se,ut.uniformsList=null,Se}function C0(D,et,pt,ut,dt){let zt=Zt.get(D),jt=zt.currentProgram.id+","+ut+","+dt,Ot=zt.programVariants.get(jt);return Ot===void 0?(Ot=ea(D,et,pt),zt.programVariants.set(jt,Ot)):(zt.currentProgram=Ot,zt.uniformsList=null,zt.outputColorSpace=ut,zt.toneMapping=dt),Ot}function wd(D){if(D.uniformsList===null){let et=D.currentProgram.getUniforms();D.uniformsList=Gr.seqWithValue(et.seq,D.uniforms)}return D.uniformsList}function Ed(D,et){let pt=Zt.get(D);pt.outputColorSpace=et.outputColorSpace,pt.batching=et.batching,pt.batchingColor=et.batchingColor,pt.instancing=et.instancing,pt.instancingColor=et.instancingColor,pt.instancingMorph=et.instancingMorph,pt.skinning=et.skinning,pt.morphTargets=et.morphTargets,pt.morphNormals=et.morphNormals,pt.morphColors=et.morphColors,pt.morphTargetsCount=et.morphTargetsCount,pt.numClippingPlanes=et.numClippingPlanes,pt.numIntersection=et.numClipIntersection,pt.vertexAlphas=et.vertexAlphas,pt.vertexTangents=et.vertexTangents,pt.toneMapping=et.toneMapping}function P0(D,et,pt,ut,dt){et.isScene!==!0&&(et=Vt),te.resetTextureUnits();let zt=et.fog,jt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?et.environment:null,Ot=A===null?R.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ee.workingColorSpace,$t=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Qt=G.get(ut.envMap||jt,$t),me=ut.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Se=!!pt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Jt=!!pt.morphAttributes.position,we=!!pt.morphAttributes.normal,sn=!!pt.morphAttributes.color,We=Pi;ut.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(We=R.toneMapping);let He=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,bn=He!==void 0?He.length:0,Kt=Zt.get(ut),An=M.state.lights;if(st===!0&&(Et===!0||D!==O)){let Je=D===O&&ut.id===L;vt.setState(ut,D,Je)}let De=!1,Cs=!1;ut.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==An.state.version||dt.isBatchedMesh&&Kt.batching===!1||!dt.isBatchedMesh&&Kt.batching===!0||dt.isBatchedMesh&&Kt.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Kt.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Kt.instancing===!1||!dt.isInstancedMesh&&Kt.instancing===!0||dt.isSkinnedMesh&&Kt.skinning===!1||!dt.isSkinnedMesh&&Kt.skinning===!0||dt.isInstancedMesh&&Kt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Kt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Kt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Kt.instancingMorph===!1&&dt.morphTexture!==null||Kt.envMap!==Qt||ut.fog===!0&&Kt.fog!==zt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==vt.numPlanes||Kt.numIntersection!==vt.numIntersection)||Kt.vertexAlphas!==me||Kt.vertexTangents!==Se||Kt.morphTargets!==Jt||Kt.morphNormals!==we||Kt.morphColors!==sn||Kt.morphTargetsCount!==bn||Kt.numLightProbeGrids!==Sd(M.state.lightProbeGridArray)?De=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==We)&&(Cs=!0):(De=!0,Kt.__version=ut.version);let Mn=Kt.currentProgram;(De===!0||Cs===!0)&&(Mn=Cs===!0?C0(ut,et,dt,Ot,We):ea(ut,et,dt),z&&ut.isNodeMaterial&&z.onUpdateProgram(ut,Mn,Kt));let Eo=!1,cs=!1,Ps=!1,Ae=Mn.getUniforms(),gn=Kt.uniforms;if(Rt.useProgram(Mn.program)&&(Eo=!0,cs=!0,Ps=!0),ut.id!==L&&(L=ut.id,cs=!0),Eo||O!==D){Rt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ae.setValue(tt,"projectionMatrix",D.projectionMatrix),Ae.setValue(tt,"viewMatrix",D.matrixWorldInverse);let un=Ae.map.cameraPosition;un!==void 0&&un.setValue(tt,Ut.setFromMatrixPosition(D.matrixWorld)),he.logarithmicDepthBuffer&&Ae.setValue(tt,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ae.setValue(tt,"isOrthographic",D.isOrthographicCamera===!0),O!==D&&(O=D,cs=!0,Ps=!0)}if(Kt.needsLights&&(An.state.sunShadowMap.length>0&&Ae.setValue(tt,"sunShadowMap",An.state.sunShadowMap,te),An.state.directionalShadowMap.length>0&&Ae.setValue(tt,"directionalShadowMap",An.state.directionalShadowMap,te),An.state.spotShadowMap.length>0&&Ae.setValue(tt,"spotShadowMap",An.state.spotShadowMap,te),An.state.pointShadowMap.length>0&&Ae.setValue(tt,"pointShadowMap",An.state.pointShadowMap,te)),dt.isSkinnedMesh){Ae.setOptional(tt,dt,"bindMatrix"),Ae.setOptional(tt,dt,"bindMatrixInverse");let Je=dt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(tt,"boneTexture",Je.boneTexture,te))}dt.isBatchedMesh&&(Ae.setOptional(tt,dt,"batchingTexture"),Ae.setValue(tt,"batchingTexture",dt._matricesTexture,te),Ae.setOptional(tt,dt,"batchingIdTexture"),Ae.setValue(tt,"batchingIdTexture",dt._indirectTexture,te),Ae.setOptional(tt,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ae.setValue(tt,"batchingColorTexture",dt._colorsTexture,te));let ai=pt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&Mt.update(dt,pt,Mn),(cs||Kt.receiveShadow!==dt.receiveShadow)&&(Kt.receiveShadow=dt.receiveShadow,Ae.setValue(tt,"receiveShadow",dt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&et.environment!==null&&(gn.envMapIntensity.value=et.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=W1()),cs){if(Ae.setValue(tt,"toneMappingExposure",R.toneMappingExposure),Kt.needsLights&&I0(gn,Ps),zt&&ut.fog===!0&&Nt.refreshFogUniforms(gn,zt),Nt.refreshMaterialUniforms(gn,ut,rt,it,M.state.transmissionRenderTarget[D.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Je=y,un=0;for(let Fi of M.state.lightProbeGridArray)Fi.texture!==null&&(Je.textures[un]=Fi.texture,Je.min[un]=Fi.boundingBox.min,Je.max[un]=Fi.boundingBox.max,Je.resolution[un]=Fi.resolution,un++);for(let Fi in Je)Je[Fi].length=un;gn.probesSH.value=Je.textures,gn.probesMin.value=Je.min,gn.probesMax.value=Je.max,gn.probesResolution.value=Je.resolution}Gr.upload(tt,wd(Kt),gn,te)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Gr.upload(tt,wd(Kt),gn,te),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ae.setValue(tt,"center",dt.center),Ae.setValue(tt,"modelViewMatrix",dt.modelViewMatrix),Ae.setValue(tt,"normalMatrix",dt.normalMatrix),Ae.setValue(tt,"modelMatrix",dt.matrixWorld),ut.uniformsGroups!==void 0){let Je=ut.uniformsGroups;for(let un=0,Fi=Je.length;un<Fi;un++){let Ad=Je[un];ft.update(Ad,Mn),ft.bind(Ad,Mn)}}return Mn}function I0(D,et){D.ambientLightColor.needsUpdate=et,D.lightProbe.needsUpdate=et,D.sunLights.needsUpdate=et,D.sunLightShadows.needsUpdate=et,D.directionalLights.needsUpdate=et,D.directionalLightShadows.needsUpdate=et,D.pointLights.needsUpdate=et,D.pointLightShadows.needsUpdate=et,D.spotLights.needsUpdate=et,D.spotLightShadows.needsUpdate=et,D.rectAreaLights.needsUpdate=et,D.hemisphereLights.needsUpdate=et}function L0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,et,pt){let ut=Zt.get(D);ut.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Zt.get(D.texture).__webglTexture=et,Zt.get(D.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:pt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,et){let pt=Zt.get(D);pt.__webglFramebuffer=et,pt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(D,et=0,pt=0){A=D,I=et,b=pt;let ut=null,dt=!1,zt=!1;if(D){let Ot=Zt.get(D);if(Ot.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(tt.FRAMEBUFFER,Ot.__webglFramebuffer),H.copy(D.viewport),B.copy(D.scissor),$=D.scissorTest,Rt.viewport(H),Rt.scissor(B),Rt.setScissorTest($),L=-1;return}else if(Ot.__webglFramebuffer===void 0)te.setupRenderTarget(D);else if(Ot.__hasExternalTextures)te.rebindTextures(D,Zt.get(D.texture).__webglTexture,Zt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let me=D.depthTexture;if(Ot.__boundDepthTexture!==me){if(me!==null&&Zt.has(me)&&(D.width!==me.image.width||D.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(D)}}let $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(zt=!0);let Qt=Zt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[et])?ut=Qt[et][pt]:ut=Qt[et],dt=!0):D.samples>0&&te.useMultisampledRTT(D)===!1?ut=Zt.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?ut=Qt[pt]:ut=Qt,H.copy(D.viewport),B.copy(D.scissor),$=D.scissorTest}else H.copy(yt).multiplyScalar(rt).floor(),B.copy(gt).multiplyScalar(rt).floor(),$=lt;if(pt!==0&&(ut=k),Rt.bindFramebuffer(tt.FRAMEBUFFER,ut)&&Rt.drawBuffers(D,ut),Rt.viewport(H),Rt.scissor(B),Rt.setScissorTest($),dt){let Ot=Zt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot.__webglTexture,pt)}else if(zt){let Ot=et;for(let $t=0;$t<D.textures.length;$t++){let Qt=Zt.get(D.textures[$t]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+$t,Qt.__webglTexture,pt,Ot)}}else if(D!==null&&pt!==0){let Ot=Zt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ot.__webglTexture,pt)}L=-1};function Td(D){let et=Zt.get(D);return(et.__readFormat!==D.format||et.__readType!==D.type)&&(et.__readFormat=D.format,et.__readType=D.type,et.__formatReadable=he.textureFormatReadable(D.format),et.__typeReadable=he.textureTypeReadable(D.type)),et}this.readRenderTargetPixels=function(D,et,pt,ut,dt,zt,jt,Ot=0){if(!(D&&D.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&($t=$t[jt],Array.isArray($t)&&($t=$t[0])),$t){Rt.bindFramebuffer(tt.FRAMEBUFFER,$t);try{let Qt=D.textures[Ot],me=Qt.format,Se=Qt.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Ot);let Jt=Td(Qt);if(Jt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=D.width-ut&&pt>=0&&pt<=D.height-dt&&tt.readPixels(et,pt,ut,dt,Q.convert(me),Q.convert(Se),zt)}finally{let Qt=A!==null?Zt.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(tt.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(D,et,pt,ut,dt,zt,jt,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&($t=$t[jt],Array.isArray($t)&&($t=$t[0])),$t)if(et>=0&&et<=D.width-ut&&pt>=0&&pt<=D.height-dt){Rt.bindFramebuffer(tt.FRAMEBUFFER,$t);let Qt=D.textures[Ot],me=Qt.format,Se=Qt.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Ot);let Jt=Td(Qt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,we),tt.bufferData(tt.PIXEL_PACK_BUFFER,zt.byteLength,tt.STREAM_READ),tt.readPixels(et,pt,ut,dt,Q.convert(me),Q.convert(Se),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let sn=A!==null?Zt.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(tt.FRAMEBUFFER,sn);let We=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Zf(tt,We,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,we),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,zt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(we),tt.deleteSync(We),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,et=null,pt=0){let ut=Math.pow(2,-pt),dt=Math.floor(D.image.width*ut),zt=Math.floor(D.image.height*ut),jt=et!==null?et.x:0,Ot=et!==null?et.y:0;te.setTexture2D(D,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,pt,0,0,jt,Ot,dt,zt),Rt.unbindTexture()},this.copyTextureToTexture=function(D,et,pt=null,ut=null,dt=0,zt=0){let jt,Ot,$t,Qt,me,Se,Jt,we,sn,We=D.isCompressedTexture?D.mipmaps[zt]:D.image;if(pt!==null)jt=pt.max.x-pt.min.x,Ot=pt.max.y-pt.min.y,$t=pt.isBox3?pt.max.z-pt.min.z:1,Qt=pt.min.x,me=pt.min.y,Se=pt.isBox3?pt.min.z:0;else{let Ae=Math.pow(2,-dt);jt=Math.floor(We.width*Ae),Ot=Math.floor(We.height*Ae),D.isDataArrayTexture?$t=We.depth:D.isData3DTexture?$t=Math.floor(We.depth*Ae):$t=1,Qt=0,me=0,Se=0}ut!==null?(Jt=ut.x,we=ut.y,sn=ut.z):(Jt=0,we=0,sn=0);let He=Q.convert(et.format),bn=Q.convert(et.type),Kt;et.isData3DTexture?(te.setTexture3D(et,0),Kt=tt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(te.setTexture2DArray(et,0),Kt=tt.TEXTURE_2D_ARRAY):(te.setTexture2D(et,0),Kt=tt.TEXTURE_2D),Rt.activeTexture(tt.TEXTURE0),Rt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,et.flipY),Rt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Rt.pixelStorei(tt.UNPACK_ALIGNMENT,et.unpackAlignment);let An=Rt.getParameter(tt.UNPACK_ROW_LENGTH),De=Rt.getParameter(tt.UNPACK_IMAGE_HEIGHT),Cs=Rt.getParameter(tt.UNPACK_SKIP_PIXELS),Mn=Rt.getParameter(tt.UNPACK_SKIP_ROWS),Eo=Rt.getParameter(tt.UNPACK_SKIP_IMAGES);Rt.pixelStorei(tt.UNPACK_ROW_LENGTH,We.width),Rt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,We.height),Rt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Qt),Rt.pixelStorei(tt.UNPACK_SKIP_ROWS,me),Rt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Se);let cs=D.isDataArrayTexture||D.isData3DTexture,Ps=et.isDataArrayTexture||et.isData3DTexture;if(D.isDepthTexture){let Ae=Zt.get(D),gn=Zt.get(et),ai=Zt.get(Ae.__renderTarget),Je=Zt.get(gn.__renderTarget);Rt.bindFramebuffer(tt.READ_FRAMEBUFFER,ai.__webglFramebuffer),Rt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let un=0;un<$t;un++)cs&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Zt.get(D).__webglTexture,dt,Se+un),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Zt.get(et).__webglTexture,zt,sn+un)),tt.blitFramebuffer(Qt,me,Qt+jt,me+Ot,Jt,we,Jt+jt,we+Ot,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Rt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(dt!==0||D.isRenderTargetTexture||Zt.has(D)){let Ae=Zt.get(D),gn=Zt.get(et);Rt.bindFramebuffer(tt.READ_FRAMEBUFFER,w),Rt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,P);for(let ai=0;ai<$t;ai++)cs?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ae.__webglTexture,dt,Se+ai):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ae.__webglTexture,dt),Ps?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,gn.__webglTexture,zt,sn+ai):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,gn.__webglTexture,zt),dt!==0?tt.blitFramebuffer(Qt,me,Qt+jt,me+Ot,Jt,we,Jt+jt,we+Ot,tt.COLOR_BUFFER_BIT,tt.NEAREST):Ps?tt.copyTexSubImage3D(Kt,zt,Jt,we,sn+ai,Qt,me,jt,Ot):tt.copyTexSubImage2D(Kt,zt,Jt,we,Qt,me,jt,Ot);Rt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ps?D.isDataTexture||D.isData3DTexture?tt.texSubImage3D(Kt,zt,Jt,we,sn,jt,Ot,$t,He,bn,We.data):et.isCompressedArrayTexture?tt.compressedTexSubImage3D(Kt,zt,Jt,we,sn,jt,Ot,$t,He,We.data):tt.texSubImage3D(Kt,zt,Jt,we,sn,jt,Ot,$t,He,bn,We):D.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,zt,Jt,we,jt,Ot,He,bn,We.data):D.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,zt,Jt,we,We.width,We.height,He,We.data):tt.texSubImage2D(tt.TEXTURE_2D,zt,Jt,we,jt,Ot,He,bn,We);Rt.pixelStorei(tt.UNPACK_ROW_LENGTH,An),Rt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,De),Rt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Cs),Rt.pixelStorei(tt.UNPACK_SKIP_ROWS,Mn),Rt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Eo),zt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&tt.generateMipmap(Kt),Rt.unbindTexture()},this.initRenderTarget=function(D){Zt.get(D).__webglFramebuffer===void 0&&te.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?te.setTextureCube(D,0):D.isData3DTexture?te.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?te.setTexture2DArray(D,0):te.setTexture2D(D,0),Rt.unbindTexture()},this.resetState=function(){I=0,b=0,A=null,Rt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var $e={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},vls48:{en:"Vertical launcher, 48 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 48\uC140",w:135,kw:95,crew:3,len:14,h:-1.5,kind:"vls",cells:48},vls80:{en:"Vertical launcher, 80 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 80\uC140",w:225,kw:150,crew:5,len:22,h:-1.5,kind:"vls",cells:80},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},spy:{en:"4 radar faces on the deckhouse + tripod mast",ko:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354 + \uC0BC\uAC01 \uB9C8\uC2A4\uD2B8",w:60,kw:900,crew:12,len:0,h:1.5,kind:"spy"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},xi=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls48","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa","spy"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","vls64","vls80","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],$r={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62},steam:{en:"Steam turbines (oil-fired)",ko:"\uC99D\uAE30 \uD130\uBE48 (\uC911\uC720)",tPerMW:22,sfc:330,eta:.62},nuclear:{en:"Nuclear steam turbines",ko:"\uC6D0\uC790\uB825 \uC99D\uAE30 \uD130\uBE48",tPerMW:55,sfc:0,eta:.62}},Up={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},Hu={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},Ys={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var yn=[.1,.22,.36,.5,.64,.78,.9],kc=yn.length,si=(n,t,e)=>Math.max(t,Math.min(e,n)),$1=.42,q1=.96,ri={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function Xr(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(kc).fill(0),e.wl=new Array(kc).fill(0),e.lock=!0,e}function zp(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,a]=t[s-1],[o,l]=t[s];e=a+(l-a)*si((n-r)/(o-r),0,1);break}let i=si(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var X1=1;function Y1(n,t,e,i,s,r,a){let o=i*s*n*t*e,l=n*(1-i+.06*i*a/(4*i-1)),c=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*a),.6367)*Math.pow(l/t,.34574)*Math.pow(100*o/(n*n*n),.16302));return si(1+89*c,4,30)}var Z1=n=>si((n-.62)*2.2,0,.26),ro=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),j1=.14;function ao(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<kc;i++)if(n[i]){let s=(t-yn[i])/j1;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var Nc=.03,J1=n=>n<=1-Nc?n:n>=1+Nc?1:n-(n-(1-Nc))**2/(4*Nc),K1=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),qr=.5,Fc=.8,Hp=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Bp=(n,t)=>1-Math.pow(1-n,t/(1-t)),Op=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},Q1=n=>n>=.5?1-(n-.5)*6:1/n-1;function Gu(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=Fc)return Bp(n,t);if(t<=qr)return Op(n,t);let e=Hp((t-qr)/(Fc-qr));return e*Bp(n,t)+(1-e)*Op(n,t)}function tb(n){if(n>=Fc)return 0;let t=Q1(n);return n<=qr?t:(1-Hp((n-qr)/(Fc-qr)))*t}function eb(n){let t=n.F,e=n.L,i=n.D,s=si(n.Td,.05*i,.95*i),r=t.sheer,a=t.rake,o=i*(1+r),l=Math.max(.6*e,e-a*(o-s)),c=l,h=t.Cm,u=Z1(t.Cp),d=.5-u/2,f=.5+u/2,p=Math.min(.5,u+.1),x=.5-p/2,g=.5+p/2,m=t.wT,v=t.tT,T=si(v*m,0,.9),y=t.sac||[],S=t.wl||[],M=1-a*s/c,_=Math.min(1-t.fore,M-.02),E=_-2*M+1,F=2*(M-_),R=nt=>{if(nt<=_)return 1;if(nt>=1)return 0;let at;return Math.abs(E)<1e-9?at=(nt-_)/F:at=(-F+Math.sqrt(Math.max(0,F*F-4*E*(_-nt))))/(2*E),1-at*at},N=null,z=null,k=(nt,at,yt)=>nt>=d&&nt<=f?1:nt>f?ro((nt-f)/(1-f),at):T+(1-T)*ro((d-nt)/d,yt),w=t.iE>0?t.iE:Y1(c,n.b,s,t.Cp,h,t.cwp>0?t.cwp:.74,t.lcb),P=si(Math.tan(w*Math.PI/180)*(1-g)*c/(n.b/2*(Math.PI/2)),0,1),I=(nt,at,yt)=>{if(nt>=x&&nt<=g)return 1;if(nt>g){let gt=(nt-g)/(1-g);return(1-P)*ro(gt,Math.max(.5,at))+P*ro(gt,.5)}return m+(1-m)*ro((x-nt)/x,yt)};function b(nt,at){let yt=Math.max(0,I(nt,at.qf,at.qa)*(z?1+z(nt):1)/(at.nW||1)),gt=Math.max(0,k(nt,at.pf,at.pa)*(N?1+N(nt):1)/(at.nA||1));if(yt<1e-5||gt<1e-6)return{a:0,w:yt,t:nt>.5?R(nt):0,sg:.5};let lt;if(nt<=.5?lt=J1(gt/yt):lt=R(nt),lt<1e-5)return{a:0,w:yt,t:lt,sg:.5};let Y=K1(gt*h/(yt*lt),$1,q1);return{a:Y*yt*lt/h,w:yt,t:lt,sg:Y}}let A=160;function L(nt){let at=0,yt=0,gt=0;for(let lt=0;lt<=A;lt++){let Y=lt/A,ot=lt===0||lt===A?1:lt%2?4:2,st=b(Y,nt);at+=ot*st.a,yt+=ot*st.a*Y,gt+=ot*st.w}return at/=3*A,yt/=3*A,gt/=3*A,{Cp:at,lcb:(yt/Math.max(1e-9,at)-.5)*100,Cwp:gt}}let O={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},H=nt=>{if(nt.nA=1,nt.nW=1,!N&&!z)return nt;let at=0,yt=0;for(let gt=0;gt<=120;gt++){let lt=gt/120;N&&(at=Math.max(at,k(lt,nt.pf,nt.pa)*(1+N(lt)))),z&&(yt=Math.max(yt,I(lt,nt.qf,nt.qa)*(1+z(lt))))}return nt.nA=Math.max(1,at),nt.nW=Math.max(1,yt),nt},B=nt=>{let at={pf:nt?nt.pf:1,pa:nt?nt.pa:1,k:nt?nt.k:.6};at.qf=at.k*at.pf,at.qa=at.k*at.pa;let yt=(lt,Y,ot)=>{let st=H({pf:lt,pa:Y,k:ot,qf:ot*lt,qa:ot*Y});return Object.assign(st,L(st))},gt=()=>{if(O.Cwp==null){at.k=X1;return}let lt=Math.log(.05),Y=Math.log(4);for(let ot=0;ot<28;ot++){let st=(lt+Y)/2;yt(at.pf,at.pa,Math.exp(st)).Cwp>O.Cwp?lt=st:Y=st}at.k=Math.exp((lt+Y)/2)};for(let lt=0;lt<5;lt++){gt();let Y=[Math.log(at.pf),Math.log(at.pa)];for(let ot=0;ot<12;ot++){let st=yt(Math.exp(Y[0]),Math.exp(Y[1]),at.k),Et=[st.Cp-O.Cp,(st.lcb-O.lcb)/100];if(Math.abs(Et[0])<2e-5&&Math.abs(Et[1])<2e-5)break;let bt=.001,Ut=yt(Math.exp(Y[0]+bt),Math.exp(Y[1]),at.k),Dt=yt(Math.exp(Y[0]),Math.exp(Y[1]+bt),at.k),Vt=[[(Ut.Cp-st.Cp)/bt,(Dt.Cp-st.Cp)/bt],[(Ut.lcb-st.lcb)/100/bt,(Dt.lcb-st.lcb)/100/bt]],Ht=Vt[0][0]*Vt[1][1]-Vt[0][1]*Vt[1][0];if(Math.abs(Ht)<1e-12)break;let se=(Vt[1][1]*Et[0]-Vt[0][1]*Et[1])/Ht,tt=(-Vt[1][0]*Et[0]+Vt[0][0]*Et[1])/Ht,ye=Math.max(Math.abs(se),Math.abs(tt));ye>.6&&(se*=.6/ye,tt*=.6/ye),Y=[si(Y[0]-se,Math.log(.25),Math.log(6)),si(Y[1]-tt,Math.log(.25),Math.log(6))]}at.pf=Math.exp(Y[0]),at.pa=Math.exp(Y[1])}return gt(),at.qf=at.k*at.pf,at.qa=at.k*at.pa,H(at)},$=B(),U=y.some(nt=>nt),X=S.some(nt=>nt),Z=null,it=null;if(U||X)if(t.lock===!1)N=U?ao(y):null,z=X?ao(S):null,$=H($);else{let nt=(lt,Y)=>{let ot=lt.some(st=>st)?ao(lt):null;return st=>{let Et=Math.sin(2*Math.PI*st);return(ot?ot(st):0)+Y[0]*Et*Et+(Y[1]||0)*Et*Math.abs(Et)}},at=(lt,Y,ot)=>{let st=new Array(lt).fill(0);for(let Et=0;Et<10;Et++){Y(st);let bt=ot();if(bt.every(Ht=>Math.abs(Ht)<1e-6))break;let Ut=bt.map(()=>new Array(lt).fill(0)),Dt=.01;for(let Ht=0;Ht<lt;Ht++){let se=st.slice();se[Ht]+=Dt,Y(se),ot().forEach((tt,ye)=>{Ut[ye][Ht]=(tt-bt[ye])/Dt})}let Vt;if(lt===1)Vt=[bt[0]/(Ut[0][0]||1e-12)];else{let Ht=Ut[0][0]*Ut[1][1]-Ut[0][1]*Ut[1][0]||1e-12;Vt=[(Ut[1][1]*bt[0]-Ut[0][1]*bt[1])/Ht,(-Ut[1][0]*bt[0]+Ut[0][0]*bt[1])/Ht]}for(let Ht=0;Ht<lt;Ht++)st[Ht]=si(st[Ht]-Vt[Ht],-.8,.8)}return Y(st),st},yt=U?y:new Array(kc).fill(0);X&&(O.Cwp!=null?it=at(1,lt=>{z=nt(S,lt),$=H($)},()=>[L($).Cwp-O.Cwp]):(z=ao(S),$=H($))),N=U?ao(y):null,Z=at(2,lt=>{N=nt(yt,lt),$=H($)},()=>{let lt=L($);return[lt.Cp-O.Cp,(lt.lcb-O.lcb)/100]});let gt=L($);(Math.abs(gt.Cp-O.Cp)>2e-5||Math.abs(gt.lcb-O.lcb)>.002||O.Cwp!=null&&Math.abs(gt.Cwp-O.Cwp)>2e-5)&&($=B($))}let rt=L($);return{iE:w,beta:P,L:e,D:i,Td:s,xs:l,Lwl:c,Cm:h,rake:a,sheer:r,Dbow:o,uff:_,uc:M,aT:T,wT:m,tT:v,S:$,got:rt,tgt:O,compA:Z,compW:it,station:nt=>b(nt,$),tF:R,flare:t.flare}}function Uc(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=eb({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,a=e.Td,o=e.xs,l=e.rake,c=si(1-1.2*e.flare,.25,1),h=321,u=i/(h-1),d=new Float64Array(h),f=new Float64Array(h),p=new Float64Array(h),x=new Float64Array(h),g=new Float64Array(h),m=N=>e.station(N).w,v=(N,z,k)=>(N+z+Math.sqrt((N-z)*(N-z)+k*k))/2;for(let N=0;N<h;N++){let z=N*u;if(z<=o){let I=e.station(z/o);f[N]=r*I.w,d[N]=a*(1-I.t),p[N]=I.sg}else f[N]=0,d[N]=l>1e-6?a+(z-o)/l:1e9,p[N]=.5;let k=z/i,w=r*Math.pow(Math.max(0,m(Math.min(1,k*1))),c),P=.02*r*Math.min(1,5*(1-Math.max(w,f[N])/r))+1e-9;x[N]=Math.min(r,v(w,f[N],P)),g[N]=s*(1+e.sheer*Math.pow(Math.max(0,(k-.5)/.5),2))}let T=(N,z)=>{let k=si(z/u,0,h-1),w=Math.min(h-2,Math.floor(k)),P=k-w;return N[w]+(N[w+1]-N[w])*P},y=N=>s*(1+e.sheer*Math.pow(Math.max(0,(N-.5)/.5),2)),S=N=>{if(N>=a)return Math.min(i,o+l*(N-a));let z=Math.sqrt(Math.max(0,N/a));return o*((1-z)*(1-z)*e.uff+2*z*(1-z)*e.uc+z*z)};function M(N,z){if(N<0||N>i)return 0;let k=T(d,N);if(z<k)return 0;let w=T(g,N);if(z>w+1e-9||N>o&&N>S(z)+1e-9)return 0;let P=T(f,N);if(z<=a){if(P<=0)return 0;let Z=a-k;return Z<=1e-9?P:P*Gu((z-k)/Z,T(p,N))}let I=Math.max(a,k),b=T(x,N),A=w-I;if(A<=1e-9)return P;let L=a-k,O=z-I,H=P>0&&L>1e-9?P*tb(T(p,N))/L:0,B=1.2*Math.max(0,b-P)/A,$=.15*B+1e-6;H=(H+B-Math.sqrt((H-B)*(H-B)+$*$))/2;let U=O/A,X=1-U;return P+(b-P)*U*U+H*A*U*X*X*X*X}let _=N=>Math.min(T(d,N*i),y(N)),E=Math.atan(r*m(.98)/(.02*o))*180/Math.PI,F={iEset:e.iE,beta:e.beta,Td:a,Lwl:o,xs:o,target:e.tgt,got:e.got,Cm:e.Cm,iE:E,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:M,deckH:y,keel:_,stemX:S,lwlAt:N=>{let z=0;if(N<T(d,0)){let k=0,w=o*.5;for(let P=0;P<30;P++){let I=(k+w)/2;T(d,I)>N?k=I:w=I}z=w}return[z,S(N)]},form:F,curves:{station:e.station,xs:o}})}var Zs=[0,.15,.3,.45,.6,.75,.9],nb=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function ib(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/i[r],o=s[r+1]/i[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);s[r]=c*a*i[r],s[r+1]=c*o*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],l=(r-n[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*t[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*t[a+1]+(h-c)*o*s[a+1]}}function sb(n){return Zs.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function ts(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=u=>e*(1+t.sheer*Math.pow(Math.max(0,(u-.5)/.5),2)),a=u=>u<.14?e*.4*t.cut*Math.pow(1-u/.14,1.6):0,o=r(1),l=Array.isArray(t.plan)&&t.plan.length===Zs.length?ib([...Zs,1],[...t.plan.map(u=>Math.min(1,Math.max(0,u))),0]):null,c=u=>i-t.rake*o*Math.max(0,1-u/o);function h(u,d){if(u<0||u>i)return 0;let f=u/i,p=a(f),x=r(f);if(d<p||d>x+1e-9)return 0;let g=c(d);if(u>g)return 0;let m=u/g,v=a(0),T=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-v)/(.35*e)))),y;l?y=Math.max(0,l(m)-(t.tw-T)*Math.max(0,1-m/.4)):m<.4?y=T+(1-T)*Math.sin(Math.PI/2*(m/.4)):m<.56?y=1:y=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let S=Math.min(1,Math.max(0,(d-p)/(x-p))),M=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),_=1-Math.pow(1-S,M),E=Math.max(0,(f-.45)/.55);return _*=1+t.flare*E*Math.max(0,S-.45),Math.max(0,s*y*_)}return Object.assign(t,{hb:h,deckH:r,keel:a,stemX:c})}function Gp(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:sb(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function Es(n,t,e,i,s,r){if(r&&r.F){let c=h=>Uc({L:t,D:i,Td:r.Td,F:r.F,...h});if(n==="cat"){let h=e*.3,u=e/2-h/2;return[c({b:h,y0:-u}),c({b:h,y0:u})]}if(n==="tri"){let h=Es(n,t,e,i);return h[0]=c({b:Math.min(e*.4,t/8)}),h}return[c({b:e})]}let o=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},l=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...nb.filter(c=>isFinite(s[c])).map(c=>({[c]:+s[c]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let c=e*.3,h=e/2-c/2;return[-1,1].map(u=>ts({...o,L:t,b:c,D:i,y0:u*h,qMid:3,qAft:2,tw:.75,...l}))}if(n==="tri"){let c=Es(n,t,e,i);return c[0]=ts({...o,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...l}),c}return[ts({...o,L:t,b:e,D:i,...l})]}if(n==="cat"){let c=e*.3,h=e/2-c/2;return[ts({...o,L:t,b:c,D:i,y0:-h,qMid:3,qAft:2,tw:.75}),ts({...o,L:t,b:c,D:i,y0:h,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let c=Math.min(e*.4,t/8),h=t*.38,u=Math.max(1,e*.07),d=e/2-u/2,f=i*.62,p=i-f;return[ts({...o,L:t,b:c,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),ts({L:h,b:u,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),ts({L:h,b:u,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[ts({...o,L:t,b:e,D:i})]}function Vu(n,t,e=70,i=36){let s=0,r=0,a=0,o=0,l=0,c=0,h=0,u=0,d=0,f=1e9,p=-1e9;for(let v of n){let T=e,y=i,S=v.L/T,M=t-v.z0;if(M<=0)continue;let _=0,E=0,F=0,R=0,N=1e9,z=-1e9,k=0;for(let w=0;w<T;w++){let P=(w+.5)*S,I=M/y,b=0,A=0,L=0,O=null,H=0;for(let $=0;$<=y;$++){let U=Math.min(M,$*I),X=v.hb(P,U);if($<y){let Z=($+.5)*I,it=v.hb(P,Z);b+=2*it*I,A+=2*it*I*Z}O!==null&&(X>0||O>0)&&(L+=2*Math.hypot(X-O,U-H)),O===null&&X>0&&(L+=2*X),O=X,H=U}s+=b*S,r+=(A+b*v.z0)*S,a+=b*S*(v.x0+P),h+=L*S;let B=v.hb(P,Math.min(M,v.deckH(P/v.L))*.999);B>0&&(N=Math.min(N,P),z=Math.max(z,P),k=Math.max(k,2*B)),_+=2*B*S,E+=2*B*S*(v.x0+P),F+=(2/3*Math.pow(B,3)+2*B*v.y0*v.y0)*S,R+=2*B*S*Math.pow(v.x0+P,2)}if(o+=_,l+=F,c+=R,a+=0,v.lwlAt){let[w,P]=v.lwlAt(M);u=Math.max(u,P-w),f=Math.min(f,v.x0+w),p=Math.max(p,v.x0+P)}else z>N&&(u=Math.max(u,z-N+S),f=Math.min(f,v.x0+N),p=Math.max(p,v.x0+z));d+=k,a+=0,v._mxw=E}if(s<=0)return{V:0,disp:0};let x=r/s,g=l/s,m=a/s;return{V:s,disp:s*1.025,KB:x,BM:g,LCB:m,Awp:o,S:h*1.02,Lwl:u,Bwl:d,T:t,xa:f}}function rb(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function Wu(n,t,e,i){let s=new qt,r=new re(e.hull),a=new re("#1d2024"),o=new re("#7a2b23"),l={hull:r,boot:a,anti:o,bt:be.clamp(.25+n[0].L*.004,.35,.95)};for(let c of n){let d=[],f=[],p=[],x=P=>{let I=P/g,b=I*c.L,A=c.keel(I),L=c.deckH(I),O=[];for(let B=0;B<=30;B++){let $=A+(L-A)*(B/30);O.push({z:$,c:rb(c.z0+$,t,l),o:1})}let H=B=>Math.min(L,Math.max(A,B-c.z0));return O.push({z:H(t-.02),c:l.anti,o:0},{z:H(t-.02),c:l.boot,o:2},{z:H(t+l.bt),c:l.boot,o:0},{z:H(t+l.bt),c:l.hull,o:2}),O.sort((B,$)=>B.z-$.z||B.o-$.o),O.map(({z:B,c:$})=>[b,c.hb(b,Math.min(L,B)),B,$])},g=96,m=[];for(let P=0;P<=96;P++)m.push(x(P));let v=35*2;m.forEach(P=>{for(let I of[1,-1])for(let[b,A,L,O]of P)d.push(c.x0+b,c.z0+L,c.y0+I*A),f.push(O.r,O.g,O.b)});for(let P=0;P<96;P++)for(let I=0;I<2;I++)for(let b=0;b<34;b++){let A=P*v+I*35+b,L=A+v,O=A+1,H=L+1;I===0?p.push(A,L,O,L,H,O):p.push(A,O,L,L,O,H)}let T=new Ne;T.setAttribute("position",new de(d,3)),T.setAttribute("color",new de(f,3)),T.setIndex(p),T.computeVertexNormals();let y=new Re(T,i.hull);y.castShadow=!0,y.receiveShadow=!0,s.add(y);let S=m[0],M=[],_=[],E=[];S.forEach(([P,I,b,A])=>{for(let L of[1,-1])M.push(c.x0,c.z0+b,c.y0+L*I),_.push(A.r,A.g,A.b)});for(let P=0;P<34;P++){let I=P*2,b=I+1,A=I+2,L=I+3;E.push(I,A,b,b,A,L)}let F=new Ne;F.setAttribute("position",new de(M,3)),F.setAttribute("color",new de(_,3)),F.setIndex(E),F.computeVertexNormals();let R=new Re(F,i.hull);R.castShadow=!0,s.add(R);let N=[],z=[];m.forEach(P=>{let[I,b,A]=P[34];N.push(c.x0+I,c.z0+A,c.y0+b,c.x0+I,c.z0+A,c.y0-b)});for(let P=0;P<96;P++){let I=P*2;z.push(I,I+2,I+1,I+1,I+2,I+3)}let k=new Ne;k.setAttribute("position",new de(N,3)),k.setIndex(z),k.computeVertexNormals();let w=new Re(k,i.deck);w.receiveShadow=!0,w.castShadow=!0,s.add(w)}return s}function $u(n,t,e=44,i=70,s=36){let r=[];for(let a=1;a<=e;a++)r.push(Vu(n,t*a/e,i,s));return r}function qu(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),a={};for(let o in s)a[o]=typeof s[o]=="number"?i[o]+(s[o]-i[o])*r:s[o];return a}}return{...n[n.length-1],sunk:!0}}var Bc=1025,ab=119e-8,Xu=9.81,ob=n=>.075/Math.pow(Math.log10(n)-2,2);function Vp(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,a=s/i;for(let o=0;o<i;o++)r+=2*n.hb(t,(o+.5)*a)*a;return r}function oo(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return oo([n[0]],Vu([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,Vp(e,e.L*x/40,t.T));let r=Vp(e,.001,t.T),a=t.V/i,o=t.Lwl,l=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,c=s/Math.max(1e-6,l*t.T),h=a/Math.max(1e-6,s*o),u=a/Math.max(1e-6,o*l*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,o*l)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-o)*.02),p=(t.LCB-(f+o/2))/o*100;return{L:o,B:l,T:t.T,vol:a,Am:s,AT:r,Cm:c,Cp:h,Cb:u,Cwp:d,lcb:p,S:t.S/i}}function Wp(n,t){let{L:e,B:i,T:s,vol:r,Cm:a,Cwp:o,lcb:l,S:c}=t,h=Math.min(.85,Math.max(.5,t.Cp)),u=n/Math.sqrt(Xu*e),d=r/(e*i*s),f=e*(1-h+.06*h*l/(4*h-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-h,-.604247),x=.5*Bc*n*n*c*ob(n*e/ab),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-o,.30484)*Math.pow(Math.max(.01,1-h-.0225*l),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,v=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,T=2223105*Math.pow(v,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),y=t.AT||0,S=1,M=1-.8*y/(i*s*a),_=h<.8?8.07981*h-13.8673*h*h+6.984388*h*h*h:1.73014-.7067*h,E=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-_,F=e*e*e/r,R=F<512?-1.69385:F>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,N=e/i<12?1.446*h-.03*e/i:1.446*h-.36,z=U=>R*.4*Math.exp(-.034*Math.pow(U,-3.29)),k=6919.3*Math.pow(a,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),w=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),P=r*Bc*Xu,I=U=>T*S*M*P*Math.exp(E*Math.pow(U,-.9)+z(U)*Math.cos(N/(U*U))),b=U=>k*S*M*P*Math.exp(w*Math.pow(U,-.9)+z(U)*Math.cos(N/(U*U))),A;u<.4?A=I(u):u>.55?A=b(u):A=I(.4)+(10*u-4)*(b(.55)-I(.4))/1.5;let L=0;if(y>0){let U=n/Math.sqrt(2*Xu*y/(i+i*o));L=.5*Bc*n*n*y*(U<5?.2*(1-.2*U):0)}let O=Math.min(s/e,.04),H=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*S*(.04-O),B=.5*Bc*n*n*c*H,$=.04*x;return{Fn:u,k1:p,iE:g,RF:x,RW:A,RTR:L,RA:B,R:x*p+A+L+B+$}}var lb=1025,cb=119e-8,hb=9.81;function ub(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(hb*s),a=i*s/cb,o=.075/Math.pow(Math.log10(a)-2,2),l=e==="cat"?.25:e==="tri"?.2:.15,c=e==="cat"?2:1,h=e==="tri"?n.V*.85:n.V/c,u=Math.cbrt(h)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(u/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,g=o*(1+l)+4e-4+d+x,m=.5*lb*n.S*i*i*g;return{Fn:r,Cf:o,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function Oc(n,t,e,i){let s=ub(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,a=Wp(r,oo(n,t)),o=a.R*r/1e3,l=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:o*(1-l)+s.PE*l,R:a.R*(1-l)+s.R*l,method:l===0?"holtrop":l===1?"emp":"blend"})}function db(n){if(n.hv!==2)return null;let t=Xr(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function _i(n){let t=db(n);if(!t)return $p(n,Es(n.hull,n.L,n.B,n.D,n.lines));let e=(a,o)=>$p(o?Object.assign({},n,{_fast:!0}):n,Es(n.hull,n.L,n.B,n.D,null,{F:t,Td:a})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let a=e(i,!0);return a.Td=i,a.form=a.parts[0].form,a.F=t,a}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let a=0;a<5&&Math.abs(s.h.T-i)>.001*i;a++){let o=s.h.T-i,l=s.h.T;r&&Math.abs(o-r.g)>1e-9&&(l=i-o*(i-r.Td)/(o-r.g)),r={Td:i,g:o},i=Math.min(n.D*.95,Math.max(n.D*.05,l)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function $p(n,t){let e=$r[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",a=(r?.075:.05)*(n.kStruct||1),o=.4+.6*Math.min(1,n.L/80),l=[];for(let F in n.eq){let R=n.eq[F];(Array.isArray(R)?R:[R]).forEach(N=>{N&&N!=="none"&&$e[N]&&l.push({slot:F,id:N,...$e[N]})})}let c=n.extra||[],h=c.filter(F=>!F.dw),u=c.filter(F=>F.dw),d=l.reduce((F,R)=>F+R.w,0),f=h.reduce((F,R)=>F+R.w,0),p=l.reduce((F,R)=>F+R.kw,0)+c.reduce((F,R)=>F+(R.kw||0),0),x=l.reduce((F,R)=>F+R.crew,0)+c.reduce((F,R)=>F+(R.crew||0),0),g=u.reduce((F,R)=>F+R.w,0),m=n._fast?$u(t,n.D*1.25,18,28,14):$u(t,n.D*1.25),v=Math.max(5,.42*s*1.025*.5),T=null,y=null;for(let F=0;F<9;F++){T=qu(m,v);let R=Oc(t,T,n.vmax,n.hull),N=Oc(t,T,n.vcr,n.hull),z=R.PE/e.eta*1.15,k=N.PE/e.eta*1.15,w=n.crewless?0:Math.round(6+.018*v),P=n.crewless?0:w+x,I=40+.22*v+P*2.5,b=(I+p)*1.2,A=Math.max(20,Math.ceil(b/2/10)*10),L=n.L<30?2:3,O=n.range/n.vcr,H=(k+.6*(I+p*.5))*e.sfc*O/1e6*1.1,B={struct:a*s,outfit:(r?.042:.032)*s*(n.kStruct||1),mach:e.tPerMW*o*z/1e3+1,elec:.045*A*L+1,equip:d,special:f,accom:P*1.3};B.margin=.08*(B.struct+B.outfit+B.mach+B.elec+B.equip+B.special+B.accom);let $=B.struct+B.outfit+B.mach+B.elec+B.equip+B.special+B.accom+B.margin,U={fuel:H,crew:P*.3+P*.03*Math.min(45,O/24),water:P*.15*10,misc:.01*$+g},X=U.fuel+U.crew+U.water+U.misc,Z=$+X;if(y={W:B,dwt:U,light:$,dw:X,disp:Z,Pinst:z,Pcr:k,rMax:R,rCr:N,crew:P,hotel:I,elecPeak:b,genEach:A,nGen:L,fuel:H,hours:O},Math.abs(Z-v)<.2){v=Z;break}v=.5*v+.5*Z}T=qu(m,y.disp),y.h=T,y.parts=t,y.eq=l,y.extra=c;let S=n.D,M=n.L<50?2.6:n.L<100?5.4:8,_=[[y.W.struct,.6*S+.08*M],[y.W.outfit,.62*S],[y.W.mach,.33*S],[y.W.elec,.45*S],[y.W.accom,.8*S],[y.W.margin,.62*S],[y.dwt.fuel,.22*S],[y.dwt.crew+y.dwt.water+y.dwt.misc,.5*S]];c.forEach(F=>_.push([F.w,F.z])),l.forEach(F=>{let R=S+F.h;F.slot==="M"&&(R=S+M+Math.min(18,.07*n.L)*.8+F.h),(F.slot==="BR"||F.slot==="H")&&(R=S+M*.8+F.h),F.kind==="sonar"&&(R=.1*S),_.push([F.w,R])});let E=_.reduce((F,[R])=>F+R,0);return y.KG=_.reduce((F,[R,N])=>F+R*N,0)/E+.25,y.GM=T.KB+T.BM-y.KG-.1,y.Cb=T.V/Math.max(1e-6,T.Lwl*T.Bwl*T.T),y.freeboard=S-T.T,y.Fn=y.rMax.Fn,y.kwPerT=y.Pinst/y.disp,y.endurance=y.hours/24,y.checks=fb(n,y),y}function fb(n,t){let e=[],i=(u,d,f,p)=>e.push({id:u,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let a=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!a,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let o=n.eq.AF,l=o==="heli"?n.L>=90&&n.B>=12.5:o==="helideck"?n.L>=70:o==="uav"?n.L>=38:!0;i("aviation",l,o),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let c=t.eq.filter(u=>["A","B","M1","M2","AF"].includes(u.slot)).reduce((u,d)=>u+d.len+2,0),h=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",c<=h,{need:c,avail:h},c>.9*h),e}function es(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=qp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function qp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $n(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var zc=7.85;function pb(n,t){let e=t.cit*n.L,i=2*e*t.hb*t.tb*zc,s=e*n.B*.9*t.td*zc,r=t.nb*Math.PI*t.db*t.hbb*t.tbb*zc,a=2*n.B*t.hb*t.tb*.9*zc;return Math.round(i+s+r+a+t.ct)}var Jn={aegis:{ko:"\uC774\uC9C0\uC2A4 \uAD6C\uCD95\uD568",en:"Aegis destroyer",icon:"\u2726",kd:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354, \uC55E\uB4A4 \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Radar faces on the deckhouse, launchers fore and aft",variants:{sejong:{ko:"\uC138\uC885\uB300\uC655\uAE09 \uB2EE\uC740\uAF34",en:"Sejong the Great-like",type:"combatant",ref:{full:1e4,std:7650,L:166,B:21.4,T:6.25,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uAE30\uC900 \uBC30\uC218\uB7C9 7,650 t, \uB9CC\uC7AC 10,000 t",en:"Batch I. 7,650 t standard, 10,000 t full load"},src:"https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer"},look:{house:.3,funnelGap:.035,levels:4},d:{hull:"mono",L:162,B:21.4,D:14,vmax:30,vcr:18,range:5500,prop:"cogag",paint:"blue",num:"991",form:{flare:.3,sheer:.2,rake:1.3},eq:{A:"gun127",B:"vls48",BR:"ciws",M:"spy",M1:"ssm8",M2:"vls80",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}},burke:{ko:"\uC54C\uB808\uC774\uBC84\uD06C\uAE09 \uB2EE\uC740\uAF34",en:"Arleigh Burke-like",type:"combatant",ref:{full:9700,L:155.3,B:20,T:9.4,note:{ko:"Flight IIA \uAE30\uC900, \uB9CC\uC7AC 9,700 t. \uD758\uC218\uB294 \uC18C\uB098 \uB3D4\uAE4C\uC9C0",en:"Flight IIA, 9,700 t full load. Draught to the sonar dome"},src:"https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer"},look:{split:!0,house:.17,funnelGap:.13,aftUp:!0},d:{hull:"mono",L:152,B:20,D:13.2,vmax:31,vcr:20,range:4400,prop:"cogag",paint:"haze",num:"79",form:{flare:.5,sheer:.4,rake:1.2},eq:{A:"gun127",B:"vls32",BR:"none",M:"spy",M2:"vls64",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}}}}},frigate:{ko:"\uD638\uC704\uD568",en:"Frigate",icon:"\u25C6",kd:"\uD5EC\uAE30\xB7\uC18C\uB098\xB7\uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uACE0\uB974\uAC8C",ed:"Helicopter, sonar and missiles in a mid-size hull",variants:{daegu:{ko:"\uB300\uAD6C\uAE09 \uB2EE\uC740\uAF34",en:"Daegu-like",type:"combatant",ref:{full:3600,light:3100,L:122,B:14,T:4,note:{ko:"\uACBD\uD558 3,100 t, \uB9CC\uC7AC 3,600 t",en:"3,100 t light, 3,600 t full load"},src:"https://en.wikipedia.org/wiki/Daegu-class_frigate"},d:{hull:"mono",L:120,B:14.2,D:9.6,vmax:30,vcr:16,range:4500,prop:"iep",paint:"haze",num:"818",form:{flare:.16,sheer:.12,rake:.9},eq:{A:"gun127",B:"vls16",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}}}},carrier:{ko:"\uD56D\uACF5\uBAA8\uD568",en:"Aircraft carrier",icon:"\u25AD",kd:"\uACBD\uC0AC \uAC11\uD310, \uC544\uC77C\uB79C\uB4DC, \uD568\uC7AC\uAE30",ed:"Angled deck, island, air wing",variants:{nimitz:{ko:"\uB2C8\uBBF8\uCE20\uAE09 \uB2EE\uC740\uAF34",en:"Nimitz-like",type:"carrier",ref:{full:104e3,L:332.8,Lwl:317,B:40.8,Bfd:76.8,T:11.3,note:{ko:"\uB9CC\uC7AC \uC57D 101,600~106,300 t, \uBE44\uD589\uAC11\uD310 \uD3ED 76.8 m",en:"About 101,600 to 106,300 t full load, flight deck 76.8 m wide"},src:"https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier"},look:{island:.57,islandL:.085,ford:!1,elev:[["s",.62],["s",.53],["s",.33],["p",.2]],cats:4,deck:76.8},d:{hull:"mono",L:318,B:40.8,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"68",eq:{},form:{Cp:.74,Cm:.94,lcb:-1,cwp:.86,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Xp(64),extra:n=>Zp(n,76.8)},ford:{ko:"\uD3EC\uB4DC\uAE09 \uB2EE\uC740\uAF34",en:"Gerald R. Ford-like",type:"carrier",ref:{full:101600,L:333,B:41,Bfd:78,T:12,note:{ko:"\uB9CC\uC7AC \uC57D 100,000 LT(101,600 t), \uBE44\uD589\uAC11\uD310 \uD3ED 78 m",en:"About 100,000 long tons (101,600 t) full load, flight deck 78 m wide"},src:"https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier"},look:{island:.68,islandL:.06,ford:!0,elev:[["s",.6],["s",.5],["p",.2]],cats:4,deck:78},d:{hull:"mono",L:318,B:41,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"78",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Xp(70),extra:n=>Zp(n,78)}}},lhd:{ko:"\uAC15\uC2B5\uC0C1\uB959\uD568",en:"Amphibious assault ship",icon:"\u25AC",kd:"\uACE7\uC740 \uBE44\uD589\uAC11\uD310, \uD5EC\uAE30, \uC6F0 \uB3C5",ed:"Straight flight deck, helicopters, well deck",variants:{dokdo:{ko:"\uB3C5\uB3C4\uAE09 \uB2EE\uC740\uAF34",en:"Dokdo-like",type:"lhd",ref:{full:19500,light:14300,L:199,B:31,T:7,note:{ko:"\uACBD\uD558 14,300 t, \uB9CC\uC7AC 19,500 t (\uBCF8\uBB38\uC5D0\uB294 14,000 / 18,000 t\uC73C\uB85C\uB3C4 \uB098\uC640\uC694)",en:"14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)"},src:"https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship"},look:{island:.52,islandL:.2,spots:5,elev:[["c",.12],["c",.7]],funnels:2,deck:31},d:{hull:"mono",L:194,B:31,D:21,vmax:23,vcr:18,range:1e4,prop:"codad",paint:"haze",num:"6111",eq:{},kStruct:.62,form:{Cp:.64,Cm:.92,lcb:-1.5,sheer:.03,flare:.12,rake:.6}},kit:Yp("heli",1500,720),extra:n=>jp(n,31)},wasp:{ko:"\uC640\uC2A4\uD504\uAE09 \uB2EE\uC740\uAF34",en:"Wasp-like",type:"lhd",ref:{full:41150,L:257,B:31.8,Bfd:42.7,T:8.1,note:{ko:"\uB9CC\uC7AC 40,500 LT(41,150 t), \uBE44\uD589\uAC11\uD310 \uD3ED \uC57D 42.7 m",en:"40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide"},src:"https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship"},look:{island:.5,islandL:.14,spots:9,elev:[["p",.48],["s",.3]],funnels:2,deck:42.7,jets:!0},d:{hull:"mono",L:250,B:31.8,D:23,vmax:22,vcr:18,range:9500,prop:"steam",paint:"haze",num:"1",eq:{},kStruct:.86,form:{Cp:.66,Cm:.94,lcb:-1.5,cwp:.82,wT:.9,sheer:.03,flare:.25,rake:.6}},kit:Yp("mix",2500,1690),extra:n=>jp(n,42.7)}}},sub:{ko:"\uC7A0\uC218\uD568",en:"Submarine",icon:"\u25CF",kd:"\uD568\uAD50\uD0D1, \uC2ED\uC790\uD615 \uAF2C\uB9AC, \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Sail, cross-shaped tail, vertical launchers",variants:{kss3:{ko:"\uB3C4\uC0B0\uC548\uCC3D\uD638\uAE09 \uB2EE\uC740\uAF34",en:"Dosan Ahn Changho-like",type:"sub",ref:{surf:3358,sub:3750,L:83.5,B:9.6,T:7.62,vs:12,vd:20,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uC218\uC0C1 3,358 t, \uC218\uC911 3,750 t, \uC218\uC911 20\uB178\uD2B8",en:"Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged"},src:"https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine"},look:{sail:.66,vls:6},kit:{vls:{ko:"\uC218\uC9C1\uBC1C\uC0AC\uAD00",en:"Vertical launchers",def:"v6",opts:{v0:{ko:"\uC5C6\uC74C",en:"None",n:0},v6:{ko:"6\uC140",en:"6 cells",n:6},v10:{ko:"10\uC140",en:"10 cells",n:10}}}},d:{hull:"mono",L:83.5,B:9.6,D:9.6,vmax:20,vcr:8,range:1e4,prop:"iep",paint:"black",num:"083",eq:{}}}}},bb:{ko:"\uC804\uD568",en:"Battleship",icon:"\u25B2",kd:"3\uC5F0\uC7A5 \uAC70\uD3EC 3\uAE30, \uD568\uAD50\uD0D1, \uB450\uAEBC\uC6B4 \uC7A5\uAC11",ed:"Three triple big-gun turrets, tower, heavy armour",variants:{iowa:{ko:"\uC544\uC774\uC624\uC640\uAE09 \uB2EE\uC740\uAF34",en:"Iowa-like",type:"bb",ref:{full:58460,std:48590,L:270.4,Lwl:262.1,B:33,T:11.3,note:{ko:"\uC644\uACF5 \uB54C \uAE30\uC900 47,825 LT, \uB9CC\uC7AC 57,540 LT(58,460 t)",en:"47,825 long tons standard as built, 57,540 long tons (58,460 t) full load"},src:"https://en.wikipedia.org/wiki/Iowa-class_battleship"},look:{style:"iowa",turrets:[.71,.635,.25],funnels:[.5,.42],sec:10},d:{hull:"mono",L:264,B:33,D:18,vmax:33,vcr:15,range:15e3,prop:"steam",paint:"blue",num:"61",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.3,flare:.4,rake:.7,fore:.18,wT:.3,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y44",opts:{y44:{ko:"1944\uB144 \uBAA8\uC2B5",en:"As in 1944",sec:10,aa:350,mis:0},y84:{ko:"1980\uB144\uB300 \uD604\uB300\uD654",en:"1980s modernisation",sec:6,aa:120,mis:1,kd:"\uBD80\uD3EC \uB137\uC744 \uB5BC\uACE0 \uD1A0\uB9C8\uD638\uD06C \uC0C1\uC790 \uBC1C\uC0AC\uB300 8\uAE30, \uD558\uD47C 16\uBC1C, \uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4\uAE30",ed:"Four 5-inch mounts off for 8 Tomahawk box launchers, 16 Harpoon and 4 close-in guns"}}}},extra:n=>Jp(n,{turret:1700,nTur:3,sec:80,aa:350,arm:{cit:.52,hb:9.6,tb:.23,td:.2,nb:3,db:12.6,hbb:9,tbb:.34,ct:500}})},yamato:{ko:"\uC57C\uB9C8\uD1A0\uAE09 \uB2EE\uC740\uAF34",en:"Yamato-like",type:"bb",ref:{full:72809,std:65e3,L:263,Lwl:256,B:38.9,T:10.4,note:{ko:"\uC124\uACC4 \uAE30\uC900 65,000 t, \uB9CC\uC7AC 72,809 t",en:"65,000 t standard design, 72,809 t full load"},src:"https://en.wikipedia.org/wiki/Yamato-class_battleship"},look:{style:"yamato",turrets:[.7,.625,.27],funnels:[.47],sec:4},d:{hull:"mono",L:256,B:38.9,D:18.5,vmax:27,vcr:16,range:7200,prop:"steam",paint:"dark",num:"",eq:{},form:{Cp:.72,Cm:.94,lcb:-.5,sheer:.42,flare:.55,rake:.8,fore:.14,wT:.34,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y41",opts:{y41:{ko:"1941\uB144 \uC644\uACF5 \uB54C",en:"As completed, 1941",sec:4,aa:450,mis:0},y45:{ko:"1945\uB144 \uB300\uACF5 \uAC15\uD654",en:"1945, more anti-aircraft",sec:2,aa:950,mis:0,kd:"\uC591\uC606 \uBD80\uD3EC\uD0D1 \uB458\uC744 \uB5BC\uACE0 \uB300\uACF5\uD3EC\uB97C \uD06C\uAC8C \uB298\uB9BC",ed:"Two wing secondary turrets off, many more anti-aircraft guns"}}}},extra:n=>Jp(n,{turret:2510,nTur:3,sec:180,aa:450,arm:{cit:.54,hb:11,tb:.3,td:.215,nb:3,db:14.7,hbb:10,tbb:.56,ct:900}})}}}};function Ze(n,t){let e=Ln(n),i=e&&e.v.kit&&e.v.kit[t];if(!i)return null;let s=n.kit&&i.opts[n.kit[t]]?n.kit[t]:i.def;return Object.assign({id:s},i.opts[s])}function Xp(n){return{air:{ko:"\uD568\uC7AC\uAE30",en:"Air wing",def:"std",opts:{light:{ko:`\uAC00\uBCCD\uAC8C \xB7 \uC57D ${Math.round(n*.7)}\uB300`,en:`Light \xB7 about ${Math.round(n*.7)}`,n:Math.round(n*.7)},std:{ko:`\uD3C9\uC18C \xB7 \uC57D ${n}\uB300`,en:`Usual \xB7 about ${n}`,n},max:{ko:`\uAC00\uB4DD \xB7 \uC57D ${Math.round(n*1.3)}\uB300`,en:`Full \xB7 about ${Math.round(n*1.3)}`,n:Math.round(n*1.3)}}},def:{ko:"\uC790\uCCB4 \uBC29\uC5B4",en:"Self-defence",def:"std",opts:{std:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 2 \xB7 \uB7A8 2",en:"2 close-in guns \xB7 2 RAM",c:2,m:2},heavy:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4 \xB7 \uB7A8 4",en:"4 close-in guns \xB7 4 RAM",c:4,m:4}}}}}function Yp(n,t,e){return{air:{ko:"\uD56D\uACF5\uAE30",en:"Aircraft",def:n,opts:{heli:{ko:"\uD5EC\uAE30\uB9CC",en:"Helicopters only",h:1,j:0,t:0},mix:{ko:"\uD5EC\uAE30 + \uC218\uC9C1\uC774\uCC29\uB959\uAE30",en:"Helicopters + jump jets",h:.6,j:.25,t:.15},jets:{ko:"\uC218\uC9C1\uC774\uCC29\uB959\uAE30 \uC704\uC8FC",en:"Mostly jump jets",h:.3,j:.7,t:0,kd:"\uACBD\uD56D\uBAA8\uCC98\uB7FC \uC4F0\uB294 \uAC00\uC0C1 \uAD6C\uC131",ed:"A light-carrier style fit, made up"}}},troops:{ko:"\uC0C1\uB959\uAD70",en:"Landing force",def:"full",opts:{none:{ko:"\uC548 \uD0DC\uC6C0",en:"None",f:0},half:{ko:"\uC808\uBC18",en:"Half",f:.5},full:{ko:`\uAC00\uB4DD \xB7 \uC57D ${e}\uBA85`,en:`Full \xB7 about ${e}`,f:1}},cargo:t,troops:e}}}function Zp(n,t){let e=Math.max(0,t-n.B)*n.L*.55,i=Ze(n,"air").n,s=Ze(n,"def"),r=i/64;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310\xB7\uD68C\uB791 \uAC11\uD310 (\uC120\uCCB4 \uBC16 \uB3CC\uCD9C\uBD80)",en:"Flight deck and galleries outboard of the hull",w:Math.round(e*1.6),z:n.D-2},{id:"air",ko:`\uD568\uC7AC\uAE30 \uC57D ${i}\uB300`,en:`Air wing, about ${i} aircraft`,w:i*20,z:n.D+1},{id:"jp5",ko:"\uD56D\uACF5\uC720",en:"Aviation fuel",w:Math.round(28*n.L*r),z:.25*n.D,dw:!0},{id:"ord",ko:"\uD0C4\uC57D\xB7\uBB34\uC7A5",en:"Ordnance",w:Math.round(6.5*n.L*r),z:.3*n.D,dw:!0},{id:"def",ko:"\uC790\uCCB4 \uBC29\uC5B4 \uBB34\uAE30",en:"Self-defence weapons",w:s.c*7+s.m*9,z:n.D-3,kw:s.c*25+s.m*10},{id:"people",ko:"\uBE44\uD589\uB2E8 \uC778\uC6D0",en:"Air wing people",w:0,z:.6*n.D,crew:Math.round(2400*r)}]}function jp(n,t){let e=Math.max(0,t-n.B)*n.L*.6,i=Ln(n).v.kit.troops,s=Ze(n,"air"),r=Ze(n,"troops").f,a=Ln(n).v.look.spots,o=Math.round(a*2.2),l=i.cargo*r,c=Math.round(i.troops*r),h=Math.round(o*(s.h*12+s.j*14+s.t*22));return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310 \uB3CC\uCD9C\uBD80",en:"Flight deck outboard of the hull",w:Math.round(e*1.4),z:n.D-2},{id:"well",ko:"\uC6F0 \uB3C5\xB7\uCC28\uB7C9 \uAC11\uD310 \uAD6C\uC870",en:"Well deck and vehicle deck structure",w:Math.round(.012*n.L*n.B*n.D),z:.3*n.D},{id:"air",ko:`\uD56D\uACF5\uAE30 \uC57D ${o}\uB300`,en:`About ${o} aircraft`,w:h,z:n.D+1},{id:"cargo",ko:"\uC0C1\uB959\uAD70 \uCC28\uB7C9\xB7\uC7A5\uBE44\xB7\uBCF4\uAE09",en:"Landing force vehicles, kit and stores",w:l,z:.35*n.D,dw:!0},{id:"berths",ko:`\uC0C1\uB959\uAD70 \uAC70\uC8FC \uAD6C\uC5ED (${i.troops}\uBA85\uBD84)`,en:`Troop berths (${i.troops})`,w:Math.round(i.troops*1.3),z:.55*n.D},{id:"troops",ko:`\uC0C1\uB959\uAD70 \uC57D ${c}\uBA85`,en:`About ${c} embarked troops`,w:Math.round(c*.35),z:.55*n.D,dw:!0}]}function Jp(n,t){let e=Ze(n,"refit");return[...e.mis?[{id:"mis",ko:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300\xB7\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30",en:"Missile launchers and close-in guns",w:8*32+16*2+4*6,z:n.D+5}]:[],{id:"armour",ko:"\uC7A5\uAC11 (\uD604\uCE21 \uB760\xB7\uC7A5\uAC11 \uAC11\uD310\xB7\uBC14\uBCB3\xB7\uACA9\uBCBD)",en:"Armour (belt, armour deck, barbettes, bulkheads)",w:pb(n,t.arm),z:.45*n.D},{id:"turrets",ko:`3\uC5F0\uC7A5 \uC8FC\uD3EC\uD0D1 ${t.nTur}\uAE30`,en:`${t.nTur} triple main turrets`,w:t.turret*t.nTur,z:n.D+2.5},{id:"sec",ko:"\uBD80\uD3EC",en:"Secondary guns",w:t.sec*e.sec,z:n.D+4},{id:"aa",ko:"\uB300\uACF5\uD3EC\xB7\uC0AC\uACA9 \uC9C0\uD718 \uC7A5\uCE58",en:"Anti-aircraft guns and directors",w:e.aa,z:n.D+8}]}var Ln=n=>n&&n.cls&&Jn[n.cls]&&Jn[n.cls].variants[n.cv]?{c:Jn[n.cls],v:Jn[n.cls].variants[n.cv]}:null;function Yu(n,t,e={}){let i=Jn[n].variants[t],s=JSON.parse(JSON.stringify(i.d));return Object.assign(s,{cls:n,cv:t,hv:2,off:{},crewless:!1,name:e.name||s.name||""}),s.num||(s.num=""),s.form&&(s.form=Object.assign(Xr(s.hull,s.L),s.form)),s.kit={},lo(s),s}function lo(n){let t=Ln(n);t&&t.v.extra?n.extra=t.v.extra(n):delete n.extra}var Zu=.865;function ju(n,t){let e=.13*n,i=.27*n;return s=>{if(s>n-e){let r=(s-(n-e))/e;return t/2*Math.sqrt(Math.max(0,1-r*r))}if(s<i){let r=1-s/i;return t/2*Math.max(.05,1-Math.pow(r,1.45))}return t/2}}function Hc(n){let t=Ze(n,"vls"),e=6;return{n:t?t.n:e,dw:((t?t.n:e)-e)*25}}function Kp(n,t){let e=n.L,i=Zu*n.B,s=ju(e,i),r=240,a=0,o=0;for(let v=0;v<r;v++){let T=v/r*e,y=(v+1)/r*e,S=s(T),M=s(y);a+=Math.PI*((S+M)/2)**2*(y-T),o+=Math.PI*(S+M)*Math.hypot(y-T,M-S)}let l=a*1.025,c=l/1.117,h=119e-8,u=(n.vmax||20)*.5144,d=u*e/h,f=.075/(Math.log10(d)-2)**2,p=i/e,x=1.5*p**1.5+7*p**3,g=.5*1025*u*u*o*f*(1+x)*1.3,m=g*u/.7/1e6;return{sub:l,surf:c,V:a,S:o,Cf:f,k:x,P:m,LD:e/i,T:t&&t.T||i*.79,ref:t}}var zn=be.clamp;function j(n,t,e=0,i=0,s=0){let r=new Re(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var Yt=(n,t,e,i=16)=>new xs(n,t,e,i),ae=(n,t,e)=>new ne(n,t,e);function mn(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s),a&&n.rotateZ(a),r&&n.rotateY(r),n.translate(t,e,i),n}function vi(n,t){return j(es(n.map(e=>e.index?e.toNonIndexed():e)),t)}function ns(n,t=!0){let e=[],i=n[0].length,s=new V,r=new V,a=new V,o=u=>u.reduce((d,f)=>d.add(f),new V).multiplyScalar(1/i),l=n.map(o),c=(u,d,f,p)=>{if(a.crossVectors(s.subVectors(d,u),r.subVectors(f,u)),a.dot(p)<0){let x=d;d=f,f=x}e.push(u.x,u.y,u.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let u=0;u<n.length-1;u++){let d=n[u],f=n[u+1],p=l[u].clone().add(l[u+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let g=(x+1)%i,m=d[x].clone().add(d[g]).add(f[x]).add(f[g]).multiplyScalar(.25).sub(p);c(d[x],f[x],f[g],m),c(d[x],f[g],d[g],m)}}if(t&&n.length>1){let u=(f,p,x)=>{let g=p.clone().sub(x);for(let m=0;m<i;m++)c(p,f[m],f[(m+1)%i],g)},d=n.length-1;u(n[0],l[0],l[1]),u(n[d],l[d],l[d-1])}let h=new Ne;return h.setAttribute("position",new de(e,3)),h.computeVertexNormals(),h}function mb(n,t,e,i,s=0){let r=(a,o)=>new V(a,n,o);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function tm(n,t,e,i,s=0){let r=(a,o)=>new V(n,t+a,o);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function ce(n){return ns(n.map(t=>mb(t.y,t.x0,t.x1,t.hz,t.c||0)))}function Qp(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function Ju(n,t,e,i=.5){let s=(u,d)=>u+(d-u)*i,r=s(n.y,t.y),a=s(n.x0,t.x0),o=s(n.x1,t.x1),l=s(n.hz,t.hz),c,h;if(e==="f")c=new V(o,r,0),h=new V(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")c=new V(a,r,0),h=new V(-(t.y-n.y),t.x0-n.x0,0);else{let u=e==="s"?1:-1;c=new V((a+o)/2,r,u*l),h=new V(0,-u*(t.hz-n.hz),u*(t.y-n.y))}return{p:c,n:h.normalize(),x0:a,x1:o,hz:l}}function Di(n,t,e){let i=new qt,s=e*.42;i.add(j(Yt(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new qt;r.position.y=e*.16,r.add(j(Yt(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let a=new qt;return a.position.y=e*.08+s*.5,a.rotation.z=-.26,a.add(j(ae(e*.07,s,e),n.white,e*.05,0,0)),a.add(j(ae(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),a.add(j(ae(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(a),i.add(r),t.push({o:r,s:1.6}),i}function co(n,t,e=2.2){let i=new qt;i.add(j(ae(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new qt;return s.position.y=e*.12,s.add(j(Yt(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(j(ae(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function Ts(n,t){let e=new qt;return e.add(j(Yt(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(j(new Yn(t,14,10),n.white,0,t*1.45,0)),e}function Kn(n,t,e,i,s){return j(Yt(.025,.05,t,5),n.metal,e,i+t/2,s)}function ho(n,t){let e=new qt;e.add(j(Yt(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(j(ae(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=j(new Yn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function em(n){let t=new qt;t.add(j(Yt(.18,.26,.55,10),n.sup,0,.27,0)),t.add(j(ae(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(j(ae(.3,.5,.08),n.sup,0,.85,s));t.add(j(new Yn(.33,16,12),n.white,0,.95,0));let e=j(new Lr(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=j(new Lr(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function nm(n,t,e){let i=new qt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(E,F,R)=>({y:E,x0:a-o*F,x1:a+o*F,hz:l*F,c:Math.min(o,l)*F*R}),h=c(0,1,.16),u=c(s*.66,.8,.16),d=c(s*.66,.68,.16),f=c(s*.86,.58,.16);i.add(j(ce([h,u]),n.sup),j(ce([d,f]),n.sup)),i.add(j(ce([{...u,y:u.y-.05},{...u,y:u.y+.12,hz:u.hz+.05,x0:u.x0-.05,x1:u.x1+.05}]),n.sup));for(let E of["f","a","s","p"]){let F=Ju(h,u,E,.62),R=E==="f"||E==="a"?F.hz:(F.x1-F.x0)/2,N=Math.min(R*2*.8,s*.44,zn(r*.03,1.8,4.6)),z=new qt;z.add(j(ae(N*1.1,N*1.1,.14),n.sup,0,0,.04),j(ae(N,N,.1),n.panel,0,0,.13)),i.add(Qp(z,F.p,F.n,.02));let k=Ju(d,f,E,.5),w=E==="f"||E==="a"?k.hz:(k.x1-k.x0)/2,P=Math.min(w*2*.6,(f.y-d.y)*.7),I=new qt;I.add(j(ae(P*1.12,P*.8,.1),n.sup,0,0,.03),j(ae(P,P*.68,.08),n.panel,0,0,.09)),i.add(Qp(I,k.p,k.n,.02))}let p=Ju(h,u,"f",.2),x=Math.min(l*.9,2.2);i.add(j(ae(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let g=co(n,t,zn(r*.018,1.6,2.8));g.position.set(p.p.x+.75,p.p.y+.08,0),i.add(g);let m=Math.min(o,l)*.42,v=f.y;i.add(j(ce([{...f,y:v-.02},{...f,y:v+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(j(Yt(m,m,s*.07,16),n.panel,a,v+.2+s*.035,0));let T=v+.2+s*.07;i.add(j(Yt(m*.85,m,.18,16),n.sup,a,T+.09,0)),i.add(j(Yt(m*.7,m*.7,s*.05,16),n.white,a,T+.18+s*.025,0));let y=T+.18+s*.05,S=zn(s*.18,1.4,3.8);i.add(j(Yt(.07,m*.18,S,8),n.metal,a,y+S/2,0));let M=y+S*.4;i.add(j(ae(.14,.12,m*3),n.metal,a,M,0)),i.add(Kn(n,S*.5,a,M,m*1.4),Kn(n,S*.5,a,M,-m*1.4));let _=co(n,t,zn(r*.013,1.1,2));return _.position.set(a,y+S*.68,0),i.add(_),i.add(j(new Yn(.2,10,8),n.white,a,y+S+.1,0)),i.userData.top=y+S+.3,i}function im(n,t,e,i){let s=new qt,r=e*.28,a={y:0,x0:-t/2,x1:t/2,hz:e,c:r},o={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(j(ce([a,o]),n.sup)),s.add(j(ce([{...o,y:i-.02},{...o,y:i+.18,x0:o.x0-.08,x1:o.x1+.08,hz:o.hz+.08}]),n.sup));let l=(o.x0+o.x1)/2,c=o.x1-o.x0;for(let u of[-.22,.2])s.add(j(ae(c*.3,.12,o.hz*1.2),n.black,l+u*c,i+.15,0));let h=[];for(let u of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-o.hz)/i;for(let g=0;g<p;g++){let m=d+(f-d)*(g+.5)/p,v=e-x*m,T=-t*.32-t*.1*(m/i),y=t*.42,S=new ne(y,(f-d)/p*.55,.05);S.rotateX(-u*Math.atan(x)),S.translate(T+y/2,m,u*(v+.02)),h.push(S)}}return s.add(j(es(h),n.black)),s}function sm(n,t,e){let i=new qt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(y,S,M=.25)=>({y,x0:a-o*S,x1:a+o*S,hz:l*S,c:Math.min(o,l)*S*M}),h=c(0,1),u=c(s*.55,.62),d=c(s*.55,.5),f=c(s*.92,.34);i.add(j(ce([h,u]),n.sup),j(ce([d,f]),n.sup));let p=c(s*.55,.78,.3);i.add(j(ce([{...p,y:s*.55-.18},p]),n.sup));let x=co(n,t,zn(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let g=ho(n,zn(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=c(s*.92,.48,.3);i.add(j(ce([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let v=zn(r*.032,1.6,4.4),T=Di(n,t,v);return T.position.set(a,m.y+.2,0),i.add(T),i.add(j(ae(.14,.12,l*2.6),n.metal,a+o*.2,s*.8,0)),i.add(Kn(n,s*.3,a+o*.2,s*.8,l*1.2),Kn(n,s*.3,a+o*.2,s*.8,-l*1.2)),i.userData.top=m.y+.2+v*.65,i}function rm(n,t,e){let i=new qt,{mh:s,L:r,radar:a}=e,o=e.x,l=zn(r*.008,.12,.45);i.add(j(ce([{y:0,x0:o-l*1.6,x1:o+l*1.6,hz:l*1.4,c:l*.6},{y:s,x0:o-l*.7,x1:o+l*.7,hz:l*.6,c:l*.25}]),n.sup));let c=s*.72,h=zn(r*.045,.8,3.2);i.add(j(ae(l*.8,l*.6,h*2),n.sup,o,c,0)),i.add(Kn(n,s*.45,o,c,h*.95),Kn(n,s*.45,o,c,-h*.95));let u=Ts(n,zn(r*.009,.18,.5));u.position.set(o-l*2.2,c,h*.55),i.add(u),i.add(j(ae(l*4.4,l*.4,l*2),n.sup,o-l*1.4,c,h*.55));let d=s;if(a){let f=zn(r*.045,1.1,2.6),p=Di(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.65;let x=co(n,t,zn(r*.035,.8,1.8));x.position.set(o+l*1.2,c+.05,0),i.add(x),i.add(j(ae(l*4,l*.4,l*2.4),n.sup,o+l*1.6,c-.02,0))}else{let f=zn(r*.08,.9,2.4),p=co(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function am(n,t,e){let i=new qt,s=1.5+t*.037,r=1.1+t*.018,a=.9+t*.0118,o=t>=100?.35:.25,l=t>=70&&t<100,c=r*(l?.3:.14);i.add(j(Yt(r*.56,r*.6,o,20),n.sup,-s*.05,o/2,0)),i.add(j(ce([{y:o,x0:-s*.5,x1:s*.5,hz:r/2,c},{y:o+a*.5,x0:-s*.5,x1:s*(l?.36:.32),hz:r/2*.94,c:c*1.1},{y:o+a,x0:-s*.44,x1:s*(l?.02:.08),hz:r/2*(l?.62:.78),c:c*(l?1.3:1)}]),n.sup));let h=t*(t>=70?.062:.07),u=zn(t*85e-5,.03,.12),d=s*.36,f=o+a*.44,p=new qt;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(g,m,v,T,y)=>{let S=j(Yt(m,g,v,12),y);return S.rotation.z=-Math.PI/2,S.position.x=T+v/2,S};return p.add(j(ae(.3,a*.3,r*.22),n.dark,-.05,0,0)),p.add(x(u*3.2,u*2.6,h*.13,0,n.sup)),p.add(x(u*1.35,u,h,0,n.metal)),l?(p.add(x(u*1.7,u*1.7,h*.12,h*.42,n.metal)),p.add(x(u*1.5,u*1.5,h*.06,h*.94,n.metal))):t<70?p.add(x(u*1.9,u*1.9,h*.55,h*.12,n.metal)):p.add(x(u*1.6,u*1.6,h*.07,h*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:h,cal:t,base:i.rotation.y,px:d},i}function om(n,t,e){let i=new qt,s=t?1:.6;i.add(j(Yt(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(j(ce([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=j(Yt(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let o=j(Yt(.09,.09,.6,8),n.metal,.75,.72,-.08);o.rotation.z=-Math.PI/2,i.add(o)}i.add(j(ae(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let a=j(new Ce(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return a.rotation.y=Math.PI/2,i.add(a),e&&(i.rotation.y=Math.PI),i}function uo(n){let t=new qt;t.add(j(Yt(.62,.72,.9,16),n.sup,0,.45,0)),t.add(j(Yt(.7,.7,.15,16),n.metal,0,.97,0));for(let a of[-.5,.5])t.add(j(ae(.7,1.1,.16),n.white,.05,1.6,a));t.add(j(Yt(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(j(Yt(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(j(new Yn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(j(ae(.5,.45,.62),n.white,.3,2.55,0));let e=new qt;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=j(Yt(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=j(Yt(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=j(Yt(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function Gc(n){let t=new qt;t.add(j(Yt(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(j(ae(.8,1.2,.18),n.sup,0,1.45,s));let e=new qt;e.add(j(ae(2.2,1.15,1.3),n.sup));let i=j(new Ce(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(j(ae(.7,.35,.35),n.dark,.6,.72,.35),j(ae(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function lm(n,t,e=5){let i=new qt,s=.72,r=.42,a=.3,o=Math.max(1,Math.round(t/8)),l=Math.max(1,Math.floor((e+a)/(2*s+r+a))),c=Math.min(o>=4?4:o>=2?2:1,l),h=Math.ceil(o/c),u=4*s+.3,d=2*s+r,f=h*u+(h-1)*a+.6,p=c*d+(c-1)*a+.6;i.add(j(ce([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],g=[],m=[];for(let y=0;y<h;y++)for(let S=0;S<c;S++){if(y*c+S>=o)continue;let M=-f/2+.3+u/2+y*(u+a),_=-p/2+.3+d/2+S*(d+a);for(let E=0;E<4;E++)for(let F of[-1,1])x.push(mn(ae(s*.88,.07,s*.88),M-1.5*s+E*s,.19,_+F*(r/2+s/2))),m.push([M-1.5*s+E*s,_+F*(r/2+s/2)]);g.push(mn(ae(4*s-.1,.09,r*.6),M,.2,_))}let v=vi(x,n.hatch);v.castShadow=!1,i.add(v);let T=vi(g,n.dark);return T.castShadow=!1,i.add(T),i.userData.fx={kind:"vls",cells:m,top:.24},i}function cm(n,t){let e=new qt,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),a=.74,o=4.6,l=[];for(let c of[1,-1]){let h=new qt,u=new qt,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(a+.06),g=Math.floor(p/s)*(a+.06)+a/2;d.push(mn(ae(a,a,o),x,g,0)),f.push(mn(ae(a*.86,a*.86,.05),x,g,o/2+.02))}u.add(vi(d,n.canister),vi(f,n.dark)),u.add(j(ae(s*(a+.06)+.2,.12,o*.9),n.metal,0,-.06,0)),u.rotation.x=-.6,u.position.set(0,.7+r*.2,0),h.add(u),l.push({rack:u,x:(s-1)/2*(a+.06),y:a/2,z:o/2}),h.add(j(ae(s*(a+.06)+.25,.7,.2),n.sup,0,.35,-o*.32),j(ae(s*(a+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,o*.05)),h.add(j(ae(s*(a+.06)+.4,.15,o*.75),n.sup,0,.07,-o*.1)),h.position.x=c*(s*(a+.06)/2+.25),c<0&&(h.rotation.y=Math.PI),e.add(h)}return e.userData.fx={kind:"ssm",racks:l},e}function hm(n){let t=new qt;t.add(j(Yt(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(mn(Yt(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(mn(Yt(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(vi(e,n.canister),vi(i,n.sup));for(let s of[-.7,.9])t.add(j(ae(.14,1.15,1.25),n.sup,s,1,0));return t}function um(n){let t=new qt;t.add(j(Yt(.3,.38,.45,10),n.sup,0,.22,0));let e=new qt;e.position.set(0,.75,0),e.rotation.z=.7,e.add(j(ae(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(mn(Yt(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(vi(i,n.dark)),t.add(e),t}function fo(n){let t=new qt;t.add(j(ae(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(mn(ae(.06,2.3,.04),i*.52,1.3,1.23)),e.push(mn(ae(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(vi(e,n.containerDark)),t}function dm(n,t=7){let e=new qt,i=t*.18,s=t*.12,r=9,a=[],o=[];for(let c=0;c<=r;c++){let h=c/r,u=h<.6?1:Math.cos((h-.6)/.4*Math.PI/2)*.92+.08,d=(h-.5)*t,f=-s*(h<.7?1:1-(h-.7)/.3*.75),p=i*u;a.push([new V(d,f,0),new V(d,f*.45,p*.85),new V(d,0,p),new V(d,.05,0),new V(d,0,-p),new V(d,f*.45,-p*.85)]),o.push({x:d,z:p,r:t*.042*(h>.85?.85:1)})}e.add(j(ns(a),n.boat));for(let c of[1,-1]){let h=o.map(u=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new V(u.x,.08+Math.sin(p)*u.r,c*u.z+Math.cos(p)*u.r))}return d});e.add(j(ns(h),n.black))}e.add(j(ae(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let l=j(ae(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return l.rotation.z=.4,e.add(l),e.add(j(ae(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function Yr(n){let t=new qt,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([c,h,u,d])=>e.push(tm(c,h,u,d,Math.min(u,d)*.45))),t.add(j(ns(e),n.heli)),t.add(j(ce([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=j(ae(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(j(ce([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(j(ae(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new qt;r.position.set(-9.3,3.4,-.2),t.add(r);let a=[];for(let c=0;c<2;c++)a.push(mn(ae(2.7,.18,.04),0,0,0,0,0,c*Math.PI/2+.5));r.add(vi(a,n.black)),t.add(j(Yt(.15,.15,.5,8),n.metal,0,3.55,0));let o=new qt;o.position.set(0,3.82,0),t.add(o);let l=[];for(let c=0;c<4;c++)l.push(mn(ae(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,c*Math.PI/2+.45,0));o.add(vi(l,n.black)),o.add(j(Yt(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:o,tail:r,alt:17};for(let c of[-1.25,1.25])t.add(j(ae(1.2,.35,.6),n.heli,-.6,.9,c*.85)),t.add(j(Yt(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,c));return t.add(j(Yt(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(j(ae(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function fm(n){let t=new qt,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,a,o,l])=>e.push(tm(r,a,o,l,Math.min(o,l)*.4))),t.add(j(ns(e),n.heli)),t.add(j(Yt(.06,.06,.45,8),n.metal,0,1.55,0));let i=new qt;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(mn(ae(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(vi(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(j(ae(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(j(ae(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(j(ae(.05,.6,.05),n.metal,.4,.35,r*.8),j(ae(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}var Vc=be.clamp;function gm(n,t,e,i,s){let r=new qt,a=new Zi(n.map(([v,T])=>new Tt(v,-T))),o=new Ua(a,2);o.rotateX(-Math.PI/2);let l=o.attributes.position,c=[],h=n.map(v=>v[0]),u=n.map(v=>v[1]),d=Math.min(...h),f=Math.max(...h),p=Math.min(...u),x=Math.max(...u);for(let v=0;v<l.count;v++)c.push((l.getX(v)-d)/(f-d),1-(l.getZ(v)-p)/(x-p));o.setAttribute("uv",new de(c,2)),o.translate(0,t,0);let g=j(o,i);g.castShadow=!1,r.add(g);let m=new Os(a,{depth:e,bevelEnabled:!1,curveSegments:2});return m.rotateX(-Math.PI/2),m.translate(0,t-e-.02,0),r.add(j(m,s)),{g:r,box:{x0:d,x1:f,z0:p,z1:x}}}function xm(n){let t=0;for(let e=0;e<=40;e++)t=Math.max(t,n.deckH(e/40));return t}function _m(n,t,e,i,s,r,a){let o=n.map(([c,h])=>new V(c,t,h)),l=n.map(([c,h])=>new V(Vc(c,s,r),e,Vc(h,-i,i)));return j(ns([o,l],!1),a)}function gb(n,t,e){let i=0;for(let s=0;s<n.length;s++){let[r,a]=n[s],[o,l]=n[(s+1)%n.length];if((t-r)*(t-o)>0||r===o)continue;let c=a+(t-r)/(o-r)*(l-a);i=Math.max(i,e*c)}return i}function vm(n,t,e,i,s,r,a,o,l,c,h){let u=gb(i,s,r)+o/2-1.5,d=Math.min(s,e.stemX(l)-1.5),f=Math.max(1,Math.min(c,e.hb(d,l)-.2));n.add(j(new ne(o,1,o),t.sup,s,a-.5,r*u));let p=(v,T,y)=>new V(v,T,r*y),x=[p(s-o/2,a-1,u-o/2),p(s+o/2,a-1,u-o/2),p(s+o/2,a-1,u+o/2),p(s-o/2,a-1,u+o/2)],g=[p(d-o*.35,l,f-.3),p(d+o*.35,l,f-.3),p(d+o*.35,l,f+.2),p(d-o*.35,l,f+.2)];n.add(j(ns([x,g]),t.sup));let m=h==="c"?uo(t):Gc(t);m.position.set(s,a,r*u),n.add(m)}function ym(n,t,e,i){let s=t,r=Math.round(t*(n.z1-n.z0)/(n.x1-n.x0)),a=(typeof document!="undefined"?document:null).createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),l=s/(n.x1-n.x0);e(o,(u,d)=>[(u-n.x0)*l,(d-n.z0)*l],l,s,r);let h=new di(a);return h.colorSpace=tn,h.anisotropy=8,h}function yi(n,t,e,i,s,r){n.strokeStyle=s,n.lineWidth=i,n.setLineDash(r||[]),n.beginPath(),e.forEach(([a,o],l)=>{let[c,h]=t(a,o);l?n.lineTo(c,h):n.moveTo(c,h)}),n.stroke(),n.setLineDash([])}function bm(n,t,e,i=9e3){for(let s=0;s<i;s++)n.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,n.fillRect(Math.random()*t,Math.random()*e,3,3)}var po=null;function Ku(n,t=!1){let e=t?"s":"f";if(po=po||{},!po[e]){let a=[],o=(g,m,v,T)=>{let S=[];for(let M=0;M<8;M++){let _=M/8*Math.PI*2;S.push(new V(g,m+Math.sin(_)*T,Math.cos(_)*v))}return S};[[8.6,1.9,.04,.04],[7.4,1.95,.35,.35],[5,2.05,.7,.62],[1,2,1.15,.6],[-4.5,1.95,1.1,.55],[-7.8,1.9,.55,.45]].forEach(g=>a.push(o(...g)));let l=ns(a),c=new Ne,h=t?6.2:3.8,u=[];for(let g of[1,-1])u.push(2.2,2,0,-3.6,2,g*h,-4.6,2,g*h,2.2,2,0,-4.6,2,g*h,-4.8,2,0);c.setAttribute("position",new de(u,3)),c.computeVertexNormals();let d=[];for(let g of[1,-1])d.push(mn(new ne(2.6,2.6,.08),-6.2,3.2,g*.9,g*.35,0,-.2));let f=[];for(let g of[1,-1])f.push(mn(new ne(2.2,.06,2.2),-7.4,2,g*1.6,0,0,0));let p=[mn(new ne(.15,1.5,.15),6,1.1,0),mn(new ne(.2,1.6,.2),-1.5,1.1,1.2),mn(new ne(.2,1.6,.2),-1.5,1.1,-1.2)],x=g=>{let m=es(g.map(v=>{let T=v.index?v.toNonIndexed():v.clone(),y=new Ne;return y.setAttribute("position",T.attributes.position),y}));return m.computeVertexNormals(),m};po[e]={body:l,wing:x([c,...f]),fin:x(d),gear:x(p)}}let i=new qt,s=po[e];i.add(j(s.body,n.jet),j(s.wing,n.jet),j(s.fin,n.jet),j(s.gear,n.dark));let r=j(new Yn(.55,10,6),n.glass,4.8,2.5,0);return r.scale.set(2.2,.8,.9),i.add(r),i}function xb(n){let t=new qt;t.add(j(Yt(.9,1,17,10).rotateZ(Math.PI/2),n.jet,0,2.2,0)),t.add(j(new ne(3,.25,12.6),n.jet,.8,2.7,0)),t.add(j(Yt(3.6,3.6,.6,24),n.white,-1,4.6,0)),t.add(j(new ne(.4,1.6,.4),n.jet,-1,3.6,0));for(let e of[-2.6,-.9,.9,2.6])t.add(j(new ne(1.6,2.4,.1),n.jet,-8,3,e));return t}function _b(n){let t=Ku(n,!0);return t.scale.setScalar(.82),t}function vb(n){let t=new qt;t.add(j(Yt(1,1.2,15,10).rotateZ(Math.PI/2),n.heli,0,2.2,0)),t.add(j(new ne(2.4,.3,9),n.heli,.5,3.4,0)),t.add(j(new ne(2.6,2.6,.12),n.heli,-7,3.4,0));for(let e of[-4.5,4.5])t.add(j(Yt(.6,.6,3,8).rotateZ(Math.PI/2),n.heli,.8,3.4,e));return t}function yb(n,t){let e=Yt(t,t,.3,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),j(e,n.panel)}function Mm(n,t,e,i,s){let r=new qt,a=[],o=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=xm(h)+.4,d=Math.max(n.B/2+2,c*.33),f=-(c-d),p=9*Math.PI/180,x=l*.02,g=l*.62,m=[[-l*.012,d*.86],[-l*.012,-d*.7],[l*.1,f*.62],[l*.38,f],[l*.5,f*.97],[l*.6,f*.55],[l*.75,-d*.86],[l*.95,-d*.62],[l*1.035,-d*.28],[l*1.045,d*.08],[l*1.03,d*.46],[l*.88,d*.92],[l*.7,d],[l*.3,d],[l*.05,d*.95]],v=s.elev.map(([B,$])=>({s:B,x:l*$,l:21,w:16})),T=gm(m,u,3.2,null,e.sup),y=T.box,S=ym(y,2048,(B,$,U,X,Z)=>{B.fillStyle="#41464c",B.fillRect(0,0,X,Z),bm(B,X,Z,14e3);let it=at=>[at,d*.1-(at-x)*Math.tan(p)-c*.12],rt=26,nt=(at,yt)=>{let[gt,lt]=it(at);return[gt-yt*Math.sin(p),lt-yt*Math.cos(p)]};yi(B,$,[nt(x,0),nt(g,0)],.5*U,"#f2f2ee",[6*U,4*U]);for(let at of[-rt/2,rt/2])yi(B,$,[nt(x,at),nt(g,at)],.45*U,"#f2f2ee");yi(B,$,[nt(x,-rt/2-2),nt(x,rt/2+2)],.6*U,"#f2f2ee");for(let at=0;at<3;at++)yi(B,$,[nt(l*.11+at*13,-rt/2),nt(l*.11+at*13,rt/2)],.25*U,"#bfc3c7");for(let at of[d*.36,-d*.24])yi(B,$,[[l*.74,at],[l*1,at*.86]],.55*U,"#202326");for(let at of[-6,8])yi(B,$,[nt(l*.36,at),nt(l*.6,at)],.55*U,"#202326");if(yi(B,$,[nt(x,-rt/2-3),nt(g,-rt/2-3)],.35*U,"#c9302c",[3*U,3*U]),yi(B,$,[[l*.06,d*.62],[l*.94,d*.62]],.3*U,"#e3b52b"),v.forEach(at=>{let yt=at.s==="s"?d-at.w:at.s==="p"?f*.92:-at.w/2,[gt,lt]=$(at.x-at.l/2,yt);B.strokeStyle="#d7d9db",B.lineWidth=.3*U,B.strokeRect(gt,lt,at.l*U,at.w*U)}),n.num){B.save();let[at,yt]=$(l*.965,d*.05);B.translate(at,yt),B.rotate(Math.PI/2),B.font=`900 ${Math.round(11*U)}px Arial, sans-serif`,B.fillStyle="#f2f2ee",B.textAlign="center",B.textBaseline="middle",B.fillText(String(n.num).slice(0,3),0,0),B.restore()}});T.g.children[0].material=new an({map:S,roughness:.88,metalness:.04}),r.add(T.g),r.add(_m(m,u-3.2,u-11,n.B/2-.5,l*.03,h.stemX(u-11)-2,e.sup)),v.forEach(B=>{if(B.s==="c")return;let $=B.s==="s"?1:-1,U=$*(n.B/2+.6),X=j(new Ce(B.l*.9,7),e.door,B.x,u-7.5,U);X.rotation.y=$>0?0:Math.PI,X.castShadow=!1,r.add(X)});let M=l*(1-s.island),_=l*s.islandL,E=s.ford?8.5:10,F=d-E/2-1.5,R=s.ford?22:26,N=ce([{y:u,x0:M-_/2,x1:M+_/2,hz:E/2,c:.8},{y:u+R*.55,x0:M-_/2,x1:M+_/2-1,hz:E/2,c:.8}]),z=new qt;z.position.z=F,r.add(z),z.add(j(N,e.sup)),z.add(j(ce([{y:u+R*.55,x0:M-_*.42,x1:M+_*.35,hz:E/2*.9,c:.6},{y:u+R*.85,x0:M-_*.4,x1:M+_*.3,hz:E/2*.86,c:.6}]),e.sup)),z.add(j(ce([{y:u+R*.85,x0:M-_*.15,x1:M+_*.38,hz:E/2*1.02,c:.5},{y:u+R,x0:M-_*.12,x1:M+_*.34,hz:E/2*.98,c:.5}]),e.sup));for(let[B,$,U]of[[u+R*.93,M-_*.12,M+_*.36],[u+R*.72,M-_*.4,M+_*.33]]){for(let Z of[1,-1]){let it=j(new Ce(U-$,1.3),e.win,($+U)/2,B,Z*(E/2*.98+.05));it.rotation.y=Z>0?0:Math.PI,it.castShadow=!1,z.add(it)}let X=j(new Ce(E*.9,1.3),e.win,U+.1,B,0);X.rotation.y=Math.PI/2,X.castShadow=!1,z.add(X)}if(n.num)for(let B of[1,-1]){let $=j(new Ce(9,4.5),new an({map:i.hullNumberTex(String(n.num).slice(0,3)),transparent:!0,depthWrite:!1}),M-_*.15,u+R*.33,B*(E/2+.08));$.rotation.y=B>0?0:Math.PI,$.castShadow=!1,z.add($)}let k=M+_*.05,w;if(s.ford){z.add(j(ce([{y:u+R,x0:M-_*.3,x1:M+_*.34,hz:E/2*.95,c:.6},{y:u+R+6.5,x0:M-_*.26,x1:M+_*.28,hz:E/2*.85,c:.6}]),e.sup));let B=u+R+3.4,$=_*.31,U=E/2*.9;for(let[X,Z]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let it=yb(e,2.6),rt=new V(M+X*$-(X<0?_*.02:0),B,Z*U*.55),nt=new V(X,.2,Z).normalize();it.position.copy(rt).addScaledVector(nt,.3),it.lookAt(rt.clone().addScaledVector(nt,10)),z.add(it)}w=6.5+7,z.add(j(Yt(.3,.45,7,8),e.metal,k,u+R+6.5+3.5,0)),z.add(j(new ne(.3,.25,6),e.metal,k,u+R+6.5+4.5,0))}else{w=17,z.add(j(ce([{y:u+R,x0:k-1.6,x1:k+1.6,hz:1.4,c:.4},{y:u+R+w,x0:k-.35,x1:k+.35,hz:.3,c:.1}]),e.metal));for(let U of[.45,.75])z.add(j(new ne(.3,.25,9-U*4),e.metal,k,u+R+w*U,0));let B=Di(e,a,5.6);B.position.set(k,u+R+w,0),z.add(B);let $=Di(e,a,4.4);$.position.set(M-_*.38,u+R*.85,0),z.add($);for(let[U,X,Z]of[[.3,.86,1.2],[-.1,.92,.9],[.15,1,.8]]){let it=Ts(e,Z);it.position.set(M+_*U,u+R*X,-E*.3),z.add(it)}}let P=Ts(e,1.1);P.position.set(M-_*.3,u+R*.85,E*.25),z.add(P),z.add(Kn(e,6,k,u+R+w*.75,3.5),Kn(e,6,k,u+R+w*.75,-3.5));let I=[],b=Math.round(Ze(n,"air").n/3.8);for(let B=0;B<9;B++)I.push([l*(.93-B*.05),d-9,-2.3]);for(let B=0;B<8;B++)I.push([l*(.45-B*.045),d-9,-2.3]);for(let B=0;B<6;B++)I.push([l*(.9-B*.05),-d*.5,2.4]);I.slice(0,b).forEach(([B,$,U])=>{if(Math.abs(B-M)<_*.7&&$>0)return;let X=Ku(e);X.position.set(B,u,$),X.rotation.y=U,r.add(X)});for(let B of[d*.36,-d*.24]){let $=Ku(e,!0);$.position.set(l*.8,u,B),r.add($)}let A=xb(e);A.position.set(l*.66,u,d-10),A.rotation.y=-2.2,r.add(A);let L=Yr(e);L.position.set(l*.18,u,d-9),L.rotation.y=-1.6,r.add(L);let O=Yr(e);O.position.set(l*.12,u,d-9),O.rotation.y=-1.6,O.userData.fx=null,r.add(O);let H=Ze(n,"def").c>2?[[.6,1,"c"],[.62,-1,"s"],[.25,1,"s"],[.3,-1,"c"]]:[];for(let[B,$,U]of[[.9,1,"c"],[.88,-1,"s"],[.04,1,"s"],[.06,-1,"c"],...H])vm(r,e,h,m,l*B,$,u-4,7,u-11,n.B/2-.5,U);return r.traverse(B=>{B.userData&&B.userData.fx&&o.push(Object.assign({o:B,home:B.position.clone(),rot:B.rotation.y},B.userData.fx))}),r.userData={fx:o,anim:a,mastTop:u+R+w,xa:M-_/2,xb:M+_/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function Sm(n,t,e,i,s){let r=new qt,a=[],o=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=xm(h)+.3,d=Math.max(n.B/2,c*.52),f=-(c-d),p=[[-l*.005,d*.96],[-l*.005,f*.96],[l*.8,f],[l*.94,f*.82],[l*1.01,f*.5],[l*1.012,d*.5],[l*.94,d*.82],[l*.8,d]],x=gm(p,u,2.4,null,e.sup),g=x.box,m=s.elev.map(([b,A])=>({s:b,x:l*A,l:b==="c"?20:15,w:b==="c"?14:13})),v=f*.42,T=ym(g,2048,(b,A,L,O,H)=>{b.fillStyle="#464b51",b.fillRect(0,0,O,H),bm(b,O,H,11e3),yi(b,A,[[l*.02,v],[l*.98,v]],.5*L,"#f2f2ee",[5*L,4*L]),yi(b,A,[[l*.02,v-11],[l*.98,v-11]],.3*L,"#f2f2ee"),yi(b,A,[[l*.02,d-4],[l*.98,d-4]],.3*L,"#e3b52b");let B=s.spots;for(let $=0;$<B;$++){let U=l*(.1+.8*($+.5)/B),[X,Z]=A(U,v),it=7.5*L;b.strokeStyle="#f2f2ee",b.lineWidth=.35*L,b.beginPath(),b.arc(X,Z,it,0,7),b.stroke(),b.font=`700 ${Math.round(5*L)}px Arial`,b.fillStyle="#f2f2ee",b.textAlign="center",b.textBaseline="middle",b.save(),b.translate(X,Z),b.rotate(Math.PI/2),b.fillText(String($+1),0,0),b.restore()}if(m.forEach($=>{let U=$.s==="c"?-$.w/2+v*.2:$.s==="s"?d-$.w:f,[X,Z]=A($.x-$.l/2,U);b.strokeStyle="#d7d9db",b.lineWidth=.3*L,b.strokeRect(X,Z,$.l*L,$.w*L)}),n.num){b.save();let[$,U]=A(l*.9,d*.12);b.translate($,U),b.font=`900 ${Math.round(Math.min(7.5,c*.22)*L)}px Arial`,b.fillStyle="#f2f2ee",b.textAlign="center",b.textBaseline="middle",b.fillText(String(n.num).slice(0,4),0,0),b.restore()}});x.g.children[0].material=new an({map:T,roughness:.88,metalness:.04}),r.add(x.g),c>n.B+2&&r.add(_m(p,u-2.4,u-8,n.B/2-.4,l*.02,h.stemX(u-8)-1,e.sup));let y=l*s.island,S=l*s.islandL,M=8.5,_=d-M/2-1,E=l>220?19:16,F=new qt;F.position.z=_,r.add(F),F.add(j(ce([{y:u,x0:y-S/2,x1:y+S/2,hz:M/2,c:.8},{y:u+E*.5,x0:y-S/2+.5,x1:y+S/2-1.2,hz:M/2*.95,c:.7}]),e.sup)),F.add(j(ce([{y:u+E*.5,x0:y+S*.05,x1:y+S*.44,hz:M/2*.92,c:.6},{y:u+E,x0:y+S*.08,x1:y+S*.4,hz:M/2*.88,c:.6}]),e.sup));for(let b of[1,-1]){let A=j(new Ce(S*.3,1.2),e.win,y+S*.24,u+E*.88,b*(M/2*.88+.05));A.rotation.y=b>0?0:Math.PI,A.castShadow=!1,F.add(A)}let R=j(new Ce(M*.8,1.2),e.win,y+S*.4+.08,u+E*.88,0);R.rotation.y=Math.PI/2,R.castShadow=!1,F.add(R);for(let b=0;b<s.funnels;b++){let A=y-S*(.12+b*.26);F.add(j(ce([{y:u+E*.5,x0:A-3,x1:A+3,hz:M/2*.8,c:.8},{y:u+E*.95,x0:A-3.4,x1:A+1.8,hz:M/2*.7,c:.7}]),e.sup)),F.add(j(new ne(3,.2,M*.5),e.black,A-.8,u+E*.95+.05,0))}let N=y+S*.18,z=12;F.add(j(ce([{y:u+E,x0:N-1.3,x1:N+1.3,hz:1.2,c:.3},{y:u+E+z,x0:N-.3,x1:N+.3,hz:.25,c:.1}]),e.metal)),F.add(j(new ne(.3,.25,7),e.metal,N,u+E+z*.6,0));let k=Di(e,a,4.2);k.position.set(N,u+E+z,0),F.add(k);let w=Ts(e,.9);if(w.position.set(y-S*.42,u+E*.5,1.5),F.add(w),n.num)for(let b of[1,-1]){let A=j(new Ce(8,4),new an({map:i.hullNumberTex(String(n.num).slice(0,4)),transparent:!0,depthWrite:!1}),y+S*.25,u+E*.3,b*(M/2+.08));A.rotation.y=b>0?0:Math.PI,A.castShadow=!1,F.add(A)}let P=j(new Ce(n.B*.62,u*.42),e.door,-.06,t.h.T+u*.21,0);P.rotation.y=-Math.PI/2,P.castShadow=!1,r.add(P),r.add(j(new ne(.3,.5,n.B*.66),e.metal,-.1,t.h.T+u*.42+.2,0));let I=s.spots;for(let b=0;b<I;b++){let A=l*(.1+.8*(b+.5)/I),L,O=Ze(n,"air"),H=(b+.5)/I;H<O.j?L=_b(e):H<O.j+O.t?L=vb(e):L=Yr(e),b>0&&L.userData.fx&&(L.userData.fx=null),L.position.set(A,u,v),L.rotation.y=Math.PI/2+.6,r.add(L)}for(let[b,A,L]of[[.92,-1,"c"],[.9,1,"s"],[.03,1,"c"],[.03,-1,"s"]])vm(r,e,h,p,l*b,A,u-3.1,6,u-9,n.B/2-.4,L);return r.traverse(b=>{b.userData&&b.userData.fx&&o.push(Object.assign({o:b,home:b.position.clone(),rot:b.rotation.y},b.userData.fx))}),r.userData={fx:o,anim:a,mastTop:u+E+z,xa:y-S/2,xb:y+S/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function Zr(n,t,e=1){let i=new qt,s=(t>=450?14.7:12.6)*e,r=s*1.2,a=s*.27,o=t/1e3*(t>=450?45:50)*.95;i.add(j(Yt(s*.47,s*.47,1.6,28),n.sup,0,-.6,0)),i.add(j(ce([{y:0,x0:-r*.5,x1:r*.42,hz:s/2,c:s*.1},{y:a,x0:-r*.48,x1:r*.2,hz:s/2*.93,c:s*.08}]),n.sup));for(let h of[1,-1])i.add(j(Yt(.45*e,.45*e,2.2*e,10).rotateX(Math.PI/2),n.sup,-r*.28,a*.7,h*(s/2+.8)));let l=new qt;l.position.set(r*.34,a*.45,0),i.add(l);let c=t/1e3*1.1;for(let h of[-s*.27,0,s*.27]){let u=j(Yt(c*.75,c*1.25,o,14),n.metal);u.rotation.z=-Math.PI/2,u.position.set(o/2,0,h),l.add(u),l.add(j(new ne(1.4*e,1.8*e,1.4*e),n.dark,0,0,h))}return l.rotation.z=.035,i.userData.fx={kind:"gun",pv:l,muzzle:o,cal:t,base:0,px:r*.34},i}function pm(n){let t=new qt;t.add(j(ce([{y:0,x0:-2.4,x1:2.2,hz:1.7,c:.5},{y:2.4,x0:-2.3,x1:1.2,hz:1.5,c:.5}]),n.sup));for(let e of[-.6,.6]){let i=j(Yt(.09,.13,6.2,8),n.metal,4.2,1.2,e);i.rotation.z=-Math.PI/2,t.add(i)}return t}function mm(n){let t=new qt;t.scale.setScalar(1.35),t.add(j(Yt(1.1,1.2,.9,10),n.sup,0,.45,0));for(let e of[-.45,-.15,.15,.45]){let i=j(Yt(.05,.05,2.8,6),n.metal,1.4,1.2,e);i.rotation.z=-Math.PI/2+.4,t.add(i)}return t}function wm(n,t,e,i,s){let r=new qt,a=[],o=[],l=n.L,c=t.parts[0],h=s.style==="yamato"?460:406,u=Object.assign({},e,{deck:e.teak});r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.teak}));let d=w=>c.deckH(Vc(w/l,0,1)),f=w=>c.hb(w,c.deckH(Vc(w/l,0,1))-.001);{let w=[],I=c.stemX(n.D*.98)-1;for(let A of[1,-1]){let L=null;for(let O=0;O<=160;O++){let H=.5+(I-.5)*O/160,B=d(H),$=A*Math.max(.2,f(H)-.15);w.push(H,B,$,H,B+1,$),L&&w.push(L[0],L[1]+1,L[2],H,B+1,$,L[0],L[1]+.5,L[2],H,B+.5,$),L=[H,B,$]}}let b=new Ne;b.setAttribute("position",new de(w,3)),r.add(new Us(b,e.rail))}let[p,x,g]=s.turrets,m=h>=450?1.1:1,v=Zr(e,h,m);v.position.set(l*p,d(l*p)+1.6,0),r.add(v);let T=d(l*x)+1.6+3.4;r.add(j(Yt(6.6*m,6.9*m,4,28),e.sup,l*x,T-2.2,0));let y=Zr(e,h,m);y.position.set(l*x,T,0),r.add(y);let S=Zr(e,h,m);S.position.set(l*g,d(l*g)+1.6,0),S.rotation.y=Math.PI,S.userData.fx.base=Math.PI,r.add(S);let M=l*(g+.07),_=l*(x-.07),E=d(l*.45),F=f(l*.45)*(s.style==="yamato"?.62:.55);r.add(j(ce([{y:E-.3,x0:M,x1:_,hz:F,c:2},{y:E+3,x0:M+.5,x1:_-.5,hz:F*.96,c:2}]),e.sup));let R=E+3,N=R;if(s.style==="iowa"){let w=l*.585;r.add(j(ce([{y:R,x0:w-4,x1:w+4,hz:4.5,c:2.4},{y:R+5,x0:w-4,x1:w+4,hz:4.5,c:2.4}]),e.sup));let P=l*.555,I=[[0,15,9],[5,12,8],[10,10,7],[14.5,8,5.6],[18.5,6,4.4],[22,4.4,3.2]];I.forEach(([X,Z,it],rt)=>{let nt=I[rt+1];if(nt&&(r.add(j(ce([{y:R+X,x0:P-Z/2,x1:P+Z/2,hz:it/2,c:it*.18},{y:R+nt[0],x0:P-Z/2,x1:P+Z/2-.4,hz:it/2*.98,c:it*.18}]),e.sup)),r.add(j(new ne(Z+1.6,.25,it+1.6),e.sup,P,R+nt[0],0)),rt>=2)){let at=j(new Ce(it*.9,1.1),e.win,P+Z/2+.03,R+nt[0]-1.1,0);at.rotation.y=Math.PI/2,at.castShadow=!1,r.add(at)}});let b=ho(e,1.6);b.position.set(P+1,R+22,0),r.add(b),r.add(j(new ne(1.4,1.2,11),e.sup,P+1,R+23.6,0));let A=P-5,L=34;for(let[X,Z]of[[1.5,0],[-2,2.4],[-2,-2.4]]){let it=j(Yt(.3,.45,L-3,8),e.sup);it.position.set(A+X*.5,R+(L-3)/2,Z*.5),it.rotation.set(Z*.025,0,-X*.02),r.add(it)}r.add(j(new ne(.35,.3,10),e.sup,A,R+L-6,0));let O=Di(e,a,4.6);O.position.set(A,R+L-3,0),r.add(O),N=R+L+2,s.funnels.forEach((X,Z)=>{let it=l*X,rt=Z?11:13;r.add(j(ce([{y:R,x0:it-5,x1:it+5,hz:3.6,c:2},{y:R+rt,x0:it-5.2,x1:it+3.8,hz:3.4,c:1.9}]),e.sup)),r.add(j(ce([{y:R+rt,x0:it-5.4,x1:it+3.6,hz:3.5,c:1.9},{y:R+rt+.8,x0:it-5.6,x1:it+2.6,hz:3.3,c:1.8}]),e.black))});let H=l*.36;r.add(j(ce([{y:R,x0:H-7,x1:H+7,hz:F*.6,c:1.5},{y:R+6,x0:H-5,x1:H+6,hz:F*.5,c:1.5}]),e.sup));let B=ho(e,1.4);B.position.set(H-2,R+6,0),r.add(B),r.add(j(Yt(.35,.5,20,8),e.sup,H+3,R+6+10,0)),r.add(j(new ne(.3,.3,8),e.sup,H+3,R+22,0));let $=Ze(n,"refit"),U=$&&$.mis?3:5;if($&&$.mis){for(let X of[1,-1])for(let Z=0;Z<4;Z++){let it=j(new ne(6.2,2.2,2.6),e.sup,l*(.335+Z%2*.03),R+1.1+(Z>1?2.3:0),X*(F-3.2));r.add(it)}for(let X of[1,-1]){let Z=j(new ne(5.2,1.6,2.4),e.canister,l*.47,R+9.5,X*3.3);Z.rotation.z=.5,r.add(Z)}for(let[X,Z,it]of[[.6,1,10],[.6,-1,10],[.37,1,6],[.37,-1,6]]){let rt=uo(e);rt.position.set(l*X,R+it,Z*4.2),r.add(rt)}}for(let X of[1,-1])for(let Z=0;Z<U;Z++){let it=l*(.4+Z*.045)+(U<5?l*.09:0),rt=pm(e);rt.scale.setScalar(1.35),rt.position.set(it,Z===2?R+3:R,X*(F-2.2)),rt.rotation.y=X*(Z<2?-.9:-1.2)*(Z<3?1:-1)*0+(X>0?-Math.PI/2.4:Math.PI/2.4),r.add(rt)}}else{let w=l*.545,P=[[0,18,14],[6,14,11.5],[12,11,9.5],[18,9,8],[24,7.4,6.8],[29,6,5.6],[33,4.6,4.4]];P.forEach(([U,X,Z],it)=>{let rt=P[it+1];if(rt&&(r.add(j(ce([{y:R+U,x0:w-X/2,x1:w+X/2,hz:Z/2,c:Z*.32},{y:R+rt[0],x0:w-rt[1]/2-.4,x1:w+rt[1]/2+.4,hz:rt[2]/2+.3,c:Z*.3}]),e.sup)),it%2===1&&r.add(j(ce([{y:R+rt[0]-.2,x0:w-X/2-.8,x1:w+X/2+.8,hz:Z/2+.8,c:Z*.3},{y:R+rt[0],x0:w-X/2-.8,x1:w+X/2+.8,hz:Z/2+.8,c:Z*.3}]),e.sup)),it>=3)){let nt=j(new Ce(Z*.7,.9),e.win,w+X/2+.05,R+U+2.2,0);nt.rotation.y=Math.PI/2,nt.castShadow=!1,r.add(nt)}});let I=R+33;r.add(j(new ne(3,2.4,4),e.sup,w,I+1.2,0)),r.add(j(Yt(.7,.7,15,10).rotateX(Math.PI/2),e.sup,w-.6,I+2.8,0));let b=ho(e,1.6);b.position.set(w+1.6,I+2.4,0),r.add(b),r.add(j(Yt(.25,.3,8,6),e.sup,w-1.6,I+6,0)),N=I+10;let A=l*s.funnels[0],L=(U,X,Z,it)=>({y:R+U,x0:A-Z/2-X,x1:A+Z/2-X,hz:it/2,c:it*.42});r.add(j(ce([L(0,0,14,10.5),L(9,3.2,11.5,8.6),L(16,6.4,9,7)]),e.sup)),r.add(j(ce([L(16,6.4,9.2,7.2),L(17,6.8,9.2,7.2)]),e.black));let O=l*.4;r.add(j(ce([{y:R,x0:O-5,x1:O+5,hz:4,c:1.5},{y:R+8,x0:O-3.5,x1:O+3.5,hz:3,c:1.2}]),e.sup)),r.add(j(Yt(.4,.6,22,8),e.sup,O-6,R+11,0)),r.add(j(new ne(.3,.3,10),e.sup,O-6,R+18,0));let H=Zr(e,155,.56);H.position.set(l*.6,R+1.2,0),r.add(H),H.userData.fx=null;let B=Zr(e,155,.56);B.position.set(l*.335,R+1.2,0),B.rotation.y=Math.PI,r.add(B),B.userData.fx=null;let $=Ze(n,"refit");if($&&$.sec>=4)for(let U of[1,-1]){let X=Zr(e,155,.5);X.position.set(l*.47,R+.6,U*(F-4.5)),X.rotation.y=U>0?-Math.PI/2.2:Math.PI/2.2,X.userData.fx=null,r.add(X)}for(let U of[1,-1]){let X=l*.06,Z=j(new ne(19,.8,1.1),e.metal,X,d(X)+1,U*f(X)*.55);Z.rotation.y=U*.35,r.add(Z)}r.add(j(Yt(.5,.7,6,8),e.sup,1.5,d(1.5)+3,0));{let U=j(new ne(14,.5,.5),e.sup,7.5,d(1.5)+6.5,0);U.rotation.z=.35,r.add(U)}for(let[U,X]of[[l*.1,3.5],[l*.1,-3.5]]){let Z=new qt;Z.add(j(Yt(.6,.6,9,8).rotateZ(Math.PI/2),e.heli,0,2.2,0),j(new ne(2,.15,11),e.heli,.6,3,0),j(new ne(6,.5,.5),e.heli,0,.6,1.6),j(new ne(6,.5,.5),e.heli,0,.6,-1.6)),Z.position.set(U,d(U),X),Z.rotation.y=.2,r.add(Z)}for(let U of[1,-1])for(let X=0;X<3;X++){let Z=pm(e);Z.scale.setScalar(1.15),Z.position.set(l*(.44+X*.04),R,U*(F-2.4)),Z.rotation.y=U>0?-Math.PI/2.3:Math.PI/2.3,r.add(Z)}}let z=Ze(n,"refit"),k=z&&z.aa>600?16:z&&z.mis?4:8;for(let w of[1,-1])for(let P=0;P<k;P++){let I=mm(e),b=P>=8;I.position.set(l*(.36+P%8*.03+(b?.015:0)),E+3.05+0,w*(F-.9-(b?2.4:0))),I.rotation.y=w>0?-Math.PI/2:Math.PI/2,r.add(I)}if(z&&z.aa>600)for(let w of[1,-1])for(let P=0;P<10;P++){let I=mm(e);I.position.set(l*(.7+P*.022),d(l*(.7+P*.022))+.1,w*(f(l*(.7+P*.022))-1.6)),r.add(I)}return r.add(j(Yt(.08,.1,6,6),e.metal,l*.995,d(l*.99)+3,0),j(Yt(.08,.1,6,6),e.metal,1,d(1)+3,0)),r.traverse(w=>{w.userData&&w.userData.fx&&o.push(Object.assign({o:w,home:w.position.clone(),rot:w.rotation.y},w.userData.fx))}),r.userData={fx:o,anim:a,mastTop:N,xa:M,xb:_,length:l,items:[],conflicts:[],deckZ:d},r}function Em(n,t,e,i){let s=new qt,r=[],a=[],o=n.L,l=Zu*n.B,c=ju(o,l),h=90,u=[];for(let I=0;I<=h;I++){let b=I/h*o;u.push(new Tt(Math.max(.001,c(b)),b))}let d=new Fa(u,56);d.rotateZ(-Math.PI/2),d.translate(0,l/2,0);let f=d.attributes.position,p=[],x=t.T,g=new re("#1c1f22"),m=new re("#2a2e31");for(let I=0;I<f.count;I++){let b=f.getY(I)<x-.1?m:g;p.push(b.r,b.g,b.b)}d.setAttribute("color",new de(p,3)),d.computeVertexNormals(),s.add(j(d,e.subBody));let v=o*.22,T=o*.86;s.add(j(ce([{y:l-.35,x0:v,x1:T,hz:l*.16,c:.5},{y:l+.12,x0:v+5,x1:T-4,hz:l*.13,c:.45}]),e.subHull));let y=o*i.sail,S=o*.105,M=5.2,_=1.05,E=new qt;s.add(E);let F=(I,b)=>({y:I,x0:y-S/2*b,x1:y+S/2*b,hz:_*(.92+.08*b),c:_*.95});E.add(j(ce([F(l-.3,1.04),F(l+M*.5,1),F(l+M,.94)]),e.subHull)),E.add(j(ce([F(l+M,.94),{...F(l+M+.25,.9),hz:_*.7}]),e.subHull));for(let I of[1,-1]){let L=j(new ne(2.4,.22,2.8),e.subHull,y+S*.18,l+M*.6,I*(_+1.4));s.add(L)}for(let[I,b,A]of[[.28,3.2,.22],[.12,2.4,.3],[-.05,2,.18],[-.2,1.5,.26]])s.add(j(Yt(A*.8,A,b,8),e.subHull,y+S*I,l+M+b/2,0));let R=Hc(n).n;for(let I=0;I<Math.ceil(R/2);I++)for(let b of[-.95,.95]){let A=j(Yt(.85,.85,.08,18),e.hatch,y-S*.62-I*2.3,l+.16,b);A.castShadow=!1,s.add(A)}let N=o*.05,z=o*.08,k=c(N+z*.3);for(let[I,b]of[[0,3.1],[Math.PI/2,3.6],[Math.PI,3.6],[-Math.PI/2,3.6]]){let A=new Ne,L=k*.6,O=k+b,H=[0,L,0,z,L,0,z*.55,O,0,0,L,0,z*.55,O,0,-z*.1,O,0];A.setAttribute("position",new de(H,3)),A.computeVertexNormals();let B=new Re(A,e.subFin);B.position.set(N,l/2,0),B.rotation.x=I,B.castShadow=!0,s.add(B)}let w=new qt;w.position.set(-.3,l/2,0),w.rotation.z=Math.PI/2,s.add(w);let P=new qt;w.add(P),P.add(j(Yt(.55,.05,2.2,14),e.bronze,0,1,0));for(let I=0;I<7;I++){let b=j(new ne(1.3,.1,.6).translate(.85,0,0),e.bronze,0,.3,0);b.rotation.set(.5,I/7*Math.PI*2,0,"YXZ"),P.add(b)}return r.push({o:P,s:1.4}),s.traverse(I=>{I.userData&&I.userData.fx&&a.push(Object.assign({o:I,home:I.position.clone(),rot:I.rotation.y},I.userData.fx))}),s.userData={fx:a,anim:r,mastTop:l+M+3.2,xa:y-S/2,xb:y+S/2,length:o,items:[],conflicts:[],deckZ:()=>l+.35},s}function Tm(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:a,fx:o=0,ax:l=0,ybf:c=i,ytf:h=s}=n,u=new ne(1,1,1),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),g=d.getZ(f),m=x>0,v=p>0,T=v?m?e-o:e:m?t+l:t,y=v?m?h:c:m?s:i;d.setXYZ(f,T,m?a:r,Math.sign(g)*y)}return u.computeVertexNormals(),u}function jr(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new di(i);return s.colorSpace=tn,s.anisotropy=8,s}function Am(n){return jr(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function bb(n){return jr(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function Mb(n,t){return jr(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function Rm(n,t,e){let i=Ln(n);if(i&&i.v.type!=="combatant"){let W={hullMesh:Wu,hullNumberTex:Am,canvasTex:jr},Q=i.v.look||{};if(i.v.type==="sub")return Em(n,t,e,Q);if(i.v.type==="carrier")return Mm(n,t,e,W,Q);if(i.v.type==="lhd")return Sm(n,t,e,W,Q);if(i.v.type==="bb")return wm(n,t,e,W,Q)}let s=i&&i.v.look||{},r=new qt,a=[],o=t.parts,l=t.h.T,c=n.L,h=n.D,u=n.hull==="mono",d=c<50;r.add(Wu(o,l,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let f=o[0],p=W=>{let Q=W/c;return n.hull==="cat"?Q<.72?n.B/2:n.B/2*(1-.55*Math.pow((Q-.72)/.28,1.4)):Q<.5?n.B/2*.98:Q<.72?be.lerp(n.B/2*.98,f.hb(W,h*.999),(Q-.5)/.22):f.hb(W,f.deckH(Q)-.001)},x=W=>u?f.deckH(Math.min(1,Math.max(0,W/c))):Math.max(h,n.hull==="tri"?f.deckH(W/c):0),g=W=>u?f.hb(W,f.deckH(W/c)-.001):p(W);if(!u){let W=new Zi,Q=40,ht=[];for(let mt=0;mt<=Q;mt++)ht.push(mt/Q*c*(n.hull==="cat"?.97:.86));W.moveTo(0,-p(0)),ht.forEach(mt=>W.lineTo(mt,-p(mt))),[...ht].reverse().forEach(mt=>W.lineTo(mt,p(mt)));let ft=n.hull==="cat"?h*.62:h*.66,Ct=new Os(W,{depth:h-ft,bevelEnabled:!1});Ct.rotateX(Math.PI/2),Ct.translate(0,h,0),r.add(j(Ct,e.sup))}if(c>=14&&!n.crewless){let W=[],Q=d?.75:1,ht=u?f.stemX(h*.98)-.6:c*(n.hull==="cat"?.95:.84),ft=.25,Ct=Math.max(12,Math.round((ht-ft)/1.5));for(let Bt of[1,-1]){let wt=null;for(let Wt=0;Wt<=Ct;Wt++){let ie=ft+(ht-ft)*Wt/Ct,_e=x(ie),ze=Bt*Math.max(.2,g(ie)-.12),Ye=[ie,_e,ze];if(W.push(ie,_e,ze,ie,_e+Q,ze),wt)for(let Ve of[Q,Q*.5])W.push(wt[0],wt[1]+Ve,wt[2],ie,_e+Ve,ze);wt=Ye}if(Bt===1){let Wt=x(ft),ie=Math.max(.2,g(ft)-.12);for(let _e of[Q,Q*.5])W.push(ft,Wt+_e,ie,ft,Wt+_e,-ie)}}let mt=new Ne;mt.setAttribute("position",new de(W,3));let Ft=new Us(mt,e.rail);r.add(Ft)}let m=(W,Q,ht=0,ft=0)=>(W.position.set(Q,x(Q)+ft,ht),r.add(W),W),v=n.off||{},T=[],y=(W,Q)=>(W.traverse(ht=>{ht.userData.slot=Q}),W),S=(W,Q,ht)=>{Q.forEach(ft=>y(ft,W)),T.push({slot:W,objs:Q,base:ht})},M=n.eq.AF||"none",_=M==="heli"?Math.min(26,c*.2):M==="helideck"?Math.min(20,c*.2):M==="uav"?Math.min(13,c*.16):M==="bay"?15:Math.max(5,c*.1),E=M==="heli"?Math.min(15,c*.11):M==="uav"?Math.min(8,c*.08):0,F=c*.01,R=F+_,N=R+E,z=d?c*.6:c*.64,k=s.split?["M1"]:["M1","M2"],w=["M1","M2"].map(W=>$e[k.includes(W)&&n.eq[W]||"none"]),P=Math.max(w[0].len+w[1].len+4,c*.1),I=N+P;z-I<c*.16&&(I=z-c*.16,P=Math.max(2,I-N)),d&&(I=Math.min(I,c*.38)),s.house&&(I=Math.min(I,z-c*s.house));let b=z-I,A=W=>Math.max(.6,g(W)-(d?.35:.6)),L=x(I),O=x(z),H=c<30?0:c<50?1:c<100?2:c<145?3:4,B=s.levels||[1,1,2,2,3][H],$=H<=1?2.2:H===2?2.5:2.7,U=B*$,X=Math.min(A(I),A(z))*(u?1:.55),Z=Math.min(L,O),it=Z-.3,rt=X*.1/(U+.3),nt=W=>X-rt*(W-it),at=n.eq.M==="spy"&&H>0,yt=H===0?1.2:U*.27,gt=at?Math.min(X*.42,3.8):Math.min(X*.14,1.2),lt=Z+U,Y=nt(lt);r.add(j(ce([{y:it,x0:I,x1:z,hz:nt(it),c:gt},{y:lt,x0:I+.3,x1:z-yt,hz:Y,c:gt*.9}]),e.sup));let ot=$*1.05,st=H===0?z:z-yt-.5,Et=H===0?b*.75:be.clamp(b*(H===1?.45:.3),4,Math.min(10,st-I-1)),bt=st-Et,Ut=lt+(H===0?0:ot),Dt=lt-.05,Vt=H===0?yt:ot*.28,Ht=Y*.99,se=be.clamp(Et*.4,2.2,3.6);H>0&&(r.add(j(ce([{y:Dt,x0:st-se,x1:st,hz:Ht,c:.3},{y:Ut,x0:st-se+.1,x1:st-Vt,hz:Ht*.95,c:.25}]),e.sup)),r.add(j(ce([{y:Dt,x0:bt,x1:st-se+.3,hz:Y*.72,c:.4},{y:Ut,x0:bt+.25,x1:st-se+.3,hz:Y*.66,c:.35}]),e.sup)),r.add(j(ce([{y:Ut-.02,x0:st-se,x1:st-Vt+.45,hz:Ht*.97,c:.3},{y:Ut+.14,x0:st-se,x1:st-Vt+.45,hz:Ht*.97,c:.3}]),e.sup)));{let W=H===0?it:Dt,Q=Ut-W,ht=H===0?.8:H===1?.95:1.2,ft=Ut-.22-ht/2,Ct=(ft-W)/Q,mt=st-Vt*Ct,Ft=H===0?rt:Ht*.05/Q,Bt=(H===0?nt(ft)-gt*.5:Ht-Ht*.05*Ct)-.25,wt=Math.atan2(Vt,Q),Wt=j(new Ce(Bt*2,ht),e.win,mt+.03,ft,0);Wt.castShadow=!1,Wt.rotation.y=Math.PI/2,Wt.rotateX(-wt),r.add(Wt);let ie=[],_e=Math.max(3,Math.round(Bt*2/1.15));for(let Ye=1;Ye<_e;Ye++)ie.push(new ne(.06,ht,.09).rotateZ(wt).translate(mt+.06,ft,-Bt+2*Bt*Ye/_e));let ze=H===0?Math.min(b*.35,4):se-.5;for(let Ye of[1,-1]){let Ve=H===0?nt(ft):Ht-Ht*.05*Ct,Le=mt-Vt*.2-ze/2-.2,Oe=j(new Ce(ze,ht),e.win,Le,ft,Ye*(Ve+.03));Oe.castShadow=!1,Oe.rotation.y=Ye>0?0:Math.PI,Oe.rotateX(-Math.atan(Ft)),r.add(Oe);for(let nn=1;nn<Math.max(2,Math.round(ze/1.15));nn++)ie.push(new ne(.09,ht,.06).translate(Le-ze/2+ze*nn/Math.max(2,Math.round(ze/1.15)),ft,Ye*(Ve+.05)))}r.add(j(es(ie),e.sup))}if(H>0){let W=[];for(let ht of[.22,.55])for(let ft=0;ft<Math.min(B,2);ft++){let Ct=I+b*ht+ft*2.2,mt=Z+ft*$+.95;for(let Ft of[1,-1]){let Bt=new Ce(.75,1.75);Bt.rotateX(-Ft*Math.atan(rt)),Ft<0&&Bt.rotateY(Math.PI),Bt.translate(Ct,mt,Ft*(nt(mt)+.02)),W.push(Bt)}}let Q=j(es(W),e.door);Q.castShadow=!1,r.add(Q)}let tt=n.eq.M||"navrad",ye=Ut,ee=H===0?z-b*.45:bt+Et*.35,he=bt,Rt=0;if(tt==="aesa"&&H>0){let W=be.clamp(b*.17,2,H>=4?5.8:5),Q=Math.min(Y*.86,H>=4?6:5.2),ht=be.clamp(c*(H>=4?.1:.09),d?4.5:6,17)+ot;ee=bt+.4-W,he=ee-W,Rt=Q;let ft=nm(e,a,{x0:ee-W,x1:ee+W,hz:Q,mh:ht,L:c});ft.position.y=lt-.05,r.add(ft),ye=lt+ft.userData.top}else if(tt==="spy"&&H>0){let W=Z+U*.55,Q=(W-it)/(lt-it),ht=gt*(1-.1*Q),ft=nt(W),Ct=Math.min(ht*.6,2.1),mt=z-yt*Q,Ft=I+.3*Q,Bt=new V,wt=s.aftUp?$:0;if(wt){let Le=I+.3,Oe=I+Math.min(b*.32,9);r.add(j(ce([{y:lt-.1,x0:Le,x1:Oe,hz:Y*.98,c:gt*.85},{y:lt+wt,x0:Le+.3,x1:Oe,hz:Y*.94,c:gt*.8}]),e.sup))}for(let[Le,Oe]of[[mt-ht/2,1],[Ft+ht/2,-1]])for(let nn of[1,-1]){let Un=new V(Le,W+(Oe<0?wt:0),nn*(ft-ht/2-(Oe<0&&wt?rt*wt:0)));Bt.set(Oe,Oe>0?yt/(lt-it)*.7+.05:.05,nn).normalize();let wi=j((()=>{let ei=Yt(Ct,Ct,.3,8);return ei.rotateY(Math.PI/8),ei.rotateX(Math.PI/2),ei})(),e.panel);wi.position.copy(Un).addScaledVector(Bt,.12),wi.lookAt(Un.clone().addScaledVector(Bt,10)),r.add(wi);let tr=j((()=>{let ei=Yt(Ct*1.08,Ct*1.08,.18,8);return ei.rotateY(Math.PI/8),ei.rotateX(Math.PI/2),ei})(),e.sup);tr.position.copy(Un).addScaledVector(Bt,.02),tr.lookAt(Un.clone().addScaledVector(Bt,10)),r.add(tr)}let Wt=be.clamp(c*.105,10,18),ie=bt-.5,_e=new V(ie-Wt*.22,lt+Wt,0),ze=(Le,Oe,nn)=>{let Un=Oe.clone().sub(Le),wi=j(Yt(nn*.7,nn,Un.length(),8),e.sup);wi.position.copy(Le).add(Oe).multiplyScalar(.5),wi.quaternion.setFromUnitVectors(new V(0,1,0),Un.normalize()),r.add(wi)};ze(new V(ie+1.2,lt,0),_e,.45);for(let Le of[1,-1])ze(new V(ie-3.4,lt,Le*Math.min(Y*.6,2.6)),_e,.4);for(let Le of[.55,.82]){let Oe=ie+1.2-(ie+1.2-_e.x)*Le;r.add(j(new ne(.3,.25,Le>.6?6:8),e.sup,Oe,lt+Wt*Le,0)),r.add(Kn(e,3.5,Oe,lt+Wt*Le,Le>.6?2.8:3.8),Kn(e,3.5,Oe,lt+Wt*Le,Le>.6?-2.8:-3.8))}let Ye=Di(e,a,1.8);Ye.position.set(ie+1.2-(ie+1.2-_e.x)*.55+1,lt+Wt*.55+.15,0),r.add(Ye),r.add(j(Yt(.14,.2,4.5,6),e.sup,_e.x,_e.y+2.2,0));let Ve=Ts(e,.55);Ve.position.set(_e.x,_e.y+.1,0),r.add(Ve),ee=ie,he=ie-3.6,Rt=0,ye=_e.y+4.5}else if(tt==="radar2d"&&!d){let W=Math.min(b*.12,3.2),Q=Math.min(Y*.55,3),ht=be.clamp(c*.075,4,10)+ot;ee=bt+.4-W,he=ee-W,Rt=Q;let ft=sm(e,a,{x0:ee-W,x1:ee+W,hz:Q,mh:ht,L:c});ft.position.y=lt-.05,r.add(ft),ye=lt+ft.userData.top}else{let W=tt==="radar2d",Q=W?be.clamp(c*.085,2.2,5):be.clamp(c*.07,1.4,6),ht=rm(e,a,{x:ee,mh:Q,L:c,radar:W});ht.position.y=Ut-.05,r.add(ht),ye=Ut+ht.userData.top}if(!d){let W=be.clamp(c*.006,.4,.8),Q=Rt>0&&Y-Rt>W*2.2;for(let ht of[1,-1]){let ft=Ts(e,W);ft.position.set(Q?ee:bt+.9,Q?lt:Ut,ht*(Q?(Rt+Y)/2:Y*.5)),r.add(ft),r.add(Kn(e,be.clamp(c*.05,3,7),bt+.4,Ut,ht*Y*.55))}}let xe=0;if(E>0&&s.split){let W=x(R),Q=6,ht=A(R)*.94,ft=ht*.3;for(let Ct of[1,-1]){let mt=Ct*(ht-ft),Ft=ce([{y:W-.25,x0:R,x1:N+.5,hz:ft,c:.4},{y:W+Q,x0:R+.25,x1:N+.2,hz:ft*.9,c:.35}]);Ft.translate(0,0,mt),r.add(j(Ft,e.sup));let Bt=j(new Ce(ft*1.5,Q*.8),e.door,R+.06,W+Q*.4-.05,mt);Bt.rotation.y=-Math.PI/2,Bt.castShadow=!1,r.add(Bt)}if(xe=W+Q,n.eq.M2&&n.eq.M2!=="none"){let Ct=R+E*.5,mt=As(n.eq.M2,e,a,ht-2*ft);mt&&(mt.position.set(Ct,W,0),r.add(mt))}if(n.eq.H&&n.eq.H!=="none"){let Ct=As(n.eq.H,e,a,3);Ct&&(Ct.position.set(R+E*.6,xe,ht-ft),r.add(Ct))}}else if(E>0){let W=M==="heli",Q=x(R),ht=W?6:3.8,ft=Math.min(A(R)*(u?.94:.62),W?7.4:4.6),Ct=Math.min(ft*.14,1.1);r.add(j(ce([{y:Q-.25,x0:R,x1:N+.5,hz:ft,c:Ct},{y:Q+ht,x0:R+.25,x1:N+.2,hz:ft*.9,c:Ct*.8}]),e.sup));let mt=ft*1.45,Ft=ht*.8,Bt=j(new Ce(mt,Ft),e.door,R+.06,Q+Ft/2-.05,0);Bt.rotation.y=-Math.PI/2,Bt.rotateX(-.04),Bt.castShadow=!1,r.add(Bt);let wt=[];for(let Wt=1;Wt<7;Wt++)wt.push(new ne(.04,.05,mt*.98).translate(R+.03,Q+Ft*Wt/7-.05,0));if(wt.push(new ne(.12,.25,mt+.4).translate(R+.02,Q+Ft+.08,0)),r.add(j(es(wt),e.sup)),xe=Q+ht,n.eq.H&&n.eq.H!=="none"){let Wt=R+E*.55,ie=As(n.eq.H,e,a,A(N));r.add(j(ce([{y:xe-.05,x0:Wt-2.2,x1:Wt+2.2,hz:2.1,c:.6},{y:xe+.55,x0:Wt-2,x1:Wt+2,hz:1.9,c:.5}]),e.sup)),ie&&(ie.position.set(Wt,xe+.55,0),r.add(ie))}}let Zt=["M1","M2"].some(W=>n.eq[W]==="bay"),te=E>0&&!Zt&&I-N>3,G=te?Math.max(x(N),x(I))+$*(s.house?2:1):0,C=te?Math.min(X,A(N)*(u?.94:.62)):0;if(te){let W=Math.min(x(N),x(I))-.3,Q=C*.1/(U+.3);r.add(j(ce([{y:W,x0:N+.3,x1:I+.3,hz:C,c:.3},{y:G,x0:N+.3,x1:I+.3,hz:C-Q*(G-W),c:.3}]),e.sup)),r.add(j(new ne(I-N,.04,(C-Q*(G-W))*1.9).translate((I+N)/2+.3,G+.01,0),e.deckDark))}let ct=W=>te&&W>N-1&&W<I+1?G-x(W):0;if(!d){let W=he-.8,Q=H>=4?2:1,ht=Y*(H>=4?.4:.46),ft=be.clamp(c*.04,2.5,7),Ct=be.clamp(b*(Q===2?.16:.24),3,10),mt=s.funnelGap?s.funnelGap*c:1.2,Ft=W-(I+1);!s.funnelGap&&Q*Ct+(Q-1)*1.2>Ft&&(Ct=Math.max(2.4,(Ft-(Q-1)*1.2)/Q)),s.funnelGap&&(Ct=Math.min(Ct,7));for(let Bt=0;Bt<Q;Bt++){let wt=W-Ct/2-Bt*(Ct+mt),Wt=wt-Ct/2>I-.5,ie=Wt?lt-.05:te&&wt>N?G-.05:x(wt),_e=im(e,Ct,Wt?ht:Math.min(ht,C*.75||ht),ft*(Bt?.92:1)+(Wt?0:lt-ie)*.55);_e.position.set(wt,ie,0),r.add(_e)}}if(M==="heli"||M==="helideck"||M==="uav"){let W=A(F+_/2)*2*.98,Q=j(new Ce(_,W),new an({map:Mb(_,W),roughness:.85,metalness:.05}));Q.rotation.x=-Math.PI/2,Q.position.set(F+_/2,x(F+_/2)+.04,0),Q.castShadow=!1,r.add(Q),m(M!=="uav"?Yr(e):fm(e),F+_*.5)}else if(M!=="none"){let W=F+_*.55,Q=W+(v.AF||0),ht=As(M,e,a,A(Q),!0);ht&&(m(ht,Q),S("AF",[ht],W))}let Pt=z+(c-z)*(d?.42:.4),St=z+Math.max(2.5,(c-z)*.11);if(n.eq.A&&n.eq.A!=="none"){let W=Pt+(v.A||0),Q=As(n.eq.A,e,a,A(W));Q&&(m(Q,W),S("A",[Q],Pt))}if(n.eq.B&&n.eq.B!=="none"){let W=St+(v.B||0),Q=As(n.eq.B,e,a,A(W)),ht=$e[n.eq.B];if(Q)if(ht.kind!=="vls"){let ft=Math.max(2.5,ht.len*.7),Ct=j(Tm({x0:W-ft/2,x1:W+ft/2,yb:Math.min(A(W),2.6),z0:x(W)-.2,z1:x(W)+1.6,fx:.5}),e.sup);r.add(Ct),m(Q,W,0,1.6),S("B",[Q,Ct],St)}else m(Q,W+ht.len*.25),S("B",[Q],St)}if(!d&&c>=60&&n.eq.A&&n.eq.A!=="none"&&$e[n.eq.A].kind!=="vls"){let W=$e[n.eq.A],Q=Pt+(v.A||0)+Math.max(W.len*.45,2.5)+1.2;if(Q<c*.9){let ft=Math.min(g(Q)*.85,6),Ct=ft/Math.sin(1),mt=be.clamp(c*.008,.7,1.3),Ft=x(Q)+mt/2-.05;for(let Bt of[1,-1]){let wt=j(new ne(Ct,mt,.14).translate(-Ct/2,0,0),e.sup,Q,Ft,0);wt.rotation.y=Bt*1,r.add(wt)}}}if(n.eq.BR&&n.eq.BR!=="none"){let W=As(n.eq.BR,e,a,X);W&&(W.position.set(st-(H===0?1.2:1.9),Ut,0),r.add(W))}let Nt=I-1;k.forEach(W=>{let Q=n.eq[W];if(!Q||Q==="none")return;let ht=$e[Q],ft=Math.max(ht.len,3),Ct=Nt-ft/2,mt=Ct+(v[W]||0);if(Nt-=ft+1.5,Q==="bay"){let Bt=m(fo(e),mt,-1.4),wt=m(fo(e),mt,1.4);S(W,[Bt,wt],Ct);return}let Ft=As(Q,e,a,A(mt));Ft&&(m(Ft,mt,0,ct(mt)),S(W,[Ft],Ct))});let kt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(kt.includes("rhib")){let W=d?be.clamp(c*.12,3.8,5.5):be.clamp(c*.055,6,9.5),Q=W*.18,ht=I+b*(d?.3:.35),ft=Z+(d?.35:$*.5),Ct=Z-.3,mt=Z+U,Ft=(X-X*.9)/(mt-Ct),Bt=Wt=>X-(X-X*.9)*(Wt-Ct)/(mt-Ct),wt=Math.min(U-(ft-Z)-.25,W*.22+.9);for(let Wt of[-1,1]){let ie=Bt(ft+wt/2),_e=dm(e,W);_e.position.set(ht,ft+W*.12,Wt*(ie+Q*.45)),r.add(_e),_e.userData.fx={kind:"boat",side:Wt,len:W,out:Q*2.4};let ze=j(new Ce(W*1.18,wt),e.door,ht,ft+wt/2-.2,Wt*(ie+.03));ze.castShadow=!1,ze.rotation.y=Wt>0?0:Math.PI,ze.rotateX(-Math.atan(Ft)),r.add(ze);let Ye=ft+wt-.1;for(let Ve of[-.3,.3])r.add(j(new ne(.22,.22,Q*2.1),e.sup,ht+Ve*W,Ye,Wt*(Bt(Ye)+Q*.9))),r.add(j(Yt(.025,.025,Ye-ft-W*.15,4),e.metal,ht+Ve*W,(Ye+ft+W*.15)/2,Wt*(ie+Q*.45)));if(d)break}}if(kt.includes("tt3"))for(let W of[-1,1]){let Q=hm(e),ht=I-2.2;Q.position.set(ht,x(ht)+ct(ht),W*((te?C*.9:A(I))-1.2)),Q.rotation.y=W*.5,r.add(Q)}if(kt.includes("decoy"))for(let W of[-1,1]){let Q=um(e);Q.position.set(H===0?I+.8:bt-.9,Z+U,W*(nt(Z+U)-.7)),r.add(Q)}let _t=n.eq.SN||"none";if(_t==="sonarH"||_t==="sonarHT"){let W=j(new Yn(1,20,12),e.hull,c*.83,-.35,0);W.scale.set(Math.min(6,c*.05),Math.min(1.6,c*.011),Math.min(1.6,c*.011)),r.add(W)}if(_t==="sonarT"||_t==="sonarHT"){let W=j(Tm({x0:.4,x1:4.6,yb:1.2,yt:1,z0:x(2.5)-.1,z1:x(2.5)+1.6,fx:.4}),e.sup);(M==="none"||M==="bay")&&r.add(W)}if(n.num){let W=Am(String(n.num).slice(0,4)),Q=c*(d?.78:.82),ht=x(Q),ft=ht-l,Ct=Math.max(.5,Math.min(ft*.62,d?1.2:4.5)),mt=l+ft*.55,Ft=new an({map:W,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Bt=n.hull==="cat"?h*.62:h*.66;for(let wt of[1,-1]){let Wt=n.hull==="cat"?o.reduce((Ve,Le)=>wt*Le.y0>wt*Ve.y0?Le:Ve):f,ie=(Ve,Le)=>{let Oe=Wt.y0*wt+Wt.hb(Ve-Wt.x0,Le-Wt.z0);return!u&&Le>Bt&&Ve<c*(n.hull==="cat"?.97:.86)&&(Oe=Math.max(Oe,p(Ve))),Oe};if(ie(Q,mt)<=.1)continue;let _e=new Ce(Ct*2,Ct,16,6),ze=_e.attributes.position;for(let Ve=0;Ve<ze.count;Ve++){let Le=ze.getX(Ve),Oe=ze.getY(Ve),nn=Q+Le*wt,Un=mt+Oe;ze.setXYZ(Ve,nn,Un,wt*(ie(nn,Un)+.06))}_e.computeVertexNormals();let Ye=new Re(_e,Ft);Ye.renderOrder=2,r.add(Ye)}}if(n.name&&u){let W=bb(n.name.slice(0,24)),Q=Math.min(f.hb(.05,h*.95)*1.6,14),ht=Q/8,ft=new Re(new Ce(Q,ht),new an({map:W,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ft.position.set(-.03,Math.min(h*.86,l+(h-l)*.6),0),ft.rotation.y=-Math.PI/2,r.add(ft)}let vt=[{id:"house",a:I,b:z}];E>0&&vt.push({id:"hangar",a:R,b:N}),(M==="heli"||M==="helideck"||M==="uav")&&vt.push({id:"flight",a:F,b:R});let Lt=new ui,J=T.map(W=>(Lt.makeEmpty(),W.objs.forEach(Q=>Lt.expandByObject(Q)),{slot:W.slot,base:W.base,a:Lt.min.x,b:Lt.max.x,z:Lt.min.y,w:Math.max(Math.abs(Lt.min.z),Math.abs(Lt.max.z)),objs:W.objs,bad:[]}));J.forEach((W,Q)=>{vt.forEach(ft=>{!(W.slot==="AF"&&ft.id==="flight")&&W.a<ft.b-.3&&W.b>ft.a+.3&&W.bad.push(ft.id)}),J.forEach((ft,Ct)=>{Ct!==Q&&W.a<ft.b-.2&&W.b>ft.a+.2&&W.bad.push("item:"+ft.slot)});let ht=(W.a+W.b)/2;(W.b>f.stemX(x(Math.min(c,W.b)))-.3||W.w>g(Math.min(c*.999,W.b))+.4||W.a<.2)&&W.bad.push("edge")});let Mt=J.filter(W=>W.bad.length);Mt.forEach(W=>{let Q=new ui;W.objs.forEach(mt=>Q.expandByObject(mt));let ht=Q.getSize(new V),ft=Q.getCenter(new V),Ct=new Re(new ne(ht.x+.4,ht.y+.4,ht.z+.4),new Xi({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));Ct.position.copy(ft),Ct.userData.slot=W.slot,Ct.userData.warn=!0,r.add(Ct)});let xt=[];return r.traverse(W=>{W.userData&&W.userData.fx&&xt.push(Object.assign({o:W,home:W.position.clone(),rot:W.rotation.y},W.userData.fx))}),r.userData={fx:xt,anim:a,mastTop:ye,xa:I,xb:z,length:c,items:J.map(({objs:W,...Q})=>Q),conflicts:Mt.map(W=>({slot:W.slot,bad:W.bad})),deckZ:x},r}function As(n,t,e,i,s){let r=$e[n];if(!r)return null;switch(r.kind){case"gun":return am(t,r.cal,s);case"rws":return om(t,!r.small,s);case"ciws":return uo(t);case"sam":return Gc(t);case"vls":return lm(t,r.cells,i*1.4);case"ssm":return cm(t,r.n);case"eoir":return em(t);case"radar":return Di(t,e,2.4);case"bay":{let a=new qt,o=fo(t);o.position.z=-1.4;let l=fo(t);return l.position.z=1.4,a.add(o,l),a}default:return null}}function Cm(n,t,e){let i=t[n]||t.haze,s=jr(256,256,(o,l,c)=>{let h=o.createImageData(l,c);for(let u=0;u<h.data.length;u+=4){let d=200+Math.random()*55;h.data[u]=h.data[u+1]=h.data[u+2]=d,h.data[u+3]=255}o.putImageData(h,0,0)});s.colorSpace=gi,s.wrapS=s.wrapT=Wi,s.repeat.set(6,6);let r=o=>new an(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},o)),a=jr(256,256,(o,l,c)=>{o.fillStyle="#4b5258",o.fillRect(0,0,l,c),o.fillStyle="#1b1e21";for(let h=0;h<4;h++)for(let u=0;u<5;u++)o.beginPath(),o.arc(30+u*49,40+h*58,18,0,7),o.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new re(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:In}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new re(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new an({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new an({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:In}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new Ir({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new an({map:a,roughness:.7}),jet:r({color:"#8b939a",roughness:.5}),teak:r({color:"#6e6149",roughness:.88,metalness:0,side:In}),subBody:r({vertexColors:!0,color:"#ffffff",roughness:.75,metalness:.05}),subHull:r({color:"#1c1f22",roughness:.75,metalness:.05}),subFin:r({color:"#1c1f22",roughness:.75,metalness:.05,side:In}),bronze:r({color:"#9c7a45",roughness:.35,metalness:.8})}}var Pm={type:"change"},td={type:"start"},Lm={type:"end"},Wc=new ms,Im=new xn,Sb=Math.cos(70*be.DEG2RAD),cn=new V,Hn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qu=1e-6,$c=class extends qa{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ms.ROTATE,TWO:Ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new qn,this._lastTargetPosition=new V,this._quat=new qn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new V,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new V,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eb.bind(this),this._onPointerDown=wb.bind(this),this._onPointerUp=Tb.bind(this),this._onContextMenu=Db.bind(this),this._onMouseWheel=Cb.bind(this),this._onKeyDown=Pb.bind(this),this._onTouchStart=Ib.bind(this),this._onTouchMove=Lb.bind(this),this._onMouseDown=Ab.bind(this),this._onMouseMove=Rb.bind(this),this._interceptControlDown=Nb.bind(this),this._interceptControlUp=kb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pm),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hn:i>Math.PI&&(i-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=cn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wc.origin.copy(this.object.position),Wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wc.direction))<Sb?this.object.lookAt(this.target):(Im.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wc.intersectPlane(Im,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qu||this._lastTargetPosition.distanceToSquared(this.target)>Qu?(this.dispatchEvent(Pm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function wb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Eb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Tb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lm),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ab(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ke.DOLLY;break;case bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}break;case bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(td)}function Rb(n){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cb(n){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(n.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Lm))}function Pb(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ib(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ms.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(n),this.state=ke.TOUCH_ROTATE;break;case Ms.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(n),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case Ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ke.TOUCH_DOLLY_PAN;break;case Ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(td)}function Lb(n){switch(this._trackPointer(n),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ke.NONE}}function Db(n){this.enabled!==!1&&n.preventDefault()}function Nb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qc=class extends Re{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new V(.70707,.70707,0),u=new re(e.sunColor!==void 0?e.sunColor:16777215),d=new re(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new V(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:Ci,g=e.fog!==void 0?e.fog:!1,m=new xn,v=new V,T=new V,y=new V,S=new Ie,M=new V(0,0,-1),_=new Ge,E=new V,F=new V,R=new Ge,N=new Ie,z=new _n,k=new Pn(s,r,{type:jn}),w={name:"MirrorShader",uniforms:qs.merge([Gt.fog,Gt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Ie},sunColor:{value:new re(8355711)},sunDirection:{value:new V(.70707,.70707,0)},eye:{value:new V},waterColor:{value:new re(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},P=new Bn({name:w.name,uniforms:qs.clone(w.uniforms),vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,lights:!0,side:x,fog:g});P.uniforms.mirrorSampler.value=k.texture,P.uniforms.textureMatrix.value=N,P.uniforms.alpha.value=o,P.uniforms.time.value=l,P.uniforms.normalSampler.value=c,P.uniforms.sunColor.value=u,P.uniforms.waterColor.value=d,P.uniforms.sunDirection.value=h,P.uniforms.distortionScale.value=p,P.uniforms.eye.value=f,i.material=P,i.onBeforeRender=function(I,b,A){if(T.setFromMatrixPosition(i.matrixWorld),y.setFromMatrixPosition(A.matrixWorld),S.extractRotation(i.matrixWorld),v.set(0,0,1),v.applyMatrix4(S),E.subVectors(T,y),E.dot(v)>0)return;E.reflect(v).negate(),E.add(T),S.extractRotation(A.matrixWorld),M.set(0,0,-1),M.applyMatrix4(S),M.add(y),F.subVectors(T,M),F.reflect(v).negate(),F.add(T),z.position.copy(E),z.up.set(0,1,0),z.up.applyMatrix4(S),z.up.reflect(v),z.lookAt(F),z.far=A.far,z.updateMatrixWorld(),z.projectionMatrix.copy(A.projectionMatrix),N.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),N.multiply(z.projectionMatrix),N.multiply(z.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(v,T),m.applyMatrix4(z.matrixWorldInverse),_.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let L=z.projectionMatrix;R.x=(Math.sign(_.x)+L.elements[8])/L.elements[0],R.y=(Math.sign(_.y)+L.elements[9])/L.elements[5],R.z=-1,R.w=(1+L.elements[10])/L.elements[14],_.multiplyScalar(2/_.dot(R)),L.elements[2]=_.x,L.elements[6]=_.y,L.elements[10]=_.z+1-a,L.elements[14]=_.w,f.setFromMatrixPosition(A.matrixWorld);let O=I.getRenderTarget(),H=I.xr.enabled,B=I.shadowMap.autoUpdate;i.visible=!1,I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(k),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(b,z),i.visible=!0,I.xr.enabled=H,I.shadowMap.autoUpdate=B,I.setRenderTarget(O);let $=A.viewport;$!==void 0&&I.state.viewport($)}}};var mo=class n extends Re{constructor(){let t=n.SkyShader,e=new Bn({name:t.name,uniforms:qs.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:vn,depthWrite:!1});super(new ne(1,1,1),e),this.isSky=!0}};mo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Fb=n=>n<=0?0:n>=1?1:n*n*(3-2*n),bi=(n,t,e)=>Fb((n-t)/(e-t));function Dm(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new di(t);return s.colorSpace=tn,s}function Nm(n){let t=Dm("smoke"),e=Dm("flash"),i=[],s=[];function r(b){let A=s.pop(),L=b.kind==="flash";A||(A=new Pr(new Fs({transparent:!0,depthWrite:!1})));let O=A.material;O.map=L?e:t,O.blending=L?ji:Ss,O.color.set(b.color||(L?16777215:14672870)),O.opacity=b.alpha==null?.8:b.alpha,O.toneMapped=!L,O.needsUpdate=!0,O.rotation=Math.random()*6.3,A.position.copy(b.p),A.scale.setScalar(b.s||1),A.renderOrder=L?5:4,n.add(A),i.push({sp:A,v:(b.v||new V).clone(),age:0,life:b.life||2,s0:b.s||1,grow:b.grow==null?2:b.grow,a0:O.opacity,drag:b.drag==null?.6:b.drag,rise:b.rise||0})}function a(b){for(let A=i.length-1;A>=0;A--){let L=i[A];L.age+=b;let O=L.age/L.life;if(O>=1){n.remove(L.sp),s.push(L.sp),i.splice(A,1);continue}L.v.multiplyScalar(Math.max(0,1-L.drag*b)),L.v.y+=L.rise*b,L.sp.position.addScaledVector(L.v,b),L.sp.scale.setScalar(L.s0*(1+L.grow*O)),L.sp.material.opacity=L.a0*(1-O)*(O<.08?O/.08:1)}}let o=null,l=null,c=[],h=[],u=!1,d=!1,f=new V,p=new V;function x(){h=[],u=!1,d=!1,c.forEach(b=>{b.o.position.copy(b.home),b.o.rotation.set(0,b.rot,0),b.kind==="gun"&&(b.pv.rotation.z=.06,b.pv.position.x=b.px)}),i.forEach(b=>{n.remove(b.sp),s.push(b.sp)}),i.length=0,y.forEach(b=>n.remove(b)),y.length=0}function g(b,A){x(),o=b,l=A,c=b&&b.userData.fx||[]}let m=b=>c.filter(A=>A.kind===b);function v(b){let A=m("heli")[0];if(!A)return;let L=A.o.position.clone(),O=l.B||l.L/7,H=A.alt,B=new V(A.home.x+l.L*.1,A.home.y+H,O/2+Math.max(9,l.L*.07)),$=0;u=b,h=h.filter(U=>U.tag!=="heli"),h.push({tag:"heli",it:A,step(U){$+=U;let X=b?Math.min(1,$/2.2):1-bi($,9,12);if(A.rotor.rotation.y+=U*22*X,A.tail&&(A.tail.rotation.z+=U*60*X),b){let at=bi($,2.5,5),yt=bi($,5,11),gt=A.home.clone();return gt.y+=6*at,gt.lerp(B,yt),gt.y=A.home.y+6*at+(B.y-A.home.y-6)*yt,gt.y+=Math.sin($*1.3)*.25*yt,A.o.position.copy(gt),A.o.rotation.z=-.12*Math.sin(Math.PI*yt),A.o.rotation.x=.1*Math.sin(Math.PI*yt),$>2&&$<5.5&&Math.random()<U*22&&(A.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let Z=bi($,0,6),it=bi($,6,9),rt=A.home.clone();rt.y+=6;let nt=L.clone().lerp(rt,Z);return nt.y=L.y+(rt.y-L.y)*Z-6*it,A.o.position.copy(nt),A.o.rotation.z=.1*Math.sin(Math.PI*Z),A.o.rotation.x=-.08*Math.sin(Math.PI*Z),$>12.5}})}function T(){let b=m("gun").sort((U,X)=>X.cal-U.cal)[0];if(!b)return;h=h.filter(U=>U.tag!=="gun"),b.o.rotation.y=b.rot,b.pv.rotation.z=.06;let A=b.rot===0?-.5:.5,L=be.clamp(b.cal/76,.4,2),O=[1.6,2.5,3.4],H=0,B=0;h.push({tag:"gun",step(U){H+=U;let X=bi(H,0,1.4)*(1-bi(H,4.6,6));b.o.rotation.y=b.rot+A*X,b.pv.rotation.z=.06+.16*X;let Z=0;return O.forEach((it,rt)=>{let nt=H-it;nt>=0&&nt<.45&&(Z=Math.max(Z,nt<.05?nt/.05:1-(nt-.05)/.4)),nt>=0&&B<=rt&&(B=rt+1,$())}),b.pv.position.x=b.px-Z*.3*L,H>6.2}});function $(){b.pv.updateWorldMatrix(!0,!1);let U=b.pv.localToWorld(new V(b.muzzle+.2,0,0)),X=b.pv.localToWorld(new V(b.muzzle+1.2,0,0)).sub(U).normalize();r({kind:"flash",p:U.clone().addScaledVector(X,1.5*L),s:7*L,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:U.clone().addScaledVector(X,4.5*L),s:5*L,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:U.clone(),s:3*L,life:.1,grow:.2,alpha:.9});for(let Z=0;Z<14;Z++)r({p:U.clone().addScaledVector(X,(1+Z*.55)*L),v:X.clone().multiplyScalar((8-Z*.6)*L).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+Z*.25)*L,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let y=[],S=0;function M(b){let A=new qt,L=b*.045,O=new an({color:15264488,roughness:.5}),H=new an({color:2764080,roughness:.6}),B=new Re(new xs(L,L,b*.82,10),O);B.position.y=b*.41,A.add(B);let $=new Re(new Aa(L,b*.18,10),H);$.position.y=b*.91,A.add($);for(let X=0;X<4;X++){let Z=new Re(new ne(L*2.6,b*.1,.04),O);Z.position.y=b*.06,Z.rotation.y=X*Math.PI/2,Z.position.x=Math.cos(X*Math.PI/2)*L,Z.position.z=-Math.sin(X*Math.PI/2)*L,A.add(Z)}let U=new Pr(new Fs({map:e,blending:ji,transparent:!0,depthWrite:!1,toneMapped:!1}));return U.scale.set(L*9,L*16,1),U.position.y=-L*5,A.add(U),A.userData.flame=U,A}function _(){let b=m("vls")[0],A=o.localToWorld(new V(1,0,0)).sub(o.localToWorld(new V(0,0,0))).normalize();if(b){let $=b.cells[S++*5%b.cells.length];b.o.updateWorldMatrix(!0,!1);let U=b.o.localToWorld(new V($[0],b.top,$[1]));return E(U,new V(0,1,0),p.copy(A).setY(.35).normalize().clone(),!0)}let L=m("ssm")[0];if(!L)return;let O=L.racks[S++%L.racks.length];O.rack.updateWorldMatrix(!0,!1);let H=O.rack.localToWorld(new V(O.x,O.y,O.z)),B=O.rack.localToWorld(new V(O.x,O.y,O.z+1)).sub(H).normalize();E(H,B,B.clone().setY(.06).normalize(),!1)}function E(b,A,L,O){let H=O?5.6:5,B=M(H);B.position.copy(b).addScaledVector(A,O?-H*.6:-H*.5),n.add(B),y.push(B);for(let at=0;at<4;at++)r({kind:"flash",p:b.clone().addScaledVector(A,.6+at*.4),s:4-at*.6,life:.35,grow:.8,alpha:1});for(let at=0;at<(O?22:14);at++){let yt=Math.random()*6.3,gt=3+Math.random()*7;r({p:b.clone().addScaledVector(A,O?.5:-1),v:p.set(Math.cos(yt)*gt,1+Math.random()*5,Math.sin(yt)*gt).addScaledVector(A,O?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let $=0,U=O?0:25,X=0,Z=B.position,it=A.clone(),rt=new V(0,1,0),nt=O?1.1:.5;h.push({tag:"msl"+S,step(at){if($+=at,B.parent){for(U=Math.min(320,U+at*($<1.3?30:140)),$>nt&&it.copy(A).lerp(L,Math.min(1,($-nt)/1.8)).normalize(),Z.addScaledVector(it,U*at),B.quaternion.setFromUnitVectors(rt,it),B.userData.flame.scale.y=H*.045*(14+Math.random()*6),X+=at;X>.022;)X-=.022,r({p:Z.clone().addScaledVector(it,-H*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,$*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(Z.length()>2600||$>9)&&(n.remove(B),y.splice(y.indexOf(B),1))}return!B.parent&&$>9}})}function F(){let b=m("boat");if(!b.length)return;let A=b.find(X=>X.side>0)||b[0];if(d)return;d=!0;let L=l.T,O=A.side,H=A.home.clone(),B=0,$=0,U=H.clone();U.z+=O*A.out,h.push({tag:"boat",step(X){B+=X;let Z=A.o.position;if(B<6)return Z.copy(H).lerp(U,bi(B,0,1.5)),Z.y=H.y+(L+.15-H.y)*bi(B,1.6,5.5),A.o.rotation.x=.04*Math.sin(B*3)*bi(B,1.6,2.2)*(1-bi(B,5,5.5)),!1;let it=B-6,rt=Math.min(1,it/14),nt=6*it+2.2*it*it,at=O*Math.min(.9,it*.12);for(Z.x=U.x+Math.cos(at)*nt*.9,Z.z=U.z+O*Math.sin(Math.abs(at))*nt*.8,Z.y=L+.15+Math.sin(B*2.2)*.08,A.o.rotation.y=A.rot-at*.9,A.o.rotation.z=.08*Math.min(1,it/2),$+=X;$>.06;)$-=.06,A.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*A.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return rt>=1}})}function R(){let b=M(4.5);return b.traverse(A=>{A.isMesh&&(A.material=A.material.clone(),A.material.color.set(3817284))}),b}function N(b,A){for(let L=0;L<(A?6:3);L++)r({kind:"flash",p:b.clone().add(p.set((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3)),s:(A?14:7)-L,life:.5,grow:1.4,alpha:1});for(let L=0;L<(A?16:7);L++){let O=Math.random()*6.3,H=4+Math.random()*(A?10:6);r({p:b.clone(),v:p.set(Math.cos(O)*H,2+Math.random()*5,Math.sin(O)*H),s:A?6:3.5,life:A?6:3,alpha:.7,grow:3,drag:.7,rise:.8,color:A?5593179:10396583})}}function z(b,A){if(!o)return;x(),o.updateWorldMatrix(!0,!1);let L=l.L,O=o.localToWorld(new V(L/2,l.D,0)),H=A.R0,B=A.sup?4:7,$=()=>{let rt=m("vls")[0];return rt?(rt.o.updateWorldMatrix(!0,!1),rt.o.localToWorld(new V(rt.cells[0][0],rt.top,rt.cells[0][1]))):O.clone().setY(O.y+4)},U=(rt,nt)=>O.clone().addScaledVector(nt,rt),X=.5+Math.random()*.6,Z={lr:()=>.5+Math.random()*.25,sr:()=>.22+Math.random()*.1,ciws:()=>.06+Math.random()*.03,aa:()=>.12+Math.random()*.05,decoy:()=>.16,hit:()=>0},it=0;b.forEach((rt,nt)=>{let at=X+(nt%2?1:-1)*Math.ceil(nt/2)*.09,yt=new V(Math.cos(at),0,Math.sin(at)),gt=nt*.28;if(rt==="cap"){let ye=U(H*1.05,yt).setY(90+Math.random()*40),ee=gt+.3+it++*.15,he=0,Rt=!1;h.push({tag:"cap",step(xe){return he+=xe,!Rt&&he>ee&&(Rt=!0,N(ye,!1)),Rt}});return}let lt=R();lt.visible=!1,n.add(lt),y.push(lt);let Y=Z[rt]?Z[rt]():0,ot=new V(-yt.z,0,yt.x),st=rt==="hit"?O.clone().addScaledVector(yt,l.B*.3).setY(l.D*.6+2):U(H*Y,yt).setY(6),Et=U(H,yt).setY(7),bt=gt+B*(1-Y),Ut=0,Dt=!1,Vt=!1,Ht=0,se=rt==="lr"?2.6:1.4,tt=rt==="ciws"||rt==="aa";h.push({tag:"raid",step(ye){if(Ut+=ye,Ut<gt)return!1;let ee=Math.min(1,(Ut-gt)/(bt-gt));if(!Vt){if(lt.visible=!0,rt==="decoy"&&ee>.85){let he=(ee-.85)/.15;lt.position.copy(Et).lerp(st,ee).addScaledVector(ot,he*H*.06),lt.position.y=6-he*7}else lt.position.copy(Et).lerp(st,ee);for(lt.quaternion.setFromUnitVectors(f.set(0,1,0),p.copy(st).sub(Et).normalize()),Ht+=ye;Ht>.05;)Ht-=.05,r({p:lt.position.clone(),s:1.4,life:1.6,alpha:.45,grow:2.4,drag:.3,color:15132904})}if((rt==="lr"||rt==="sr")&&!Dt&&Ut>bt-se){Dt=!0;let he=$(),Rt=M(3.2);n.add(Rt),y.push(Rt);let xe=0;for(let Zt=0;Zt<4;Zt++)r({kind:"flash",p:he.clone(),s:4-Zt*.6,life:.35,grow:.8,alpha:1});h.push({tag:"int",step(Zt){xe+=Zt;let te=Math.min(1,xe/se),G=Math.sin(te*Math.PI)*(rt==="lr"?H*.08:15);return Rt.position.copy(he).lerp(st,te),Rt.position.y+=G,Rt.quaternion.setFromUnitVectors(f.set(0,1,0),p.copy(st).sub(he).normalize().setY(Math.cos(te*Math.PI)*.6).normalize()),r({p:Rt.position.clone(),s:1.2,life:1.8,alpha:.5,grow:2.4,drag:.3,color:15790320}),te>=1?(n.remove(Rt),y.splice(y.indexOf(Rt),1),!0):!1}})}if(tt&&Ut>bt-1&&!Vt){let he=O.clone().addScaledVector(yt,l.B*.4).setY(l.D+2);for(let Rt=0;Rt<2;Rt++){let xe=Math.random();r({kind:"flash",p:he.clone().lerp(lt.position,xe),s:rt==="aa"?2.2:1,life:.12,grow:.2,alpha:.9,color:16765562})}}if(ee>=1&&!Vt)if(Vt=!0,n.remove(lt),y.splice(y.indexOf(lt),1),rt==="decoy")for(let he=0;he<8;he++)r({p:lt.position.clone().setY(.5),v:p.set((Math.random()-.5)*4,6+Math.random()*6,(Math.random()-.5)*4),s:3,life:2.5,alpha:.8,grow:1.5,drag:.6,rise:-4,color:16777215});else if(rt==="hit"){N(lt.position,!0);let he=lt.position.clone(),Rt=0,xe=0;h.push({tag:"fire",step(Zt){for(Rt+=Zt,xe+=Zt;xe>.12;)xe-=.12,r({p:he.clone(),v:p.set(Math.random()-.5,3+Math.random()*2,Math.random()-.5),s:4,life:5,alpha:.55,grow:3,drag:.2,rise:.6,color:4014147}),Math.random()<.3&&r({kind:"flash",p:he.clone(),s:3,life:.3,grow:.5,alpha:.9});return Rt>9}})}else N(lt.position,!1);return Vt&&Ut>bt+.5}})})}function k(b){if(!o)return;let A=Math.min(b,12);for(let L=0;L<A;L++)h.push({tag:"sal",t:0,step(O){return this.t+=O,this.t>L*.45?(_(),!0):!1}})}function w(b){for(let A=h.length-1;A>=0;A--)h[A].step(b)&&h.splice(A,1);a(b)}function P(b){o&&(b==="heli"?v(!u):b==="gun"?T():b==="vls"?_():b==="boat"?F():b==="reset"&&x())}function I(){let b=new Set(c.map(L=>L.kind)),A=m("heli")[0];return{heli:b.has("heli"),drone:!!(A&&A.alt<14),gun:b.has("gun"),vls:b.has("vls")||b.has("ssm"),boat:b.has("boat")}}return{setShip:g,update:w,play:P,reset:x,avail:I,raid:z,salvo:k,get air(){return u},get boatOut(){return d},get busy(){return h.length>0}}}function km(n,t){let e=new Ic({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=Xa,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=zs,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new Rr,s=new _n(38,16/9,.3,3e4),r=new $c(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let a=new mo;a.scale.setScalar(2e4);let o=a.material.uniforms;o.turbidity.value=3,o.rayleigh.value=1.2,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.cloudCoverage&&(o.cloudCoverage.value=.14,o.cloudDensity.value=.3);let l=new Vr(e),c=new Rr,h=null,u=new Oa().load(t+"assets/img/waternormals.jpg",Y=>{Y.wrapS=Y.wrapT=Wi});u.wrapS=u.wrapT=Wi;let d=null,f=0;function p(Y){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new qc(new Ce(24e3,24e3),{textureWidth:Y,textureHeight:Y,waterNormals:u,sunDirection:new V,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=Y}p(512);let x=new Fr(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let g=new Ha(14543348,5597562,1.1);i.add(g);let m=new Fr(14083314,.9);i.add(m,m.target);let v=new qt;i.add(v);let T=new qt;v.add(T);let y=Nm(i),S=null,M=100,_=4,E=10;function F(Y){let ot=document.createElement("canvas");ot.width=512,ot.height=256;let st=ot.getContext("2d");st.fillStyle="#000",st.fillRect(0,0,512,256);for(let Dt=0;Dt<2600;Dt++){let Vt=Math.random(),Ht=Y==="wake"?.08+Vt*.92:.25+Vt*.75,se=.5+(Math.random()-.5)*Ht*(Y==="wake"?1:.9),tt=(Y==="wake"?(1-Vt)*.5:(1-Vt)*.6)*Math.random();st.fillStyle=`rgba(255,255,255,${tt})`,!(Y==="bow"&&Vt<.04)&&(st.beginPath(),st.ellipse(Vt*512,se*256,3+Math.random()*10,1+Math.random()*3,0,0,7),st.fill())}let Et=st.createLinearGradient(0,0,512,0),bt=st.createLinearGradient(0,0,0,256);for(let[Dt,Vt,Ht]of[[Et,.12,.88],[bt,.25,.75]])Dt.addColorStop(0,"rgba(0,0,0,1)"),Dt.addColorStop(Vt,"rgba(0,0,0,0)"),Dt.addColorStop(Ht,"rgba(0,0,0,0)"),Dt.addColorStop(1,"rgba(0,0,0,1)");if(st.fillStyle=bt,st.fillRect(0,0,512,256),Y==="bow")st.fillStyle=Et,st.fillRect(0,0,512,256);else{let Dt=st.createLinearGradient(0,0,512,0);Dt.addColorStop(0,"rgba(0,0,0,0.6)"),Dt.addColorStop(.04,"rgba(0,0,0,0)"),Dt.addColorStop(.75,"rgba(0,0,0,0)"),Dt.addColorStop(1,"rgba(0,0,0,1)"),st.fillStyle=Dt,st.fillRect(0,0,512,256)}let Ut=new di(ot);return Ut.colorSpace=tn,Ut}let R=new Xi({map:F("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:ji,toneMapped:!1}),N=new Xi({map:F("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:ji,toneMapped:!1}),z=new Re(new Ce(1,1),R);z.rotation.x=-Math.PI/2,z.position.y=.06,v.add(z);let k=new Re(new Ce(1,1),N),w=k.clone();[k,w].forEach(Y=>{Y.rotation.x=-Math.PI/2,Y.position.y=.07,v.add(Y)});let P={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},I=new V;function b(){let Y=be.degToRad(90-P.elev),ot=be.degToRad(P.azim);I.setFromSphericalCoords(1,Y,ot),o.sunPosition.value.copy(I),d.material.uniforms.sunDirection.value.copy(I).normalize();let st=be.clamp(P.elev/25,0,1);x.color.setRGB(1,.72+.28*st,.5+.5*st),x.intensity=.6+2.6*be.clamp(P.elev/20,0,1),g.intensity=.55+.6*be.clamp(P.elev/30,0,1),m.intensity=.35+.55*be.clamp(P.elev/30,0,1),e.toneMappingExposure=.5+.12*be.clamp(P.elev/30,0,1),a.removeFromParent(),c.add(a),h&&h.dispose(),h=l.fromScene(c),i.environment=h.texture,c.remove(a),i.add(a),A()}function A(){let Y=Math.max(60,M*1.2);x.position.copy(I).multiplyScalar(Y*2).add(new V(0,0,0)),x.target.position.set(0,E*.5,0),m.position.set(-I.x*Y,Y*.6,-I.z*Y),m.target.position.set(0,E*.5,0);let ot=x.shadow.camera,st=M*.62+8;ot.left=-st,ot.right=st,ot.top=st,ot.bottom=-st,ot.near=1,ot.far=Y*4,ot.updateProjectionMatrix()}function L(Y){P.sea=Y,d.material.uniforms.distortionScale.value=1.2+Y*1.1,d.material.uniforms.size.value=5-Y*.5}function O(Y){P.speed=Y}function H(Y,ot){S&&(T.remove(S),B(S)),S=Y,M=ot.L,_=ot.T,E=ot.D,S.position.set(-M/2,-_,0),T.add(S),y.setShip(S,ot);let st=(ot.B||M/7)/2;z.scale.set(M*2.6,st*7,1),z.position.x=-M/2-M*1.25,k.scale.set(M*.26,st*1.1,1),w.scale.copy(k.scale),k.position.set(M*.3,.07,st*.95),w.position.set(M*.3,.07,-st*.95),k.rotation.z=.12,w.rotation.z=-.12,r.minDistance=Math.max(6,M*.35),r.maxDistance=Math.max(80,M*7),A()}function B(Y){Y.traverse(ot=>{ot.geometry&&ot.geometry.dispose(),ot.material&&ot.material.map&&ot.material.map.isCanvasTexture&&ot.material.map.dispose()})}let $={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function U(Y){let ot=s.aspect<.85&&(Y==="hero"||!Y),st=ot?[.82,.78,.4]:$[Y]||$.hero,Et=Math.max(14,M*.78)*Math.max(1,(ot?.95:1.5)/Math.max(.3,s.aspect));s.position.set(st[0]*Et,Math.max(1.2,st[1]*Et),st[2]*Et),r.target.set(M*.02,E*.35+(Y==="top"?0:M*.02),0),r.update()}function X(){let Y=n.clientWidth,ot=n.clientHeight;!Y||!ot||(e.setSize(Y,ot,!1),s.aspect=Y/ot,s.updateProjectionMatrix())}new ResizeObserver(X).observe(n);function Z(Y){P.quality=Y,e.setPixelRatio(Y==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=Y==="high",x.castShadow=Y==="high",i.traverse(ot=>{ot.material&&(ot.material.needsUpdate=!0)}),(Y==="high"?512:256)!==f&&(p(Y==="high"?512:256),L(P.sea),b()),X()}let it={heel:0,turn:0,cur:0},rt=new Wa,nt=0,at=!0;new IntersectionObserver(Y=>{at=Y[0].isIntersecting}).observe(n);function yt(){requestAnimationFrame(yt),rt.update(),!(!at||document.hidden)&&(gt(Math.min(.05,rt.getDelta())),r.update(),e.render(i,s))}function gt(Y){nt+=Y,d.material.uniforms.time.value+=Y*(.35+P.sea*.12);let ot=P.sea/5,st=Math.min(1,40/Math.max(10,M));it.cur+=(it.heel-it.cur)*Math.min(1,Y*.9),v.rotation.y+=it.turn*Y,T.rotation.x=Math.sin(nt*.55)*.05*ot*(.4+st)+Math.sin(nt*.21)*.01*ot+it.cur,T.rotation.z=Math.sin(nt*.43+1)*.02*ot*(.3+st),T.position.y=Math.sin(nt*.5)*.25*ot*(.5+st);let Et=P.speed;R.opacity=Math.min(.7,Et*1),N.opacity=Math.min(.5,Et*.75),R.map.offset.x=Math.sin(nt*.7)*.004*Et,N.map.offset.y=Math.sin(nt*2.1)*.01*Et,S&&S.userData.anim.forEach(bt=>{bt.o.rotation.y+=Y*bt.s}),T.updateMatrixWorld(!0),y.update(Y)}function lt(Y=2){let ot=e.getPixelRatio(),st=n.clientWidth,Et=n.clientHeight;e.setPixelRatio(Math.min(4,ot*Y)),e.setSize(st,Et,!1),e.render(i,s);let bt=e.domElement.toDataURL("image/png");return e.setPixelRatio(ot),e.setSize(st,Et,!1),e.render(i,s),bt}return b(),L(P.sea),X(),yt(),{renderer:e,scene:i,camera:s,controls:r,setShip:H,view:U,snapshot:lt,setQuality:Z,setSea:L,setSpeed:O,tick:gt,sail(Y={}){it.heel=Y.heel||0,it.turn=Y.turn||0,Y.reset&&(v.rotation.y=0,it.cur=0)},get sailing(){return it},play:Y=>y.play(Y),fxAvail:()=>y.avail(),get fx(){return y},raid(Y,ot={}){it.heel=0,it.turn=0,v.rotation.y=0,it.cur=0;let st=Math.max(700,M*3.2);r.maxDistance=Math.max(r.maxDistance,st*2.2),s.position.set(-st*.55,st*.42,-st*.62),r.target.set(st*.18,0,st*.12),r.update(),y.raid(Y,Object.assign({R0:st},ot))},salvo(Y){it.heel=0,it.turn=0,v.rotation.y=0,it.cur=0,U("hero"),y.salvo(Y)},setSun(Y,ot){P.elev=Y,ot!=null&&(P.azim=ot),b()},autoRotate(Y){r.autoRotate=Y},get state(){return P}}}function Ub(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),a=[];for(let l=0;l<=e;l++){let c=s+(r-s)*l/e;a.push([n.hb(t,Math.min(r-1e-6,c)),c])}let o=[];a.forEach(([l,c])=>o.push([n.y0+l,n.z0+c]));for(let l=a.length-1;l>=0;l--)o.push([n.y0-a[l][0],n.z0+a[l][1]]);return o}function Bb(n,t,e,i){let s=[],r=n.length,a=h=>t*h[0]+e*h[1]-i;for(let h=0;h<r;h++){let u=n[h],d=n[(h+1)%r],f=a(u),p=a(d);if(f<=0&&s.push(u),f<=0!=p<=0){let x=f/(f-p);s.push([u[0]+(d[0]-u[0])*x,u[1]+(d[1]-u[1])*x])}}let o=0,l=0,c=0;for(let h=0,u=s.length;h<u;h++){let d=s[h],f=s[(h+1)%u],p=d[0]*f[1]-f[0]*d[1];o+=p,l+=(d[0]+f[0])*p,c+=(d[1]+f[1])*p}return o/=2,Math.abs(o)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(o),y:l/(6*o),z:c/(6*o)}}function Ob(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let a=0;a<t;a++)i.push({dx:r,poly:Ub(s,(a+.5)*r,e)})}return i}function ed(n,t,e,i){let s=0,r=0,a=0;for(let o of n){let l=Bb(o.poly,t,e,i);s+=l.A*o.dx,r+=l.A*l.y*o.dx,a+=l.A*l.z*o.dx}return{V:s,y:s?r/s:0,z:s?a/s:0}}function Xc(n,t,e,i=2.5,s=80){let r=Ob(n),a=ed(r,0,1,t).V,o=0,l=0;r.forEach(h=>h.poly.forEach(([u,d])=>{o=Math.max(o,d),l=Math.max(l,Math.abs(u))}));let c=[];for(let h=0;h<=s+1e-9;h+=i){let u=h*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=-l-1,x=o+l+1,g=null;for(let m=0;m<28;m++){let v=(p+x)/2;g=ed(r,d,f,v),g.V<a?p=v:x=v}g=ed(r,d,f,(p+x)/2),c.push({deg:h,gz:g.y*Math.cos(u)+(g.z-e)*Math.sin(u)})}return c}function Yc(n,t,e){let i=Math.PI/180,s=(c,h)=>{let u=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=c||f.deg>=h)continue;let x=Math.max(c,f.deg),g=Math.min(h,p.deg),m=v=>f.gz+(p.gz-f.gz)*(v-f.deg)/(p.deg-f.deg);u+=.5*(m(x)+m(g))*(g-x)*i}return u},r=n[0];n.forEach(c=>{c.gz>r.gz&&(r=c)});let a=Math.max(...n.filter(c=>c.deg>=30).map(c=>c.gz)),o=null;for(let c=1;c<n.length;c++)if(n[c].gz<0&&n[c-1].gz>=0&&n[c].deg>5){o=n[c-1].deg+(n[c].deg-n[c-1].deg)*n[c-1].gz/(n[c-1].gz-n[c].gz);break}let l=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:a,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return l.forEach(c=>{c.ok=c.val>=c.min}),{items:l,pass:l.every(c=>c.ok),maxGz:r.gz,maxDeg:r.deg,vanish:o}}var nd=(n,t,e)=>Oc(n.parts,n.h,e,t.hull).PE/$r[t.prop].eta*1.15;function id(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:nd(t,n,s)});return i}function Zc(n,t,e){let i=2,s=70;if(nd(t,n,s)<=e)return s;for(let r=0;r<40;r++){let a=(i+s)/2;nd(t,n,a)<=e?i=a:s=a}return i}function sd(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function rd(n,t){let e=Xc(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Yc(e,t.GM,n.hull!=="mono")}}function ad(n,t){let e=rd(n,t);return{r:t,st:e,coefs:oo(t.parts,t.h),roll:sd(t,n.hull==="mono"?n.B:t.h.Bwl)}}function Fm(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,_i(t)}var Um={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},zb=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,Bm=n=>Math.round(n*10)/10;function Hb(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,a=Bm(Math.min(40,Math.max(3,e/s))),o=Bm(Math.min(20,Math.max(1.5,a/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:a,D:o})}var Gb=n=>n.checks.every(t=>t.ok);function jc(n,t){let e=Um[n.hull]||Um.mono,i=n._minT||0,s=o=>Gb(o)&&o.disp>=i,r=e.map(o=>({s:o,L:Math.max(zb(n),n.hull==="mono"?12:14),done:!1,hit:null})),a=220;return new Promise(o=>{function l(){let c=performance.now();for(;performance.now()-c<30;){let u=r.find(p=>!p.done);if(!u)break;let d=Hb(n,u.s,u.L);d._fast=!0;let f=_i(d);if(s(f)){delete d._fast;let p=_i(d),x=Yc(Xc(p.parts,p.h.T,p.KG+.1,5,60),p.GM,d.hull!=="mono");if(s(p)&&x.pass){u.hit={d,r:p,shape:u.s.id},u.done=!0;continue}}u.L=u.L<40?u.L+1:u.L*1.03,u.L>a&&(u.done=!0)}let h=r.reduce((u,d)=>u+(d.done?1:Math.min(.95,(d.L-12)/(a-12))),0)/r.length;t&&t(h),r.every(u=>u.done)?o(r.map(u=>u.hit).filter(Boolean)):setTimeout(l,0)}l()})}var js={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0,minT:200,ref:{ko:"\uAC80\uB3C5\uC218\uB9AC\uAE09 \uACE0\uC18D\uD568 570 t, \uCC38\uC218\uB9AC\uAE09 200 t\uAE09",en:"Gumdoksuri-class 570 t, Chamsuri-class about 200 t"}},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minT:3e3,ref:{ko:"\uB300\uAD6C\uAE09 \uD638\uC704\uD568 \uB9CC\uC7AC 3,600 t (122 m)",en:"Daegu-class frigate 3,600 t full load (122 m)"}},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minT:7e3,ref:{ko:"45\uD615 \uAD6C\uCD95\uD568 7,350~8,500 t (152 m), \uC138\uC885\uB300\uC655\uAE09 \uB9CC\uC7AC 10,000 t (166 m)",en:"Type 45 destroyer 7,350 to 8,500 t (152 m), Sejong the Great-class 10,000 t full load (166 m)"}},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minT:4e3,ref:{ko:"FREMM \uD638\uC704\uD568 6,000~6,700 t (142 m), \uB300\uAD6C\uAE09 \uB9CC\uC7AC 3,600 t",en:"FREMM frigate 6,000 to 6,700 t (142 m), Daegu-class 3,600 t full load"}},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minT:2500,ref:{ko:"\uC778\uB514\uD39C\uB358\uC2A4\uAE09 \uC5F0\uC548\uC804\uD22C\uD568 \uB9CC\uC7AC 3,104 t (127 m, \uC0BC\uB3D9\uC120)",en:"Independence-class LCS 3,104 t full load (127 m, trimaran)"}},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0,ref:{ko:"\uBB34\uC778 \uC218\uC0C1\uC815\uC740 \uBCF4\uD1B5 10~40 m, \uC218\uC2ED~\uBC31\uC5EC t",en:"Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes"}}};function Vb(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function Wb(n,t){let e=js[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:Vb(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minT:e.minT||0})}async function Om(n,t,e){let i=Wb(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let a=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),o=await jc(a,l=>e&&e((r+l)/s.length));if(o.length)return e&&e(1),o.forEach(l=>delete l.d._minT),{hull:s[r],res:o,base:a,minT:i._minT,ref:js[n.mission].ref}}return e&&e(1),{hull:null,res:[],base:i}}var zm=9.81,$b=1.225,qb=[0,.9,2.4,4.4,6.7,9.3,12.3,15.5,18.9,22.6,26.4,30.5,34];function Hm(n,t){if(!(t>0))return 0;let e=Math.PI/180;for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],a=s.gz-t*Math.cos(s.deg*e),o=r.gz-t*Math.cos(r.deg*e);if(a<=0&&o>0)return s.deg+(r.deg-s.deg)*-a/(o-a);if(i===0&&a>0)return 0}return null}function go(n,t,e={}){var z;let i=e.st||rd(n,t),s=i.gz,r=t.h.T,a=t.h.Lwl,o=t.disp,l=e.Pref||t.Pinst,c=Zc(n,t,l),h=4.5*a,u=h/2,d=(e.vTurn||Math.min(c,n.vmax))*.5144*.8,f=d*d/(zm*u)*Math.max(0,t.KG-r/2),p=Hm(s,f),x=(z=e.bf)!=null?z:8,g=qb[Math.max(0,Math.min(12,x))],m=Math.max(n.D+2,e.top||n.D+8),v=a*Math.max(.5,n.D-r),T=(n.D+r)/2,y=.3*n.L*(m-n.D),S=n.D+(m-n.D)*.4,M=v+y,_=(v*T+y*S)/M,F=.5*$b*g*g*1.2*M*(_-r/2)/(o*1e3*zm),R=Hm(s,F),N=s.reduce((k,w)=>w.gz>k.gz?w:k,s[0]);return{top:m,vTop:c,Pref:l,TD:h,vTurnKn:d/.5144,armTurn:f,heelTurn:p,bf:x,Vw:g,A:M,zA:_,armWind:F,heelWind:R,roll:sd(t,n.hull==="mono"?n.B:t.h.Bwl),GM:t.GM,KG:t.KG,gzMax:N,gz:s}}function Gm(n,t){let e=r=>({struct:r.W.struct,outfit:r.W.outfit,mach:r.W.mach,elec:r.W.elec,equip:r.W.equip,special:r.W.special||0,accom:r.W.accom,fuel:r.dwt.fuel,other:r.dw-r.dwt.fuel}),i=e(n),s=e(t);return Object.keys(i).map(r=>({k:r,dw:s[r]-i[r]})).filter(r=>Math.abs(r.dw)>=Math.max(2,4e-4*t.disp)).sort((r,a)=>Math.abs(a.dw)-Math.abs(r.dw)).slice(0,3)}var Vm={sub:{v:290,alt:5,pk:1,ciwsT:2.5},sup:{v:850,alt:10,pk:.7,ciwsT:4}},$m=[4,8,16,24],Wm={navrad:{see:.6,react:30,ch:0,pk:0},radar2d:{see:.85,react:15,ch:2,pk:.55},aesa:{see:1,react:6,ch:3,pk:.65},spy:{see:1,react:4,ch:4,pk:.7}},Xb=(n,t)=>4.12*(Math.sqrt(Math.max(0,n))+Math.sqrt(Math.max(0,t)));function _o(n){let t=Ln(n),e=t?t.v.type:"combatant",i={type:e,cells:0,ciws:0,ram:0,ssm:0,decoy:!1,radar:"navrad",aew:!1,jets:0,aa:0,guns:0,cal:0,tubes:0,armour:1,torp:0,lam:0};if(e==="combatant"){let s=n.eq||{};Object.entries(s).forEach(([r,a])=>(Array.isArray(a)?a:[a]).forEach(o=>{let l=$e[o];l&&(l.kind==="vls"&&(i.cells+=l.cells),l.kind==="ciws"&&i.ciws++,l.kind==="sam"&&i.ram++,l.kind==="ssm"&&(i.ssm+=l.n),l.kind==="decoy"&&(i.decoy=!0),l.kind==="tt"&&(i.torp=6),r==="M"&&(i.radar=l.kind==="spy"?"spy":l.kind==="aesa"?"aesa":l.kind==="radar"?"radar2d":"navrad"))}))}else if(e==="carrier"){let s=Ze(n,"def");i.ciws=s.c,i.ram=s.m,i.decoy=!0,i.aew=!0,i.jets=Ze(n,"air").n,i.radar=t.v.look&&t.v.look.ford?"aesa":"radar2d"}else if(e==="lhd"){let s=Ze(n,"air"),r=Math.round(t.v.look.spots*2.2);i.ciws=2,i.ram=2,i.decoy=!0,i.radar="radar2d",i.jets=Math.round(r*s.j)}else if(e==="bb"){let s=Ze(n,"refit");i.aa=s.aa,i.armour=2.6,i.guns=9,i.cal=n.cv==="yamato"?460:406,i.radar="radar2d",s.mis&&(i.ciws=4,i.decoy=!0,i.ssm=16,i.lam=32)}else e==="sub"&&(i.tubes=6,i.torp=6,i.cells=(Ze(n,"vls")||{}).n||0);return i}function xo(n,t,e){let i=n,s=0,r=Math.max(0,t);for(;r>1e-6&&i>1e-6&&e>0;){let a=Math.min(i,r);s+=a*e,i-=a*e,r-=a}return s}function qm(n,t,e){let i=_o(n),s=Vm[e.threat]||Vm.sub,r=Wm[i.radar]||Wm.navrad,a=Math.max(4,e.hR||n.D),o=Xb(a,s.alt),l=o*r.see,c=[],h=e.n,u=(S,M,_)=>{M=Math.min(h,Math.max(0,M)),c.push(Object.assign({id:S,in:h,killed:M},_)),h-=M};if(i.jets>0&&e.range==="far"){let S=Math.min(.6,i.jets/140);u("cap",e.n*S,{jets:i.jets,f:S})}let d=i.aew?Math.min(r.react,3):r.react,f=i.type==="sub"?0:Math.floor(i.cells*.7);if(f>0&&r.ch>0){let S=Math.max(0,(l-8)*1e3/s.v-d),M=Math.min(r.ch*S/12,f/2),_=1-Math.pow(1-r.pk*s.pk,2);u("lr",xo(h,M,_),{win:S,eng:M,pk:_,sam:f,detKm:l,hR:a})}else c.push({id:"lr",in:h,killed:0,none:!0,why:i.cells?"radar":"cells",detKm:l,hR:a});if(i.ram>0){let S=Math.max(0,Math.min(9,l)-1.5)*1e3/s.v-(h===e.n&&!f?d:0),M=Math.min(i.ram*Math.max(0,S)/3,i.ram*21);u("sr",xo(h,M,.75*s.pk),{win:S,eng:M,pk:.75*s.pk,mounts:i.ram})}else c.push({id:"sr",in:h,killed:0,none:!0});if(i.ciws>0){let S=Math.max(1,Math.floor(1500/s.v/s.ciwsT*2)/2),M=i.ciws>=2?i.ciws*.75:.5;u("ciws",xo(h,S*M,.55*s.pk),{per:S,eff:M,pk:.55*s.pk,mounts:i.ciws})}else c.push({id:"ciws",in:h,killed:0,none:!0});if(i.aa>0){let S=Math.min(.35,i.aa/2800)*s.pk;u("aa",h*S,{p:S,aa:i.aa})}let p=t.disp||t.sub||1e3;if(i.decoy){let S=.3*Math.min(1,Math.pow(4e3/p,.25));u("decoy",h*S,{p:S})}else c.push({id:"decoy",in:h,killed:0,none:!0});let x=h,g=Math.max(1,.5*Math.sqrt(p/1e3))*i.armour,m=t.GM||1,v=60*Math.sqrt(p/1e3)*(i.armour>1?.6:1),T=x>.05?Math.atan(v*x*(n.B/6)/(p*Math.max(.05,m)))*180/Math.PI:0,y=x<.05?0:x<g*.34?1:x<g?2:3;return{A:i,layers:c,raid:e.n,hits:x,hOut:g,heel:T,flood:v,state:y,detKm:l,RhKm:o,hR:a,threat:e.threat,v:s.v,t:l*1e3/s.v}}var Qn={ships:2,eng:4,pk:.5,ciws:1,hOut:1.5,decoy:.25};function od(n,t,e){let i=_o(n),s={A:i,kind:null,salvo:0,layers:[],hits:0,kills:0};if(i.type==="sub"){s.kind="torp",s.salvo=i.torp;let r=i.torp*.3,a=(i.torp-r)*.3;s.layers=[{id:"edecoy",in:i.torp,killed:r},{id:"miss",in:i.torp-r,killed:a}],s.hits=i.torp-r-a,i.cells>0&&(s.cells=i.cells),s.reveal=i.cells>0&&e.useCells?.4:.15}else if(i.type==="bb"&&!i.ssm){if(e.range==="far")return s.kind="outranged",s.gunKm=i.cal>420?42:38,s;s.kind="guns",s.salvo=i.guns*2*3,s.hits=s.salvo*.03*(i.cal>420?1.15:1)}else{let r=i.ssm;if(i.jets>0&&e.range==="far"&&(s.air=Math.round(i.jets*.25),r+=s.air*2),s.salvo=r,s.kind=r?"missiles":"none",!r)return s;let a=r,o=xo(a,Qn.eng*Qn.ships,Qn.pk);s.layers.push({id:"elr",in:a,killed:o}),a-=o;let l=xo(a,Qn.ciws*Qn.ships*.75,.55);s.layers.push({id:"eciws",in:a,killed:l}),a-=l;let c=a*Qn.decoy;s.layers.push({id:"edecoy",in:a,killed:c}),a-=c,s.hits=a}return s.kills=Math.min(Qn.ships,s.hits/Qn.hOut),s}function Xm(n){let t=n.layers.filter(s=>s.killed>0).map(s=>({id:s.id,x:s.killed})).concat([{id:"hit",x:n.hits}]);t.forEach(s=>{s.k=Math.floor(s.x+1e-9),s.f=s.x-s.k});let e=n.raid-t.reduce((s,r)=>s+r.k,0);t.slice().sort((s,r)=>r.f-s.f).forEach(s=>{e>0&&(s.k++,e--)});let i=[];return t.forEach(s=>{for(let r=0;r<s.k;r++)i.push(s.id)}),i}var Yb="http://www.w3.org/2000/svg",Kr=(n,t,e)=>Math.max(t,Math.min(e,n)),Zb=n=>Math.round(n*1e3)/1e3,Rs={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function Ym(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>Zb(t)).join("_"):""}function Zm(n){let t=String(n||"").split("_").map(Number);if(t.length!==Zs.length+7||t.some(s=>!isFinite(s)))return null;let e=Zs.length,i={plan:t.slice(0,e).map(s=>Kr(s,...Rs.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=Kr(t[e+r],...Rs[s])}),i}function en(n,t,e){let i=document.createElementNS(Yb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Jr=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function jm(n,t,e,i){n.innerHTML="";let s=360,r={},a=(f,p,x,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${g}</span></div>`;let v=en("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});m.appendChild(v),n.appendChild(m),r[f]={svg:v,h:p}};a("plan",120,i.lnPlan,i.lnPlanHint),a("prof",120,i.lnProf,i.lnProfHint),a("body",150,i.lnBody,i.lnBodyHint);let o=document.createElement("div");o.className="wb-ln-coef",n.appendChild(o);let l=null,c=null,h=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):Gp(f.hull,f.L)};function u(){let f=t();l=h();let p=Es(f.hull,f.L,f.B,f.D,l),x=p[0],g=x.L,m=x.D,v=x.b/2,T=x.deckH(1),y=f._T||m*.5;{let{svg:S,h:M}=r.plan;S.innerHTML="";let _=14,E=(s-2*_)/g,F=M/2,R=Math.min((M/2-12)/v,E*3.2),N=b=>Math.min(x.deckH(b/g),m)*.999,z=Math.min(y,m*.99),k=[],w=[];for(let b=0;b<=80;b++){let A=g*b/80;k.push([_+A*E,F-x.hb(A,N(A))*R]),w.push([_+A*E,F-x.hb(A,z)*R])}let P=k.map(([b,A])=>[b,2*F-A]).reverse();en("path",{d:Jr(k.concat(P))+"Z",class:"ln-fill"},S),en("path",{d:Jr(w),class:"ln-wl"},S),en("path",{d:Jr(w.map(([b,A])=>[b,2*F-A])),class:"ln-wl"},S),en("line",{x1:_,x2:s-_,y1:F,y2:F,class:"ln-cl"},S);let I=x.stemX(m);Zs.forEach((b,A)=>{let L=b*I,O=F-l.plan[A]*v*R;en("line",{x1:_+L*E,x2:_+L*E,y1:F,y2:F-v*R,class:"ln-st"},S);let H=en("circle",{cx:_+L*E,cy:O,r:7,class:"ln-h"},S);H.dataset.k="plan",H.dataset.i=A,H._map=(B,$)=>{l.plan[A]=Kr((F-$)/(v*R),...Rs.plan)}}),en("text",{x:_,y:M-4,class:"ln-t"},S).textContent=y.lnAft,en("text",{x:s-_,y:M-4,class:"ln-t","text-anchor":"end"},S).textContent=y.lnFwd}{let{svg:S,h:M}=r.prof;S.innerHTML="";let _=14,E=(s-2*_)/g,F=Math.min((M-26)/(T*1.05),E*3.2),R=M-14,N=(b,A)=>[_+b*E,R-A*F],z=[],k=[];for(let b=0;b<=80;b++){let A=b/80;z.push(N(Math.min(A*g,x.stemX(x.keel(A)+.001)),x.keel(A))),k.push(N(A*g,x.deckH(A)))}let w=[];for(let b=0;b<=20;b++){let A=T*b/20;w.push(N(x.stemX(A),A))}let P=[N(0,x.deckH(0)),N(0,x.keel(0)),...z.filter(([b])=>b<N(x.stemX(0),0)[0]),...w,...k.slice().reverse()];en("path",{d:Jr(P)+"Z",class:"ln-fill"},S),en("line",{x1:_-6,x2:s-_+6,y1:R-y*F,y2:R-y*F,class:"ln-wl"},S),[{k:"rake",x:x.stemX(T),z:T,map:b=>{l.rake=Kr((g-(b-_)/E)/T,...Rs.rake)}},{k:"sheer",x:g*.82,z:x.deckH(.82),map:(b,A)=>{l.sheer=Kr(((R-A)/F/m-1)/.4096,...Rs.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(b,A)=>{l.cut=Kr((R-A)/F/(.4*m),...Rs.cut)}}].forEach(b=>{let[A,L]=N(b.x,b.z),O=en("circle",{cx:A,cy:L,r:7,class:"ln-h"},S);O.dataset.k=b.k,O._map=b.map}),en("text",{x:_,y:12,class:"ln-t"},S).textContent=y.lnStern,en("text",{x:s-_,y:12,class:"ln-t","text-anchor":"end"},S).textContent=y.lnBow}{let{svg:S,h:M}=r.body;S.innerHTML="";let _=s/2,E=M-12,F=Math.min((s/2-16)/(v*1.15),(M-22)/(T*1.02)),R=(w,P)=>[_+w*F,E-P*F];en("line",{x1:_,x2:_,y1:6,y2:M-4,class:"ln-cl"},S),en("line",{x1:8,x2:s-8,y1:E-y*F,y2:E-y*F,class:"ln-wl"},S);let N=(w,P)=>{let I=w*g,b=x.keel(w),A=x.deckH(w),L=[];for(let O=0;O<=30;O++){let H=b+(A-b)*O/30,B=x.hb(I,Math.min(A-1e-6,H));L.push(R(P*B,H))}return L};[.02,.1,.2,.3,.4,.5].forEach(w=>en("path",{d:Jr(N(w,-1)),class:w===.5?"ln-mid":"ln-sec"},S)),[.5,.6,.7,.8,.9,.95].forEach(w=>en("path",{d:Jr(N(w,1)),class:w===.5?"ln-mid":"ln-sec"},S));let z=(w,P,I)=>{let b=Rs[w][0],A=Rs[w][1],L=H=>P(Es(f.hull,f.L,f.B,f.D,Object.assign({},l,{[w]:H}))[0]),O=L(A)>L(b);for(let H=0;H<24;H++){let B=(b+A)/2;L(B)<I===O?b=B:A=B}l[w]=(b+A)/2},k=(w,P,I,b)=>{let A=X=>{let Z=X.keel(P),it=X.deckH(P);return X.hb(P*g,b<1?Z+(it-Z)*b:it-1e-6)},L=x.keel(P),O=x.deckH(P),H=b<1?L+(O-L)*b:O,[B,$]=R(I*A(x),H),U=en("circle",{cx:B,cy:$,r:7,class:"ln-h"},S);U.dataset.k=w,U._map=X=>z(w,A,Math.abs(X-_)/F)};k("qAft",.2,-1,.5),k("qMid",.5,1,.5),k("qFwd",.8,1,.5),k("flare",.9,1,1),en("text",{x:10,y:14,class:"ln-t"},S).textContent=y.lnAftSt,en("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},S).textContent=y.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let g=x.target.closest(".ln-h");g&&(x.preventDefault(),f.setPointerCapture(x.pointerId),c={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!c||c.svg!==f)return;let g=d(f,x);c.map(g.x,g.y),e(JSON.parse(JSON.stringify(l))),u();let m=[...f.querySelectorAll(".ln-h")].find(v=>v.dataset.k===c.k&&v.dataset.i===c.i);m&&(m.classList.add("on"),c.map=m._map)});let p=()=>{c&&(c=null,e(JSON.parse(JSON.stringify(l)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:u,setCoefs(f){o.innerHTML=f}}}var jb="http://www.w3.org/2000/svg",Dn=(n,t,e)=>Math.max(t,Math.min(e,n)),yo=n=>Math.round(n*1e4)/1e4,vo=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function Jm(n){return n?[...vo.map(t=>yo(n[t])),n.lock===!1?0:1,...yn.map((t,e)=>yo((n.sac||[])[e]||0)),...yn.map((t,e)=>yo((n.wl||[])[e]||0))].join("_"):""}function Km(n){let t=String(n||"").split("_").map(Number),e=vo.length+1+2*yn.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};vo.forEach((r,a)=>{i[r]=Dn(t[a],...ri[r])}),i.lock=t[vo.length]!==0;let s=vo.length+1;return i.sac=yn.map((r,a)=>Dn(t[s+a],...ri.bump)),i.wl=yn.map((r,a)=>Dn(t[s+yn.length+a],...ri.bump)),i}function Ue(n,t,e){let i=document.createElementNS(jb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var is=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),Jb=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function Kb(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,a=n.stemX(s)-.02*n.L;if(a<=r)continue;let o=null,l=0,c=0,h=2e-4*n.b;for(let u=0;u<=300;u++){let d=r+(a-r)*u/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(o!==null&&Math.abs(f-o)>h){let p=Math.sign(f-o);l&&p!==l&&c++,l=p,o=f}else o===null&&(o=f)}c>1&&e.push({f:i,n:c-1})}return e}function Qm(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(k,w,P,I,b,A)=>`<div class="wb-fm"><label for="fm_${k}">${b} <b id="fm_${k}O"></b>${A?`<span class="tip" tabindex="0" data-tip="${A}">?</span>`:""}</label><input type="range" id="fm_${k}" data-k="${k}" min="${w}" max="${P}" step="${I}"></div>`,a=(k,w)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${k}A" data-auto="${k}"> ${w}</label>`,o=document.createElement("div");o.className="wb-fmbox",o.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${a("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${a("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(o);let l={},c=(k,w,P,I)=>{let b=document.createElement("div");b.className="wb-ln",b.innerHTML=`<div class="wb-ln-h"><b>${P}</b><span>${I}</span></div>`;let A=Ue("svg",{viewBox:`0 0 ${s} ${w}`,class:"wb-ln-svg",role:"img","aria-label":P});b.appendChild(A),n.appendChild(b),l[k]={svg:A,h:w}};c("sac",116,e.fm.pSac,e.fm.pSacHint),c("plan",120,e.lnPlan,e.fm.pPlanHint),c("prof",120,e.lnProf,e.fm.pProfHint),c("body",150,e.lnBody,e.fm.pBodyHint);let h=document.createElement("div");h.className="wb-ln-coef",n.appendChild(h);let u=null,d=null,f=null,p=null,x="",g=k=>o.querySelector("#"+k),m=()=>{let k=t.getD(),w=Xr(k.hull,k.L),P=k.form||{};for(let I in P)w[I]=Array.isArray(P[I])?P[I].slice():P[I];return w},v=k=>{let w=t.getD();return Uc({L:w.L,b:Jb(w),D:w.D,Td:w._Td||w._T||w.D*.45,F:k})},T={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function y(){o.querySelectorAll("input[type=range][data-k]").forEach(w=>{let P=w.dataset.k,I=u[P];P==="cwp"&&!(I>0)&&(I=d.form.got.Cwp),P==="iE"&&!(I>0)&&(I=d.form.iEset),w.value=I,w.disabled=(P==="cwp"||P==="iE")&&!(u[P]>0);let b=g("fm_"+P+"O");b&&(b.textContent=i(I,T[P])+(P==="lcb"?" %":P==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(u.cwp>0),g("fm_iEA").checked=!(u.iE>0),g("fm_lock").checked=u.lock!==!1;let k=u.cwp>0&&Math.abs(d.form.got.Cwp-u.cwp)>.004;g("fm_msg").textContent=x||(k?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function S(){u=m(),d=v(u),f=(u.sac||[]).some(O=>O)||(u.wl||[]).some(O=>O)?v(Object.assign({},u,{sac:[],wl:[]})):null,y();let k=d,w=k.L,P=k.b/2,I=k.form.Td,b=k.form.xs,A=k.deckH(1),L=k.curves.station;{let{svg:O,h:H}=l.sac;O.innerHTML="";let B=14,$=(s-2*B)/w,U=H-16,X=H-32,Z=(gt,lt)=>[B+gt*b*$,U-lt*X],it=[],rt=[];for(let gt=0;gt<=120;gt++){let lt=gt/120;it.push(Z(lt,L(lt).a)),f&&rt.push(Z(lt,f.curves.station(lt).a))}Ue("path",{d:is([Z(0,0),...it,Z(1,0)])+"Z",class:"ln-fill"},O),f&&Ue("path",{d:is(rt),class:"ln-base"},O),Ue("line",{x1:B,x2:B+b*$,y1:U,y2:U,class:"ln-cl"},O);let nt=.5+k.form.got.lcb/100,[at,yt]=Z(nt,0);Ue("path",{d:`M${at} ${yt}l-5 8h10z`,class:"ln-lcb"},O),yn.forEach((gt,lt)=>{if(lt===3)return;let[Y,ot]=Z(gt,L(gt).a),st=Ue("circle",{cx:Y,cy:ot,r:7,class:"ln-h"},O);st.dataset.k="sac",st.dataset.i=lt,st._map=(Et,bt)=>_("sac",lt,Dn((U-bt)/X,.02,1))}),Ue("text",{x:B,y:11,class:"ln-t"},O).textContent=`Cp ${i(k.form.got.Cp,3)} \xB7 LCB ${i(k.form.got.lcb,1)} %`,Ue("text",{x:s-B,y:11,class:"ln-t","text-anchor":"end"},O).textContent=f?e.fm.dashed:"",Ue("text",{x:B,y:H-3,class:"ln-t"},O).textContent=e.lnAft,Ue("text",{x:s-B,y:H-3,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwd}{let{svg:O,h:H}=l.plan;O.innerHTML="";let B=14,$=(s-2*B)/w,U=H/2,X=Math.min((H/2-10)/P,$*3.2),Z=[],it=[],rt=[];for(let nt=0;nt<=120;nt++){let at=w*nt/120;Z.push([B+at*$,U-k.hb(at,k.deckH(at/w)-1e-6)*X]),at<=b&&(it.push([B+at*$,U-P*L(at/b).w*X]),f&&rt.push([B+at*$,U-P*f.curves.station(at/b).w*X]))}Ue("path",{d:is(Z.concat(Z.map(([nt,at])=>[nt,2*U-at]).reverse()))+"Z",class:"ln-fill"},O),Ue("path",{d:is(it),class:"ln-dwl"},O),Ue("path",{d:is(it.map(([nt,at])=>[nt,2*U-at])),class:"ln-dwl"},O),f&&Ue("path",{d:is(rt),class:"ln-base"},O),Ue("line",{x1:B,x2:s-B,y1:U,y2:U,class:"ln-cl"},O),yn.forEach((nt,at)=>{if(at===3)return;let yt=B+nt*b*$,gt=U-P*L(nt).w*X,lt=Ue("circle",{cx:yt,cy:gt,r:7,class:"ln-h"},O);lt.dataset.k="wl",lt.dataset.i=at,lt._map=(Y,ot)=>_("wl",at,Dn((U-ot)/(P*X),.02,1))}),Ue("text",{x:B,y:H-3,class:"ln-t"},O).textContent=`Cwp ${i(k.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(k.form.iE,1)}\xB0`,Ue("text",{x:s-B,y:H-3,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwd}{let{svg:O,h:H}=l.prof;O.innerHTML="";let B=14,$=(s-2*B)/w,U=Math.min((H-26)/(A*1.05),$*3.2),X=H-14,Z=(gt,lt)=>[B+gt*$,X-lt*U],it=[],rt=[];for(let gt=0;gt<=120;gt++){let lt=w*gt/120;(lt<=k.stemX(0)+1e-6||k.keel(lt/w)<I)&&it.push(Z(lt,Math.max(0,k.keel(lt/w)))),rt.push(Z(lt,k.deckH(lt/w)))}let nt=[];for(let gt=0;gt<=30;gt++){let lt=A*gt/30;nt.push(Z(k.stemX(lt),lt))}let at=it.filter(([gt])=>gt<=Z(k.stemX(0),0)[0]+.5);Ue("path",{d:is([Z(0,k.deckH(0)),...at,...nt,...rt.slice().reverse()])+"Z",class:"ln-fill"},O),Ue("line",{x1:B-6,x2:s-B+6,y1:X-I*U,y2:X-I*U,class:"ln-wl"},O),[{k:"rake",x:b,z:I,map:gt=>{let lt=(gt-B)/$;E("rake",Dn((w-lt)/Math.max(.1,A-I),...ri.rake))}},{k:"sheer",x:w*.82,z:k.deckH(.82),map:(gt,lt)=>{E("sheer",Dn(((X-lt)/U/k.D-1)/.4096,...ri.sheer))}},{k:"tT",x:0,z:k.keel(0),map:(gt,lt)=>{E("tT",Dn(1-(X-lt)/U/I,...ri.tT))}},{k:"fore",x:k.form.uff*b,z:0,map:gt=>{E("fore",Dn(1-(gt-B)/$/b,...ri.fore))}}].forEach(gt=>{let[lt,Y]=Z(gt.x,gt.z),ot=Ue("circle",{cx:lt,cy:Y,r:7,class:"ln-h"},O);ot.dataset.k=gt.k,ot._map=gt.map}),Ue("text",{x:B,y:12,class:"ln-t"},O).textContent=e.lnStern,Ue("text",{x:s-B,y:12,class:"ln-t","text-anchor":"end"},O).textContent=e.lnBow}{let{svg:O,h:H}=l.body;O.innerHTML="";let B=s/2,$=H-12,U=Math.min((s/2-16)/(P*1.12),(H-22)/(A*1.02)),X=(it,rt)=>[B+it*U,$-rt*U];Ue("line",{x1:B,x2:B,y1:6,y2:H-4,class:"ln-cl"},O),Ue("line",{x1:8,x2:s-8,y1:$-I*U,y2:$-I*U,class:"ln-wl"},O);let Z=(it,rt)=>{let nt=Math.min(it*b,w-.001),at=k.keel(nt/w),yt=k.deckH(nt/w),gt=[];for(let lt=0;lt<=40;lt++){let Y=at+(yt-at)*lt/40,ot=k.hb(nt,Math.min(yt-1e-6,Y));gt.push(X(rt*ot,Y))}return gt};for(let it=0;it<=10;it++){let rt=it/20;Ue("path",{d:is(Z(Math.max(.005,rt),-1)),class:it===10?"ln-mid":"ln-sec"},O)}for(let it=10;it<=20;it++){let rt=it/20;Ue("path",{d:is(Z(Math.min(.995,rt),1)),class:it===10?"ln-mid":"ln-sec"},O)}yn.forEach((it,rt)=>{if(rt===3)return;let nt=it<.5?-1:1,at=L(it),yt=it*b,gt=I*(1-at.t),lt=gt+.5*(I-gt),[Y,ot]=X(nt*k.hb(yt,lt),lt),st=Ue("circle",{cx:Y,cy:ot,r:7,class:"ln-h"},O);st.dataset.k="body",st.dataset.i=rt,st._map=Et=>{let bt=d.curves.station(it),Ut=P*bt.w;if(Ut<=0)return;let Dt=Dn(Math.abs(Et-B)/U/Ut,.3,.995),Vt=.42,Ht=.96;for(let se=0;se<30;se++){let tt=(Vt+Ht)/2;Gu(.5,tt)<Dt?Vt=tt:Ht=tt}_("sac",rt,Dn((Vt+Ht)/2*bt.w*bt.t/u.Cm,.02,1))}}),Ue("text",{x:10,y:14,class:"ln-t"},O).textContent=e.lnAftSt,Ue("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwdSt}}let M=k=>{if(u.lock===!1)return!0;let w=k.form.got,P=k.form.target;return Math.abs(w.Cp-P.Cp)<.002&&Math.abs(w.lcb-P.lcb)<.08&&(!P.Cwp||Math.abs(w.Cwp-P.Cwp)<.004||Math.abs(w.Cwp-P.Cwp)<=Math.abs(d.form.got.Cwp-P.Cwp)+1e-4)};function _(k,w,P){let I=(u[k]||yn.map(()=>0)).slice(),b=I.slice(),A=H=>{let B=b.slice();return B[w]=H,v(Object.assign({},u,{[k]:B}))},L=H=>k==="wl"?H.curves.station(yn[w]).w:H.curves.station(yn[w]).a;{let H=U=>L(A(U))-P,B=b[w],$=H(B);if(Math.abs($)>=.002){let U=$+P,X=Dn((1+B)*(P/Math.max(.001,U))-1,...ri.bump),Z=H(X),it=Math.abs($)<Math.abs(Z)?B:X,rt=Math.min(Math.abs($),Math.abs(Z));for(let nt=0;nt<4&&$*Z>0;nt++){let at=Dn(X+2*(X-B),...ri.bump);if(at===X)break;B=X,$=Z,X=at,Z=H(X),Math.abs(Z)<rt&&(rt=Math.abs(Z),it=X)}if($*Z<0){let nt=0;for(let at=0;at<10&&rt>=.002;at++){let yt=(B*Z-X*$)/(Z-$),gt=H(yt);Math.abs(gt)<rt&&(rt=Math.abs(gt),it=yt),gt*Z>0?(X=yt,Z=gt,nt===-1&&($/=2),nt=-1):(B=yt,$=gt,nt===1&&(Z/=2),nt=1)}}b[w]=it}}let O=!1;if(!M(A(b[w]))){let H=I[w],B=b[w];for(let $=0;$<10;$++){let U=(H+B)/2;M(A(U))?H=U:B=U}b[w]=H,O=!0}x=O?e.fm.limit:"",u[k]=b,F()}function E(k,w){u[k]=w,F()}function F(k){t.onChange(JSON.parse(JSON.stringify(u)),k)}o.addEventListener("input",k=>{let w=k.target.dataset.k;w&&(u[w]=+k.target.value,x="",F(),S())}),o.addEventListener("change",k=>{let w=k.target;if(w.dataset.k){u[w.dataset.k]=+w.value,F(!0);return}if(w.dataset.auto){let P=w.dataset.auto;u[P]=w.checked?0:+yo(P==="cwp"?d.form.got.Cwp:d.form.iEset),F(!0);return}w.id==="fm_lock"&&(u.lock=w.checked,F(!0))}),g("fm_clear").addEventListener("click",()=>{u.sac=yn.map(()=>0),u.wl=yn.map(()=>0),x="",F(!0)}),g("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let k=t.getD(),w=k.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),P=zp(w);u.Cp=Dn(P.Cp,...ri.Cp),u.lcb=Dn(P.lcb,...ri.lcb),x=e.fm.fitDone(i(w,2),i(u.Cp,3),i(u.lcb,1)),F(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let R=(k,w,P)=>{let I=document.createElement("a");I.href=URL.createObjectURL(new Blob([w],{type:P})),I.download=k,I.click(),setTimeout(()=>URL.revokeObjectURL(I.href),2e3)},N=k=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+k;g("fm_csv").addEventListener("click",()=>{let k=d,w=k.form.Td,P=[.1,.25,.5,.75,1,1.25,1.5,2].map(A=>A*w).filter(A=>A<k.deckH(1)),I=[["station","x_m","keel_z_m","deck_z_m",...P.map(A=>"y@z="+A.toFixed(2)),"y_deck"].join(",")];for(let A=0;A<=20;A++){let L=Math.min(k.L*A/20,k.L-.001),O=L/k.L,H=k.deckH(O);I.push([A,L.toFixed(3),Math.max(0,k.keel(O)).toFixed(3),H.toFixed(3),...P.map(B=>k.hb(L,Math.min(B,H-1e-6)).toFixed(3)),k.hb(L,H-1e-6).toFixed(3)].join(","))}let b=k.form.got;I.push("",`# L ${k.L} m, B ${k.b} m, D ${k.D} m, design draught ${w.toFixed(3)} m, Cp ${b.Cp.toFixed(4)}, Cm ${k.form.Cm}, LCB ${b.lcb.toFixed(2)} %, Cwp ${b.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),R(N("csv"),I.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let k=d,w=120,P=32,I=[],b=[];for(let H=0;H<=w;H++){let B=Math.min(k.L*H/w,k.L-1e-4),$=B/k.L,U=Math.max(0,k.keel($)),X=k.deckH($);for(let Z=0;Z<=P;Z++){let it=U+(X-U)*Z/P;I.push([B,k.hb(B,Math.min(X-1e-6,it)),it])}}let A=I.length,L=(H,B,$)=>$*A+H*(P+1)+B+1,O=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let H of[1,-1])I.forEach(([B,$,U])=>O.push(`v ${B.toFixed(4)} ${(H*$).toFixed(4)} ${U.toFixed(4)}`));for(let H=0;H<2;H++)for(let B=0;B<w;B++)for(let $=0;$<P;$++){let U=L(B,$,H),X=L(B+1,$,H),Z=L(B+1,$+1,H),it=L(B,$+1,H);b.push(H===0?`f ${U} ${X} ${Z} ${it}`:`f ${U} ${it} ${Z} ${X}`)}R(N("obj"),O.concat(b).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function z(k,w){let P=k.createSVGPoint();return P.x=w.clientX,P.y=w.clientY,P.matrixTransform(k.getScreenCTM().inverse())}return Object.values(l).forEach(({svg:k})=>{k.addEventListener("pointerdown",P=>{let I=P.target.closest(".ln-h");I&&(P.preventDefault(),k.setPointerCapture(P.pointerId),p={svg:k,k:I.dataset.k,i:I.dataset.i,map:I._map,raf:0,q:null},I.classList.add("on"))}),k.addEventListener("pointermove",P=>{!p||p.svg!==k||(p.q=z(k,P),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),S();let I=[...k.querySelectorAll(".ln-h")].find(b=>b.dataset.k===p.k&&b.dataset.i===p.i);I&&(I.classList.add("on"),p.map=I._map)})))});let w=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,F(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};k.addEventListener("pointerup",w),k.addEventListener("pointercancel",w)}),{draw:S,setResult(k,w){let P=d.form.got,I=d.form.target,b=Kb(d),A=(O,H,B,$)=>`<tr><th>${O}</th><td>${H}</td><td>${B}</td><td><b>${$}</b></td></tr>`,L=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;L+=A("Cp",i(I.Cp,3),i(P.Cp,3),i(w.Cp,3)),L+=A("Cm",i(u.Cm,2),i(u.Cm,3),i(w.Cm,3)),L+=A("Cb","\u2013",i(P.Cp*u.Cm,3),i(w.Cb,3)),L+=A("Cwp",I.Cwp?i(I.Cwp,3):e.fm.auto,i(P.Cwp,3),i(w.Cwp,3)),L+=A("LCB %",i(I.lcb,1),i(P.lcb,1),i(w.lcb,1)),L+=A(e.fm.iEs,u.iE>0?i(u.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),L+=A(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(k.h.T,2)+" m"),L+="</tbody></table>",L+=`<p class="hint">${b.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(b.map(O=>i(O.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,h.innerHTML=L}}}var Qb=n=>n.eq.reduce((t,e)=>t+e.w,0),tM=n=>n.checks.every(t=>t.ok),Qr={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>$e[t]&&$e[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>Qb(t)}};function t0(n,t,e){let i=Qr[n],s=i.rules.map(o=>({q:o,ok:!!o.ok(t,e)})),r=tM(e),a=r&&s.every(o=>o.ok);return{c:i,rules:s,checksOk:r,valid:a,score:i.score(t,e)}}var e0="nt_wb_best";function ld(){try{return JSON.parse(localStorage.getItem(e0)||"{}")}catch{return{}}}function n0(n,t,e,i){let s=ld(),r=Qr[n],a=s[n],o=!a||(r.better==="high"?t>a.score:t<a.score);if(o){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(e0,JSON.stringify(s))}catch{}}return o}var je={l:40,r:10,t:12,b:28},i0=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},cd=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function s0(n,t,e,i,s,r,a){let o=h=>je.l+h/n*(360-je.l-je.r),l=h=>200-je.b-h/t*(200-je.t-je.b),c="";for(let h=0;h<=n+1e-9;h+=e)c+=`<line x1="${o(h)}" x2="${o(h)}" y1="${je.t}" y2="${200-je.b}" class="c-grid"/><text x="${o(h)}" y="${200-je.b+13}" class="c-ax" text-anchor="middle">${Math.round(h)}</text>`;for(let h=0;h<=t+1e-9;h+=i)c+=`<line x1="${je.l}" x2="${360-je.r}" y1="${l(h)}" y2="${l(h)}" class="c-grid"/><text x="${je.l-5}" y="${l(h)+3}" class="c-ax" text-anchor="end">${a(h)}</text>`;return c+=`<text x="${360-je.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${je.l-34}" y="${je.t-2}" class="c-lab">${r}</text>`,{X:o,Y:l,g:c}}function hd(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=i0(s/5),a=Math.ceil(s/r)*r,o=i>30?10:5,{X:l,Y:c,g:h}=s0(i,a,o,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),u=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${h}`;return u+=`<line x1="${je.l}" x2="${360-je.r}" y1="${c(t.inst/1e3)}" y2="${c(t.inst/1e3)}" class="c-inst"/><text x="${360-je.r-2}" y="${c(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(u+=`<line x1="${l(d)}" x2="${l(d)}" y1="${je.t}" y2="${200-je.b}" class="c-mark"/>`)}),n.forEach(d=>{u+=`<path d="${cd(d.pts.map(f=>[f.v,f.P/1e3]),l,c)}" class="${d.cls}"/>`}),u+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:u,X:l,Y:c}}function r0(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,a=i0(r/4),o=Math.ceil(r/a)*a,l=Math.min(0,...n.map(x=>x.gz)),{X:c,Y:h,g:u}=s0(s,o,10,a,i.x,i.y,x=>x.toFixed(a<.1?2:a<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${u}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${cd([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],c,h)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${c(x)}" x2="${c(x)}" y1="${je.t}" y2="${200-je.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,o/Math.max(1e-6,t)));return d+=`<line x1="${c(0)}" y1="${h(0)}" x2="${c(p)}" y2="${h(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${je.l}" x2="${360-je.r}" y1="${h(.2)}" y2="${h(.2)}" class="c-min"/>`,d+=`<path d="${cd(n.map(x=>[x.deg,Math.max(l,x.gz)]),c,h)}" class="c-you"/>`,d+=`<circle cx="${c(e.maxDeg)}" cy="${h(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var Me=document.documentElement.lang==="ko",Te=n=>Me?n.ko:n.en,At=n=>document.getElementById(n),eM=Me?"ko-KR":"en-US",q=(n,t=0)=>isFinite(n)?n.toLocaleString(eM,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",It=Me?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",special:"\uD568\uC885 \uD2B9\uC218 \uC911\uB7C9",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${q(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${q(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${q(n.freeboard,2)} m (\uCD5C\uC18C ${q(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${q(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${q(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${q(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${q(n.GM,2)} m (\uCD5C\uC18C ${q(t.val,2)} m)`,(n,t)=>`GM ${q(n.GM,2)} m\uAC00 \uCD5C\uC18C ${q(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${q(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${q(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${q(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${q(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${q(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${q(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${q(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${q(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${q(t.val.need)} m / \uC57D ${q(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${q(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${q(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${q(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",special:"Type-specific weight",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${q(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${q(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${q(n.freeboard,2)} m (min. ${q(t.val,2)} m)`,(n,t)=>`Freeboard ${q(n.freeboard,2)} m is below ${q(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${q(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${q(n.GM,2)} m (min. ${q(t.val,2)} m)`,(n,t)=>`GM ${q(n.GM,2)} m is below ${q(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${q(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${q(n.kwPerT,1)} kW/t`,n=>`Power density ${q(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${q(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${q(n.Fn,2)}`,n=>`Froude number ${q(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${q(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${q(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${q(t.val.need)} of about ${q(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${q(t.val.need)} m but only about ${q(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${q(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},y0=["A","B","M1","M2","AF"],ti=null,rh=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],K=JSON.parse(JSON.stringify(Ys.frigate));K.name=Me?"\uD55C\uBC14\uB2E4":"Sea Guardian";K.num="151";K.hv=2;function nM(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&Ys[n.get("p")]&&(K=JSON.parse(JSON.stringify(Ys[n.get("p")])));let t=n.get("cls"),e=n.get("cv");if(t&&Jn[t]&&Jn[t].variants[e]){K=Yu(t,e);let a=Jn[t].variants[e].kit||{};(n.get("kt")||"").split(".").forEach(o=>{let[l,c]=o.split("-");a[l]&&a[l].opts[c]&&(K.kit[l]=c)})}rh.forEach(a=>{if(!n.has(a))return;let o=["hull","prop","paint","name","num"].includes(a)?n.get(a):+n.get(a);(typeof o=="string"||isFinite(o))&&(K[a]=o)}),K.crewless=n.get("u")==="1",n.has("name")||(K.name=Me?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(K.num="151"),K.eq={};let i=a=>a==="B"?"sB":a;xi.forEach(a=>{let o=n.has(i(a.id))?i(a.id):a.id;n.has(o)&&!(a.id==="B"&&o==="B"&&isFinite(+n.get(o)))&&(K.eq[a.id]=a.multi?n.get(o).split(".").filter(Boolean):n.get(o))});let s=Zm(n.get("ln"));s?K.lines=s:delete K.lines,K.hv=n.get("hv")==="2"?2:1;let r=Km(n.get("hf"));return r&&K.hv===2?K.form=r:K.cls||delete K.form,K.hv===2&&delete K.lines,K.off={},(n.get("o")||"").split("_").forEach(a=>{let o=a.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);o&&y0.includes(o[1])&&(K.off[o[1]]=+o[2])}),n.has("ch")&&Qr[n.get("ch")]&&(ti=n.get("ch")),!0}function vd(){let n=new URLSearchParams;rh.forEach(e=>{var i;return n.set(e,(i=K[e])!=null?i:"")}),K.crewless&&n.set("u","1"),xi.forEach(e=>{let i=K.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),K.hv===2?(n.set("hv","2"),K.form&&n.set("hf",Jm(K.form))):K.lines&&n.set("ln",Ym(K.lines));let t=Object.entries(K.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");if(t&&n.set("o",t),ti&&n.set("ch",ti),K.cls){n.set("cls",K.cls),n.set("cv",K.cv);let e=Object.entries(K.kit||{}).map(([i,s])=>i+"-"+s).join(".");e&&n.set("kt",e)}history.replaceState(null,"","#"+n.toString())}function yd(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${Te(i)}</option>`).join("")}yd(At("hull"),Up);yd(At("prop"),$r);yd(At("paint"),Hu);At("presets").innerHTML=Object.entries(Ys).map(([n,t])=>`<button type="button" data-p="${n}">${Te(t)}</button>`).join("");At("slots").innerHTML=xi.map(n=>n.multi?`<div class="wb-slot"><label>${Te(n)} <span class="hint">\xB7 ${It.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${Te($e[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${Te(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${Te($e[t])}</option>`).join("")}</select></div>`).join("");var eh={L:[12,340,1],B:[3,45,.1],D:[1.5,32,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function os(){rh.forEach(t=>{var s;let e=At(t);e&&(e.value=(s=K[t])!=null?s:"");let i=At(t+"Out");i&&(i.textContent=q(+K[t],eh[t]&&eh[t][2]<1?1:0))}),At("crewless").checked=!!K.crewless,xi.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(K.eq[t.id]||[]).includes(e.value)});else{let e=At("s_"+t.id);e.value=K.eq[t.id]||t.opts[0]}});let n=At("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(K.eq.AF)}function b0(){rh.forEach(n=>{let t=At(n);if(!t)return;K[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=At(n+"Out");e&&(e.textContent=q(+K[n],eh[n]&&eh[n][2]<1?1:0))}),K.vcr>K.vmax&&(K.vcr=K.vmax,At("vcr").value=K.vcr),K.crewless=At("crewless").checked,K.eq={},xi.forEach(n=>{n.multi?K.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):K.eq[n.id]=At("s_"+n.id).value}),At("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(K.eq.AF)}var a0={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",special:"#7c3aed",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},Jc=n=>{let t=xi.find(e=>e.id===n);return t?Te(t):n},o0=(n,t)=>(It.ck[n.id]||It.X[n.id])[n.ok?0:1](t,n),iM=n=>It.short[n.id]||It.shortX[n.id],xd=null,sM=null,ki=null;function rM(n,t,e){let i={x:"kn",y:"MW",title:It.sp,inst:It.spInst+" "+q(n.Pinst/1e3,1)+" MW"},s=Math.max(K.vmax*1.2,K.vmax+4);ki=[{pts:id(K,n,s),cls:"c-you"}],e&&ki.unshift({pts:id(K,e.r,s),cls:"c-std"});let r=hd(ki,{inst:n.Pinst,vcr:K.vcr,vmax:K.vmax},i),a=K.hv===2?It.spStd2:It.spStd,o=`<h3>${It.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${a}</span>`:""}<span><i style="background:#0e9aa7"></i>${It.spYou}</span><span><i style="background:#c2410c"></i>${It.spInst}</span></div>`;o+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,o+=`<label class="wb-read">${It.spAt} <b id="spV">${q(K.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${K.vmax}"> <span id="spOut"></span></label>`,o+=`<p class="hint">${It.method[n.rMax.method]||""}</p>`;let l=(u,d,f)=>`<tr><th>${u}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,c=e,h=u=>u.imo.pass?`<span class="wb-ok">\u2713 ${It.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${It.pf.fail}</span>`;return o+=`<h3>${It.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${c?`<th>${K.hv===2?It.perfStd2:It.perfStd}</th>`:""}<th>${c?It.perfYou:""}</th></tr></thead><tbody>`,o+=l(It.pf.disp,q(n.disp)+" t",c&&q(c.r.disp)+" t"),o+=l(It.pf.T,q(n.h.T,2)+" m",c&&q(c.r.h.T,2)+" m"),o+=l(It.pf.cb,q(t.coefs.Cb,3),c&&q(c.coefs.Cb,3)),o+=l(It.pf.cp,q(t.coefs.Cp,3),c&&q(c.coefs.Cp,3)),o+=l(It.pf.cm,q(t.coefs.Cm,3),c&&q(c.coefs.Cm,3)),o+=l(It.pf.S,q(n.h.S)+" m\xB2",c&&q(c.r.h.S)+" m\xB2"),o+=l(It.pf.Pt,q(n.Pinst/1e3,1)+" MW",c&&q(c.r.Pinst/1e3,1)+" MW"),c&&(o+=l(It.pf.vSame,q(Zc(K,n,c.r.Pinst),1)+" kn",q(K.vmax,1)+" kn")),o+=l(It.pf.fuel,q(n.fuel)+" t",c&&q(c.r.fuel)+" t"),o+=l(It.pf.gm,q(n.GM,2)+" m",c&&q(c.r.GM,2)+" m"),o+=l(It.pf.gz,`${q(t.st.imo.maxGz,2)} m (${q(t.st.imo.maxDeg)}\xB0)`,c&&`${q(c.st.imo.maxGz,2)} m (${q(c.st.imo.maxDeg)}\xB0)`),o+=l(It.pf.roll,q(t.roll,1)+" s",c&&q(c.roll,1)+" s"),o+=l(It.pf.imo,h(t.st),c&&h(c.st)),o+="</tbody></table>",o}function aM(n,t){let e=t.st.imo,i=`<h3>${It.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${r0(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:It.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${It.imoN[s.id]}: <b>${q(s.val,s.d)} ${s.unit}</b> (\u2265 ${q(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?It.gzVan+" "+q(e.vanish)+"\xB0 \xB7 ":""}${It.gzNote}</p>`,i}function oM(n,t,e){let i=(p,x,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(q(n.disp)+" t",It.disp,!0)+i(q(n.h.T,2)+" m",It.draught)+i(q(n.Pinst/1e3,1)+" MW",It.power)+i(K.crewless?It.unmanned:q(n.crew),It.crew)+i(q(n.GM,2)+" m",It.gm)+i(q(n.fuel)+" t",It.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${It.light} ${q(n.light)} t \xB7 ${It.cb} ${q(n.Cb,3)} \xB7 ${It.lwl} ${q(n.h.Lwl,1)} m \xB7 ${It.fn} ${q(n.Fn,2)} \xB7 ${It.cruise} ${q(n.Pcr/1e3,2)} MW \xB7 ${It.elec} ${n.nGen} \xD7 ${q(n.genEach)} kW \xB7 ${It.endur} ${q(n.endurance,1)}</p>`;let a=n.checks.filter(p=>!p.ok).length,o=Me?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${o} ${a?`<span class="wb-bad">\u2715 ${a}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${o0(p,n)}</li>`}),r+="</ul>",t&&(r+=rM(n,t,e)+aM(n,t));let l={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,special:n.W.special||0,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel};l.special||delete l.special;let c=Object.values(l).reduce((p,x)=>p+x,0);r+=`<h3>${It.wb}</h3><div class="wb-bar">`+Object.entries(l).map(([p,x])=>`<span style="width:${x/c*100}%;background:${a0[p]}" title="${It.groups[p]}: ${q(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(l).map(([p,x])=>`<span><i style="background:${a0[p]}"></i>${It.groups[p]} <b>${q(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${It.note}</p>`,At("out").innerHTML=r,lM(n,e);let h=n.checks.find(p=>!p.ok),u=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=Me?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;At("kpi").innerHTML='<div class="wb-kpis">'+u(q(n.disp)+" t",It.k.disp)+u(q(n.h.T,2)+" m",It.k.T)+u(q(n.Pinst/1e3,1)+" MW",It.k.P)+u(q(n.GM,2)+" m","GM")+"</div>"+(h?`<div class="wb-fix bad">\u2715 ${o0(h,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;At("badge").innerHTML=`<b>${nh(K.name||"")}${K.num?" \xB7 "+nh(K.num):""}</b><span>${q(n.disp)} t \xB7 ${q(K.L)} m \xB7 ${q(K.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(h?`<i class="wb-bfix">\u2715 ${iM(h)}</i>`:""),_d(n)}function lM(n,t){let e=At("spR");if(!e||!ki)return;let i=At("spBox"),s=i.querySelector("svg"),r=ki[0].pts[ki[0].pts.length-1].v,a=(l,c)=>{let h=0;for(;h<l.length-2&&l[h+1].v<c;)h++;let u=l[h],d=l[h+1];return u.P+(d.P-u.P)*(c-u.v)/(d.v-u.v)},o=()=>{let l=+e.value;At("spV").textContent=q(l,1);let c=a(ki[ki.length-1].pts,l),h=t?a(ki[0].pts,l):null;At("spOut").innerHTML=`${It.spNeed} <b>${q(c/1e3,1)} MW</b>`+(h!=null?` \xB7 ${K.hv===2?It.spStd2:It.spStd} ${q(h/1e3,1)} MW`:"");let u=hd(ki,{inst:n.Pinst,vcr:K.vcr,vmax:K.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",u.X(Math.min(l,r))),d.setAttribute("cy",u.Y(c/1e3)),h!=null&&(f.setAttribute("cx",u.X(Math.min(l,r))),f.setAttribute("cy",u.Y(h/1e3)))};e.addEventListener("input",o),o()}function nh(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Ks=At("view"),le=null,l0=null,c0="",as=null,Fn=null;try{le=km(Ks,Ks.dataset.root||"../")}catch{Ks.classList.add("nogl")}function wo(n){return le?(c0!==K.paint&&(l0=Cm(K.paint,Hu),c0=K.paint),as=Rm(K,n,l0),le.setShip(as,{L:K.L,B:K.B,D:K.D,T:n.h.T}),Gn&&ah(),M0(),as):null}var ss=Me?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},Js=At("fxBar");function M0(){if(!Js||!le)return;let n=le.fxAvail(),t=le.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?ss.droneDown:ss.droneUp:t.air?ss.heliDown:ss.heliUp]),n.gun&&e.push(["gun",ss.gun]),n.vls&&e.push(["vls",ss.vls]),n.boat&&e.push(["boat",ss.boat,t.boatOut]),!e.length){Js.hidden=!0,Js.innerHTML="";return}e.push(["reset",ss.reset]),Js.hidden=!1,Js.innerHTML=`<span>${ss.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}Js&&Js.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!le||(le.play(t.dataset.fx),M0(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function S0(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?Jc(r.slice(5)):It.where[r]||r,s=e.length?e.slice(0,1).map(r=>Me?`${Jc(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${Jc(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var ls=!0;function hn(){let n=Ln(K);if(n&&lo(K),fM(n),n&&n.v.type==="sub"){pM(n);return}let t=_i(K);Fn=t,K._T=t.h.T;let e=ad(K,t),i=e.st.imo.items.filter(o=>!o.ok).map(o=>It.imoN[o.id]).join(", ");t.checks.push({id:"imo",ok:e.st.imo.pass,val:i,warn:!1}),K._Td=t.Td;let s=null;if(K.hv===2?!!K.form:!!K.lines){let o=Fm(K);s=ad(Object.assign({},K,{lines:void 0,form:void 0}),o)}xd=e,sM=s;let a=wo(t);S0(t,a),Nn=go(K,t,{Pref:Be?Be.r.Pinst:t.Pinst,bf:Si.bf,top:a?a.userData.mastTop:K.D+10,st:e.st}),Be||(Be={d:JSON.parse(JSON.stringify(K)),r:t,s:Nn,wind:{bf:Si.bf,h:Nn.heelWind}}),A0(),ta(),So(),oM(t,e,s),vd(),hM(),K.hv===2?Qc&&(Qc.draw(),Qc.setResult(t,e.coefs)):Kc&&(Kc.draw(),Kc.setCoefs(cM(e,s))),le&&ls&&(le.view("hero"),ls=!1),T0()}function cM(n,t){let e=n.coefs,i=`Cb ${q(e.Cb,3)} \xB7 Cp ${q(e.Cp,3)} \xB7 Cm ${q(e.Cm,3)} \xB7 ${Me?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${q(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${q(s,1)}% ${Me?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var h0,w0=()=>{clearTimeout(h0),h0=setTimeout(hn,120)};At("form").addEventListener("input",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(b0(),w0())});At("form").addEventListener("change",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete K.lines,delete K.form,K.cls&&(delete K.cls,delete K.cv,delete K.extra,delete K.kStruct)),b0(),w0())});At("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:K.name,num:K.num};K=JSON.parse(JSON.stringify(Ys[t.dataset.p])),Object.assign(K,e),K.off={},K.hv=2,e.num||(K.num="151"),document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),Be=null,os(),ls=!0,hn()});var Kc=null;At("lines")&&(Kc=jm(At("lines"),()=>K,(n,t)=>{if(K.lines=n,t){hn();return}if(Fn&&le){let e=_i(Object.assign({},K,{_fast:!0}));wo(e)}},It));var Qc=null;At("hullform")&&(Qc=Qm(At("hullform"),{getD:()=>K,T:It,f:q,onChange:(n,t)=>{if(n?K.form=n:delete K.form,t){hn();return}if(Fn&&le){let e=_i(Object.assign({},K,{_fast:!0}));wo(e)}}}));function hM(){let n=K.hv!==2;At("hullform")&&(At("hullform").hidden=n),At("lines")&&(At("lines").hidden=!n),At("legacyNote")&&(At("legacyNote").hidden=!n),At("formHint")&&(At("formHint").hidden=n)}var u0=At("linesReset");u0&&u0.addEventListener("click",()=>{delete K.lines,delete K.form,hn()});var d0=At("toForm");d0&&d0.addEventListener("click",()=>{K.hv=2,delete K.lines,delete K.form,hn()});var Gn=null,Ni=null,ih=new $a,sh=new Tt;function f0(n){let t=le.renderer.domElement.getBoundingClientRect();sh.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),ih.setFromCamera(sh,le.camera);let i=(as?ih.intersectObject(as,!0):[]).find(s=>s.object.userData.slot&&y0.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function p0(n,t){let e=le.renderer.domElement.getBoundingClientRect();sh.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),ih.setFromCamera(sh,le.camera);let i=new xn(new V(0,1,0),-t),s=new V;return ih.ray.intersectPlane(i,s)?s.x+K.L/2:null}function ah(){let n=At("sel");if(!n)return;if(!Gn||!as||!(as.userData.items||[]).some(e=>e.slot===Gn)){n.hidden=!0,Gn=null;return}let t=K.eq[Gn];n.hidden=!1,n.querySelector("b").textContent=`${Jc(Gn)} \xB7 ${Te($e[t]||$e.none)}`}if(le){let n=le.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=f0(i);if(!s)return;let r=as.userData.items.find(l=>l.slot===s),a=(r.z!=null?r.z:as.userData.deckZ((r.a+r.b)/2))-(K._T||0),o=p0(i,a);o!=null&&(Ni={slot:s,y:a,x0:o,off0:(K.off||{})[s]||0,moved:!1,id:i.pointerId},Gn=s,ah(),le.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!Ni){n.style.cursor=f0(i)?"move":"";return}let s=p0(i,Ni.y);s!=null&&(K.off=K.off||{},K.off[Ni.slot]=Math.max(-K.L,Math.min(K.L,Ni.off0+(s-Ni.x0))),Ni.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=wo(Fn);S0(Fn,r)})))});let e=()=>{if(!Ni)return;let i=Ni.moved;Ni=null,le.controls.enabled=!0,i&&hn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var m0=n=>{Gn&&(K.off=K.off||{},K.off[Gn]=(K.off[Gn]||0)+n,hn())};At("sel")&&(At("selFwd").addEventListener("click",()=>m0(1)),At("selAft").addEventListener("click",()=>m0(-1)),At("selReset").addEventListener("click",()=>{Gn&&K.off&&delete K.off[Gn],hn()}),At("selClose").addEventListener("click",()=>{Gn=null,ah()}));var g0=At("autoArr");g0&&g0.addEventListener("click",()=>{K.off={},Gn=null,ah(),hn()});function uM(){let n=At("szInfo");n&&(n.textContent=It.sz.uses(K))}At("szGo")&&At("szGo").addEventListener("click",async()=>{let n=At("szGo"),t=At("szOut");n.disabled=!0,n.textContent=It.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(K));delete e.off;let i=await jc(e,s=>{let r=At("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=It.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${It.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${It.sz[s.shape]}</b><span>${q(s.d.L)} \xD7 ${q(s.d.B,1)} \xD7 ${q(s.d.D,1)} m</span><span>${q(s.r.disp)} t \xB7 ${q(s.r.Pinst/1e3,1)} MW \xB7 GM ${q(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${It.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(K,{L:r.d.L,B:r.d.B,D:r.d.D}),K.off={},os(),ls=!0,hn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Pe=Me?{title:"\uC5B4\uB5A4 \uBC30\uB97C \uB9CC\uB4E4\uAE4C\uC694?",pick:"\uB2EE\uC740 \uD568\uC815 \uACE0\uB974\uAE30",warn:"\uC2E4\uC81C \uD568\uC815\uC744 \uB2EE\uAC8C \uB9CC\uB4E0 \uCD08\uC548\uC774\uC5D0\uC694. \uC2E4\uC81C \uC124\uACC4 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694. \uBAA8\uC2B5\uACFC \uD06C\uAE30\uB9CC \uACF5\uAC1C \uC790\uB8CC\uB97C \uCC38\uACE0\uD588\uC5B4\uC694.",pub:"\uACF5\uAC1C \uC790\uB8CC",calc:"\uC774 \uB3C4\uAD6C \uACC4\uC0B0",ratio:n=>`\uACF5\uAC1C \uAC12\uC758 ${q(n*100)}%`,src:"\uCD9C\uCC98: \uC704\uD0A4\uBC31\uACFC(\uC601\uBB38)",big:"\uC774 \uB3C4\uAD6C\uC758 \uC911\uB7C9\xB7\uC800\uD56D \uC2DD\uC740 \uD638\uC704\uD568\xB7\uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uB77C, \uC774 \uD568\uC885\uC758 \uAC12\uC740 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694. \uC7A5\uAC11\xB7\uC8FC\uD3EC\uD0D1\xB7\uD568\uC7AC\uAE30\xB7\uD56D\uACF5\uC720\uCC98\uB7FC \uC2DD\uC5D0 \uC5C6\uB294 \uBB34\uAC8C\uB97C \uACF5\uAC1C \uC790\uB8CC \uD06C\uAE30\uB85C \uB354\uD588\uC5B4\uC694.",aegis:"\uC911\uB7C9 \uC2DD\uC740 \uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0\uC11C \uB9DE\uCD98 \uAC83\uC774\uB77C \uACF5\uAC1C \uAC12\uBCF4\uB2E4 10~20% \uAC00\uBCCD\uAC8C \uB098\uC62C \uC218 \uC788\uC5B4\uC694.",sub:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uC800\uD56D\xB7\uBCF5\uC6D0\uC131 \uC2DD\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC120\uCCB4\uB97C \uD68C\uC804\uCCB4\uB85C \uBCF4\uACE0 \uBD80\uD53C\uB85C \uBC30\uC218\uB7C9\uC744, \uC7A0\uD56D \uB9C8\uCC30 \uC800\uD56D\uC73C\uB85C \uCD9C\uB825\uC744 \uB530\uB85C \uACC4\uC0B0\uD574\uC694.",fixed:"\uC774 \uD568\uC885\uC740 \uC7A5\uBE44\uAC00 \uC2E4\uC81C \uBC30\uCC98\uB7FC \uC815\uD574\uC838 \uC788\uC5B4\uC694. \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\xB7\uAE4A\uC774\uB97C \uBC14\uAFB8\uBA74 \uBB34\uAC8C\uC640 \uD758\uC218\uAC00 \uB530\uB77C \uBC14\uB00C\uC5B4\uC694.",surf:"\uC218\uC0C1 \uBC30\uC218\uB7C9",subm:"\uC218\uC911 \uBC30\uC218\uB7C9",dia:"\uC9C0\uB984(\uD3ED)",len:"\uAE38\uC774",vs:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",pw:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",ff:"\uD615\uC0C1 \uACC4\uC218 k",cf:"\uB9C8\uCC30 \uACC4\uC218 Cf",subNote:"\uC218\uC0C1 \uBC30\uC218\uB7C9\uC740 \uC608\uBE44 \uBD80\uB825 11.7%(\uACF5\uAC1C\uB41C \uC218\uC0C1\xB7\uC218\uC911 \uBC30\uC218\uB7C9\uC758 \uCC28\uC774)\uB85C \uC7A1\uC558\uC5B4\uC694. \uCD9C\uB825\uC740 \uC120\uCCB4\uC640 \uD568\uAD50\uD0D1\xB7\uAF2C\uB9AC\uB0A0\uAC1C 30%\uB97C \uB354\uD55C \uB9C8\uCC30 \uC800\uD56D\uC5D0\uC11C \uB098\uC640\uC694.",kn:"\uB178\uD2B8",full:"\uB9CC\uC7AC",light:"\uACBD\uD558",std:"\uAE30\uC900",mission:"\uC784\uBB34\uB85C \uC9C1\uC811 \uD06C\uAE30 \uCC3E\uAE30"}:{title:"What kind of ship?",pick:"Pick a look-alike",warn:"A draft made to look like the real class. It is not real design data: only the look and the size follow public sources.",pub:"Published",calc:"This tool",ratio:n=>`${q(n*100)}% of the published figure`,src:"Source: Wikipedia (English)",big:"The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.",aegis:"The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.",sub:"Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.",fixed:"This type keeps its equipment like the real ship. Change length, beam and depth on the Hull tab and the weight and draught follow.",surf:"Surfaced",subm:"Submerged",dia:"Diameter (beam)",len:"Length",vs:"Top speed submerged",pw:"Power needed submerged",ff:"Form factor k",cf:"Friction coefficient Cf",subNote:"Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.",kn:"kn",full:"full load",light:"light",std:"standard",mission:"Or size a ship for a mission"},E0=null,oh=null;function T0(){let n=At("classes");if(!n)return;let t=Ln(K),e=t&&K.cls||E0,i=`<p class="wb-qh">${Pe.title}</p><div class="wb-qm wb-cm">`+Object.entries(Jn).map(([s,r])=>`<button type="button" data-cls="${s}" class="${e===s?"on":""}"><i>${r.icon}</i><b>${Te(r)}</b><span>${Me?r.kd:r.ed}</span></button>`).join("")+"</div>";e&&(i+=`<p class="wb-qh">${Pe.pick}</p><div class="chips">`+Object.entries(Jn[e].variants).map(([s,r])=>`<button type="button" data-cv="${e}/${s}" class="${t&&K.cv===s?"on":""}">${Te(r)}</button>`).join("")+"</div>"),t&&(i+=dM(t)),n.innerHTML=i}function dM(n){let t=n.v.ref,e=n.v.type,i=(a,o)=>`<span><b>${a}</b> ${o}</span>`,s="";if(e==="sub"){let a=oh;s=a?i(Pe.surf,`${q(a.surf)} t \xB7 ${Pe.pub} ${q(t.surf)} t`)+i(Pe.subm,`${q(a.sub)} t \xB7 ${Pe.pub} ${q(t.sub)} t (${Pe.ratio(a.sub/t.sub)})`):""}else Fn&&(s=i(Pe.calc,`${Me?"\uB9CC\uC7AC \uC57D ":"about "}${q(Fn.disp)} t${Me?"":" full load"} \xB7 ${q(K.L)} \xD7 ${q(K.B,1)} m \xB7 ${Me?"\uD758\uC218":"draught"} ${q(Fn.h.T,1)} m`)+i(Pe.pub,`${Pe.full} ${q(t.full)} t${t.light?` \xB7 ${Pe.light} ${q(t.light)} t`:""}${t.std?` \xB7 ${Pe.std} ${q(t.std)} t`:""} \xB7 ${q(t.L,1)} \xD7 ${q(t.B,1)} m${t.Bfd?` (${Me?"\uBE44\uD589\uAC11\uD310":"flight deck"} ${q(t.Bfd,1)} m)`:""} \xB7 ${Me?"\uD758\uC218":"draught"} ${q(t.T,1)} m`)+`<span class="hint">${Pe.ratio(Fn.disp/t.full)}</span>`);let r=e==="sub"?Pe.sub:e==="combatant"?n.c===Jn.aegis?Pe.aegis:"":Pe.big;return`<div class="wb-qres wb-cres"><p class="wb-cwarn">${Pe.warn}</p><div class="wb-cnums">${s}</div><p class="hint">${Te(t.note)}. <a href="${t.src}" target="_blank" rel="noopener">${Pe.src}</a></p>${r?`<p class="hint">${r}</p>`:""}</div>`}function fM(n){let t=!!(n&&n.v.type!=="combatant"),e=At("typeNote");e&&(e.hidden=!t,e.textContent=Pe.fixed),At("slots")&&(At("slots").hidden=t),At("autoArr")&&(At("autoArr").hidden=t);let i=!!(n&&n.v.type==="sub");["hullform","formHint","linesReset"].forEach(s=>{let r=At(s);r&&i&&(r.hidden=!0)})}function pM(n){let t=Kp(K,n.v.ref);oh=t,Fn=null,wo(Object.assign({},t,{h:{T:Math.min(t.T,.6*K.B)}}));let e=(r,a,o)=>`<div class="stat${o?" hl":""}"><b>${r}</b><span>${a}</span></div>`,i='<div class="grid kpis">'+e(q(t.sub)+" t",Pe.subm,!0)+e(q(t.surf)+" t",Pe.surf)+e(q(K.L,1)+" m",Pe.len)+e(q(K.B,1)+" m",Pe.dia)+e(q(K.vmax)+" "+Pe.kn,Pe.vs)+e(q(t.P,1)+" MW",Pe.pw)+"</div>";i+=`<p class="hint" style="margin-top:8px">L/D ${q(t.LD,1)} \xB7 ${Pe.ff} ${q(t.k,3)} \xB7 ${Pe.cf} ${q(t.Cf*1e3,2)}\xD710\u207B\xB3 \xB7 ${Me?"\uC816\uC740 \uBA74\uC801":"wetted area"} ${q(t.S)} m\xB2</p>`,i+=`<p class="hint">${Pe.subNote}</p><p class="hint">${Pe.sub}</p>`,At("out").innerHTML=i;let s=(r,a)=>`<span><b>${r}</b>${a}</span>`;At("kpi").innerHTML='<div class="wb-kpis">'+s(q(t.sub)+" t",Me?"\uC218\uC911":"submerged")+s(q(t.surf)+" t",Me?"\uC218\uC0C1":"surfaced")+s(q(t.P,1)+" MW",Me?"\uC7A0\uD56D \uCD9C\uB825":"power")+s(q(t.LD,1),"L/D")+`</div><div class="wb-fix ok">${Pe.warn}</div>`,At("badge").innerHTML=`<b>${nh(K.name||"")}${K.num?" \xB7 "+nh(K.num):""}</b><span>${q(t.sub)} t \xB7 ${q(K.L)} m \xB7 ${q(K.vmax)} kn</span>`,Be||(Be={d:JSON.parse(JSON.stringify(K)),sub:t}),A0(),ta(),So(),vd(),le&&ls&&(le.view("hero"),ls=!1),T0()}At("classes")&&At("classes").addEventListener("click",n=>{let t=n.target.closest("button[data-cls]"),e=n.target.closest("button[data-cv]");if(t){let i=t.dataset.cls;E0=i;let s=Object.keys(Jn[i].variants)[0];x0(i,s);return}if(e){let[i,s]=e.dataset.cv.split("/");x0(i,s)}});function x0(n,t){let e={name:K.name};K=Yu(n,t,e),ti=null,document.querySelectorAll("#presets button").forEach(i=>i.classList.remove("on")),window.ntTrack&&window.ntTrack("wb_class_"+t),Be=null,os(),ls=!0,hn()}var pe=Me?{kitT:"\uC774 \uD568\uC885\uC758 \uC7A5\uBE44",kitHint:"\uACE0\uB974\uBA74 \uBB34\uAC8C\uC640 \uBB34\uAC8C\uC911\uC2EC\uC774 \uBC14\uB00C\uACE0, 3D\uC640 \uD56D\uD574 \uACB0\uACFC\uC5D0 \uBC14\uB85C \uBC18\uC601\uB3FC\uC694.",title:"\uBC14\uB2E4\uC5D0 \uB098\uAC00 \uBCF4\uBA74",intro:"\uCC98\uC74C \uACE0\uB978 \uCD08\uC548\uACFC \uC9C0\uAE08 \uBC30\uB97C \uAC19\uC740 \uBC14\uB2E4\uC5D0\uC11C \uBE44\uAD50\uD574\uC694. \uC7A5\uBE44\uB098 \uD06C\uAE30\uB97C \uBC14\uAFB8\uBA74 \uBB34\uC5C7\uC774 \uC65C \uB2EC\uB77C\uC84C\uB294\uC9C0 \uC544\uB798\uC5D0 \uB098\uC640\uC694.",wind:"\uC606\uBC14\uB78C",bfN:n=>`\uBCF4\uD37C\uD2B8 ${n}`,vTop:"\uCD5C\uACE0 \uC18D\uB825",vTopS:"\uCC98\uC74C \uAE30\uAD00 \uADF8\uB300\uB85C",turn:"\uC804\uD0C0 \uC120\uD68C \uB54C \uAE30\uC6B8\uAE30",turnS:(n,t)=>`${q(n,0)}\uB178\uD2B8\uB85C \uC9C0\uB984 \uC57D ${q(t)} m \uC120\uD68C`,windH:"\uC606\uBC14\uB78C\uC5D0 \uAE30\uC6B8\uAE30",windS:(n,t)=>`\uBCF4\uD37C\uD2B8 ${n}, \uCD08\uC18D ${q(t,1)} m`,roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",rollS:"\uD55C \uBC88 \uC88C\uC6B0\uB85C \uD754\uB4E4\uB9AC\uB294 \uC2DC\uAC04",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",draught:"\uD758\uC218",cap:"\uB4A4\uC9D1\uD600\uC694",base:"\uCC98\uC74C",now:"\uC9C0\uAE08",why:"\uC65C \uB2EC\uB77C\uC84C\uB098\uC694",same:"\uCC98\uC74C \uCD08\uC548\uACFC \uAC19\uC544\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC7A5\uBE44\uB97C, \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\uC744 \uBC14\uAFD4 \uBCF4\uC138\uC694.",wgt:(n,t)=>`${n} ${t>0?"+":""}${q(t)} t`,kg:n=>`\uBB34\uAC8C\uC911\uC2EC(KG)\uC774 ${q(Math.abs(n),2)} m ${n>0?"\uB192\uC544\uC84C\uC5B4\uC694. \uB192\uC740 \uACF3\uC758 \uBB34\uAC8C\uAC00 \uB298\uBA74 \uBC30\uAC00 \uB354 \uC798 \uAE30\uC6B8\uC5B4\uC694":"\uB0AE\uC544\uC84C\uC5B4\uC694. \uBC30\uAC00 \uB35C \uAE30\uC6B8\uC5B4\uC694"}.`,bm:n=>`\uD3ED\uACFC \uC120\uD615\uC774 \uBC14\uB00C\uC5B4 \uBCF5\uC6D0 \uC9C0\uB808(KB+BM)\uAC00 ${q(Math.abs(n),2)} m ${n>0?"\uCEE4\uC84C\uC5B4\uC694. \uD3ED\uC774 \uB113\uC744\uC218\uB85D BM\uC740 \uD3ED\uC758 \uC81C\uACF1\uC5D0 \uBE44\uB840\uD574 \uCEE4\uC838\uC694":"\uC791\uC544\uC84C\uC5B4\uC694"}.`,eng:(n,t)=>`\uAE30\uAD00\uC740 \uCC98\uC74C \uADF8\uB300\uB85C(${q(t/1e3,1)} MW)\uB77C\uC11C \uBB34\uAC70\uC6CC\uC9C0\uAC70\uB098 \uC800\uD56D\uC774 \uB298\uBA74 \uADF8\uB9CC\uD07C \uB290\uB824\uC838\uC694. \uCD5C\uACE0 \uC18D\uB825 ${n>0?"+":""}${q(n,1)}\uB178\uD2B8.`,dims:(n,t)=>`\uD06C\uAE30: ${n} \u2192 ${t}`,fixT:"\uD06C\uAE30 \uACE0\uCCD0 \uBCF4\uAE30",fixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uC801\uC6A9\uD588\uC744 \uB54C\uC758 \uC608\uC0C1\uC774\uC5D0\uC694.",fixes:{Bp:"\uD3ED +1 m",Bm:"\uD3ED \u22121 m",Lp:"\uAE38\uC774 +5%",Lm:"\uAE38\uC774 \u22125%",Dp:"\uAE4A\uC774 +0.5 m"},prev:(n,t,e)=>`GM ${q(n,2)} m \xB7 ${q(t,1)}\uB178\uD2B8 \xB7 \uC120\uD68C ${e==null?"\uB4A4\uC9D1\uD798":q(e,1)+"\xB0"}`,show:"3D\uC5D0\uC11C \uBCF4\uAE30",showTurn:"\uC120\uD68C\uD574 \uBCF4\uAE30",showWind:"\uC606\uBC14\uB78C \uB9DE\uAE30",showStop:"\uB611\uBC14\uB85C",scope:"\uC120\uD68C \uC9C0\uB984\uC740 \uBCF4\uD1B5 \uAD70\uD568\uCC98\uB7FC \uAE38\uC774\uC758 4.5\uBC30, \uC120\uD68C \uC911 \uC18D\uB825\uC740 80%\uB85C \uC7A1\uC740 \uCCAB \uCD94\uC815\uC774\uC5D0\uC694. \uBC14\uB78C \uAE30\uC6B8\uAE30\uB294 \uC120\uCCB4 \uC606\uBA74\uACFC \uC0C1\uBD80\uAD6C\uC870 \uB113\uC774\uB85C \uAD6C\uD574\uC694. \uB2E8\uB3D9 \uBC30\uC218\uB7C9\uD615 \uC218\uC0C1\uD568\uC5D0 \uB9DE\uB294 \uC2DD\uC774\uC5D0\uC694.",multi:"\uB2E4\uB3D9\uC120\uC740 \uC774 \uC2DD\uC774 \uC798 \uB9DE\uC9C0 \uC54A\uC544 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",big:"\uD56D\uACF5\uBAA8\uD568\xB7\uAC15\uC2B5\uC0C1\uB959\uD568\xB7\uC804\uD568\uC740 \uC2DD\uC744 \uB9DE\uCD98 \uD06C\uAE30\uBCF4\uB2E4 \uCEE4\uC11C \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",subT:"\uC7A0\uD56D\uD574 \uBCF4\uBA74",subIntro:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uAE30\uC6B8\uAE30 \uC2DD\uC774 \uB9DE\uC9C0 \uC54A\uC544, \uC7A0\uD56D \uC18D\uB825\uACFC \uD0D1\uC7AC \uBB34\uAC8C\uB9CC \uBE44\uAD50\uD574\uC694.",subV:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",subP:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",subPay:"\uD0D1\uC7AC \uBB34\uAC8C \uBCC0\uD654",subTrim:n=>`\uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD9C \uC218 \uC788\uB294 \uBC94\uC704(\uC57D ${q(n)} t) \uC548\uC774\uC5D0\uC694.`,subOver:(n,t)=>`\uD0D1\uC7AC \uBB34\uAC8C\uAC00 ${q(n)} t \uB298\uC5B4 \uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD94\uAE30 \uC5B4\uB824\uC6CC\uC694. \uAC19\uC740 \uC9C0\uB984\uC774\uBA74 \uAE38\uC774\uB97C \uC57D ${q(t,1)} m \uB298\uB824\uC57C \uADF8\uB9CC\uD07C \uBD80\uB825\uC774 \uC0DD\uACA8\uC694.`,subFix:n=>`\uAE38\uC774 +${q(n,1)} m`,subNote:"\uBC1C\uC0AC\uAD00 \uD55C \uC140\uC758 \uBB34\uAC8C(\uAD6C\uC870 \uD3EC\uD568 \uC57D 25 t)\uB294 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC5C6\uC5B4 \uCD94\uC815\uD55C \uAC12\uC774\uC5D0\uC694. \uBC30\uD130\uB9AC \uC6A9\uB7C9\uC774 \uACF5\uAC1C\uB418\uC9C0 \uC54A\uC544 \uC7A0\uD56D \uC2DC\uAC04\uC740 \uACC4\uC0B0\uD558\uC9C0 \uC54A\uC544\uC694."}:{kitT:"Equipment of this type",kitHint:"Each choice changes the weight and the centre of gravity, and shows at once in 3D and in the sailing results.",title:"Out at sea",intro:"Your ship against the draft you started from, in the same sea. Change equipment or size and the reasons show below.",wind:"Beam wind",bfN:n=>`Beaufort ${n}`,vTop:"Top speed",vTopS:"with the original engine",turn:"Heel in a hard turn",turnS:(n,t)=>`at ${q(n,0)} kn, about ${q(t)} m across`,windH:"Heel in a beam wind",windS:(n,t)=>`Beaufort ${n}, ${q(t,1)} m/s`,roll:"Roll period",rollS:"one roll, side to side",gm:"Metacentric height GM",disp:"Full load displacement",draught:"Draught",cap:"capsizes",base:"Start",now:"Now",why:"Why it changed",same:"Same as the draft you started from. Change equipment on the Equipment tab, or length and beam on the Hull tab.",wgt:(n,t)=>`${n} ${t>0?"+":""}${q(t)} t`,kg:n=>`The centre of gravity (KG) is ${q(Math.abs(n),2)} m ${n>0?"higher. More weight up high makes the ship heel more":"lower. The ship heels less"}.`,bm:n=>`Beam and hull form changed the righting lever (KB+BM) by ${n>0?"+":"\u2212"}${q(Math.abs(n),2)} m${n>0?": BM grows with the square of the beam":""}.`,eng:(n,t)=>`The engine stays as it was (${q(t/1e3,1)} MW), so more weight or drag costs speed: ${n>0?"+":""}${q(n,1)} kn at the top.`,dims:(n,t)=>`Size: ${n} \u2192 ${t}`,fixT:"Try a size change",fixHint:"A tap applies it. The figures beside it are what to expect.",fixes:{Bp:"Beam +1 m",Bm:"Beam \u22121 m",Lp:"Length +5%",Lm:"Length \u22125%",Dp:"Depth +0.5 m"},prev:(n,t,e)=>`GM ${q(n,2)} m \xB7 ${q(t,1)} kn \xB7 turn ${e==null?"capsizes":q(e,1)+"\xB0"}`,show:"See it in 3D",showTurn:"Hard turn",showWind:"Beam wind",showStop:"Straight",scope:"A first estimate: the turning circle is 4.5 ship lengths across, as for a usual warship, at 80% speed. Wind heel comes from the area of the hull side and superstructure. The formulas suit displacement monohulls.",multi:"For multihulls the formulas fit poorly, so take these as a rough guide.",big:"Carriers, assault ships and battleships are bigger than the formulas were tuned for, so take these as a rough guide.",subT:"Submerged",subIntro:"The surface-ship heel formulas do not suit a submarine, so this compares submerged speed and payload weight only.",subV:"Top speed submerged",subP:"Power needed submerged",subPay:"Payload weight change",subTrim:n=>`Within what the trim tanks can absorb (about ${q(n)} t).`,subOver:(n,t)=>`The payload is ${q(n)} t heavier, more than the trim tanks can absorb. At the same diameter about ${q(t,1)} m more length gives that much buoyancy.`,subFix:n=>`Length +${q(n,1)} m`,subNote:"The weight of one launcher cell (about 25 t with its structure) is an estimate: there is no public figure. Battery capacity is not public, so submerged endurance is not worked out."},Si={bf:8},Be=null,Nn=null;function A0(){let n=At("kitBox");if(!n)return;let t=Ln(K),e=t&&t.v.kit;if(!e){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<h3 class="wb-sub">${pe.kitT}</h3><p class="hint">${pe.kitHint}</p>`+Object.entries(e).map(([i,s])=>{let r=Ze(K,i);return`<div class="wb-qrow"><p class="wb-qh">${Te(s)}</p><div class="chips">${Object.entries(s.opts).map(([a,o])=>`<button type="button" data-kit="${i}" data-v="${a}" class="${r.id===a?"on":""}">${Te(o)}</button>`).join("")}</div>${r.kd?`<p class="hint">${Me?r.kd:r.ed}</p>`:""}</div>`}).join("")}At("kitBox")&&At("kitBox").addEventListener("click",n=>{let t=n.target.closest("button[data-kit]");t&&(K.kit=Object.assign({},K.kit,{[t.dataset.kit]:t.dataset.v}),window.ntTrack&&window.ntTrack("wb_kit_"+t.dataset.v),hn())});function kn(n,t,e,i,s,r,a){let o=e!=null&&i!=null?e-i:null,l=o!=null&&Math.abs(o)>=Math.pow(10,-r)/2,c=l?o>0==a>0?"wb-ok":"wb-bad":"",h=u=>u==null?pe.cap:q(u,r)+s;return`<div class="stat"><b>${h(e)}</b><span>${n}</span><small>${t}</small><small>${pe.base} ${h(i)}${l?` \xB7 <em class="${c}">${o>0?"+":""}${q(o,r)}${s}</em>`:""}</small></div>`}function ta(n){let t=At("sailBox");if(!t)return;let e=t.closest(".wb-pane"),i=e&&e.classList.contains("on");if(!i&&!n){t.dataset.stale="1";return}let s=Ln(K);if(s&&s.v.type==="sub"){t.innerHTML=mM(s);return}let r=Nn,a=Fn;if(!r||!a||!Be)return;let o=Be.s,l=Be.r,c=`<h3 class="wb-sub">${pe.title}</h3><p class="hint">${pe.intro}</p>`;c+=`<div class="wb-qrow"><p class="wb-qh">${pe.wind}</p><div class="chips">${[5,8,10,12].map(g=>`<button type="button" data-bf="${g}" class="${Si.bf===g?"on":""}">${pe.bfN(g)}</button>`).join("")}</div></div>`,c+='<div class="grid kpis wb-sail">'+kn(pe.vTop,pe.vTopS,r.vTop,o.vTop,Me?"\uB178\uD2B8":" kn",1,1)+kn(pe.turn,pe.turnS(r.vTurnKn,r.TD),r.heelTurn,o.heelTurn,"\xB0",1,-1)+kn(pe.windH,pe.windS(Si.bf,r.Vw),r.heelWind,Be.wind&&Be.wind.bf===Si.bf?Be.wind.h:o.heelWind,"\xB0",1,-1)+kn(pe.roll,pe.rollS,r.roll,o.roll,Me?"\uCD08":" s",1,1)+kn(pe.gm,"",a.GM,l.GM," m",2,1)+kn(pe.disp,"",a.disp,l.disp," t",0,-1)+"</div>";let h=[],u=Be.d,d=g=>`${q(g.L)} \xD7 ${q(g.B,1)} \xD7 ${q(g.D,1)} m`;(u.L!==K.L||u.B!==K.B||u.D!==K.D)&&h.push(pe.dims(d(u),d(K))),s&&s.v.kit&&Object.entries(s.v.kit).forEach(([g,m])=>{let v=Ze(u,g),T=Ze(K,g);v&&T&&v.id!==T.id&&h.push(`${Te(m)}: ${Te(v)} \u2192 ${Te(T)}`)});let f=g=>(Array.isArray(g)?g:[g]).filter(m=>m&&m!=="none").map(m=>Te($e[m])).join(", ")||(Me?"\uC5C6\uC74C":"none");(!s||s.v.type==="combatant")&&xi.forEach(g=>{let m=(u.eq||{})[g.id],v=(K.eq||{})[g.id];JSON.stringify(m||(g.multi?[]:"none"))!==JSON.stringify(v||(g.multi?[]:"none"))&&h.push(`${Te(g)}: ${f(m)} \u2192 ${f(v)}`)}),Gm(l,a).forEach(g=>h.push(pe.wgt(It.groups[g.k],g.dw))),Math.abs(a.KG-l.KG)>=.02&&h.push(pe.kg(a.KG-l.KG));let p=g=>g.h.KB+g.h.BM;Math.abs(p(a)-p(l))>=.02&&h.push(pe.bm(p(a)-p(l))),Math.abs(r.vTop-o.vTop)>=.05&&h.push(pe.eng(r.vTop-o.vTop,r.Pref)),c+=`<h3 class="wb-sub">${pe.why}</h3>`+(h.length?`<ul class="wb-why">${h.map(g=>`<li>${g}</li>`).join("")}</ul>`:`<p class="hint">${pe.same}</p>`),c+=`<h3 class="wb-sub">${pe.fixT}</h3><p class="hint">${pe.fixHint}</p><div class="wb-fixes">`;let x={Bp:{B:K.B+1},Bm:{B:K.B-1},Lp:{L:Math.round(K.L*1.05)},Lm:{L:Math.round(K.L*.95)},Dp:{D:+(K.D+.5).toFixed(1)}};Object.entries(x).forEach(([g,m])=>{let v="";if(n||i){let T=Object.assign(JSON.parse(JSON.stringify(K)),m);T.cls&&lo(T);let y=_i(Object.assign(T,{_fast:!0})),S={gm:y.GM,v:0,h:null};try{let M=go(T,y,{Pref:r.Pref,bf:Si.bf,top:r.top});S.v=M.vTop,S.h=M.heelTurn}catch{}v=pe.prev(S.gm,S.v,S.h)}c+=`<button type="button" data-fix="${g}"><b>${pe.fixes[g]}</b><small>${v}</small></button>`}),c+="</div>",c+=`<h3 class="wb-sub">${pe.show}</h3><div class="chips"><button type="button" data-show="turn">${pe.showTurn}</button><button type="button" data-show="wind">${pe.showWind}</button><button type="button" data-show="stop">${pe.showStop}</button></div>`,c+=`<p class="hint">${pe.scope}${K.hull!=="mono"?" "+pe.multi:""}${s&&s.v.type!=="combatant"?" "+pe.big:""}</p>`,t.innerHTML=c,t.dataset.stale="",t._fixes=x}function mM(n){let t=oh,e=Be&&Be.sub;if(!t||!e)return"";let i=e.P,s=K.vmax*Math.pow(i/t.P,1/3),r=Hc(K),a=.015*t.sub,o=r.dw-(t.sub-e.sub),l=o>a,c=gM()/2,h=l?o/(Math.PI*c*c*1.025):0,u=`<h3 class="wb-sub">${pe.subT}</h3><p class="hint">${pe.subIntro}</p><div class="grid kpis wb-sail">`+kn(pe.subV,pe.vTopS,s,Be.d.vmax,Me?"\uB178\uD2B8":" kn",1,1)+kn(pe.subP,`${q(K.vmax)}${Me?"\uB178\uD2B8":" kn"}`,t.P,e.P," MW",1,-1)+kn(Pe.subm,"",t.sub,e.sub," t",0,1)+kn(pe.subPay,"",r.dw,0," t",0,-1)+"</div>";return u+=`<p class="hint">${l?pe.subOver(o,h):pe.subTrim(a)}</p>`,l&&(u+=`<div class="wb-fixes"><button type="button" data-subfix="${h.toFixed(1)}"><b>${pe.subFix(h)}</b></button></div>`),u+=`<p class="hint">${pe.subNote} ${Pe.sub}</p>`,u}var gM=()=>.865*K.B;At("sailBox")&&At("sailBox").addEventListener("click",n=>{var r,a;let t=n.target.closest("[data-bf]"),e=n.target.closest("[data-fix]"),i=n.target.closest("[data-show]"),s=n.target.closest("[data-subfix]");if(t){if(Si.bf=+t.dataset.bf,Fn&&(Nn=go(K,Fn,{Pref:Be.r.Pinst,bf:Si.bf,top:Nn.top,st:xd&&xd.st}),!Be.wind||Be.wind.bf!==Si.bf)){let o=go(Be.d,Be.r,{Pref:Be.r.Pinst,bf:Si.bf,top:Nn.top});Be.wind={bf:Si.bf,h:o.heelWind}}ta(!0);return}if(e){Object.assign(K,At("sailBox")._fixes[e.dataset.fix]),window.ntTrack&&window.ntTrack("wb_fix_"+e.dataset.fix),os(),hn(),ta(!0);return}if(s){K.L=Math.round((K.L+ +s.dataset.subfix)*10)/10,os(),hn(),ta(!0);return}if(i&&le&&Nn){let o=i.dataset.show,l=Math.PI/180;o==="turn"?le.sail({heel:((r=Nn.heelTurn)!=null?r:30)*l,turn:2*Nn.vTurnKn*.5144/Nn.TD}):o==="wind"?le.sail({heel:((a=Nn.heelWind)!=null?a:30)*l,turn:0}):le.sail({reset:!0}),le.setSpeed&&le.setSpeed(o==="stop"?.5:.8)}});var Xt=Me?{title:"\uBBF8\uC0AC\uC77C\uC744 \uC3D8\uACE0 \uB9C9\uC544 \uBCF4\uBA74",intro:"\uC801 \uBBF8\uC0AC\uC77C\uC774 \uB0A0\uC544\uC624\uBA74 \uB808\uC774\uB354\uAC00 \uBA3C\uC800 \uBCF4\uACE0, \uBA40\uB9AC\uC11C\uBD80\uD130 \uC7A5\uAC70\uB9AC \uBBF8\uC0AC\uC77C, \uB2E8\uAC70\uB9AC \uBBF8\uC0AC\uC77C, \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30, \uAE30\uB9CC\uCCB4 \uC21C\uC11C\uB85C \uB9C9\uC544\uC694. \uC7A5\uBE44\uC640 \uD06C\uAE30\uB97C \uBC14\uAFB8\uBA74 \uACB0\uACFC\uAC00 \uB2EC\uB77C\uC838\uC694.",game:"\uD655\uB960\uACFC \uD69F\uC218\uB294 \uC774 \uAC8C\uC784\uC5D0\uC11C \uC815\uD55C \uAC12\uC774\uC5D0\uC694. \uC2E4\uC81C \uBB34\uAE30\uB098 \uBC30\uC758 \uC131\uB2A5\uC774 \uC544\uB2C8\uC5D0\uC694.",threat:"\uB0A0\uC544\uC624\uB294 \uBBF8\uC0AC\uC77C",th:{sub:"\uC544\uC74C\uC18D \uD574\uBA74 \uBC00\uCC29",sup:"\uCD08\uC74C\uC18D"},thS:{sub:"\uCD08\uC18D 290 m, \uC218\uBA74 5 m \uC704",sup:"\uCD08\uC18D 850 m, \uB9DE\uD788\uAE30 \uC5B4\uB824\uC6C0"},raid:"\uBC1C\uC218",range:"\uC801\uACFC\uC758 \uAC70\uB9AC",rg:{far:"\uBA40\uB9AC (\uC57D 150 km)",near:"\uAC00\uAE4C\uC774 (\uC57D 25 km)"},tIn:"\uB0A0\uC544\uC628 \uBBF8\uC0AC\uC77C",tStop:"\uB9C9\uC740 \uBBF8\uC0AC\uC77C",tHit:"\uB9DE\uC740 \uBBF8\uC0AC\uC77C",tHitS:"\uAE30\uB300\uAC12",tState:"\uD53C\uD574",tHeel:"\uB9DE\uC740 \uB4A4 \uAE30\uC6B8\uAE30",tSee:"\uCC98\uC74C \uBCF8 \uAC70\uB9AC",tSeeS:n=>`\uBD80\uB52A\uD788\uAE30 ${q(n)}\uCD08 \uC804`,states:["\uD53C\uD574 \uC5C6\uC74C","\uAC00\uBCBC\uC6B4 \uD53C\uD574","\uC804\uD22C\uB825\uC774 \uC904\uC5B4\uC694","\uC804\uD22C \uBD88\uB2A5"],stateS:(n,t)=>`${q(n,1)}\uBC1C\uC774\uBA74 \uC804\uD22C \uBD88\uB2A5 (${t?"\uD06C\uAE30\uC640 \uC7A5\uAC11\uC73C\uB85C":"\uD06C\uAE30\uB85C"} \uC815\uD55C \uAC8C\uC784 \uAC12)`,order:"\uB9C9\uC740 \uC21C\uC11C",lay:{cap:"\uD568\uC7AC\uAE30 \uCD08\uACC4",lr:"\uC7A5\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C",sr:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C",ciws:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",aa:"\uB300\uACF5\uD3EC",decoy:"\uAE30\uB9CC\uCCB4"},why:{cap:n=>`\uC804\uD22C\uAE30 ${n.jets}\uB300\uAC00 \uC801\uAE30\uAC00 \uC3D8\uAE30 \uC804\uC5D0 \uB9C9\uC544 ${q(n.f*100)}%\uB97C \uC904\uC5EC\uC694.`,lr:(n,t)=>`\uB808\uC774\uB354\uAC00 \uC218\uBA74 \uC704 ${q(n.hR)} m\uC5D0 \uC788\uC5B4 ${t==="sub"?"\uD574\uBA74 \uAC00\uAE4C\uC774 \uB098\uB294":"\uB0AE\uAC8C \uB098\uB294"} \uBBF8\uC0AC\uC77C\uC744 ${q(n.detKm)} km\uC5D0\uC11C \uCC98\uC74C \uBD10\uC694. 8 km\uAE4C\uC9C0 ${q(n.win)}\uCD08 \uB3D9\uC548 \uC57D ${q(n.eng,1)}\uBC88 \uC3E0 \uC218 \uC788\uC5B4\uC694(\uD55C \uBC88\uC5D0 2\uBC1C, \uC2E4\uC744 \uC218 \uC788\uB294 \uBBF8\uC0AC\uC77C ${n.sam}\uBC1C).`,lrNone:n=>n.why==="radar"?"\uC218\uC9C1 \uBC1C\uC0AC\uB300\uB294 \uC788\uC9C0\uB9CC \uBBF8\uC0AC\uC77C\uC744 \uC720\uB3C4\uD560 \uB808\uC774\uB354\uAC00 \uC5C6\uC5B4\uC694(\uD56D\uD574 \uB808\uC774\uB354\uB9CC).":"\uC7A5\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C\uC744 \uC3E0 \uC218\uC9C1 \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694.",sr:n=>`\uBC1C\uC0AC\uB300 ${n.mounts}\uAE30\uAC00 9 km \uC548\uC5D0\uC11C ${q(n.win,1)}\uCD08 \uB3D9\uC548 3\uCD08\uB9C8\uB2E4 \uD55C \uBC1C\uC529 \uC3F4\uC694.`,srNone:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694.",ciws:n=>`\uB9C8\uC9C0\uB9C9 1.5 km\uC5D0\uC11C ${n.mounts}\uAE30\uAC00 \uC3F4\uC694.${n.mounts<2?" \uD55C \uAE30\uB294 \uBC30 \uD55C\uCABD\uB9CC \uC9C0\uCF1C\uC694.":""}`,ciwsNone:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30\uAC00 \uC5C6\uC5B4\uC694.",aa:n=>`\uBE44\uD589\uAE30\uB97C \uB9C9\uC73C\uB824\uACE0 \uB9CC\uB4E0 \uD3EC\uB77C \uBBF8\uC0AC\uC77C\uC5D0\uB294 \uC798 \uB9DE\uC9C0 \uC54A\uC544\uC694(${q(n.p*100)}%).`,decoy:(n,t)=>`\uCC44\uD504\uC640 \uAE30\uB9CC\uCCB4\uB85C \uB0A8\uC740 \uBBF8\uC0AC\uC77C\uC758 ${q(n.p*100)}%\uB97C \uC18D\uC5EC\uC694.${t?" \uBC30\uAC00 \uCEE4\uC11C \uC18D\uC774\uAE30 \uC5B4\uB824\uC6CC\uC694.":""}`,decoyNone:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694."},heelS:n=>`\uD55C \uBC1C\uC5D0 \uC57D ${q(n)} t\uC774 \uB4E4\uC5B4\uC628\uB2E4\uACE0 \uBCF4\uACE0 \uAD6C\uD55C \uAC12. GM\uC774 \uD074\uC218\uB85D \uB35C \uAE30\uC6B8\uC5B4\uC694`,fixT:"\uC774\uB807\uAC8C \uBC14\uAFB8\uBA74",fixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uAC19\uC740 \uACF5\uACA9\uC744 \uB2E4\uC2DC \uBC1B\uC558\uC744 \uB54C \uB9DE\uB294 \uBBF8\uC0AC\uC77C \uC218\uC608\uC694.",fx:{ciws:n=>`\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30 \uCD94\uAC00 (${n})`,ram:n=>`\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uCD94\uAC00 (${n})`,radar:n=>`\uB808\uC774\uB354\uB97C ${n}\uB85C`,vls:n=>`\uC218\uC9C1 \uBC1C\uC0AC\uB300\uB97C ${n}\uB85C`,decoy:"\uAE30\uB9CC\uCCB4 \uCD94\uAC00",ssm:n=>`\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C \uCD94\uAC00 (${n})`,Bp:"\uD3ED +1 m",Lp:"\uAE38\uC774 +5%"},fxPrev:(n,t,e)=>`\uB9DE\uB294 \uC218 ${q(t,1)} \u2192 ${q(n,1)}${e!=null?` \xB7 \uC801 \uC804\uD22C \uBD88\uB2A5 ${q(e,1)}\uCC99`:""}`,strikeT:"\uC3D8\uC544 \uBCF4\uBA74",strikeIntro:`\uAC00\uC0C1\uC758 \uC801 \uD638\uC704\uD568 ${Qn.ships}\uCC99\uC5D0\uAC8C \uC3F4\uC694. \uC801\uB3C4 \uB300\uACF5 \uBBF8\uC0AC\uC77C, \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30, \uAE30\uB9CC\uCCB4\uB85C \uB9C9\uC544\uC694.`,sSalvo:"\uC3DC \uC218",sHit:"\uB9DE\uD78C \uC218",sKill:"\uC801 \uC804\uD22C \uBD88\uB2A5",ships:"\uCC99",sAir:n=>`\uD568\uC7AC\uAE30 ${n}\uB300\uAC00 2\uBC1C\uC529`,sNone:"\uB300\uD568 \uBBF8\uC0AC\uC77C\uC774 \uC5C6\uC5B4 \uC3E0 \uC218 \uC5C6\uC5B4\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC911\uC559\uBD80\uC5D0 \uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uB2EC\uBA74 \uC3E0 \uC218 \uC788\uC5B4\uC694.",sOut:n=>`\uC8FC\uD3EC \uC0AC\uAC70\uB9AC(\uC57D ${n} km)\uAC00 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uC801\uC740 \uADF8\uBCF4\uB2E4 \uBA40\uB9AC\uC11C \uBBF8\uC0AC\uC77C\uC744 \uC3F4\uC694. \uAC70\uB9AC\uB97C '\uAC00\uAE4C\uC774'\uB85C \uBC14\uAFB8\uBA74 \uD3EC\uB97C \uC3E0 \uC218 \uC788\uC5B4\uC694.`,sGuns:n=>`\uC8FC\uD3EC 9\uBB38\uC774 3\uBD84 \uB3D9\uC548 ${n}\uBC1C\uC744 \uC3F4\uC694. \uD3EC\uD0C4\uC740 \uBBF8\uC0AC\uC77C\uB85C \uB9C9\uC744 \uC218 \uC5C6\uC5B4\uC694(\uBA85\uC911\uB960 3%, \uAC8C\uC784 \uAC12).`,eLay:{elr:"\uC801 \uB300\uACF5 \uBBF8\uC0AC\uC77C",eciws:"\uC801 \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",edecoy:"\uC801 \uAE30\uB9CC\uCCB4",miss:"\uBE57\uB098\uAC10"},subT:"\uC7A0\uC218\uD568\uC740 \uC228\uC5B4\uC11C \uC2F8\uC6CC\uC694",subIntro:"\uC7A0\uD56D \uC911\uC5D0\uB294 \uC801 \uB300\uD568 \uBBF8\uC0AC\uC77C\uC758 \uD45C\uC801\uC774 \uB418\uC9C0 \uC54A\uC544, \uB9C9\uAE30 \uB300\uC2E0 \uB4E4\uD0A4\uC9C0 \uC54A\uACE0 \uC3D8\uB294\uC9C0\uB97C \uBD10\uC694.",subTorp:n=>`\uC5B4\uB8B0 ${n}\uBC1C\uC740 \uBBF8\uC0AC\uC77C\uB85C \uB9C9\uC744 \uC218 \uC5C6\uACE0 \uAE30\uB9CC\uCCB4\uC640 \uBE57\uB098\uAC10\uB9CC \uD53C\uD560 \uC218 \uC788\uC5B4\uC694.`,subReveal:n=>`\uC3DC \uB4A4 \uC704\uCE58\uAC00 \uB4DC\uB7EC\uB098 \uB300\uC7A0 \uACF5\uACA9\uC744 \uBC1B\uC744 \uD655\uB960 ${q(n*100)}% (\uAC8C\uC784 \uAC12).`,subCells:n=>`\uC218\uC9C1\uBC1C\uC0AC\uAD00 ${n}\uC140\uC740 \uC774 \uAC8C\uC784\uC5D0\uC11C \uB300\uD568\uC6A9\uC73C\uB85C \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC2E4\uC81C\uB85C \uBB34\uC5C7\uC744 \uC2E3\uB294\uC9C0 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC801\uC5B4\uC11C\uC608\uC694.`,bbOld:"\uC774 \uC2DC\uAE30\uC758 \uC804\uD568\uC5D0\uB294 \uBBF8\uC0AC\uC77C\uC744 \uB9C9\uB294 \uBB34\uAE30\uAC00 \uC5C6\uC5B4\uC694. \uB300\uACF5\uD3EC\uB85C \uC870\uAE08 \uB9C9\uACE0, \uB450\uAEBC\uC6B4 \uC7A5\uAC11\uC73C\uB85C \uC624\uB798 \uBC84\uD168\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C 1980\uB144\uB300 \uD604\uB300\uD654\uB85C \uBC14\uAFB8\uBA74 \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30\uC640 \uD558\uD47C\uC774 \uC0DD\uACA8\uC694.",show:"3D\uC5D0\uC11C \uBCF4\uAE30",showRaid:"\uB0A0\uC544\uC624\uB294 \uBBF8\uC0AC\uC77C \uB9C9\uAE30",showStrike:"\uC6B0\uB9AC\uAC00 \uC3D8\uAE30",back:"\uB2E4\uC2DC \uACE0\uCE58\uB7EC \uAC00\uAE30",toEq:"\uC7A5\uBE44 \uBC14\uAFB8\uAE30",toSize:"\uD06C\uAE30 \uACE0\uCE58\uAE30 (\uD56D\uD574 \uD0ED)",allStop:"\uC774 \uACF5\uACA9\uC740 \uB2E4 \uB9C9\uC544\uC694. \uBC1C\uC218\uB97C \uB298\uB9AC\uAC70\uB098 \uCD08\uC74C\uC18D\uC73C\uB85C \uBC14\uAFB8\uBA74 \uC5B4\uB514\uAC00 \uC57D\uD55C\uC9C0 \uBCF4\uC5EC\uC694.",noFix:"\uC7A5\uBE44 \uD558\uB098\uB85C\uB294 \uD06C\uAC8C \uB2EC\uB77C\uC9C0\uC9C0 \uC54A\uC544\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC5EC\uB7EC \uAC00\uC9C0\uB97C \uBC14\uAFB8\uAC70\uB098 \uB2E4\uB978 \uC2DC\uAE30\uB97C \uACE8\uB77C \uBCF4\uC138\uC694.",base:"\uCC98\uC74C",none3d:"\uC774 \uBC30\uB294 3D\uB85C \uBCF4\uC5EC \uC904 \uBC1C\uC0AC \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}:{title:"Fire and defend",intro:"When enemy missiles come in, the radar sees them first, then long-range missiles, short-range missiles, close-in guns and decoys take their turn. Change equipment or size and the outcome changes.",game:"The odds and counts are rules of this game. They are not the performance of any real weapon or ship.",threat:"Incoming missiles",th:{sub:"Subsonic sea-skimmer",sup:"Supersonic"},thS:{sub:"290 m/s, 5 m above the sea",sup:"850 m/s, harder to hit"},raid:"How many",range:"Distance to the enemy",rg:{far:"Far (about 150 km)",near:"Close (about 25 km)"},tIn:"Missiles in",tStop:"Stopped",tHit:"Hits",tHitS:"expected",tState:"Damage",tHeel:"Heel after the hits",tSee:"First seen at",tSeeS:n=>`${q(n)} s before impact`,states:["No damage","Light damage","Less able to fight","Out of the fight"],stateS:(n,t)=>`out of the fight after ${q(n,1)} hits (a game value from ${t?"size and armour":"size"})`,order:"Layer by layer",lay:{cap:"Combat air patrol",lr:"Long-range missiles",sr:"Short-range missiles",ciws:"Close-in guns",aa:"Anti-aircraft guns",decoy:"Decoys"},why:{cap:n=>`${n.jets} fighters meet the launch aircraft before they fire and remove ${q(n.f*100)}%.`,lr:(n,t)=>`The radar sits ${q(n.hR)} m above the sea, so it first sees a ${t==="sub"?"sea-skimming":"low-flying"} missile at ${q(n.detKm)} km. Down to 8 km that leaves ${q(n.win)} s for about ${q(n.eng,1)} engagements (2 missiles each, ${n.sam} carried).`,lrNone:n=>n.why==="radar"?"There are launchers but no radar that can guide missiles (navigation radar only).":"No vertical launchers for long-range missiles.",sr:n=>`${n.mounts} launcher${n.mounts>1?"s":""} fire one missile every 3 s for ${q(n.win,1)} s inside 9 km.`,srNone:"No short-range missile launcher.",ciws:n=>`${n.mounts} mount${n.mounts>1?"s":""} fire in the last 1.5 km.${n.mounts<2?" One mount covers one side of the ship only.":""}`,ciwsNone:"No close-in guns.",aa:n=>`Guns made to stop aircraft rarely hit a missile (${q(n.p*100)}%).`,decoy:(n,t)=>`Chaff and decoys fool ${q(n.p*100)}% of what is left.${t?" A ship this big is hard to hide.":""}`,decoyNone:"No decoy launchers."},heelS:n=>`if each hit lets in about ${q(n)} t. More GM, less heel`,fixT:"Try a change",fixHint:"A tap applies it. The figures are the hits from the same attack again.",fx:{ciws:n=>`Add a close-in gun (${n})`,ram:n=>`Add a short-range missile launcher (${n})`,radar:n=>`Radar: ${n}`,vls:n=>`Launchers: ${n}`,decoy:"Add decoys",ssm:n=>`Add 8 anti-ship missiles (${n})`,Bp:"Beam +1 m",Lp:"Length +5%"},fxPrev:(n,t,e)=>`hits ${q(t,1)} \u2192 ${q(n,1)}${e!=null?` \xB7 enemy out ${q(e,1)}`:""}`,strikeT:"Strike back",strikeIntro:`At ${Qn.ships} made-up enemy frigates, which defend with their own missiles, close-in guns and decoys.`,sSalvo:"Fired",sHit:"Hits",sKill:"Enemy out of the fight",ships:"",sAir:n=>`${n} aircraft, 2 each`,sNone:"No anti-ship missiles, so nothing to fire. Add anti-ship missiles midships on the Equipment tab.",sOut:n=>`The main guns reach about ${n} km. The enemy fires its missiles from further away. Set the distance to Close to use the guns.`,sGuns:n=>`Nine main guns fire ${n} shells in three minutes. Shells cannot be shot down (3% hit, a game value).`,eLay:{elr:"Enemy missiles",eciws:"Enemy close-in guns",edecoy:"Enemy decoys",miss:"Missed"},subT:"A submarine fights by hiding",subIntro:"Submerged it is not a target for anti-ship missiles, so instead of defending it is about firing without being found.",subTorp:n=>`${n} torpedoes cannot be shot down by missiles; only decoys and a miss stop them.`,subReveal:n=>`Chance of being found and attacked after firing: ${q(n*100)}% (a game value).`,subCells:n=>`The ${n} launcher cells are not used against ships in this game: little is public about what they carry.`,bbOld:"A battleship of this period has nothing made to stop missiles. Its anti-aircraft guns stop a few and thick armour keeps it going. Switch to the 1980s refit on the Equipment tab for close-in guns and Harpoon.",show:"See it in 3D",showRaid:"Defend against the raid",showStrike:"Fire our missiles",back:"Go back and change",toEq:"Change equipment",toSize:"Change size (Sail tab)",allStop:"Everything in this attack is stopped. Send more missiles or switch to supersonic to find the weak spot.",noFix:"No single change makes much difference. Change several things on the Equipment tab, or pick another period.",base:"Start",none3d:"This ship has no launch to show in 3D."},rs={threat:"sub",n:16,range:"far"},th=null;function xM(n,t,e){let i=_o(n);return Math.max(3,(i.radar==="spy"?n.D+.5*(t-n.D):t*.92)-e)}function ud(n,t,e){return{def:qm(n,t,Object.assign({hR:xM(n,e,t.h?t.h.T:n._T||0)},rs)),str:od(n,t,rs)}}function _M(n){let t=Ln(n),e=t?t.v.type:"combatant",i=[];if(e==="combatant"){let s=n.eq||{},r=(p,x)=>x.find(g=>{let m=xi.find(v=>v.id===g);return m&&m.opts.includes(p)&&(!s[g]||s[g]==="none")&&!(g==="M2"&&t&&t.v.look&&t.v.look.split)}),a=p=>Te(xi.find(x=>x.id===p)).replace(/ \(.+\)$/,""),o=r("ciws",["BR","H","M1","B"]);o&&i.push({k:"ciws",label:Xt.fx.ciws(a(o)),ap:p=>{p.eq[o]="ciws"}});let l=r("ram",["H","B","M1"]);l&&i.push({k:"ram",label:Xt.fx.ram(a(l)),ap:p=>{p.eq[l]="ram"}});let c={navrad:"radar2d",radar2d:"aesa",aesa:"spy"}[s.M||"navrad"];c&&i.push({k:"radar",label:Xt.fx.radar(Te($e[c])),ap:p=>{p.eq.M=c}});let h=xi.find(p=>p.id==="B").opts.filter(p=>$e[p].kind==="vls"),u=$e[s.B||"none"],d=h.find(p=>$e[p].cells>(u.cells||0));d&&i.push({k:"vls",label:Xt.fx.vls(Te($e[d])),ap:p=>{p.eq.B=d}}),(s.SD||[]).includes("decoy")||i.push({k:"decoy",label:Xt.fx.decoy,ap:p=>{p.eq.SD=[...p.eq.SD||[],"decoy"]}});let f=r("ssm8",["M1","M2","B"]);f&&_o(n).ssm<8&&i.push({k:"ssm",label:Xt.fx.ssm(a(f)),ap:p=>{p.eq[f]="ssm8"}})}else t&&t.v.kit&&Object.entries(t.v.kit).forEach(([s,r])=>{if(s==="troops")return;let a=Ze(n,s);Object.entries(r.opts).forEach(([o,l])=>{o!==a.id&&i.push({k:s+o,label:`${Te(r)}: ${Te(l)}`,ap:c=>{c.kit=Object.assign({},c.kit,{[s]:o})}})})});return i.push({k:"Bp",label:Xt.fx.Bp,ap:s=>{s.B=+(s.B+1).toFixed(1)}}),i}function So(n){let t=At("fightBox");if(!t)return;let e=t.closest(".wb-pane"),i=e&&e.classList.contains("on");if(!i&&!n)return;let s=Ln(K),r=s?s.v.type:"combatant",a=(v,T,y,S,M)=>`<button type="button" data-ft="${v}" data-v="${T}" class="${S?"on":""}">${y}${M?` <small>${M}</small>`:""}</button>`,o=`<h3 class="wb-sub">${r==="sub"?Xt.subT:Xt.title}</h3><p class="hint">${r==="sub"?Xt.subIntro:Xt.intro}</p><p class="wb-game">${Xt.game}</p>`;if(r==="sub"){let v=od(K,oh||{},rs);o+=`<div class="grid kpis wb-sail"><div class="stat"><b>${v.salvo}</b><span>${Xt.sSalvo}</span></div><div class="stat"><b>${q(v.hits,1)}</b><span>${Xt.sHit}</span><small>${Xt.tHitS}</small></div><div class="stat"><b>${q(v.kills,1)}${Xt.ships}</b><span>${Xt.sKill}</span><small>/ ${Qn.ships}</small></div></div>`,o+=`<ul class="wb-why"><li>${Xt.subTorp(v.salvo)}</li>${v.layers.map(T=>`<li>${Xt.eLay[T.id]}: ${q(T.in,1)} \u2192 ${q(T.in-T.killed,1)}</li>`).join("")}<li>${Xt.subReveal(v.reveal)}</li>${v.cells?`<li>${Xt.subCells(v.cells)}</li>`:""}</ul>`,o+=`<h3 class="wb-sub">${Xt.back}</h3><div class="chips"><button type="button" data-fgo="4">${Xt.toEq}</button><button type="button" data-fgo="6">${Xt.toSize}</button></div>`,t.innerHTML=o;return}let l=Fn;if(!l||!Be||!Nn)return;o+=`<div class="wb-qrow"><p class="wb-qh">${Xt.threat}</p><div class="chips">${["sub","sup"].map(v=>a("threat",v,Xt.th[v],rs.threat===v,Xt.thS[v])).join("")}</div></div>`,o+=`<div class="wb-qrow"><p class="wb-qh">${Xt.raid}</p><div class="chips">${$m.map(v=>a("n",v,q(v),rs.n===v)).join("")}</div></div>`,o+=`<div class="wb-qrow"><p class="wb-qh">${Xt.range}</p><div class="chips">${["far","near"].map(v=>a("range",v,Xt.rg[v],rs.range===v)).join("")}</div></div>`;let c=ud(K,l,Nn.top),h=ud(Be.d,Be.r,Be.s.top),u=c.def,d=h.def;th=c,o+='<div class="grid kpis wb-sail">'+kn(Xt.tHit,Xt.tHitS,u.hits,d.hits,"",1,-1)+kn(Xt.tStop,`/ ${u.raid}`,u.raid-u.hits,d.raid-d.hits,"",1,1)+`<div class="stat"><b class="${u.state>=3?"wb-bad":u.state===0?"wb-ok":""}">${Xt.states[u.state]}</b><span>${Xt.tState}</span><small>${Xt.stateS(u.hOut,u.A.armour>1)}</small><small>${Xt.base} ${Xt.states[d.state]}</small></div>`+kn(Xt.tHeel,Xt.heelS(u.flood),u.heel,d.heel,"\xB0",1,-1)+kn(Xt.tSee,Xt.tSeeS(u.t),u.detKm,d.detKm," km",0,1)+"</div>";let f=(l.disp||0)>2e4;o+=`<h3 class="wb-sub">${Xt.order}</h3><ul class="wb-why wb-layers">`,u.layers.forEach(v=>{let T=Xt.why,y=v.none?v.id==="lr"?T.lrNone(v):T[v.id+"None"]:v.id==="lr"?T.lr(v,rs.threat):v.id==="decoy"?T.decoy(v,f):T[v.id](v);y&&(o+=`<li class="${v.none?"wb-off":""}"><b>${Xt.lay[v.id]}</b> ${v.none?"":`<em>${q(v.in,1)} \u2192 ${q(v.in-v.killed,1)}</em>`}<br>${y}</li>`)}),o+="</ul>",r==="bb"&&!u.A.ssm&&(o+=`<p class="hint">${Xt.bbOld}</p>`);let p=_M(K),x=[];(n||i)&&p.forEach(v=>{let T=JSON.parse(JSON.stringify(K));T.eq=T.eq||{},v.ap(T),T.cls&&lo(T);try{let y=_i(Object.assign(T,{_fast:!0})),S=ud(T,y,Nn.top+(T.D-K.D));x.push({q:v,h:S.def.hits,k:S.str.salvo?S.str.kills:null,gain:u.hits-S.def.hits+(S.str.kills-c.str.kills)*2})}catch{}}),x.sort((v,T)=>T.gain-v.gain);let g=x.filter(v=>Math.abs(v.gain)>.04).slice(0,5);o+=`<h3 class="wb-sub">${Xt.fixT}</h3>`+(g.length?`<p class="hint">${Xt.fixHint}</p><div class="wb-fixes">${g.map(v=>`<button type="button" data-ffix="${v.q.k}"><b>${v.q.label}</b><small>${Xt.fxPrev(v.h,u.hits,v.k)}</small></button>`).join("")}</div>`:`<p class="hint">${u.hits<.05?Xt.allStop:Xt.noFix}</p>`),t._ffix=Object.fromEntries(p.map(v=>[v.k,v]));let m=c.str;o+=`<h3 class="wb-sub">${Xt.strikeT}</h3><p class="hint">${Xt.strikeIntro}</p>`,m.kind==="none"?o+=`<p class="hint">${Xt.sNone}</p>`:m.kind==="outranged"?o+=`<p class="hint">${Xt.sOut(m.gunKm)}</p>`:(o+=`<div class="grid kpis wb-sail"><div class="stat"><b>${q(m.salvo)}</b><span>${Xt.sSalvo}</span>${m.air?`<small>${Xt.sAir(m.air)}</small>`:""}</div>`+kn(Xt.sHit,Xt.tHitS,m.hits,h.str.hits,"",1,1)+`<div class="stat"><b>${q(m.kills,1)}${Xt.ships}</b><span>${Xt.sKill}</span><small>/ ${Qn.ships}</small></div></div>`,m.kind==="guns"?o+=`<p class="hint">${Xt.sGuns(m.salvo)}</p>`:o+=`<ul class="wb-why">${m.layers.map(v=>`<li>${Xt.eLay[v.id]}: ${q(v.in,1)} \u2192 ${q(v.in-v.killed,1)}</li>`).join("")}</ul>`),o+=`<h3 class="wb-sub">${Xt.show}</h3><div class="chips"><button type="button" data-fshow="raid">${Xt.showRaid}</button>${m.salvo&&m.kind!=="guns"&&(m.A.ssm||le&&le.fxAvail().vls)?`<button type="button" data-fshow="strike">${Xt.showStrike}</button>`:""}${m.kind==="guns"?`<button type="button" data-fshow="guns">${Xt.showStrike}</button>`:""}</div>`,o+=`<h3 class="wb-sub">${Xt.back}</h3><div class="chips"><button type="button" data-fgo="4">${Xt.toEq}</button><button type="button" data-fgo="6">${Xt.toSize}</button></div>`,t.innerHTML=o}At("fightBox")&&At("fightBox").addEventListener("click",n=>{let t=n.target.closest("[data-ft]"),e=n.target.closest("[data-ffix]"),i=n.target.closest("[data-fshow]"),s=n.target.closest("[data-fgo]");if(t){let r=t.dataset.ft;rs[r]=r==="n"?+t.dataset.v:t.dataset.v,So(!0);return}if(e){let r=At("fightBox")._ffix[e.dataset.ffix];if(!r)return;K.eq=K.eq||{},r.ap(K),window.ntTrack&&window.ntTrack("wb_ffix_"+r.k),os(),hn(),So(!0);return}if(s){Qs(s.dataset.fgo);return}if(i&&le&&th){let r=i.dataset.fshow;if(r==="raid")le.raid(Xm(th.def),{sup:rs.threat==="sup"});else if(r==="strike")le.salvo(Math.round(th.str.salvo));else if(r==="guns"){le.view("hero");for(let a=0;a<3;a++)setTimeout(()=>le.play("gun"),a*900)}window.ntTrack&&window.ntTrack("wb_fight_"+r)}});var qe=Me?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uC2E4\uC81C \uAC19\uC740 \uC784\uBB34 \uD568\uC815\uC758 \uD06C\uAE30\uC5D0 \uB9DE\uCDB0 ${q(n)} t \uC774\uC0C1\uC73C\uB85C \uCC3E\uC558\uC5B4\uC694.`,ref:"\uAC19\uC740 \uC784\uBB34\uC758 \uC2E4\uC81C \uD568\uC815",hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${q(n.d.L)} m \xB7 \uD3ED ${q(n.d.B,1)} m \xB7 \uD758\uC218 ${q(t.h.T,1)} m \xB7 \uB9CC\uC7AC \uBC30\uC218\uB7C9 \uC57D ${q(t.disp)} t \xB7 \uCD9C\uB825 ${q(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+q(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`To match real ships with this mission it looks for ${q(n)} t or more.`,ref:"Real ships with this mission",hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${q(n.d.L)} m long \xB7 ${q(n.d.B,1)} m beam \xB7 ${q(t.h.T,1)} m draught \xB7 about ${q(t.disp)} t full load \xB7 ${q(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":q(t.crew)+" crew"}`,presets:"Or start from a finished design"},Qe={mission:null,speed:1,range:1,air:"none"},dd=0,Mi=null;function fd(){let n=At("quick");if(!n)return;let t=Qe.mission&&js[Qe.mission],e=(s,r,a,o)=>`<button type="button" data-q="${s}" data-v="${r}" class="${o?"on":""}">${a}</button>`,i=`<p class="wb-qh">${qe.q1}</p><div class="wb-qm">`+Object.entries(js).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${Qe.mission===s?"on":""}"><i>${r.icon}</i><b>${Te(r)}</b><span>${Me?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${qe.sp[r]} <small>${s}${Me?"":" "}${qe.kn}</small>`,Qe.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${qe.rg[r]} <small>${q(s)}${Me?"":" "}${qe.nm}</small>`,Qe.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,qe.air[s],Qe.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&Mi&&bd(Mi)}function R0(n){let t={name:K.name,num:K.num,paint:K.paint};K=JSON.parse(JSON.stringify(n.d)),Object.assign(K,t),delete K._fast,delete K.form,delete K.lines,K.off={},K.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),Be=null,os(),ls=!0,hn()}function bd(n){let t=At("qOut");if(!t)return;if(!n.res.length){let s=js[Qe.mission];t.innerHTML=`<p class="wb-bad">${qe.none}</p><div class="chips">${Qe.speed>0?`<button type="button" data-qfix="speed">${qe.slower} (${s.speeds[Qe.speed-1]}${Me?"":" "}${qe.kn})</button>`:""}${Qe.range>0?`<button type="button" data-qfix="range">${qe.shorter} (${q(s.ranges[Qe.range-1])}${Me?"":" "}${qe.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${qe.ready}</b><p class="wb-qfacts">${qe.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?qe.hullNote[n.hull]+" ":""}${qe.pass}${n.minT?" "+qe.floor(n.minT):""}</p>${n.ref?`<p class="hint">${qe.ref}: ${Te(n.ref)}</p>`:""}`+(n.res.length>1?`<p class="wb-qh">${qe.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${It.sz[s.shape]} <small>${q(s.d.L)} m \xB7 ${q(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${qe.next}</p><div class="chips"><button type="button" data-qtab="2">${qe.toHull}</button><button type="button" data-qtab="4">${qe.toEq}</button><button type="button" data-qtab="5">${qe.toRes}</button></div></div>`}async function _0(){let n=At("qOut");if(!n||!Qe.mission)return;let t=++dd;Mi=null,n.innerHTML=`<p class="hint">${qe.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await Om({mission:Qe.mission,speed:Qe.speed,range:Qe.range,air:Qe.air},{name:K.name,num:K.num,paint:K.paint},i=>{let s=At("qBar");s&&t===dd&&(s.style.width=Math.round(i*100)+"%")});t===dd&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),Mi=e,bd(e),e.res.length&&R0(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}At("quick")&&(At("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(Qe.mission=i,Qe.speed=1,Qe.range=1,Qe.air=js[i].air):Qe[e]=e==="air"?i:+i,Mi=null,fd(),_0();return}if(t.dataset.qfix){Qe[t.dataset.qfix]=Math.max(0,Qe[t.dataset.qfix]-1),Mi=null,fd(),_0();return}if(t.dataset.qpick&&Mi){Mi.pick=+t.dataset.qpick,bd(Mi),R0(Mi.res[Mi.pick]);return}t.dataset.qtab&&Qs(+t.dataset.qtab)}}),fd());function _d(n){uM();let t=At("chal");if(!t)return;let e=ld();if(!ti){t.innerHTML=`<p class="hint">${It.ch.pick}</p><div class="wb-chlist">`+Object.entries(Qr).map(([l,c])=>{let h=e[l];return`<button type="button" class="wb-chbtn" data-ch="${l}"><b>${Te(c)}</b><span>${Te(c.goal)}</span><em>${It.ch.best}: ${h?q(h.score,c.d)+" "+c.unit:It.ch.none}</em></button>`}).join("")+"</div>",At("chalBar").hidden=!0;return}let i=t0(ti,K,n),s=i.c,r=e[ti],a=q(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${Te(s)}</b><span>${Te(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(l=>`<li class="${l.ok?"ok":"bad"}">${Te(l.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${It.ch.checks}</li></ul><div class="wb-chscore"><span>${It.ch.score}</span><b class="${i.valid?"":"off"}">${a}</b><em>${It.ch.best}: ${r?q(r.score,s.d)+" "+s.unit:It.ch.none}</em></div><p class="hint">\u{1F4A1} ${Te(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${It.ch.save}</button><button type="button" class="ghost" id="chShare">${It.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${It.ch.card}</button><button type="button" class="ghost" id="chQuit">${It.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":It.ch.invalid}</p>`;let o=At("chalBar");o.hidden=!1,o.innerHTML=`<b>${Te(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${a}</span>`,At("chSave").addEventListener("click",()=>{let l=n0(ti,i.score,location.hash,K.name);l&&_d(n),At("chMsg").textContent=l?"\u{1F3C6} "+It.ch.saved:It.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:ti})}),At("chShare").addEventListener("click",()=>{let l=It.ch.shareText(Te(s),a)+" "+location.href;navigator.share?navigator.share({text:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(l),At("chMsg").textContent=It.ch.copied}),At("chCard").addEventListener("click",()=>vM(Te(s),a)),At("chQuit").addEventListener("click",()=>{ti=null,vd(),_d(n)})}At("chal")&&At("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;ti=t.dataset.ch;let e=Qr[ti],i={name:K.name,num:K.num};K=JSON.parse(JSON.stringify(Ys[e.start])),Object.assign(K,i,e.fix||{}),K.off={},K.hv=2,os(),ls=!0,hn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:ti})});At("chalBar")&&At("chalBar").addEventListener("click",()=>Qs(1));function vM(n,t){if(!le)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let a=r.getContext("2d"),o=Math.max(1200/e.width,630/e.height);a.drawImage(e,(1200-e.width*o)/2,(630-e.height*o)/2,e.width*o,e.height*o);let l=a.createLinearGradient(0,0,0,630);l.addColorStop(0,"rgba(11,37,69,.85)"),l.addColorStop(.45,"rgba(11,37,69,0)"),a.fillStyle=l,a.fillRect(0,0,1200,630),a.fillStyle="#fff",a.font="700 34px system-ui,sans-serif",a.fillText(n,48,70),a.font="800 78px system-ui,sans-serif",a.fillText(t,48,160),a.font="600 28px system-ui,sans-serif",a.fillText(`${K.name||""} ${K.num?"\xB7 "+K.num:""}  ${q(Fn.disp)} t \xB7 ${q(K.L)} m \xB7 ${q(K.vmax)} kn`,48,205),a.font="600 24px system-ui,sans-serif",a.fillStyle="rgba(255,255,255,.85)",a.fillText("navaltool.com/warship-builder",48,594);let c=document.createElement("a");c.href=r.toDataURL("image/png"),c.download="warship-challenge.png",c.click()},e.src=le.snapshot(1.5)}function Qs(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),At("form").hidden=String(n)==="5"||String(n)==="6"||String(n)==="7",String(n)==="6"&&ta(!0),String(n)==="7"&&So(!0);let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&Qs(t.dataset.tab)});At("kpi").addEventListener("click",()=>Qs(5));At("badge").addEventListener("click",()=>Qs(5));At("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Qs(5))});var lh=(n,t)=>{let e=At(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>le&&le.view(n.dataset.view)));lh("photo",()=>{let n=Ks.classList.toggle("photo");At("photo").textContent=n?It.photoOn:It.photoOff,le&&le.autoRotate(n)});lh("png",()=>{if(!le)return;let n=le.snapshot(2),t=document.createElement("a");t.href=n,t.download=(K.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});lh("opts",()=>Ks.classList.toggle("opts"));lh("full",()=>{document.fullscreenElement?document.exitFullscreen():Ks.requestFullscreen&&Ks.requestFullscreen()});var pd=At("sun"),md=At("sea"),gd=At("spd"),Mo=At("quality"),v0;pd&&pd.addEventListener("input",()=>{clearTimeout(v0),v0=setTimeout(()=>le&&le.setSun(+pd.value),60)});md&&md.addEventListener("input",()=>le&&le.setSea(+md.value));gd&&gd.addEventListener("input",()=>le&&le.setSpeed(+gd.value));Mo&&Mo.addEventListener("change",()=>le&&le.setQuality(Mo.value));var bo=At("share");bo&&bo.addEventListener("click",()=>{let n=bo.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),bo.textContent=Me?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>bo.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&le&&(le.setQuality("low"),Mo&&(Mo.value="low"));nM();os();hn();})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
