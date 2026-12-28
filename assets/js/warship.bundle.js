(()=>{var Gl="187",bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gf=0,Xh=1,xf=2;var zs=1,_f=2,zr=3,Pi=0,bn=1,Nn=2,Hs=0,Ss=1,Ji=2,Yh=3,Zh=4,vf=5;var Gs=100,yf=101,bf=102,Mf=103,Sf=104,wf=200,Ef=201,Tf=202,Af=203,jh=204,Jh=205,Rf=206,Cf=207,Pf=208,If=209,Lf=210,Df=211,Nf=212,kf=213,Ff=214,il=0,sl=1,rl=2,br=3,al=4,ol=5,ll=6,cl=7,Kh=0,Uf=1,Bf=2,Ii=0,Qh=1,tu=2,eu=3,Za=4,nu=5,iu=6,su=7;var ru=300,Vs=301,Hr=302,Vl=303,Wl=304,$i=1e3,Ai=1001,hl=1002,mn=1003,Of=1004;var ja=1005;var Ln=1006,$l=1007;var Ki=1008;var Hn=1009,au=1010,ou=1011,Gr=1012,ql=1013,pi=1014,mi=1015,Kn=1016,Xl=1017,Yl=1018,Ws=1020,lu=35902,cu=35899,hu=1021,uu=1022,gi=1023,qi=1026,Qi=1027,du=1028,Zl=1029,ws=1030,jl=1031;var Jl=1033,Ja=33776,Ka=33777,Qa=33778,to=33779,Kl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,eo=37490,oc=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,vc=37819,yc=37820,bc=37821,Mc=36492,Sc=36494,wc=36495,Ec=36283,Tc=36284,no=36285,Ac=36286;var _a=2300,ul=2301,tl=2302,kh=2303,Fh=2400,Uh=2401,Bh=2402;var zf=3200;var Rc=0,Hf=1,xi="",tn="srgb",va="srgb-linear",ya="linear",Ue="srgb";var el=7680;var Gf=519,Vf=512,Wf=513,$f=514,fu=515,qf=516,Xf=517,pu=518,mu=519,gu=35044;var xu="300 es",si=2e3,Mr=2001;function N0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=Sr("canvas");return n.style.display="block",n}var Cd={},wr=null;function ba(...n){let t="THREE."+n.shift();wr?wr("log",t,...n):console.log(t,...n)}function Zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=Zf(n);let t="THREE."+n.shift();if(wr)wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=Zf(n);let t="THREE."+n.shift();if(wr)wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fa(...n){let t=n.join(" ");t in Cd||(Cd[t]=!0,oe(...n))}function jf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jf={[il]:il,[rl]:ll,[al]:al,[br]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:br},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,pa=Math.PI/180,Er=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function _u(n,t){return(n%t+t)%t}function F0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function U0(n,t,e){return n!==t?(e-n)/(t-n):0}function ma(n,t,e){return(1-e)*n+e*t}function B0(n,t,e,i){return ma(n,t,1-Math.exp(-e*i))}function O0(n,t=1){return t-Math.abs(_u(n,t*2)-t)}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function H0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function G0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V0(n,t){return n+Math.random()*(t-n)}function W0(n){return n*(.5-Math.random())}function $0(n){n!==void 0&&(Pd=n);let t=Pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function q0(n){return n*pa}function X0(n){return n*Er}function Y0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Z0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*u,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function bu(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ye={DEG2RAD:pa,RAD2DEG:Er,generateUUID:ts,clamp:ge,euclideanModulo:_u,mapLinear:F0,inverseLerp:U0,lerp:ma,damp:B0,pingpong:O0,smoothstep:z0,smootherstep:H0,randInt:G0,randFloat:V0,randFloatSpread:W0,seededRandom:$0,degToRad:q0,radToDeg:X0,isPowerOfTwo:Y0,ceilPowerOfTwo:Z0,floorPowerOfTwo:vu,setQuaternionFromProperEuler:j0,normalize:bu,denormalize:yu},Au=class Au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Au.prototype.isVector2=!0;var Tt=Au,Yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var V=Ru,hh=new V,Id=new Yn,Cu=class Cu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],E=s[4],y=s[7],M=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*M,r[3]=a*g+o*E+l*S,r[6]=a*m+o*y+l*_,r[1]=c*x+u*v+h*M,r[4]=c*g+u*E+h*S,r[7]=c*m+u*y+h*_,r[2]=d*x+f*v+p*M,r[5]=d*g+f*E+p*S,r[8]=d*m+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var fe=Cu,uh=new fe,Ld=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let n={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[va]:{primaries:t,whitePoint:i,transfer:ya,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var we=J0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=Sr("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Q0=0,fh=new V,An=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Ln,a=Ki,o=gi,l=Hn,c=n.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ts(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ru;An.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(f+1)/2,M=(m+1)/2,S=(u+d)/4,_=(h+x)/4,T=(p+g)/4;return E>y&&E>M?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=_/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var Ge=Pu,fl=class extends ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ma=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hl=class Hl{constructor(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g)}set(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),hs.crossVectors(i,$n),hs.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),hs.crossVectors(i,$n)),hs.normalize(),Ao.crossVectors($n,hs),s[0]=hs.x,s[4]=Ao.x,s[8]=$n.x,s[1]=hs.y,s[5]=Ao.y,s[9]=$n.y,s[2]=hs.z,s[6]=Ao.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],E=i[7],y=i[11],M=i[15],S=s[0],_=s[4],T=s[8],F=s[12],R=s[1],N=s[5],z=s[9],k=s[13],w=s[2],P=s[6],I=s[10],b=s[14],C=s[3],L=s[7],O=s[11],H=s[15];return r[0]=a*S+o*R+l*w+c*C,r[4]=a*_+o*N+l*P+c*L,r[8]=a*T+o*z+l*I+c*O,r[12]=a*F+o*k+l*b+c*H,r[1]=u*S+h*R+d*w+f*C,r[5]=u*_+h*N+d*P+f*L,r[9]=u*T+h*z+d*I+f*O,r[13]=u*F+h*k+d*b+f*H,r[2]=p*S+x*R+g*w+m*C,r[6]=p*_+x*N+g*P+m*L,r[10]=p*T+x*z+g*I+m*O,r[14]=p*F+x*k+g*b+m*H,r[3]=v*S+E*R+y*w+M*C,r[7]=v*_+E*N+y*P+M*L,r[11]=v*T+E*z+y*I+M*O,r[15]=v*F+E*k+y*b+M*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*f-c*d,E=o*f-c*h,y=o*d-l*h,M=a*f-c*u,S=a*d-l*u,_=a*h-o*u;return e*(x*v-g*E+m*y)-i*(p*v-g*M+m*S)+s*(p*E-x*M+m*_)-r*(p*y-x*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,E=e*l-s*a,y=e*c-r*a,M=i*l-s*o,S=i*c-r*o,_=s*c-r*l,T=u*x-h*p,F=u*g-d*p,R=u*m-f*p,N=h*g-d*x,z=h*m-f*x,k=d*m-f*g,w=v*k-E*z+y*N+M*R-S*F+_*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=(o*k-l*z+c*N)*P,t[1]=(s*z-i*k-r*N)*P,t[2]=(x*_-g*S+m*M)*P,t[3]=(d*S-h*_-f*M)*P,t[4]=(l*R-a*k-c*F)*P,t[5]=(e*k-s*R+r*F)*P,t[6]=(g*y-p*_-m*E)*P,t[7]=(u*_-d*y+f*E)*P,t[8]=(a*z-o*R+c*T)*P,t[9]=(i*R-e*z-r*T)*P,t[10]=(p*S-x*y+m*v)*P,t[11]=(h*y-u*S-f*v)*P,t[12]=(o*F-a*N-l*T)*P,t[13]=(e*N-i*F+s*T)*P,t[14]=(x*E-p*M-g*v)*P,t[15]=(u*M-h*E+d*v)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,v=l*c,E=l*u,y=l*h,M=i.x,S=i.y,_=i.z;return s[0]=(1-(x+m))*M,s[1]=(f+y)*M,s[2]=(p-E)*M,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+E)*_,s[9]=(g-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,u=1/o,h=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===si)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===si)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Hl.prototype.isMatrix4=!0;var Le=Hl,ir=new V,li=new Le,tg=new V(0,0,0),eg=new V(1,1,1),hs=new V,Ao=new V,$n=new V,Nd=new Le,kd=new Yn,Xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,Fd=new V,sr=new Yn,Bi=new Le,Ro=new V,sa=new V,ig=new V,sg=new Yn,Ud=new V(1,0,0),Bd=new V(0,1,0),Od=new V(0,0,1),zd={type:"added"},rg={type:"removed"},rr={type:"childadded",child:null},ph={type:"childremoved",child:null},gn=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Xi,i=new Yn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new fe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Bd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Bd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(sa,Ro,this.up):Bi.lookAt(Ro,sa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Bi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),rr.child=t,this.dispatchEvent(rr),rr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new V(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Co={h:0,s:0,l:0};function mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=_u(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=mh(a,r,t+1/3),this.g=mh(a,r,t),this.b=mh(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return we.workingToColorSpace(Tn.copy(this),t),Math.round(ge(Tn.r*255,0,255))*65536+Math.round(ge(Tn.g*255,0,255))*256+Math.round(ge(Tn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=tn){we.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Co);let i=ma(us.h,Co.h,e),s=ma(us.s,Co.s,e),r=ma(us.l,Co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new re;re.NAMES=Kf;var Cr=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new V,Oi=new V,gh=new V,zi=new V,ar=new V,or=new V,Hd=new V,xh=new V,_h=new V,vh=new V,yh=new Ge,bh=new Ge,Mh=new Ge,Vi=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Oi.subVectors(i,e),gh.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Oi),l=ci.dot(gh),c=Oi.dot(Oi),u=Oi.dot(gh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return yh.setScalar(0),bh.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(bh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Oi.subVectors(t,e),ci.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ci.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,i),or.subVectors(r,i),xh.subVectors(t,i);let l=ar.dot(xh),c=or.dot(xh);if(l<=0&&c<=0)return e.copy(i);_h.subVectors(t,s);let u=ar.dot(_h),h=or.dot(_h);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ar,a);vh.subVectors(t,r);let f=ar.dot(vh),p=or.dot(vh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(or,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Hd.subVectors(r,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Hd,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Io.subVectors(this.max,ra),lr.subVectors(t.a,ra),cr.subVectors(t.b,ra),hr.subVectors(t.c,ra),ds.subVectors(cr,lr),fs.subVectors(hr,cr),Is.subVectors(lr,hr);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Is.z,Is.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Is.z,0,-Is.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Is.y,Is.x,0];return!Sh(e,lr,cr,hr,Io)||(e=[1,0,0,0,1,0,0,0,1],!Sh(e,lr,cr,hr,Io))?!1:(Lo.crossVectors(ds,fs),e=[Lo.x,Lo.y,Lo.z],Sh(e,lr,cr,hr,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,Po=new di,lr=new V,cr=new V,hr=new V,ds=new V,fs=new V,Is=new V,ra=new V,Io=new V,Lo=new V,Ls=new V;function Sh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var an=new V,Do=new Tt,og=0,Xn=class extends ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gu,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}};var Sa=class extends Xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends Xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Xn{constructor(t,e,i){super(new Float32Array(t),e,i)}},lg=new di,aa=new V,wh=new V,ks=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(wh)),this.expandByPoint(aa.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cg=0,ii=new Le,Eh=new gn,ur=new V,qn=new di,oa=new di,pn=new V,ke=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(N0(t)?wa:Sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(qn.min,oa.min),qn.expandByPoint(pn),pn.addVectors(qn.max,oa.max),qn.expandByPoint(pn)):(qn.expandByPoint(oa.min),qn.expandByPoint(oa.max))}qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),pn.add(ur)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new V,l[F]=new V;let u=new V,h=new V,d=new V,f=new Tt,p=new Tt,x=new Tt,g=new V,m=new V;function v(F,R,N){c[F]=c[R]=c[N]=1,u.fromBufferAttribute(i,F),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(z),o[F].add(g),o[R].add(g),o[N].add(g),l[F].add(m),l[R].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,R=E.length;F<R;++F){let N=E[F],z=N.start,k=N.count;for(let w=z,P=z+k;w<P;w+=3)v(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let y=new V,M=new V,S=new V,_=new V;function T(F){S.fromBufferAttribute(s,F),_.copy(S);let R=o[F];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(_,R);let z=M.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,z)}for(let F=0,R=i.count;F<R;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Xn(d,u,h)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var In=new V,Pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.data.array)}},Th=new V,hg=new V,ug=new fe,vn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Th.subVectors(i,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ug.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dg=0,Ci=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ss,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Jh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,la=new V,fr=new V,pr=new V,mr=new Tt,ca=new Tt,Qf=new Le,No=new V,ha=new V,ko=new V,Vd=new Tt,Ah=new Tt,Wd=new Tt,Ir=class extends gn{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ea(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Pr(i,3,0,!1)),dr.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fo(No.set(-.5,-.5,0),pr,a,fr,s,r),Fo(ha.set(.5,-.5,0),pr,a,fr,s,r),Fo(ko.set(.5,.5,0),pr,a,fr,s,r),Vd.set(0,0),Ah.set(1,0),Wd.set(1,1);let o=t.ray.intersectTriangle(No,ha,ko,!1,la);if(o===null&&(Fo(ha.set(-.5,.5,0),pr,a,fr,s,r),Ah.set(0,1),o=t.ray.intersectTriangle(No,ko,ha,!1,la),o===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Vi.getInterpolation(la,No,ha,ko,Vd,Ah,Wd,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Fo(n,t,e,i,s,r){mr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ca.x=r*mr.x-s*mr.y,ca.y=s*mr.x+r*mr.y):ca.copy(mr),n.copy(t),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(Qf)}var Gi=new V,Rh=new V,Uo=new V,Bo=new V,ms=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rh.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=Bo.dot(this.direction),l=-Bo.dot(Uo),c=Bo.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rh).addScaledVector(Uo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,E=i.z-a.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(u),_,T,F,R,N,z,k,w,P,I,b,C;if(y>=M&&y>=S?(F=l,z=h,P=p,C=m,l>=0?(_=c,T=u,R=d,N=f,k=x,w=g,I=v,b=E):(_=u,T=c,R=f,N=d,k=g,w=x,I=E,b=v)):M>=S?(F=c,z=d,P=x,C=v,c>=0?(_=u,T=l,R=f,N=h,k=g,w=p,I=E,b=m):(_=l,T=u,R=h,N=f,k=p,w=g,I=m,b=E)):(F=u,z=f,P=g,C=E,u>=0?(_=l,T=c,R=h,N=d,k=p,w=x,I=m,b=v):(_=c,T=l,R=d,N=h,k=x,w=p,I=v,b=m)),F===0)return null;let L=_/F,O=T/F,H=1/F,U=R-L*z,W=N-O*z,B=k-L*P,Y=w-O*P,Z=I-L*C,it=b-O*C,ht=Z*Y-it*B,et=U*it-W*Z,rt=B*W-Y*U;if(s){if(ht<0||et<0||rt<0)return null}else if((ht<0||et<0||rt<0)&&(ht>0||et>0||rt>0))return null;let Mt=ht+et+rt;if(Mt===0)return null;let gt=H*(ht*z+et*P+rt*C);return(Mt>0?gt<0:gt>0)?null:this.at(gt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$d=new Le,Ds=new ms,Oo=new ks,qd=new V,zo=new V,Ho=new V,Go=new V,Ch=new V,Vo=new V,Xd=new V,Wo=new V,Re=class extends gn{constructor(t=new ke,e=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Ch.fromBufferAttribute(h,t),a?Vo.addScaledVector(Ch,u):Vo.addScaledVector(Ch.sub(e),u))}e.add(Vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Oo,qd)===null||Ds.origin.distanceToSquared(qd)>(t.far-t.near)**2))&&($d.copy(r).invert(),Ds.copy(t.ray).applyMatrix4($d),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=E;y<M;y+=3){let S=o.getX(y),_=o.getX(y+1),T=o.getX(y+2);s=$o(this,m,t,i,c,u,h,S,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=$o(this,a,t,i,c,u,h,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=E;y<M;y+=3){let S=y,_=y+1,T=y+2;s=$o(this,m,t,i,c,u,h,S,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,E=g+1,y=g+2;s=$o(this,a,t,i,c,u,h,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function fg(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Pi,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:n}}function $o(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,zo),n.getVertexPosition(l,Ho),n.getVertexPosition(c,Go);let u=fg(n,t,e,i,zo,Ho,Go,Xd);if(u){let h=new V;Vi.getBarycoord(Xd,zo,Ho,Go,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,o,l,c,h,new Tt)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,o,l,c,h,new Tt)),a&&(u.normal=Vi.getInterpolatedAttribute(a,o,l,c,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Vi.getNormal(zo,Ho,Go,d.normal),u.face=d,u.barycoord=h}return u}var ml=class extends An{constructor(t=null,e=1,i=1,s,r,a,o,l,c=mn,u=mn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new ks,pg=new Tt(.5,.5),qo=new V,gs=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],E=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,f-u,m-p,M-v).normalize(),s[1].setComponents(c+a,f+u,m+p,M+v).normalize(),s[2].setComponents(c+o,f+h,m+x,M+E).normalize(),s[3].setComponents(c-o,f-h,m-x,M-E).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,M-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,M-y).normalize(),e===si)s[5].setComponents(c+l,f+d,m+g,M+y).normalize();else if(e===Mr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=pg.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new Le,gl=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Lr=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new V,_l=new V,Zd=new Le,ua=new ms,Xo=new ks,Ph=new V,jd=new V,vl=class extends gn{constructor(t=new ke,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xl.distanceTo(_l);t.setAttribute("lineDistance",new de(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Zd.copy(s).invert(),ua.copy(t.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),v=u.getX(x+1),E=Yo(this,t,ua,l,m,v,x);E&&e.push(E)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=Yo(this,t,ua,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Yo(this,t,ua,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Yo(this,t,ua,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),_l.fromBufferAttribute(o,r),e.distanceSqToSegment(xl,_l,Ph,jd)>i)return;Ph.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ph);if(!(c<t.near||c>t.far))return{distance:c,point:jd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Jd=new V,Kd=new V,Us=class extends vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jd.distanceTo(Kd);t.setAttribute("lineDistance",new de(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends An{constructor(t=[],e=Vs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends An{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends An{constructor(t,e,i=pi,s,r,a,o=mn,l=mn,c,u=qi,h=1){if(u!==qi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Aa=class extends Zi{constructor(t,e=pi,i=Vs,s,r,a=mn,o=mn,l,c=qi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ee=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function p(x,g,m,v,E,y,M,S,_,T,F){let R=y/_,N=M/T,z=y/2,k=M/2,w=S/2,P=_+1,I=T+1,b=0,C=0,L=new V;for(let O=0;O<I;O++){let H=O*N-k;for(let U=0;U<P;U++){let W=U*R-z;L[x]=W*v,L[g]=H*E,L[m]=w,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[m]=S>0?1:-1,u.push(L.x,L.y,L.z),h.push(U/_),h.push(1-O/T),b+=1}}for(let O=0;O<T;O++)for(let H=0;H<_;H++){let U=d+H+P*O,W=d+H+P*(O+1),B=d+(H+1)+P*(O+1),Y=d+(H+1)+P*O;l.push(U,W,Y),l.push(W,B,Y),C+=6}o.addGroup(f,C,F),f+=C,d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dr=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,u=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xs=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function v(){let y=new V,M=new V,S=0,_=(e-t)/i;for(let T=0;T<=r;T++){let F=[],R=T/r,N=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,w=k*l+o,P=Math.sin(w),I=Math.cos(w);M.x=N*P,M.y=-R*i+g,M.z=N*I,h.push(M.x,M.y,M.z),y.set(P,_,I).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-R),F.push(p++)}x.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let R=x[F][T],N=x[F+1][T],z=x[F+1][T+1],k=x[F][T+1];(t>0||F!==0)&&(u.push(R,N,k),S+=3),(e>0||F!==r-1)&&(u.push(N,z,k),S+=3)}c.addGroup(m,S,0),m+=S}function E(y){let M=p,S=new Tt,_=new V,T=0,F=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let w=z/s*l+o,P=Math.cos(w),I=Math.sin(w);_.x=F*I,_.y=g*R,_.z=F*P,h.push(_.x,_.y,_.z),d.push(0,R,0),S.x=P*.5+.5,S.y=I*.5*R+.5,f.push(S.x,S.y),p++}for(let z=0;z<s;z++){let k=M+z,w=N+z;y===!0?u.push(w,w+1,k):u.push(w+1,w,k),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class n extends xs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new Le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yl=class extends Nr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Qd=new V,tf=new V,Ih=new Mu,Lh=new Mu,Dh=new Mu,bl=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ih.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Lh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Dh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Lh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Dh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Ih.calc(l),Lh.calc(l),Dh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function mg(n,t){let e=1-n;return e*e*t}function gg(n,t){return 2*(1-n)*n*t}function xg(n,t){return n*n*t}function ga(n,t,e,i){return mg(n,t)+gg(n,e)+xg(n,i)}function _g(n,t){let e=1-n;return e*e*e*t}function vg(n,t){let e=1-n;return 3*e*e*n*t}function yg(n,t){return 3*(1-n)*n*n*t}function bg(n,t){return n*n*n*t}function xa(n,t,e,i,s){return _g(n,t)+vg(n,e)+yg(n,i)+bg(n,s)}var Pa=class extends Zn{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xa(t,s.x,r.x,a.x,o.x),xa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Zn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xa(t,s.x,r.x,a.x,o.x),xa(t,s.y,r.y,a.y,o.y),xa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Zn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Zn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Zn{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ga(t,s.x,r.x,a.x),ga(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Zn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ga(t,s.x,r.x,a.x),ga(t,s.y,r.y,a.y),ga(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(ef(o,l.x,c.x,u.x,h.x),ef(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Oh=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:bl,CubicBezierCurve:Pa,CubicBezierCurve3:Ml,EllipseCurve:Nr,LineCurve:Ia,LineCurve3:Sl,QuadraticBezierCurve:La,QuadraticBezierCurve3:wl,SplineCurve:Da}),El=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Na=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ia(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new La(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Pa(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Nr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class extends Na{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Na().fromJSON(s))}return this}};function Mg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=tp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ag(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ka(r,a,e,o,l,c,0),a}function tp(n,t,e,i,s){let r;if(s===Bg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=nf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=nf(a/i|0,n[a],n[a+1],r);return r&&kr(r,r.next)&&(Ua(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(kr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ka(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Lg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wg(n,i,s,r):Sg(n)){t.push(l.i,n.i,c.i),Ua(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Eg(Bs(n),t),ka(n,t,e,i,s,r,2)):a===2&&Tg(n,t,e,i,s,r):ka(Bs(n),t,e,i,s,r,1);break}}}function Sg(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&da(s,o,r,l,a,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),m=zh(f,p,t,e,i),v=zh(x,g,t,e,i),E=n.prevZ,y=n.nextZ;for(;E&&E.z>=m&&y&&y.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&da(o,u,l,h,c,d,E.x,E.y)&&Ke(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&da(o,u,l,h,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&da(o,u,l,h,c,d,E.x,E.y)&&Ke(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&da(o,u,l,h,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Eg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!kr(i,s)&&np(i,e,e.next,s)&&Fa(i,s)&&Fa(s,i)&&(t.push(i.i,e.i,s.i),Ua(e),Ua(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function Tg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kg(a,o)){let l=ip(a,o);a=Bs(a,a.next),l=Bs(l,l.next),ka(a,t,e,i,s,r,0),ka(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ag(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=tp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ng(c))}s.sort(Rg);for(let r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Rg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cg(n,t){let e=Pg(n,t);if(!e)return t;let i=ip(e,n);return Bs(i,i.next),Bs(e,e.next)}function Pg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(kr(n,e))return e;do{if(kr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ep(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Fa(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Ig(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Ig(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function Lg(n,t,e,i){let s=n;do s.z===0&&(s.z=zh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function zh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ng(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ep(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function da(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&ep(n,t,e,i,s,r,a,o)}function kg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fg(n,t)&&(Fa(n,t)&&Fa(t,n)&&Ug(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||kr(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function kr(n,t){return n.x===t.x&&n.y===t.y}function np(n,t,e,i){let s=jo(Ke(n,t,e)),r=jo(Ke(n,t,i)),a=jo(Ke(e,i,n)),o=jo(Ke(e,i,t));return!!(s!==r&&a!==o||s===0&&Zo(n,e,t)||r===0&&Zo(n,i,t)||a===0&&Zo(e,n,i)||o===0&&Zo(e,t,i))}function Zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function Fg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fa(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function Ug(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ip(n,t){let e=Hh(n.i,n.x,n.y),i=Hh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function nf(n,t,e,i){let s=Hh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gh=class{static triangulate(t,e,i=2){return Mg(t,e,i)}},Ri=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];sf(t),rf(i,t);let a=t.length;e.forEach(sf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,rf(i,e[l]);let o=Gh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends ke{constructor(t=new ji([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Og,E,y=!1,M,S,_,T;if(m){E=m.getSpacedPoints(u),y=!0,d=!1;let q=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(u,q),S=new V,_=new V,T=new V}d||(g=0,f=0,p=0,x=0);let F=o.extractPoints(c),R=F.shape,N=F.holes;if(!Ri.isClockWise(R)){R=R.reverse();for(let q=0,at=N.length;q<at;q++){let st=N[q];Ri.isClockWise(st)&&(N[q]=st.reverse())}}function k(q){let st=10000000000000001e-36,Et=q[0];for(let bt=1;bt<=q.length;bt++){let zt=bt%q.length,Dt=q[zt],$t=Dt.x-Et.x,Gt=Dt.y-Et.y,ne=$t*$t+Gt*Gt,Q=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Et.x),Math.abs(Et.y)),Te=st*Q*Q;if(ne<=Te){q.splice(zt,1),bt--;continue}Et=Dt}}k(R),N.forEach(k);let w=N.length,P=R;for(let q=0;q<w;q++){let at=N[q];R=R.concat(at)}function I(q,at,st){return at||he("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(at,st)}let b=R.length;function C(q,at,st){let Et,bt,zt,Dt=q.x-at.x,$t=q.y-at.y,Gt=st.x-q.x,ne=st.y-q.y,Q=Dt*Dt+$t*$t,Te=Dt*ne-$t*Gt;if(Math.abs(Te)>Number.EPSILON){let se=Math.sqrt(Q),xe=Math.sqrt(Gt*Gt+ne*ne),Rt=at.x-$t/se,ue=at.y+Dt/se,Yt=st.x-ne/xe,Jt=st.y+Gt/xe,G=((Yt-Rt)*ne-(Jt-ue)*Gt)/(Dt*ne-$t*Gt);Et=Rt+Dt*G-q.x,bt=ue+$t*G-q.y;let A=Et*Et+bt*bt;if(A<=2)return new Tt(Et,bt);zt=Math.sqrt(A/2)}else{let se=!1;Dt>Number.EPSILON?Gt>Number.EPSILON&&(se=!0):Dt<-Number.EPSILON?Gt<-Number.EPSILON&&(se=!0):Math.sign($t)===Math.sign(ne)&&(se=!0),se?(Et=-$t,bt=Dt,zt=Math.sqrt(Q)):(Et=Dt,bt=$t,zt=Math.sqrt(Q/2))}return new Tt(Et/zt,bt/zt)}let L=[];for(let q=0,at=P.length,st=at-1,Et=q+1;q<at;q++,st++,Et++)st===at&&(st=0),Et===at&&(Et=0),L[q]=C(P[q],P[st],P[Et]);let O=[],H,U=L.concat();for(let q=0,at=w;q<at;q++){let st=N[q];H=[];for(let Et=0,bt=st.length,zt=bt-1,Dt=Et+1;Et<bt;Et++,zt++,Dt++)zt===bt&&(zt=0),Dt===bt&&(Dt=0),H[Et]=C(st[Et],st[zt],st[Dt]);O.push(H),U=U.concat(H)}let W;if(g===0)W=Ri.triangulateShape(P,N);else{let q=[],at=[];for(let st=0;st<g;st++){let Et=st/g,bt=f*Math.cos(Et*Math.PI/2),zt=p*Math.sin(Et*Math.PI/2)+x;for(let Dt=0,$t=P.length;Dt<$t;Dt++){let Gt=I(P[Dt],L[Dt],zt);et(Gt.x,Gt.y,-bt),Et===0&&q.push(Gt)}for(let Dt=0,$t=w;Dt<$t;Dt++){let Gt=N[Dt];H=O[Dt];let ne=[];for(let Q=0,Te=Gt.length;Q<Te;Q++){let se=I(Gt[Q],H[Q],zt);et(se.x,se.y,-bt),Et===0&&ne.push(se)}Et===0&&at.push(ne)}}W=Ri.triangulateShape(q,at)}let B=W.length,Y=p+x;for(let q=0;q<b;q++){let at=d?I(R[q],U[q],Y):R[q];y?(_.copy(M.normals[0]).multiplyScalar(at.x),S.copy(M.binormals[0]).multiplyScalar(at.y),T.copy(E[0]).add(_).add(S),et(T.x,T.y,T.z)):et(at.x,at.y,0)}for(let q=1;q<=u;q++)for(let at=0;at<b;at++){let st=d?I(R[at],U[at],Y):R[at];y?(_.copy(M.normals[q]).multiplyScalar(st.x),S.copy(M.binormals[q]).multiplyScalar(st.y),T.copy(E[q]).add(_).add(S),et(T.x,T.y,T.z)):et(st.x,st.y,h/u*q)}for(let q=g-1;q>=0;q--){let at=q/g,st=f*Math.cos(at*Math.PI/2),Et=p*Math.sin(at*Math.PI/2)+x;for(let bt=0,zt=P.length;bt<zt;bt++){let Dt=I(P[bt],L[bt],Et);et(Dt.x,Dt.y,h+st)}for(let bt=0,zt=N.length;bt<zt;bt++){let Dt=N[bt];H=O[bt];for(let $t=0,Gt=Dt.length;$t<Gt;$t++){let ne=I(Dt[$t],H[$t],Et);y?et(ne.x,ne.y+E[u-1].y,E[u-1].x+st):et(ne.x,ne.y,h+st)}}}Z(),it();function Z(){let q=s.length/3;if(d){let at=0,st=b*at;for(let Et=0;Et<B;Et++){let bt=W[Et];rt(bt[2]+st,bt[1]+st,bt[0]+st)}at=u+g*2,st=b*at;for(let Et=0;Et<B;Et++){let bt=W[Et];rt(bt[0]+st,bt[1]+st,bt[2]+st)}}else{for(let at=0;at<B;at++){let st=W[at];rt(st[2],st[1],st[0])}for(let at=0;at<B;at++){let st=W[at];rt(st[0]+b*u,st[1]+b*u,st[2]+b*u)}}i.addGroup(q,s.length/3-q,0)}function it(){let q=s.length/3,at=0;ht(P,at),at+=P.length;for(let st=0,Et=N.length;st<Et;st++){let bt=N[st];ht(bt,at),at+=bt.length}i.addGroup(q,s.length/3-q,1)}function ht(q,at){let st=q.length;for(;--st>=0;){let Et=st,bt=st-1;bt<0&&(bt=q.length-1);for(let zt=0,Dt=u+g*2;zt<Dt;zt++){let $t=b*zt,Gt=b*(zt+1),ne=at+Et+$t,Q=at+bt+$t,Te=at+bt+Gt,se=at+Et+Gt;Mt(ne,Q,Te,se)}}}function et(q,at,st){l.push(q),l.push(at),l.push(st)}function rt(q,at,st){gt(q),gt(at),gt(st);let Et=s.length/3,bt=v.generateTopUV(i,s,Et-3,Et-2,Et-1);ut(bt[0]),ut(bt[1]),ut(bt[2])}function Mt(q,at,st,Et){gt(q),gt(at),gt(Et),gt(at),gt(st),gt(Et);let bt=s.length/3,zt=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);ut(zt[0]),ut(zt[1]),ut(zt[3]),ut(zt[1]),ut(zt[2]),ut(zt[3])}function gt(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function ut(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oh[s.type]().fromJSON(s)),new n(i,t.options)}},Og={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-h),new Tt(d,1-p),new Tt(x,1-m)]:[new Tt(o,1-l),new Tt(u,1-h),new Tt(f,1-p),new Tt(g,1-m)]}};function zg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ba=class n extends ke{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new V,d=new Tt,f=new V,p=new V,x=new V,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let E=i+v*u*s,y=Math.sin(E),M=Math.cos(E);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*y,h.y=t[S].y,h.z=t[S].x*M,a.push(h.x,h.y,h.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let _=l[3*S+0]*y,T=l[3*S+1],F=l[3*S+0]*M;c.push(_,T,F)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let y=E+v*t.length,M=y,S=y+t.length,_=y+t.length+1,T=y+1;r.push(M,S,T),r.push(_,T,S)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*d-a;for(let E=0;E<c;E++){let y=E*h-r;p.push(y,-v,0),x.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,y=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;f.push(E,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oa=class n extends ke{constructor(t=new ji([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ri.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ri.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],E=v[0]+h,y=v[1]+h,M=v[2]+h;i.push(E,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Hg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var jn=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new V,d=new V,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],E=m/i,y=a+E*o,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let F=T/e,R=s+F*r;h.x=-S*Math.cos(R),h.y=M,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(F+_,1-E),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let E=u[m][v+1],y=u[m][v],M=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&f.push(E,y,S),(m!==i-1||l<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(af(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var qs={clone:$s,merge:Rn},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Al=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-i;break;case Bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*i-e;break;case Bh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+v*a[c+M]+E*a[l+M]+y*a[h+M];return r}},Pl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Il=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,v=h[m],E=h[m+1],y=t*d+p*2,M=u[y],S=u[y+1],_=qg(i,e,v,M,s);r[p]=sp(_,x,E,S,g)}return r}};function sp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $g(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$g(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Jo(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break;case kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Jo(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Jo(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=ul;var vs=class extends Jn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=_a;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Nl.prototype.ValueTypeName="number";var kl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},za=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Jn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=_a;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="vector";var nl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(cf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!cf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function cf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Ul,Fr=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,Bl=class extends Fr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=nl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=xr.get(a);h===void 0&&(h=[],xr.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Sr("img");function l(){u(),e&&e(this);let h=xr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),nl.remove(`image:${t}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ha=class extends Fr{constructor(t){super(t)}load(t,e,i,s){let r=new An,a=new Bl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ga=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends Ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nh=new Le,hf=new V,uf=new V,Ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new V,Qo=new Yn,Ti=new V,Wa=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Qo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ko,Qo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new V,df=new Tt,ff=new Tt,yn=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,df,ff),e.subVectors(ff,df)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $a=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Ol{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _r=-90,vr=1,Br=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(_r,vr,t,e);s.layers=this.layers,this.add(s);let r=new yn(_r,vr,t,e);r.layers=this.layers,this.add(r);let a=new yn(_r,vr,t,e);a.layers=this.layers,this.add(a);let o=new yn(_r,vr,t,e);o.layers=this.layers,this.add(o);let l=new yn(_r,vr,t,e);l.layers=this.layers,this.add(l);let c=new yn(_r,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},zl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xg(){this._document.hidden===!1&&this.reset()}var wu="\\[\\]\\.:\\/",Yg=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",Zg="[^"+wu.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Jg=/(WCOD+)?/.source.replace("WCOD",Zg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),tx=new RegExp("^"+jg+Jg+Kg+Qg+"$"),ex=["material","materials","bones","map"],Wh=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Wh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var pf=new Le,Xa=class{constructor(t,e,i=0,s=1/0){this.ray=new ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pf),this}intersectObject(t,e=!0,i=[]){return $h(t,this,i,e),i.sort(mf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,i,e);return i.sort(mf),i}};function mf(n,t){return n.distance-t.distance}function $h(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)$h(r[a],t,e,!0)}}var Or=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Iu=class Iu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var qh=Iu;var Ya=class extends ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Tu(n,t,e,i){let s=nx(i);switch(e){case hu:return n*t;case du:return n*t/s.components*s.byteLength;case Zl:return n*t/s.components*s.byteLength;case ws:return n*t*2/s.components*s.byteLength;case jl:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case Jl:return n*t*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(n,16)*Math.max(t,8)/4;case Kl:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:case rc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:case eo:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case no:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(n){switch(n){case Hn:case au:return{byteLength:1,components:1};case Gr:case ou:case Kn:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case pi:case ql:case mi:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window!="undefined"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function Ap(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ox(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s_=`PhysicalMaterial material;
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
#endif`,r_=`uniform sampler2D dfgLUT;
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
}`,a_=`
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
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
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform float backgroundBlurriness;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:_x,beginnormal_vertex:vx,bsdfs:yx,iridescence_fragment:bx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Nx,emissivemap_fragment:kx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ux,colorspace_pars_fragment:Bx,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Hx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Wx,fog_pars_vertex:$x,fog_fragment:qx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Zx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Kx,lights_toon_fragment:t_,lights_toon_pars_fragment:e_,lights_phong_fragment:n_,lights_phong_pars_fragment:i_,lights_physical_fragment:s_,lights_physical_pars_fragment:r_,lights_fragment_begin:a_,lights_fragment_maps:o_,lights_fragment_end:l_,lightprobes_pars_fragment:c_,logdepthbuf_fragment:h_,logdepthbuf_pars_fragment:u_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:f_,map_fragment:p_,map_pars_fragment:m_,map_particle_fragment:g_,map_particle_pars_fragment:x_,metalnessmap_fragment:__,metalnessmap_pars_fragment:v_,morphinstance_vertex:y_,morphcolor_vertex:b_,morphnormal_vertex:M_,morphtarget_pars_vertex:S_,morphtarget_vertex:w_,normal_fragment_begin:E_,normal_fragment_maps:T_,normal_pars_fragment:A_,normal_pars_vertex:R_,normal_vertex:C_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:L_,clearcoat_pars_fragment:D_,iridescence_pars_fragment:N_,opaque_fragment:k_,packing:F_,premultiplied_alpha_fragment:U_,project_vertex:B_,dithering_fragment:O_,dithering_pars_fragment:z_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:G_,shadowmap_pars_fragment:V_,shadowmap_pars_vertex:W_,shadowmap_vertex:$_,shadowmask_pars_fragment:q_,skinbase_vertex:X_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:j_,specularmap_fragment:J_,specularmap_pars_fragment:K_,tonemapping_fragment:Q_,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:av,background_vert:ov,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distance_vert:mv,distance_frag:gv,equirect_vert:xv,equirect_frag:_v,linedashed_vert:vv,linedashed_frag:yv,meshbasic_vert:bv,meshbasic_frag:Mv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Ev,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:kv,points_frag:Fv,shadow_vert:Uv,shadow_frag:Bv,sprite_vert:Ov,sprite_frag:zv},Vt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Di={basic:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Rn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Rn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Rn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Rn([Vt.points,Vt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Rn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Rn([Vt.common,Vt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Rn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Rn([Vt.sprite,Vt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Rn([Vt.common,Vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Rn([Vt.lights,Vt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Di.physical={uniforms:Rn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Pc={r:0,b:0,g:0},Hv=new Le,Rp=new fe;Rp.set(-1,0,0,0,1,0,0,0,1);function Gv(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let y=v.backgroundBlurriness>0;E=t.get(E,y)}return E}function p(v){let E=!1,y=f(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,E){let y=f(E);y&&y.isCubeTexture?(c===void 0&&(c=new Re(new ee(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:$s(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=we.getTransfer(y.colorSpace)!==Ue,(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Re(new Ce(2,2),new zn({name:"BackgroundMaterial",uniforms:$s(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=we.getTransfer(y.colorSpace)!==Ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,E){v.getRGB(Pc,Su(n)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Vv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,z,k,w,P){let I=!1,b=h(N,w,k,z);r!==b&&(r=b,c(r.object)),I=f(N,w,k,P),I&&p(N,w,k,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(N,z,k,w),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,z,k,w){let P=w.wireframe===!0,I=i[z.id];I===void 0&&(I={},i[z.id]=I);let b=N.isInstancedMesh===!0?N.id:0,C=I[b];C===void 0&&(C={},I[b]=C);let L=C[k.id];L===void 0&&(L={},C[k.id]=L);let O=L[P];return O===void 0&&(O=d(l()),L[P]=O),O}function d(N){let z=[],k=[],w=[];for(let P=0;P<e;P++)z[P]=0,k[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:w,object:N,attributes:{},index:null}}function f(N,z,k,w){let P=r.attributes,I=z.attributes,b=0,C=k.getAttributes();for(let L in C)if(C[L].location>=0){let H=P[L],U=I[L];if(U===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(U=N.instanceColor)),H===void 0||H.attribute!==U||U&&H.data!==U.data)return!0;b++}return r.attributesNum!==b||r.index!==w}function p(N,z,k,w){let P={},I=z.attributes,b=0,C=k.getAttributes();for(let L in C)if(C[L].location>=0){let H=I[L];H===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let U={};U.attribute=H,H&&H.data&&(U.data=H.data),P[L]=U,b++}r.attributes=P,r.attributesNum=b,r.index=w}function x(){let N=r.newAttributes;for(let z=0,k=N.length;z<k;z++)N[z]=0}function g(N){m(N,0)}function m(N,z){let k=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;k[N]=1,w[N]===0&&(n.enableVertexAttribArray(N),w[N]=1),P[N]!==z&&(n.vertexAttribDivisor(N,z),P[N]=z)}function v(){let N=r.newAttributes,z=r.enabledAttributes;for(let k=0,w=z.length;k<w;k++)z[k]!==N[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function E(N,z,k,w,P,I,b){b===!0?n.vertexAttribIPointer(N,z,k,P,I):n.vertexAttribPointer(N,z,k,w,P,I)}function y(N,z,k,w){x();let P=w.attributes,I=k.getAttributes(),b=z.defaultAttributeValues;for(let C in I){let L=I[C];if(L.location>=0){let O=P[C];if(O===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){let H=O.normalized,U=O.itemSize,W=t.get(O);if(W===void 0)continue;let B=W.buffer,Y=W.type,Z=W.bytesPerElement,it=Y===n.INT||Y===n.UNSIGNED_INT||O.gpuType===ql;if(O.isInterleavedBufferAttribute){let ht=O.data,et=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,rt=O.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Mt=0;Mt<L.locationSize;Mt++)m(L.location+Mt,ht.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Mt=0;Mt<L.locationSize;Mt++)g(L.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Mt=0;Mt<L.locationSize;Mt++)E(L.location+Mt,U/L.locationSize,Y,H,et*Z,(rt+U/L.locationSize*Mt)*Z,it)}else{if(O.isInstancedBufferAttribute){for(let ht=0;ht<L.locationSize;ht++)m(L.location+ht,O.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ht=0;ht<L.locationSize;ht++)g(L.location+ht);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ht=0;ht<L.locationSize;ht++)E(L.location+ht,U/L.locationSize,Y,H,U*Z,U/L.locationSize*ht*Z,it)}}else if(b!==void 0){let H=b[C];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(L.location,H);break;case 3:n.vertexAttrib3fv(L.location,H);break;case 4:n.vertexAttrib4fv(L.location,H);break;default:n.vertexAttrib1fv(L.location,H)}}}}v()}function M(){F();for(let N in i){let z=i[N];for(let k in z){let w=z[k];for(let P in w){let I=w[P];for(let b in I)u(I[b].object),delete I[b];delete w[P]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let k in z){let w=z[k];for(let P in w){let I=w[P];for(let b in I)u(I[b].object),delete I[b];delete w[P]}}delete i[N.id]}function _(N){for(let z in i){let k=i[z];for(let w in k){let P=k[w];if(P[N.id]===void 0)continue;let I=P[N.id];for(let b in I)u(I[b].object),delete I[b];delete P[N.id]}}}function T(N){for(let z in i){let k=i[z],w=N.isInstancedMesh===!0?N.id:0,P=k[w];if(P!==void 0){for(let I in P){let b=P[I];for(let C in b)u(b[C].object),delete b[C];delete P[I]}delete k[w],Object.keys(k).length===0&&delete i[z]}}}function F(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Wv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $v(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==mi&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:M,samples:S}}function qv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vn,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,E=v*4,y=m.clippingState||null;l.value=y,y=u(p,d,E,f);for(let M=0;M!==E;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,y=f;E!==x;++E,y+=4)a.copy(h[E]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ro=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Hs});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Ln),new Br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ap=256,Xv=3,Yv=20,Cp=256,Pp=16,Zv=3,jv=new V,Jv=new re,Wr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Re(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=jv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Jv));let g=new Br(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,vu(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hr?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=op(t,!1,!1),i=Math.log2(t)-Xv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=op(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vs||t.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kv(),this._integrationMaterial=Qv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Zv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ty());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function op(n,t,e){return new ro(n,{minFilter:Ki,generateMipmaps:t,type:Kn,colorSpace:va,depthBuffer:e})}function ao(n,t,e){return new zn({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:bn,blending:Hs,depthTest:!1,depthWrite:!1})}function Kv(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function Qv(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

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
	`)}function ty(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yv}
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
	`)}function lp(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ey(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ro(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vl||f===Wl,x=f===Vs||f===Hr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Wr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Wr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Vl?d.mapping=Vs:f===Wl&&(d.mapping=Hr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ny(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fa("WebGLRenderer: "+i+" extension not supported."),s}}}function iy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,E=g.count>=65535?wa:Sa,y=new E(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,F=0;T<v;T+=3){let R=_[T+0],N=_[T+1],z=_[T+2];M[F++]=R,M[F++]=N,M[F++]=N,M[F++]=z,M[F++]=z,M[F++]=R}}else{m=g.version;for(let _=0,T=0;_<v;_+=3){let F=_+0,R=_+1,N=_+2;M[T++]=F,M[T++]=R,M[T++]=R,M[T++]=N,M[T++]=N,M[T++]=F}}y.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function sy(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ry(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ay(n,t,e){let i=new WeakMap,s=new Ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let F=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*h),_=new Ma(S,y,M,h);_.type=mi,_.needsUpdate=!0;let T=E*4;for(let R=0;R<h;R++){let N=g[R],z=m[R],k=v[R],w=y*M*4*R;for(let P=0;P<N.count;P++){let I=P*T;f===!0&&(s.fromBufferAttribute(N,P),S[w+I+0]=s.x,S[w+I+1]=s.y,S[w+I+2]=s.z,S[w+I+3]=0),p===!0&&(s.fromBufferAttribute(z,P),S[w+I+4]=s.x,S[w+I+5]=s.y,S[w+I+6]=s.z,S[w+I+7]=0),x===!0&&(s.fromBufferAttribute(k,P),S[w+I+8]=s.x,S[w+I+9]=s.y,S[w+I+10]=s.z,S[w+I+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Tt(y,M)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function oy(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var ly={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function cy(n,t,e,i,s,r){let a=new Dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ke;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(u,h),f=new $a(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,E=[],y=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let _=0;_<E.length;_++){let T=E[_];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let S=a.width,_=a.height;E.length>0&&o===null&&(o=new Dn(S,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(S,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Zi(S,_),r===!0&&(c.format=Qi,c.type=Ws)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<E.length;F++){let R=E[F];R.setSize&&R.setSize(S,_),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===Ii&&E.length===0)return!1;if(v=S,S!==null){let _=S.width,T=S.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,g=!0;let _=a,T=o;for(let F=0;F<E.length;F++){let R=E[F];R.enabled!==!1&&(R.render(M,T,_,S),R.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},we.getTransfer(p)===Ue&&(h.defines.SRGB_TRANSFER="");let F=ly[x];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Ip=new An,Lp=new Zi(1,1),Dp=new Aa(1),Np=new Ma,kp=new pl,Fp=new Ta,hp=[],up=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dc(n,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;pp.set(i),n.uniformMatrix2fv(this.addr,!1,pp),hn(e,i)}}function my(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),hn(e,i)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),hn(e,i)}}function xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function by(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Nc(n){return n.version===0&&(n.compareFunction=mu,n.needsUpdate=!0),n}function Ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nc(Lp):r=Ip,e.setTexture2D(t||r,s)}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kp,s)}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nc(Dp):r=Fp,e.setTextureCube(t||r,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Np,s)}function Cy(n){switch(n){case 5126:return hy;case 35664:return uy;case 35665:return dy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return by;case 36294:return My;case 36295:return Sy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}function Py(n,t){n.uniform1fv(this.addr,t)}function Iy(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function Ly(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function Dy(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function Ny(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ky(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fy(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Uy(n,t){n.uniform1iv(this.addr,t)}function By(n,t){n.uniform2iv(this.addr,t)}function Oy(n,t){n.uniform3iv(this.addr,t)}function zy(n,t){n.uniform4iv(this.addr,t)}function Hy(n,t){n.uniform1uiv(this.addr,t)}function Gy(n,t){n.uniform2uiv(this.addr,t)}function Vy(n,t){n.uniform3uiv(this.addr,t)}function Wy(n,t){n.uniform4uiv(this.addr,t)}function $y(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nc(Lp):a=Ip;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qy(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kp,r[a])}function Xy(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nc(Dp):a=Fp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Yy(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Np,r[a])}function Zy(n){switch(n){case 5126:return Py;case 35664:return Iy;case 35665:return Ly;case 35666:return Dy;case 35674:return Ny;case 35675:return ky;case 35676:return Fy;case 5124:case 35670:return Uy;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return zy;case 5125:return Hy;case 36294:return Gy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}var Nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zy(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function mp(n,t){n.seq.push(t),n.map[t.id]=t}function jy(n,t,e){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mp(e,c===void 0?new Nu(o,n,t):new ku(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Fu(o),mp(e,h)),e=h}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jy=37297,Ky=0;function Qy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xp=new fe;function tb(n){we._getMatrix(xp,we.workingColorSpace,n);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case ya:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qy(n.getShaderSource(t),o)}else return r}function eb(n,t){let e=tb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nb={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[Za]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function ib(n,t){let e=nb[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new V;function sb(){we.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function ab(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ob(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function so(n){return n!==""}function vp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(lb,cb)}function cb(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uu(e)}var hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(hb,ub)}function ub(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var db={[zs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function fb(n){return db[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pb={[Hr]:"ENVMAP_MODE_REFRACTION"};function mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gb={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function xb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gb[n.combine]||"ENVMAP_BLENDING_NONE"}function _b(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=mb(e),h=xb(e),d=rb(e),f=ab(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`)):(x=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ve.tonemapping_pars_fragment:"",e.toneMapping!==Ii?ib("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,eb("linearToOutputTexel",e.outputColorSpace),sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=Uu(a),a=vp(a,e),a=yp(a,e),o=Uu(o),o=vp(o,e),o=yp(o,e),a=bp(a),o=bp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,E=m+g+o,y=gp(s,s.VERTEX_SHADER,v),M=gp(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(M)||"",w=N.trim(),P=z.trim(),I=k.trim(),b=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(b=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,M);else{let L=_p(s,y,"vertex"),O=_p(s,M,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+L+`
`+O)}else w!==""?oe("WebGLProgram: Program Info Log:",w):(P===""||I==="")&&(C=!1);C&&(R.diagnostics={runnable:b,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:I,prefix:g}})}s.deleteShader(y),s.deleteShader(M),_=new Vr(s,p),T=ob(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Jy)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ky++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var vb=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ou(t),e.set(t,i)),i}},Ou=class{constructor(t){this.id=vb++,this.code=t,this.usedTimes=0}};function yb(n){return n===ws||n===eo||n===no}function bb(n,t,e,i,s,r){let a=new Ar,o=new Bu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,F,R,N,z){let k=R.fog,w=N.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,b=t.get(_.envMap||P,I),C=d[_.type],L=i.precision;_.precision!==null&&(L=i.getMaxPrecision(_.precision),L!==_.precision&&oe("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let O=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,H=O!==void 0?O.length:0,U=0;w.morphAttributes.position!==void 0&&(U=1),w.morphAttributes.normal!==void 0&&(U=2),w.morphAttributes.color!==void 0&&(U=3);let W,B,Y,Z;if(C){let wt=Di[C];W=wt.vertexShader,B=wt.fragmentShader}else{W=_.vertexShader,B=_.fragmentShader;let wt=o.getVertexShaderStage(_),Wt=o.getFragmentShaderStage(_);o.update(_,wt,Wt),Y=wt.id,Z=Wt.id}let it=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),et=N.isInstancedMesh===!0,rt=N.isBatchedMesh===!0,Mt=!!_.map,gt=!!_.matcap,ut=!!b,q=ut&&b.isPMREMTexture===!0,at=!!_.aoMap,st=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,zt=!!_.displacementMap,Dt=!!_.emissiveMap,$t=!!_.metalnessMap,Gt=!!_.roughnessMap,ne=_.anisotropy>0,Q=_.clearcoat>0,Te=_.diffuseRoughness>0,se=_.dispersion>0,xe=_.retroreflectivity>0,Rt=_.iridescence>0,ue=_.sheen>0,Yt=_.transmission>0,Jt=ne&&!!_.anisotropyMap,G=Q&&!!_.clearcoatMap,A=Q&&!!_.clearcoatNormalMap,ot=Q&&!!_.clearcoatRoughnessMap,Pt=Te&&!!_.diffuseRoughnessMap,St=Rt&&!!_.iridescenceMap,kt=Rt&&!!_.iridescenceThicknessMap,Ft=ue&&!!_.sheenColorMap,_t=ue&&!!_.sheenRoughnessMap,vt=!!_.specularMap,Nt=!!_.specularColorMap,J=!!_.specularIntensityMap,yt=Yt&&!!_.transmissionMap,xt=Yt&&!!_.thicknessMap,X=!!_.gradientMap,tt=!!_.alphaMap,lt=_.alphaTest>0,ft=!!_.alphaHash,Ct=!!_.extensions,mt=Ii;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(mt=n.toneMapping);let Ut=q?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Bt={shaderID:C,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:B,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:rt,batchingColor:rt&&N._colorsTexture!==null,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:gt,envMap:ut,envMapMode:ut&&b.mapping,envMapPMREM:q,envMapMaxLod:q?Ut.length-1:null,envMapSize:q?Ut[0].width:null,aoMap:at,lightMap:st,bumpMap:Et,normalMap:bt,displacementMap:zt,emissiveMap:Dt,normalMapObjectSpace:bt&&_.normalMapType===Hf,normalMapTangentSpace:bt&&_.normalMapType===Rc,packedNormalMap:bt&&_.normalMapType===Rc&&yb(_.normalMap.format),metalnessMap:$t,roughnessMap:Gt,anisotropy:ne,anisotropyMap:Jt,clearcoat:Q,clearcoatMap:G,clearcoatNormalMap:A,clearcoatRoughnessMap:ot,diffuseRoughness:Te,diffuseRoughnessMap:Pt,dispersion:se,retroreflection:xe,iridescence:Rt,iridescenceMap:St,iridescenceThicknessMap:kt,sheen:ue,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:vt,specularColorMap:Nt,specularIntensityMap:J,transmission:Yt,transmissionMap:yt,thicknessMap:xt,gradientMap:X,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:tt,alphaTest:lt,alphaHash:ft,combine:_.combine,mapUv:Mt&&f(_.map.channel),aoMapUv:at&&f(_.aoMap.channel),lightMapUv:st&&f(_.lightMap.channel),bumpMapUv:Et&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:zt&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:$t&&f(_.metalnessMap.channel),roughnessMapUv:Gt&&f(_.roughnessMap.channel),anisotropyMapUv:Jt&&f(_.anisotropyMap.channel),clearcoatMapUv:G&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:St&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&f(_.sheenRoughnessMap.channel),specularMapUv:vt&&f(_.specularMap.channel),specularColorMapUv:Nt&&f(_.specularColorMap.channel),specularIntensityMapUv:J&&f(_.specularIntensityMap.channel),transmissionMapUv:yt&&f(_.transmissionMap.channel),thicknessMapUv:xt&&f(_.thicknessMap.channel),alphaMapUv:tt&&f(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(bt||ne),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!w.attributes.uv&&(Mt||tt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:U,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=d[_.type],F;if(T){let R=Di[T];F=qs.clone(R.uniforms)}else F=_.uniforms;return F}function E(_,T){let F=u.get(T);return F!==void 0?++F.usedTimes:(F=new _b(n,T,_,s),c.push(F),u.set(T,F)),F}function y(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function Mb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function l(d,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let E=o(d,f,p,x,g,m);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(d,f,p,x,g,m){let v=o(d,f,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,f){e.length>1&&e.sort(d||Sb),i.length>1&&i.sort(f||Sp),s.length>1&&s.sort(f||Sp)}function h(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function wb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wp,n.set(i,[a])):s>=r.length?(a=new wp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Eb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new re};break;case"SpotLight":e={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Tb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ab=0;function Rb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cb(n){let t=new Eb,e=Tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Le,a=new Le;function o(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,E=0,y=0,M=0,S=0,_=0,T=0,F=0,R=0;c.sort(Rb);for(let z=0,k=c.length;z<k;z++){let w=c[z],P=w.color,I=w.intensity,b=w.distance,C=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ws?C=w.shadow.map.texture:C=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*I,h+=P.g*I,d+=P.b*I;else if(w.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(w.sh.coefficients[L],I);R++}else if(w.isSunLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=C;let U=O.getViewportCount();for(let W=0;W<U;W++)i.sunShadowMatrix[x+W]=O.getMatrix(W),i.sunShadowCascade[x+W]=O._cascadeData[W];x+=U,p++}i.sun[f]=L,f++}else if(w.isDirectionalLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=C,i.directionalShadowMatrix[g]=w.shadow.matrix,M++}i.directional[g]=L,g++}else if(w.isSpotLight){let L=t.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(P).multiplyScalar(I),L.distance=b,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,i.spot[v]=L;let O=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,O.updateMatrices(w),w.castShadow&&F++),i.spotLightMatrix[v]=O.matrix,w.castShadow){let H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=C,_++}v++}else if(w.isRectAreaLight){let L=t.get(w);L.color.copy(P).multiplyScalar(I),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),i.rectArea[E]=L,E++}else if(w.isPointLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let O=w.shadow,H=e.get(w);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=C,i.pointShadowMatrix[m]=w.shadow.matrix,S++}i.point[m]=L,m++}else if(w.isHemisphereLight){let L=t.get(w);L.skyColor.copy(w.color).multiplyScalar(I),L.groundColor.copy(w.groundColor).multiplyScalar(I),i.hemi[y]=L,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==T||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=E,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=R,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=T,N.numLightProbes=R,i.version=Ab++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ep(n){let t=new Cb(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ep(n),t.set(s,[o])):r>=a.length?(o=new Ep(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`,Db=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Nb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Tp=new Le,io=new V,Du=new V;function kb(n,t,e){let i=new gs,s=new Tt,r=new Tt,a=new Ge,o=new Al,l=new Rl,c={},u=e.maxTextureSize,h={[Pi]:bn,[bn]:Pi,[Nn]:Nn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Ib,fragmentShader:Lb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let m=this.type;this.render=function(S,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===_f&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let F=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Hs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=S.length;w<P;w++){let I=S[w],b=I.shadow;if(b===void 0){oe("WebGLShadowMap:",I,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let C=b.getFrameExtents();s.multiply(C),r.copy(b.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/C.x),s.x=r.x*C.x,b.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/C.y),s.y=r.y*C.y,b.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(b.camera._reversedDepth=L,b.map===null||k===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===zr){if(I.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Dn(s.x,s.y,{format:ws,type:Kn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),b.map.texture.name=I.name+".shadowMap",b.map.depthTexture=new Zi(s.x,s.y,mi),b.map.depthTexture.name=I.name+".shadowMapDepth",b.map.depthTexture.format=qi,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=mn,b.map.depthTexture.magFilter=mn}else I.isPointLight?(b.map=new ro(s.x),b.map.depthTexture=new Aa(s.x,pi)):(b.map=new Dn(s.x,s.y),b.map.depthTexture=new Zi(s.x,s.y,pi)),b.map.depthTexture.name=I.name+".shadowMap",b.map.depthTexture.format=qi,this.type===zs?(b.map.depthTexture.compareFunction=L?pu:fu,b.map.depthTexture.minFilter=Ln,b.map.depthTexture.magFilter=Ln):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=mn,b.map.depthTexture.magFilter=mn);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let O=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();I.isPointLight!==!0&&b.updateMatrices(I,T);let H=b.camera.layers.mask&4294967294?b.camera.layers:T.layers;for(let U=0;U<O;U++){let W=b.getCamera(U);if(I.isPointLight){let B=b.camera,Y=b.matrix,Z=I.distance||B.far;Z!==B.far&&(B.far=Z,B.updateProjectionMatrix()),io.setFromMatrixPosition(I.matrixWorld),B.position.copy(io),Du.copy(B.position),Du.add(Db[U]),B.up.copy(Nb[U]),B.lookAt(Du),B.updateMatrixWorld(),Y.makeTranslation(-io.x,-io.y,-io.z),Tp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Tp,B.coordinateSystem,B.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)n.setRenderTarget(b.map,U),n.clear();else{U===0&&(n.setRenderTarget(b.map),n.clear());let B=b.getViewport(U);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(a)}i=b.getFrustum(U),y(_,T,W,I,H,this.type)}b.isPointLightShadow!==!0&&this.type===zr&&v(b,T),b.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,R,N)};function v(S,_){let T=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(s.x,s.y,{format:ws,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,T,f,x,null)}function E(S,_,T,F){let R=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=R.uuid,k=_.uuid,w=c[z];w===void 0&&(w={},c[z]=w);let P=w[k];P===void 0&&(P=R.clone(),w[k]=P,_.addEventListener("dispose",M)),R=P}if(R.visible=_.visible,R.wireframe=_.wireframe,F===zr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=T}return R}function y(S,_,T,F,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===zr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let w=t.update(S),P=S.material;if(Array.isArray(P)){let I=w.groups;for(let b=0,C=I.length;b<C;b++){let L=I[b],O=P[L.materialIndex];if(O&&O.visible){let H=E(S,O,F,N);S.onBeforeShadow(n,S,_,T,w,H,L),n.renderBufferDirect(T,null,w,H,S,L),S.onAfterShadow(n,S,_,T,w,H,L)}}}else if(P.visible){let I=E(S,P,F,N);S.onBeforeShadow(n,S,_,T,w,I,null),n.renderBufferDirect(T,null,w,I,S,null),S.onAfterShadow(n,S,_,T,w,I,null)}}let k=S.children;for(let w=0,P=k.length;w<P;w++)y(k[w],_,T,F,R,N)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let F=c[T],R=S.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function Fb(n,t){function e(){let J=!1,yt=new Ge,xt=null,X=new Ge(0,0,0,0);return{setMask:function(tt){xt!==tt&&!J&&(n.colorMask(tt,tt,tt,tt),xt=tt)},setLocked:function(tt){J=tt},setClear:function(tt,lt,ft,Ct,mt){mt===!0&&(tt*=Ct,lt*=Ct,ft*=Ct),yt.set(tt,lt,ft,Ct),X.equals(yt)===!1&&(n.clearColor(tt,lt,ft,Ct),X.copy(yt))},reset:function(){J=!1,xt=null,X.set(-1,0,0,0)}}}function i(){let J=!1,yt=!1,xt=null,X=null,tt=null;return{setReversed:function(lt){if(yt!==lt){let ft=t.get("EXT_clip_control");lt?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),yt=lt;let Ct=tt;tt=null,this.setClear(Ct)}},getReversed:function(){return yt},setTest:function(lt){lt?ht(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(lt){xt!==lt&&!J&&(n.depthMask(lt),xt=lt)},setFunc:function(lt){if(yt&&(lt=Jf[lt]),X!==lt){switch(lt){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=lt}},setLocked:function(lt){J=lt},setClear:function(lt){tt!==lt&&(tt=lt,yt&&(lt=1-lt),n.clearDepth(lt))},reset:function(){J=!1,xt=null,X=null,tt=null,yt=!1}}}function s(){let J=!1,yt=null,xt=null,X=null,tt=null,lt=null,ft=null,Ct=null,mt=null;return{setTest:function(Ut){J||(Ut?ht(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ut){yt!==Ut&&!J&&(n.stencilMask(Ut),yt=Ut)},setFunc:function(Ut,Bt,wt){(xt!==Ut||X!==Bt||tt!==wt)&&(n.stencilFunc(Ut,Bt,wt),xt=Ut,X=Bt,tt=wt)},setOp:function(Ut,Bt,wt){(lt!==Ut||ft!==Bt||Ct!==wt)&&(n.stencilOp(Ut,Bt,wt),lt=Ut,ft=Bt,Ct=wt)},setLocked:function(Ut){J=Ut},setClear:function(Ut){mt!==Ut&&(n.clearStencil(Ut),mt=Ut)},reset:function(){J=!1,yt=null,xt=null,X=null,tt=null,lt=null,ft=null,Ct=null,mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,E=null,y=null,M=null,S=null,_=null,T=new re(0,0,0),F=0,R=!1,N=null,z=null,k=null,w=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,C=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(L)[1]),b=C>=1):L.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),b=C>=2);let O=null,H={},U=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),B=new Ge().fromArray(U),Y=new Ge().fromArray(W);function Z(J,yt,xt,X){let tt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(J,lt),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<xt;ft++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,X,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(yt+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return lt}let it={};it[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(br),Et(!1),bt(Xh),ht(n.CULL_FACE),at(Hs);function ht(J){u[J]!==!0&&(n.enable(J),u[J]=!0)}function et(J){u[J]!==!1&&(n.disable(J),u[J]=!1)}function rt(J,yt){return d[J]!==yt?(n.bindFramebuffer(J,yt),d[J]=yt,J===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=yt),J===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function Mt(J,yt){let xt=p,X=!1;if(J){xt=f.get(yt),xt===void 0&&(xt=[],f.set(yt,xt));let tt=J.textures;if(xt.length!==tt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,ft=tt.length;lt<ft;lt++)xt[lt]=n.COLOR_ATTACHMENT0+lt;xt.length=tt.length,X=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,X=!0);X&&n.drawBuffers(xt)}function gt(J){return x!==J?(n.useProgram(J),x=J,!0):!1}let ut={[Gs]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[bf]:n.FUNC_REVERSE_SUBTRACT};ut[Mf]=n.MIN,ut[Sf]=n.MAX;let q={[wf]:n.ZERO,[Ef]:n.ONE,[Tf]:n.SRC_COLOR,[jh]:n.SRC_ALPHA,[Lf]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[Rf]:n.DST_ALPHA,[Af]:n.ONE_MINUS_SRC_COLOR,[Jh]:n.ONE_MINUS_SRC_ALPHA,[If]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function at(J,yt,xt,X,tt,lt,ft,Ct,mt,Ut){if(J===Hs){g===!0&&(et(n.BLEND),g=!1);return}if(g===!1&&(ht(n.BLEND),g=!0),J!==vf){if(J!==m||Ut!==R){if((v!==Gs||M!==Gs)&&(n.blendEquation(n.FUNC_ADD),v=Gs,M=Gs),Ut)switch(J){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",J);break}else switch(J){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yh:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",J);break}E=null,y=null,S=null,_=null,T.set(0,0,0),F=0,m=J,R=Ut}return}tt=tt||yt,lt=lt||xt,ft=ft||X,(yt!==v||tt!==M)&&(n.blendEquationSeparate(ut[yt],ut[tt]),v=yt,M=tt),(xt!==E||X!==y||lt!==S||ft!==_)&&(n.blendFuncSeparate(q[xt],q[X],q[lt],q[ft]),E=xt,y=X,S=lt,_=ft),(Ct.equals(T)===!1||mt!==F)&&(n.blendColor(Ct.r,Ct.g,Ct.b,mt),T.copy(Ct),F=mt),m=J,R=!1}function st(J,yt){J.side===Nn?et(n.CULL_FACE):ht(n.CULL_FACE);let xt=J.side===bn;yt&&(xt=!xt),Et(xt),J.blending===Ss&&J.transparent===!1?at(Hs):at(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let X=J.stencilWrite;o.setTest(X),X&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Dt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(J){N!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),N=J)}function bt(J){J!==gf?(ht(n.CULL_FACE),J!==z&&(J===Xh?n.cullFace(n.BACK):J===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),z=J}function zt(J){J!==k&&(b&&n.lineWidth(J),k=J)}function Dt(J,yt,xt){J?(ht(n.POLYGON_OFFSET_FILL),(w!==yt||P!==xt)&&(w=yt,P=xt,a.getReversed()&&(yt=-yt,xt=-xt),n.polygonOffset(yt,xt))):et(n.POLYGON_OFFSET_FILL)}function $t(J){J?ht(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Gt(J){J===void 0&&(J=n.TEXTURE0+I-1),O!==J&&(n.activeTexture(J),O=J)}function ne(J,yt,xt){xt===void 0&&(O===null?xt=n.TEXTURE0+I-1:xt=O);let X=H[xt];X===void 0&&(X={type:void 0,texture:void 0},H[xt]=X),(X.type!==J||X.texture!==yt)&&(O!==xt&&(n.activeTexture(xt),O=xt),n.bindTexture(J,yt||it[J]),X.type=J,X.texture=yt)}function Q(){let J=H[O];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Te(){try{n.compressedTexImage2D(...arguments)}catch(J){he("WebGLState:",J)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(J){he("WebGLState:",J)}}function xe(){try{n.texSubImage2D(...arguments)}catch(J){he("WebGLState:",J)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(J){he("WebGLState:",J)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(J){he("WebGLState:",J)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(J){he("WebGLState:",J)}}function Jt(){try{n.texStorage2D(...arguments)}catch(J){he("WebGLState:",J)}}function G(){try{n.texStorage3D(...arguments)}catch(J){he("WebGLState:",J)}}function A(){try{n.texImage2D(...arguments)}catch(J){he("WebGLState:",J)}}function ot(){try{n.texImage3D(...arguments)}catch(J){he("WebGLState:",J)}}function Pt(J){return h[J]!==void 0?h[J]:n.getParameter(J)}function St(J,yt){h[J]!==yt&&(n.pixelStorei(J,yt),h[J]=yt)}function kt(J){B.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),B.copy(J))}function Ft(J){Y.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Y.copy(J))}function _t(J,yt){let xt=c.get(yt);xt===void 0&&(xt=new WeakMap,c.set(yt,xt));let X=xt.get(J);X===void 0&&(X=n.getUniformBlockIndex(yt,J.name),n.uniformBlockBinding(yt,X,X),xt.set(J,X))}function vt(J,yt,xt){let tt=c.get(yt).get(J);l[tt]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,xt),l[tt]=xt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},O=null,H={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,E=null,y=null,M=null,S=null,_=null,T=new re(0,0,0),F=0,R=!1,N=null,z=null,k=null,w=null,P=null,B.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:et,bindFramebuffer:rt,drawBuffers:Mt,useProgram:gt,setBlending:at,setMaterial:st,setFlipSided:Et,setCullFace:bt,setLineWidth:zt,setPolygonOffset:Dt,setScissorTest:$t,activeTexture:Gt,bindTexture:ne,unbindTexture:Q,compressedTexImage2D:Te,compressedTexImage3D:se,texImage2D:A,texImage3D:ot,pixelStorei:St,getParameter:Pt,updateUBOMapping:_t,uniformBlockBinding:vt,texStorage2D:Jt,texStorage3D:G,texSubImage2D:xe,texSubImage3D:Rt,compressedTexSubImage2D:ue,compressedTexSubImage3D:Yt,scissor:kt,viewport:Ft,reset:Nt}}function Ub(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(G=>p.delete(G)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,A){return g?new OffscreenCanvas(G,A):Sr("canvas")}function v(G,A,ot){let Pt=1,St=Jt(G);if((St.width>ot||St.height>ot)&&(Pt=ot/Math.max(St.width,St.height)),Pt<1)if(typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&G instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&G instanceof ImageBitmap||typeof VideoFrame!="undefined"&&G instanceof VideoFrame){let kt=Math.floor(Pt*St.width),Ft=Math.floor(Pt*St.height);d===void 0&&(d=m(kt,Ft));let _t=A?m(kt,Ft):d;return _t.width=kt,_t.height=Ft,_t.getContext("2d").drawImage(G,0,0,kt,Ft),oe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+kt+"x"+Ft+")."),_t}else return"data"in G&&oe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),G;return G}function E(G){return G.generateMipmaps}function y(G){n.generateMipmap(G)}function M(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(G,A,ot,Pt,St,kt=!1){if(G!==null){if(n[G]!==void 0)return n[G];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ft;Pt&&(Ft=t.get("EXT_texture_norm16"),Ft||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=A;if(A===n.RED&&(ot===n.FLOAT&&(_t=n.R32F),ot===n.HALF_FLOAT&&(_t=n.R16F),ot===n.UNSIGNED_BYTE&&(_t=n.R8),ot===n.UNSIGNED_SHORT&&Ft&&(_t=Ft.R16_EXT),ot===n.SHORT&&Ft&&(_t=Ft.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.R8UI),ot===n.UNSIGNED_SHORT&&(_t=n.R16UI),ot===n.UNSIGNED_INT&&(_t=n.R32UI),ot===n.BYTE&&(_t=n.R8I),ot===n.SHORT&&(_t=n.R16I),ot===n.INT&&(_t=n.R32I)),A===n.RG&&(ot===n.FLOAT&&(_t=n.RG32F),ot===n.HALF_FLOAT&&(_t=n.RG16F),ot===n.UNSIGNED_BYTE&&(_t=n.RG8),ot===n.UNSIGNED_SHORT&&Ft&&(_t=Ft.RG16_EXT),ot===n.SHORT&&Ft&&(_t=Ft.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RG8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RG16UI),ot===n.UNSIGNED_INT&&(_t=n.RG32UI),ot===n.BYTE&&(_t=n.RG8I),ot===n.SHORT&&(_t=n.RG16I),ot===n.INT&&(_t=n.RG32I)),A===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),ot===n.UNSIGNED_INT&&(_t=n.RGB32UI),ot===n.BYTE&&(_t=n.RGB8I),ot===n.SHORT&&(_t=n.RGB16I),ot===n.INT&&(_t=n.RGB32I)),A===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),ot===n.UNSIGNED_INT&&(_t=n.RGBA32UI),ot===n.BYTE&&(_t=n.RGBA8I),ot===n.SHORT&&(_t=n.RGBA16I),ot===n.INT&&(_t=n.RGBA32I)),A===n.RGB&&(ot===n.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGB16_EXT),ot===n.SHORT&&Ft&&(_t=Ft.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),A===n.RGBA){let vt=kt?ya:we.getTransfer(St);ot===n.FLOAT&&(_t=n.RGBA32F),ot===n.HALF_FLOAT&&(_t=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(_t=vt===Ue?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGBA16_EXT),ot===n.SHORT&&Ft&&(_t=Ft.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function _(G,A){let ot;return G?A===null||A===pi||A===Ws?ot=n.DEPTH24_STENCIL8:A===mi?ot=n.DEPTH32F_STENCIL8:A===Gr&&(ot=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===Ws?ot=n.DEPTH_COMPONENT24:A===mi?ot=n.DEPTH_COMPONENT32F:A===Gr&&(ot=n.DEPTH_COMPONENT16),ot}function T(G,A){return E(G)===!0||G.isFramebufferTexture&&G.minFilter!==mn&&G.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function F(G){let A=new WeakRef(G);i.get(G).__ref=A,p.add(A),x.register(G,A,A)}function R(G){let A=i.get(G).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function N(G){k(G.target)}function z(G){w(G.target)}function k(G){G.removeEventListener("dispose",N),R(G),I(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&h.delete(G)}function w(G){G.removeEventListener("dispose",z),R(G),C(G)}function P(){for(let G of p){let A=G.deref();A!==void 0&&(A.isRenderTarget===!0?w(A):k(A))}p.clear(),h.clear()}function I(G){let A=i.get(G);if(A.__webglInit===void 0)return;let ot=G.source,Pt=f.get(ot);if(Pt){let St=Pt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&b(G),Object.keys(Pt).length===0&&f.delete(ot)}i.remove(G)}function b(G){let A=i.get(G);n.deleteTexture(A.__webglTexture);let ot=G.source,Pt=f.get(ot);delete Pt[A.__cacheKey],a.memory.textures--}function C(G){let A=i.get(G);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ot=G.depthTexture;if(ot&&ot.renderTarget===G&&k(ot),G.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(A.__webglFramebuffer[St]))for(let kt=0;kt<A.__webglFramebuffer[St].length;kt++)n.deleteFramebuffer(A.__webglFramebuffer[St][kt]);else n.deleteFramebuffer(A.__webglFramebuffer[St]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[St])}else{if(Array.isArray(A.__webglFramebuffer))for(let St=0;St<A.__webglFramebuffer.length;St++)n.deleteFramebuffer(A.__webglFramebuffer[St]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let St=0;St<A.__webglColorRenderbuffer.length;St++)A.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[St]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Pt=G.textures;for(let St=0,kt=Pt.length;St<kt;St++){let Ft=i.get(Pt[St]);Ft.__webglTexture&&(n.deleteTexture(Ft.__webglTexture),a.memory.textures--),i.remove(Pt[St])}i.remove(G)}let L=0;function O(){L=0}function H(){return L}function U(G){L=G}function W(){let G=L;return G>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,G}function B(G){let A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.mipmapsAutoUpdate),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function Y(G,A){let ot=i.get(G);if(G.isVideoTexture&&ue(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ot.__version!==G.version){let Pt=G.image;if(Pt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{st(ot,G,A);return}}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+A)}function Z(G,A){let ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){st(ot,G,A);return}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+A)}function it(G,A){let ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){st(ot,G,A);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+A)}function ht(G,A){let ot=i.get(G);if(G.version>0&&ot.__version!==G.version){Et(ot,G,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+A)}let et={[$i]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},rt={[mn]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[$l]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},Mt={[Vf]:n.NEVER,[mu]:n.ALWAYS,[Wf]:n.LESS,[fu]:n.LEQUAL,[$f]:n.EQUAL,[pu]:n.GEQUAL,[qf]:n.GREATER,[Xf]:n.NOTEQUAL};function gt(G,A){if(A.type===mi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===$l||A.magFilter===ja||A.magFilter===Ki||A.minFilter===Ln||A.minFilter===$l||A.minFilter===ja||A.minFilter===Ki)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,et[A.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,et[A.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,et[A.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,rt[A.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==ja&&A.minFilter!==Ki||A.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ut(G,A){let ot=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",N),F(A));let Pt=A.source,St=f.get(Pt);St===void 0&&(St={},f.set(Pt,St));let kt=B(A);if(kt!==G.__cacheKey){St[kt]===void 0&&(St[kt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),St[kt].usedTimes++;let Ft=St[G.__cacheKey];Ft!==void 0&&(St[G.__cacheKey].usedTimes--,Ft.usedTimes===0&&b(A)),G.__cacheKey=kt,G.__webglTexture=St[kt].texture}return ot}function q(G,A,ot){return Math.floor(Math.floor(G/ot)/A)}function at(G,A,ot,Pt){let kt=G.updateRanges;if(kt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ot,Pt,A.data);else{kt.sort((J,yt)=>J.start-yt.start);let Ft=0;for(let J=1;J<kt.length;J++){let yt=kt[Ft],xt=kt[J],X=yt.start+yt.count,tt=q(xt.start,A.width,4),lt=q(yt.start,A.width,4);xt.start<=X+1&&tt===lt&&q(xt.start+xt.count-1,A.width,4)===tt?yt.count=Math.max(yt.count,xt.start+xt.count-yt.start):(++Ft,kt[Ft]=xt)}kt.length=Ft+1;let _t=e.getParameter(n.UNPACK_ROW_LENGTH),vt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let J=0,yt=kt.length;J<yt;J++){let xt=kt[J],X=Math.floor(xt.start/4),tt=Math.ceil(xt.count/4),lt=X%A.width,ft=Math.floor(X/A.width),Ct=tt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,lt,ft,Ct,mt,ot,Pt,A.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function st(G,A,ot){let Pt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Pt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Pt=n.TEXTURE_3D);let St=ut(G,A),kt=A.source;e.bindTexture(Pt,G.__webglTexture,n.TEXTURE0+ot);let Ft=i.get(kt);if(kt.version!==Ft.__version||St===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let mt=we.getPrimaries(we.workingColorSpace),Ut=A.colorSpace===xi?null:we.getPrimaries(A.colorSpace),Bt=A.colorSpace===xi||mt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let vt=v(A.image,!1,s.maxTextureSize);vt=Yt(A,vt);let Nt=r.convert(A.format,A.colorSpace),J=r.convert(A.type),yt=S(A.internalFormat,Nt,J,A.normalized,A.colorSpace,A.isVideoTexture);gt(Pt,A);let xt,X=A.mipmaps,tt=A.isVideoTexture!==!0,lt=Ft.__version===void 0||St===!0,ft=kt.dataReady,Ct=T(A,vt);if(A.isDepthTexture)yt=_(A.format===Qi,A.type),lt&&(tt?e.texStorage2D(n.TEXTURE_2D,1,yt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,yt,vt.width,vt.height,0,Nt,J,null));else if(A.isDataTexture)if(X.length>0){tt&&lt&&e.texStorage2D(n.TEXTURE_2D,Ct,yt,X[0].width,X[0].height);for(let mt=0,Ut=X.length;mt<Ut;mt++)xt=X[mt],tt?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Nt,J,xt.data):e.texImage2D(n.TEXTURE_2D,mt,yt,xt.width,xt.height,0,Nt,J,xt.data);A.generateMipmaps=!1}else tt?(lt&&e.texStorage2D(n.TEXTURE_2D,Ct,yt,vt.width,vt.height),ft&&at(A,vt,Nt,J)):e.texImage2D(n.TEXTURE_2D,0,yt,vt.width,vt.height,0,Nt,J,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){tt&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,yt,X[0].width,X[0].height,vt.depth);for(let mt=0,Ut=X.length;mt<Ut;mt++)if(xt=X[mt],A.format!==gi)if(Nt!==null)if(tt){if(ft)if(A.layerUpdates.size>0){let Bt=Tu(xt.width,xt.height,A.format,A.type);for(let wt of A.layerUpdates){let Wt=xt.data.subarray(wt*Bt/xt.data.BYTES_PER_ELEMENT,(wt+1)*Bt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,wt,xt.width,xt.height,1,Nt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,vt.depth,Nt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,yt,xt.width,xt.height,vt.depth,0,xt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,vt.depth,Nt,J,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,yt,xt.width,xt.height,vt.depth,0,Nt,J,xt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{tt&&lt&&e.texStorage2D(n.TEXTURE_2D,Ct,yt,X[0].width,X[0].height);for(let mt=0,Ut=X.length;mt<Ut;mt++)xt=X[mt],A.format!==gi?Nt!==null?tt?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Nt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,yt,xt.width,xt.height,0,xt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,xt.width,xt.height,Nt,J,xt.data):e.texImage2D(n.TEXTURE_2D,mt,yt,xt.width,xt.height,0,Nt,J,xt.data)}else if(A.isDataArrayTexture)if(tt){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,yt,vt.width,vt.height,vt.depth),ft)if(A.layerUpdates.size>0){let mt=Tu(vt.width,vt.height,A.format,A.type);for(let Ut of A.layerUpdates){let Bt=vt.data.subarray(Ut*mt/vt.data.BYTES_PER_ELEMENT,(Ut+1)*mt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,vt.width,vt.height,1,Nt,J,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Nt,J,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,vt.width,vt.height,vt.depth,0,Nt,J,vt.data);else if(A.isData3DTexture)tt?(lt&&e.texStorage3D(n.TEXTURE_3D,Ct,yt,vt.width,vt.height,vt.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Nt,J,vt.data)):e.texImage3D(n.TEXTURE_3D,0,yt,vt.width,vt.height,vt.depth,0,Nt,J,vt.data);else if(A.isFramebufferTexture){if(lt)if(tt)e.texStorage2D(n.TEXTURE_2D,Ct,yt,vt.width,vt.height);else{let mt=vt.width,Ut=vt.height;for(let Bt=0;Bt<Ct;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,yt,mt,Ut,0,Nt,J,null),mt>>=1,Ut>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),vt.parentNode!==mt){mt.appendChild(vt),h.add(A),mt.onpaint=Ut=>{let Bt=Ut.changedElements;for(let wt of h)Bt.includes(wt.image)&&(wt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,vt);else{let Bt=n.RGBA,wt=n.RGBA,Wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Bt,wt,Wt,vt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(X.length>0){if(tt&&lt){let mt=Jt(X[0]);e.texStorage2D(n.TEXTURE_2D,Ct,yt,mt.width,mt.height)}for(let mt=0,Ut=X.length;mt<Ut;mt++)xt=X[mt],tt?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Nt,J,xt):e.texImage2D(n.TEXTURE_2D,mt,yt,Nt,J,xt);A.generateMipmaps=!1}else if(tt){if(lt){let mt=Jt(vt);e.texStorage2D(n.TEXTURE_2D,Ct,yt,mt.width,mt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,J,vt)}else e.texImage2D(n.TEXTURE_2D,0,yt,Nt,J,vt);E(A)&&A.mipmapsAutoUpdate===!0&&y(Pt),Ft.__version=kt.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Et(G,A,ot){if(A.image.length!==6)return;let Pt=ut(G,A),St=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ot);let kt=i.get(St);if(St.version!==kt.__version||Pt===!0){e.activeTexture(n.TEXTURE0+ot);let Ft=we.getPrimaries(we.workingColorSpace),_t=A.colorSpace===xi?null:we.getPrimaries(A.colorSpace),vt=A.colorSpace===xi||Ft===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,J=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let wt=0;wt<6;wt++)!Nt&&!J?yt[wt]=v(A.image[wt],!0,s.maxCubemapSize):yt[wt]=J?A.image[wt].image:A.image[wt],yt[wt]=Yt(A,yt[wt]);let xt=yt[0],X=r.convert(A.format,A.colorSpace),tt=r.convert(A.type),lt=S(A.internalFormat,X,tt,A.normalized,A.colorSpace),ft=A.isVideoTexture!==!0,Ct=kt.__version===void 0||Pt===!0,mt=St.dataReady,Ut=T(A,xt);gt(n.TEXTURE_CUBE_MAP,A);let Bt;if(A.isDepthTexture){if(lt=_(A.format===Qi,A.type),Ct)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,xt.width,xt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,lt,xt.width,xt.height,0,X,tt,null)}else if(Nt){ft&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,lt,xt.width,xt.height);for(let wt=0;wt<6;wt++){Bt=yt[wt].mipmaps;for(let Wt=0;Wt<Bt.length;Wt++){let ie=Bt[Wt];A.format!==gi?X!==null?ft?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,0,0,ie.width,ie.height,X,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,lt,ie.width,ie.height,0,ie.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,0,0,ie.width,ie.height,X,tt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt,lt,ie.width,ie.height,0,X,tt,ie.data)}}}else{if(Bt=A.mipmaps,ft&&Ct){Bt.length>0&&Ut++;let wt=Jt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,lt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(J){ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,yt[wt].width,yt[wt].height,X,tt,yt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,lt,yt[wt].width,yt[wt].height,0,X,tt,yt[wt].data);for(let Wt=0;Wt<Bt.length;Wt++){let _e=Bt[Wt].image[wt].image;ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,0,0,_e.width,_e.height,X,tt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,lt,_e.width,_e.height,0,X,tt,_e.data)}}else{ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,X,tt,yt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,lt,X,tt,yt[wt]);for(let Wt=0;Wt<Bt.length;Wt++){let ie=Bt[Wt];ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,0,0,X,tt,ie.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt+1,lt,X,tt,ie.image[wt])}}}E(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),kt.__version=St.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function bt(G,A,ot,Pt,St,kt){let Ft=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),vt=S(ot.internalFormat,Ft,_t,ot.normalized,ot.colorSpace),Nt=i.get(A),J=i.get(ot);if(J.__renderTarget=A,!Nt.__hasExternalTextures){let yt=Math.max(1,A.width>>kt),xt=Math.max(1,A.height>>kt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,kt,vt,yt,xt,A.depth,0,Ft,_t,null):e.texImage2D(St,kt,vt,yt,xt,0,Ft,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Rt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,St,J.__webglTexture,0,xe(A)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Pt,St,J.__webglTexture,kt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(G,A,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,G),A.depthBuffer){let Pt=A.depthTexture,St=Pt&&Pt.isDepthTexture?Pt.type:null,kt=_(A.stencilBuffer,St),Ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(A),kt,A.width,A.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(A),kt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,kt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,G)}else{let Pt=A.textures;for(let St=0;St<Pt.length;St++){let kt=Pt[St],Ft=r.convert(kt.format,kt.colorSpace),_t=r.convert(kt.type),vt=S(kt.internalFormat,Ft,_t,kt.normalized,kt.colorSpace);Rt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(A),vt,A.width,A.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(A),vt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,vt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(G,A,ot){let Pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=i.get(A.depthTexture);St.__renderTarget=A;let kt=Pt?A.depthTexture.image[0]:A.depthTexture.image;(!St.__webglTexture||kt.width!==A.width||kt.height!==A.height)&&(kt.width=A.width,kt.height=A.height,A.depthTexture.needsUpdate=!0),Pt?ht(A.depthTexture,0):Y(A.depthTexture,0);let Ft=St.__webglTexture,_t=xe(A),vt=Pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,Nt=A.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===qi)Rt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,vt,Ft,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,vt,Ft,0);else if(A.depthTexture.format===Qi)Rt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,vt,Ft,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,vt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(G){let A=i.get(G),ot=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){let Pt=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Pt){let St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Pt.removeEventListener("dispose",St)};Pt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=Pt}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(ot)for(let Pt=0;Pt<6;Pt++)Dt(A.__webglFramebuffer[Pt],G,Pt);else G.texture.mipmaps.length>0?Dt(A.__webglFramebuffer[0],G,0):Dt(A.__webglFramebuffer,G,0);else if(ot){A.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Pt]),A.__webglDepthbuffer[Pt]===void 0)A.__webglDepthbuffer[Pt]=n.createRenderbuffer(),zt(A.__webglDepthbuffer[Pt],G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=A.__webglDepthbuffer[Pt];n.bindRenderbuffer(n.RENDERBUFFER,kt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,kt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),zt(A.__webglDepthbuffer,G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,kt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,kt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(G,A,ot){let Pt=i.get(G);A!==void 0&&bt(Pt.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&$t(G)}function ne(G){let A=G.texture,ot=i.get(G),Pt=i.get(A);G.addEventListener("dispose",z),F(G);let St=G.textures,kt=G.isWebGLCubeRenderTarget===!0,Ft=St.length>1;if(Ft||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture()),Pt.__version=A.version,a.memory.textures++),kt){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(A.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let vt=0;vt<A.mipmaps.length;vt++)ot.__webglFramebuffer[_t][vt]=n.createFramebuffer()}else ot.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let _t=0,vt=St.length;_t<vt;_t++){let Nt=i.get(St[_t]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(G.samples>0&&Rt(G)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<St.length;_t++){let vt=St[_t];ot.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);let Nt=r.convert(vt.format,vt.colorSpace),J=r.convert(vt.type),yt=S(vt.internalFormat,Nt,J,vt.normalized,vt.colorSpace,G.isXRRenderTarget===!0),xt=xe(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,yt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(kt){e.bindTexture(n.TEXTURE_CUBE_MAP,Pt.__webglTexture),gt(n.TEXTURE_CUBE_MAP,A);for(let _t=0;_t<6;_t++)if(A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)bt(ot.__webglFramebuffer[_t][vt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,vt);else bt(ot.__webglFramebuffer[_t],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);E(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let _t=0,vt=St.length;_t<vt;_t++){let Nt=St[_t],J=i.get(Nt),yt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(yt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,J.__webglTexture),gt(yt,Nt),bt(ot.__webglFramebuffer,G,Nt,n.COLOR_ATTACHMENT0+_t,yt,0),E(Nt)&&y(yt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(_t=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Pt.__webglTexture),gt(_t,A),A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)bt(ot.__webglFramebuffer[vt],G,A,n.COLOR_ATTACHMENT0,_t,vt);else bt(ot.__webglFramebuffer,G,A,n.COLOR_ATTACHMENT0,_t,0);E(A)?y(_t):A.mipmaps.length>0&&n.texParameteri(_t,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&$t(G)}function Q(G){let A=G.textures;for(let ot=0,Pt=A.length;ot<Pt;ot++){let St=A[ot];if(E(St)&&St.mipmapsAutoUpdate===!0){let kt=M(G),Ft=i.get(St).__webglTexture;e.bindTexture(kt,Ft),y(kt),e.unbindTexture()}}}let Te=[];function se(G){if(G.samples>0){if(Rt(G)===!1){let A=G.textures,ot=G.width,Pt=G.height,St=n.COLOR_BUFFER_BIT,kt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(G),_t=A.length>1;if(_t)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let J=i.get(A[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,ot,Pt,0,0,ot,Pt,St,n.NEAREST),l===!0&&(Te.length=0,Te.push(n.COLOR_ATTACHMENT0+Nt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Te.push(kt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let J=i.get(A[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,J,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let A=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function xe(G){return Math.min(s.maxSamples,G.samples)}function Rt(G){let A=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ue(G){let A=a.render.frame;u.get(G)!==A&&(u.set(G,A),G.update())}function Yt(G,A){let ot=G.colorSpace,Pt=G.format,St=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ot!==va&&ot!==xi&&(we.getTransfer(ot)===Ue?(Pt!==gi||St!==Hn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",ot)),A}function Jt(G){return typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame!="undefined"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.getTextureUnits=H,this.setTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=it,this.setTextureCube=ht,this.rebindTextures=Gt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Rt,this.dispose=P}function Bb(n,t){function e(i,s=xi){let r,a=we.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===gi)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===du)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Ja||i===Ka||i===Qa||i===to)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc||i===rc||i===ac||i===eo||i===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return r.COMPRESSED_R11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eo)return r.COMPRESSED_RG11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_c)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===Sc||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Tc||i===no||i===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zn({vertexShader:Ob,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends ui{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new zu,m={},v=e.getContextAttributes(),E=null,y=null,M=[],S=[],_=new Tt,T=null,F=null,R=new yn;R.viewport=new Ge;let N=new yn;N.viewport=new Ge;let z=[R,N],k=new zl,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=M[B];return Y===void 0&&(Y=new Rr,M[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=M[B];return Y===void 0&&(Y=new Rr,M[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=M[B];return Y===void 0&&(Y=new Rr,M[B]=Y),Y.getHandSpace()};function I(B){let Y=S.indexOf(B.inputSource);if(Y===-1)return;let Z=M[Y];Z!==void 0&&(Z.update(B.inputSource,B.frame,c||a),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function b(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",C);for(let B=0;B<M.length;B++){let Y=S[B];Y!==null&&(S[B]=null,M[B].disconnect(Y))}w=null,P=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(E),f=null,d=null,h=null,s=null,y=null,W.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),F!==null){let B=F.camera;B.fov=F.fov,B.zoom=F.zoom,B.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",b),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,it=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Qi:qi,it=v.stencil?Ws:pi);let et={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Dn(d.textureWidth,d.textureHeight,{format:gi,type:Hn,depthTexture:new Zi(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Dn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(B){for(let Y=0;Y<B.removed.length;Y++){let Z=B.removed[Y],it=S.indexOf(Z);it>=0&&(S[it]=null,M[it].disconnect(Z))}for(let Y=0;Y<B.added.length;Y++){let Z=B.added[Y],it=S.indexOf(Z);if(it===-1){for(let et=0;et<M.length;et++)if(et>=S.length){S.push(Z),it=et;break}else if(S[et]===null){S[et]=Z,it=et;break}if(it===-1)break}let ht=M[it];ht&&ht.connect(Z)}}function L(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Y=B.near,Z=B.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),k.near=N.near=R.near=Y,k.far=N.far=R.far=Z,(w!==k.near||P!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),w=k.near,P=k.far),k.layers.mask=B.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let it=B.parent,ht=k.cameras;L(k,it);for(let et=0;et<ht.length;et++)L(ht[et],it);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&B.isPerspectiveCamera&&(F={camera:B,fov:B.fov,zoom:B.zoom}),O(B,k,it)};function O(B,Y,Z){Z===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Er*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(B){return m[B]};let H=null;function U(B,Y){if(u=Y.getViewerPose(c||a),p=Y,u!==null){let Z=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;Z.length!==k.cameras.length&&(k.cameras.length=0,it=!0);for(let Mt=0;Mt<Z.length;Mt++){let gt=Z[Mt],ut=null;if(f!==null)ut=f.getViewport(gt);else{let at=h.getViewSubImage(d,gt);ut=at.viewport,Mt===0&&(t.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(y))}let q=z[Mt];q===void 0&&(q=new yn,q.layers.enable(Mt),q.viewport=new Ge,z[Mt]=q),q.matrix.fromArray(gt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(gt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ut.x,ut.y,ut.width,ut.height),Mt===0&&(k.matrix.copy(q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),it===!0&&k.cameras.push(q)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Mt=h.getDepthInformation(Z[0]);Mt&&Mt.isValid&&Mt.texture&&g.init(Mt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Mt=0;Mt<Z.length;Mt++){let gt=Z[Mt].camera;if(gt){let ut=m[gt];ut||(ut=new Ra,m[gt]=ut);let q=h.getCameraImage(gt);ut.sourceTexture=q}}}}for(let Z=0;Z<M.length;Z++){let it=S[Z],ht=M[Z];it!==null&&ht!==void 0&&ht.update(it,Y,c||a)}H&&H(B,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let W=new Ap;W.setAnimationLoop(U),this.setAnimationLoop=function(B){H=B},this.dispose=function(){}}},Hb=new Le,Up=new fe;Up.set(-1,0,0,0,1,0,0,0,1);function Gb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Su(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,y=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Up),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vb(n,t,e,i){let s={},r={};function a(v,E){let y=E.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let M=E.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let E=n.createBuffer(),y=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,_=y.length;S<_;S++){let T=y[S];if(Array.isArray(T))for(let F=0,R=T.length;F<R;F++)u(T[F],S,F,M);else u(T,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,E,y,M){if(d(v,E,y,M)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let R=_[F],N=x(R,!0);h(R,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function h(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,M){let S=v.value,_=E+"_"+y;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);let T=M[_],F=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(F=!0);return F}return f(S,M,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let M=E[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let E=v.uniforms,y=0,M=16;for(let _=0,T=E.length;_<T;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,N=F.length;R<N;R++){let z=F[R],k=Array.isArray(z.value)?z.value:[z.value],w=Array.isArray(E[_])||Array.isArray(z.value),P=y;for(let b=0,C=k.length;b<C;b++){let L=k[b],O=x(L,w),H=y%M,U=H%O.boundary,W=H+U;y+=U,W!==0&&M-W<O.storage&&(y+=M-W),b===0&&(P=y),y+=O.storage}let I=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new I((y-P)/Float32Array.BYTES_PER_ELEMENT),z.__offset=P}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let E=v.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function $b(){return Li===null&&(Li=new ml(Wb,16,16,ws,Kn),Li.name="DFG_LUT",Li.minFilter=Ln,Li.magFilter=Ln,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Lc=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Jl,jl,Zl]),m=new Set([Hn,pi,Gr,Ws,Xl,Yl]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,_=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,k=null,w=null,P=null;this._outputColorSpace=tn;let I=0,b=0,C=null,L=-1,O=null,H=new Ge,U=new Ge,W=null,B=new re(0),Y=0,Z=e.width,it=e.height,ht=1,et=null,rt=null,Mt=new Ge(0,0,Z,it),gt=new Ge(0,0,Z,it),ut=!1,q=new gs,at=new gl,st=!1,Et=!1,bt=new Le,zt=new V,Dt=new Ge,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ne(){return C===null?ht:1}let Q=i;function Te(D,nt){return e.getContext(D,nt)}let se,xe,Rt,ue,Yt,Jt,G,A,ot,Pt,St,kt,Ft,_t,vt,Nt,J,yt,xt,X,tt,lt,ft;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gl}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),Q===null){let nt="webgl2";if(Q=Te(nt,D),Q===null)throw Te(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(D){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),he("WebGLRenderer: "+D.message),D}function Ct(){se=new ny(Q),se.init(),tt=new Bb(Q,se),xe=new $v(Q,se,t,tt),Rt=new Fb(Q,se),xe.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),k=Q.createFramebuffer(),w=Q.createFramebuffer(),P=Q.createFramebuffer(),ue=new ry(Q),Yt=new Mb,Jt=new Ub(Q,se,Rt,Yt,xe,tt,ue),G=new ey(R),A=new ox(Q),lt=new Vv(Q,A),ot=new iy(Q,A,ue,lt),Pt=new oy(Q,ot,A,lt,ue),yt=new ay(Q,xe,Jt),vt=new qv(Yt),St=new bb(R,G,se,xe,lt,vt),kt=new Gb(R,Yt),Ft=new wb,_t=new Pb(se),J=new Gv(R,G,Rt,Pt,p,l),Nt=new kb(R,Pt,xe),ft=new Vb(Q,ue,xe,Rt),xt=new Wv(Q,se,ue),X=new sy(Q,se,ue),ue.programs=St.programs,R.capabilities=xe,R.extensions=se,R.properties=Yt,R.renderLists=Ft,R.shadowMap=Nt,R.state=Rt,R.info=ue}x!==Hn&&(F=new cy(x,e.width,e.height,o,s,r));let mt=new Hu(R,Q);this.xr=mt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let D=se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(D){D!==void 0&&(ht=D,this.setSize(Z,it,!1))},this.getSize=function(D){return D.set(Z,it)},this.setSize=function(D,nt,pt=!0){if(mt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=D,it=nt,e.width=Math.floor(D*ht),e.height=Math.floor(nt*ht),pt===!0&&(e.style.width=D+"px",e.style.height=nt+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,D,nt)},this.getDrawingBufferSize=function(D){return D.set(Z*ht,it*ht).floor()},this.setDrawingBufferSize=function(D,nt,pt){Z=D,it=nt,ht=pt,e.width=Math.floor(D*pt),e.height=Math.floor(nt*pt),this.setViewport(0,0,D,nt)},this.setEffects=function(D){if(x===Hn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let nt=0;nt<D.length;nt++)if(D[nt].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(Mt)},this.setViewport=function(D,nt,pt,ct){D.isVector4?Mt.set(D.x,D.y,D.z,D.w):Mt.set(D,nt,pt,ct),Rt.viewport(H.copy(Mt).multiplyScalar(ne()).round())},this.getScissor=function(D){return D.copy(gt)},this.setScissor=function(D,nt,pt,ct){D.isVector4?gt.set(D.x,D.y,D.z,D.w):gt.set(D,nt,pt,ct),Rt.scissor(U.copy(gt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(D){Rt.setScissorTest(ut=D)},this.setOpaqueSort=function(D){et=D},this.setTransparentSort=function(D){rt=D},this.getClearColor=function(D){return D.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(D=!0,nt=!0,pt=!0){let ct=0;if(D){let dt=!1;if(C!==null){let Ht=C.texture.format;dt=g.has(Ht)}if(dt){let Ht=C.texture.type,jt=m.has(Ht),Ot=J.getClearColor(),qt=J.getClearAlpha(),te=Ot.r,me=Ot.g,Me=Ot.b;jt?(v[0]=te,v[1]=me,v[2]=Me,v[3]=qt,Q.clearBufferuiv(Q.COLOR,0,v)):(E[0]=te,E[1]=me,E[2]=Me,E[3]=qt,Q.clearBufferiv(Q.COLOR,0,E))}else ct|=Q.COLOR_BUFFER_BIT}nt&&(ct|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ct|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&Q.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),z=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),J.dispose(),Ft.dispose(),_t.dispose(),Jt.dispose(),Yt.dispose(),G.dispose(),Pt.dispose(),ot.dispose(),lt.dispose(),ft.dispose(),St.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",De),mt.removeEventListener("sessionend",Oe),sn.stop()};function Ut(D){D.preventDefault(),ba("WebGLRenderer: Context Lost."),N=!0}function Bt(){ba("WebGLRenderer: Context Restored."),N=!1;let D=ue.autoReset,nt=Nt.enabled,pt=Nt.autoUpdate,ct=Nt.needsUpdate,dt=Nt.type;Ct(),ue.autoReset=D,Nt.enabled=nt,Nt.autoUpdate=pt,Nt.needsUpdate=ct,Nt.type=dt}function wt(D){he("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Wt(D){let nt=D.target;nt.removeEventListener("dispose",Wt),ie(nt)}function ie(D){_e(D),Yt.remove(D)}function _e(D){let nt=Yt.get(D).programs;nt!==void 0&&(nt.forEach(function(pt){St.releaseProgram(pt)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,nt,pt,ct,dt,Ht){nt===null&&(nt=$t);let jt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Ot=I0(D,nt,pt,ct,dt);Rt.setMaterial(ct,jt);let qt=pt.index,te=1;if(ct.wireframe===!0){if(qt=ot.getWireframeAttribute(pt),qt===void 0)return;te=2}let me=pt.drawRange,Me=pt.attributes.position,Kt=me.start*te,Se=(me.start+me.count)*te;Ht!==null&&(Kt=Math.max(Kt,Ht.start*te),Se=Math.min(Se,(Ht.start+Ht.count)*te)),qt!==null?(Kt=Math.max(Kt,0),Se=Math.min(Se,qt.count)):Me!=null&&(Kt=Math.max(Kt,0),Se=Math.min(Se,Me.count));let rn=Se-Kt;if(rn<0||rn===1/0)return;lt.setup(dt,ct,Ot,pt,qt);let We,He=xt;if(qt!==null&&(We=A.get(qt),He=X,He.setIndex(We)),dt.isMesh)ct.wireframe===!0?(Rt.setLineWidth(ct.wireframeLinewidth*ne()),He.setMode(Q.LINES)):He.setMode(Q.TRIANGLES);else if(dt.isLine){let Sn=ct.linewidth;Sn===void 0&&(Sn=1),Rt.setLineWidth(Sn*ne()),dt.isLineSegments?He.setMode(Q.LINES):dt.isLineLoop?He.setMode(Q.LINE_LOOP):He.setMode(Q.LINE_STRIP)}else dt.isPoints?He.setMode(Q.POINTS):dt.isSprite&&He.setMode(Q.TRIANGLES);if(dt.isBatchedMesh)if(se.get("WEBGL_multi_draw"))He.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let Sn=dt._multiDrawStarts,Qt=dt._multiDrawCounts,Pn=dt._multiDrawCount,Ne=qt?A.get(qt).bytesPerElement:1,Cs=Yt.get(ct).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Cs.setValue(Q,"_gl_DrawID",wn),He.render(Sn[wn]/Ne,Qt[wn])}else if(dt.isInstancedMesh)He.renderInstances(Kt,rn,dt.count);else if(pt.isInstancedBufferGeometry){let Sn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Qt=Math.min(pt.instanceCount,Sn);He.renderInstances(Kt,rn,Qt)}else He.render(Kt,rn)};function ze(D,nt,pt,ct){z!==null&&D.isNodeMaterial&&z.setObject(ct,D),st===!0&&vt.setState(D,pt,!1),D.transparent===!0&&D.side===Nn&&D.forceSinglePass===!1?(D.side=bn,D.needsUpdate=!0,ia(D,nt,ct),D.side=Pi,D.needsUpdate=!0,ia(D,nt,ct),D.side=Nn):ia(D,nt,ct)}this.compile=function(D,nt,pt=null){pt===null&&(pt=D),z!==null&&z.renderStart(D,nt,pt),S=_t.get(pt),S.init(nt),T.push(S),pt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(nt.layers)&&(S.pushLight(dt),dt.castShadow&&S.pushShadow(dt))}),D!==pt&&D.traverseVisible(function(dt){dt.isLight&&dt.layers.test(nt.layers)&&(S.pushLight(dt),dt.castShadow&&S.pushShadow(dt))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,st=vt.init(this.clippingPlanes,Et),st===!0&&vt.setGlobalState(this.clippingPlanes,nt),z!==null&&Nt.render(S.state.shadowsArray,pt,nt);let ct=new Set;return D.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Ht=dt.material;if(Ht)if(Array.isArray(Ht))for(let jt=0;jt<Ht.length;jt++){let Ot=Ht[jt];ze(Ot,pt,nt,dt),ct.add(Ot)}else ze(Ht,pt,nt,dt),ct.add(Ht)}),S=T.pop(),z!==null&&z.renderEnd(),ct},this.compileAsync=function(D,nt,pt=null){let ct=this.compile(D,nt,pt);return new Promise(dt=>{function Ht(){if(ct.forEach(function(jt){let qt=Yt.get(jt).currentProgram;(qt===void 0||qt.isReady())&&ct.delete(jt)}),ct.size===0){dt(D);return}setTimeout(Ht,10)}se.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ze=null;function Ve(D){Ze&&Ze(D)}function De(){sn.stop()}function Oe(){sn.start()}let sn=new Ap;sn.setAnimationLoop(Ve),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(D){Ze=D,mt.setAnimationLoop(D),D===null?sn.stop():sn.start()},mt.addEventListener("sessionstart",De),mt.addEventListener("sessionend",Oe),this.render=function(D,nt){if(nt!==void 0&&nt.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(D,nt);let pt=mt.enabled===!0&&mt.isPresenting===!0,ct=F!==null&&(C===null||pt)&&F.begin(R,C);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(nt),nt=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(R,D,nt,C),S=_t.get(D,T.length),S.init(nt),S.state.textureUnits=Jt.getTextureUnits(),T.push(S),bt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?at.setFromArrayCamera(nt):q.setFromProjectionMatrix(bt,si,nt.reversedDepth),Et=this.localClippingEnabled,st=vt.init(this.clippingPlanes,Et),M=Ft.get(D,_.length),M.init(),_.push(M),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&On(jt,nt,-1/0,R.sortObjects)}On(D,nt,0,R.sortObjects),M.finish(),z!==null&&z.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(et,rt),Gt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Gt&&J.addToRenderList(M,D),this.info.autoReset===!0&&this.info.reset(),st===!0&&vt.beginShadows();let dt=S.state.shadowsArray;if(Nt.render(dt,D,nt),st===!0&&vt.endShadows(),(ct&&F.hasRenderPass())===!1){let jt=M.opaque,Ot=M.transmissive;if(S.setupLights(),nt.isArrayCamera){let qt=nt.cameras;if(Ot.length>0)for(let te=0,me=qt.length;te<me;te++){let Me=qt[te];er(jt,Ot,D,Me)}Gt&&J.render(D);for(let te=0,me=qt.length;te<me;te++){let Me=qt[te];Ei(M,D,Me,Me.viewport)}}else Ot.length>0&&er(jt,Ot,D,nt),Gt&&J.render(D),Ei(M,D,nt)}C!==null&&b===0&&(Jt.updateMultisampleRenderTarget(C),Jt.updateRenderTargetMipmap(C)),ct&&F.end(R),D.isScene===!0&&D.onAfterRender(R,D,nt),lt.resetDefaultState(),L=-1,O=null,T.pop(),T.length>0?(S=T[T.length-1],Jt.setTextureUnits(S.state.textureUnits),st===!0&&vt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,z!==null&&z.renderEnd()};function On(D,nt,pt,ct){if(D.visible===!1)return;if(D.layers.test(nt.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(nt);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){let jt=nt.isArrayCamera?at:q;if(!D.frustumCulled||D.intersectsFrustum(jt)){ct&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(bt);let Ot=Pt.update(D),qt=D.material;qt.visible&&M.push(D,Ot,qt,pt,Dt.z,null,nt)}}else if(D.isMesh||D.isLine||D.isPoints){let jt=nt.isArrayCamera?at:q;if(!D.frustumCulled||D.intersectsFrustum(jt)){let Ot=Pt.update(D),qt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Dt.copy(Ot.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(bt)),Array.isArray(qt)){let te=Ot.groups;for(let me=0,Me=te.length;me<Me;me++){let Kt=te[me],Se=qt[Kt.materialIndex];Se&&Se.visible&&M.push(D,Ot,Se,pt,Dt.z,Kt,nt)}}else qt.visible&&M.push(D,Ot,qt,pt,Dt.z,null,nt)}}}let Ht=D.children;for(let jt=0,Ot=Ht.length;jt<Ot;jt++)On(Ht[jt],nt,pt,ct)}function Ei(D,nt,pt,ct){let{opaque:dt,transmissive:Ht,transparent:jt}=D;S.setupLightsView(pt),st===!0&&vt.setGlobalState(R.clippingPlanes,pt),ct&&Rt.viewport(H.copy(ct)),dt.length>0&&ni(dt,nt,pt),Ht.length>0&&ni(Ht,nt,pt),jt.length>0&&ni(jt,nt,pt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function er(D,nt,pt,ct){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ct.id]===void 0){let Kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ct.id]=new Dn(1,1,{generateMipmaps:!0,type:Kt?Kn:Hn,minFilter:Ki,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ht=S.state.transmissionRenderTarget[ct.id],jt=ct.viewport||H;Ht.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Ot=R.getRenderTarget(),qt=R.getActiveCubeFace(),te=R.getActiveMipmapLevel();R.setRenderTarget(Ht),R.getClearColor(B),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),Gt&&J.render(pt);let me=R.toneMapping;R.toneMapping=Ii;let Me=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),S.setupLightsView(ct),st===!0&&vt.setGlobalState(R.clippingPlanes,ct),ni(D,pt,ct),Jt.updateMultisampleRenderTarget(Ht),Jt.updateRenderTargetMipmap(Ht),se.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Se=0,rn=nt.length;Se<rn;Se++){let We=nt[Se],{object:He,geometry:Sn,material:Qt,group:Pn}=We;if(Qt.side===Nn&&He.layers.test(ct.layers)){let Ne=Qt.side;Qt.side=bn,Qt.needsUpdate=!0,Sd(He,pt,ct,Sn,Qt,Pn),Qt.side=Ne,Qt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Jt.updateMultisampleRenderTarget(Ht),Jt.updateRenderTargetMipmap(Ht))}R.setRenderTarget(Ot,qt,te),R.setClearColor(B,Y),Me!==void 0&&(ct.viewport=Me),R.toneMapping=me}function ni(D,nt,pt){let ct=nt.isScene===!0?nt.overrideMaterial:null;for(let dt=0,Ht=D.length;dt<Ht;dt++){let jt=D[dt],{object:Ot,geometry:qt,group:te}=jt,me=jt.material;me.allowOverride===!0&&ct!==null&&(me=ct),Ot.layers.test(pt.layers)&&Sd(Ot,nt,pt,qt,me,te)}}function Sd(D,nt,pt,ct,dt,Ht){z!==null&&dt.isNodeMaterial&&z.setObject(D,dt),D.onBeforeRender(R,nt,pt,ct,dt,Ht),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),dt.onBeforeRender(R,nt,pt,ct,D,Ht),dt.transparent===!0&&dt.side===Nn&&dt.forceSinglePass===!1?(dt.side=bn,dt.needsUpdate=!0,R.renderBufferDirect(pt,nt,ct,dt,D,Ht),dt.side=Pi,dt.needsUpdate=!0,R.renderBufferDirect(pt,nt,ct,dt,D,Ht),dt.side=Nn):R.renderBufferDirect(pt,nt,ct,dt,D,Ht),D.onAfterRender(R,nt,pt,ct,dt,Ht)}function wd(D){let nt=0;for(let pt of D)pt.texture!==null&&nt++;return nt}function ia(D,nt,pt){nt.isScene!==!0&&(nt=$t);let ct=Yt.get(D),dt=S.state.lights,Ht=S.state.shadowsArray,jt=dt.state.version,Ot=St.getParameters(D,dt.state,Ht,nt,pt,S.state.lightProbeGridArray),qt=St.getProgramCacheKey(Ot),te=ct.programs;ct.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?nt.environment:null,ct.fog=nt.fog;let me=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ct.envMap=G.get(D.envMap||ct.environment,me),ct.envMapRotation=ct.environment!==null&&D.envMap===null?nt.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",Wt),te=new Map,ct.programs=te,ct.programVariants=new Map);let Me=te.get(qt);if(Me!==void 0){if(ct.currentProgram===Me&&ct.lightsStateVersion===jt)return Td(D,Ot),Me}else Ot.uniforms=St.getUniforms(D),z!==null&&D.isNodeMaterial&&z.build(D,pt,Ot),D.onBeforeCompile(Ot,R),Me=St.acquireProgram(Ot,qt),te.set(qt,Me),ct.uniforms=Ot.uniforms;let Kt=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Kt.clippingPlanes=vt.uniform),Td(D,Ot),ct.needsLights=D0(D),ct.lightsStateVersion=jt,ct.needsLights&&(Kt.ambientLightColor.value=dt.state.ambient,Kt.lightProbe.value=dt.state.probe,Kt.sunLights.value=dt.state.sun,Kt.sunLightShadows.value=dt.state.sunShadow,Kt.directionalLights.value=dt.state.directional,Kt.directionalLightShadows.value=dt.state.directionalShadow,Kt.spotLights.value=dt.state.spot,Kt.spotLightShadows.value=dt.state.spotShadow,Kt.rectAreaLights.value=dt.state.rectArea,Kt.ltc_1.value=dt.state.rectAreaLTC1,Kt.ltc_2.value=dt.state.rectAreaLTC2,Kt.pointLights.value=dt.state.point,Kt.pointLightShadows.value=dt.state.pointShadow,Kt.hemisphereLights.value=dt.state.hemi,Kt.sunShadowMatrix.value=dt.state.sunShadowMatrix,Kt.sunShadowCascade.value=dt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=dt.state.spotLightMatrix,Kt.spotLightMap.value=dt.state.spotLightMap,Kt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ct.numLightProbeGrids=wd(S.state.lightProbeGridArray),ct.currentProgram=Me,ct.uniformsList=null,Me}function P0(D,nt,pt,ct,dt){let Ht=Yt.get(D),jt=Ht.currentProgram.id+","+ct+","+dt,Ot=Ht.programVariants.get(jt);return Ot===void 0?(Ot=ia(D,nt,pt),Ht.programVariants.set(jt,Ot)):(Ht.currentProgram=Ot,Ht.uniformsList=null,Ht.outputColorSpace=ct,Ht.toneMapping=dt),Ot}function Ed(D){if(D.uniformsList===null){let nt=D.currentProgram.getUniforms();D.uniformsList=Vr.seqWithValue(nt.seq,D.uniforms)}return D.uniformsList}function Td(D,nt){let pt=Yt.get(D);pt.outputColorSpace=nt.outputColorSpace,pt.batching=nt.batching,pt.batchingColor=nt.batchingColor,pt.instancing=nt.instancing,pt.instancingColor=nt.instancingColor,pt.instancingMorph=nt.instancingMorph,pt.skinning=nt.skinning,pt.morphTargets=nt.morphTargets,pt.morphNormals=nt.morphNormals,pt.morphColors=nt.morphColors,pt.morphTargetsCount=nt.morphTargetsCount,pt.numClippingPlanes=nt.numClippingPlanes,pt.numIntersection=nt.numClipIntersection,pt.vertexAlphas=nt.vertexAlphas,pt.vertexTangents=nt.vertexTangents,pt.toneMapping=nt.toneMapping}function I0(D,nt,pt,ct,dt){nt.isScene!==!0&&(nt=$t),Jt.resetTextureUnits();let Ht=nt.fog,jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?nt.environment:null,Ot=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:we.workingColorSpace,qt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,te=G.get(ct.envMap||jt,qt),me=ct.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Me=!!pt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!pt.morphAttributes.position,Se=!!pt.morphAttributes.normal,rn=!!pt.morphAttributes.color,We=Ii;ct.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(We=R.toneMapping);let He=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Sn=He!==void 0?He.length:0,Qt=Yt.get(ct),Pn=S.state.lights;if(st===!0&&(Et===!0||D!==O)){let Je=D===O&&ct.id===L;vt.setState(ct,D,Je)}let Ne=!1,Cs=!1;ct.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Pn.state.version||dt.isBatchedMesh&&Qt.batching===!1||!dt.isBatchedMesh&&Qt.batching===!0||dt.isBatchedMesh&&Qt.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Qt.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Qt.instancing===!1||!dt.isInstancedMesh&&Qt.instancing===!0||dt.isSkinnedMesh&&Qt.skinning===!1||!dt.isSkinnedMesh&&Qt.skinning===!0||dt.isInstancedMesh&&Qt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Qt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Qt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Qt.instancingMorph===!1&&dt.morphTexture!==null||Qt.envMap!==te||ct.fog===!0&&Qt.fog!==Ht||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==vt.numPlanes||Qt.numIntersection!==vt.numIntersection)||Qt.vertexAlphas!==me||Qt.vertexTangents!==Me||Qt.morphTargets!==Kt||Qt.morphNormals!==Se||Qt.morphColors!==rn||Qt.morphTargetsCount!==Sn||Qt.numLightProbeGrids!==wd(S.state.lightProbeGridArray)?Ne=!0:(Qt.outputColorSpace!==Ot||Qt.toneMapping!==We)&&(Cs=!0):(Ne=!0,Qt.__version=ct.version);let wn=Qt.currentProgram;(Ne===!0||Cs===!0)&&(wn=Cs===!0?P0(ct,nt,dt,Ot,We):ia(ct,nt,dt),z&&ct.isNodeMaterial&&z.onUpdateProgram(ct,wn,Qt));let To=!1,cs=!1,Ps=!1,Ae=wn.getUniforms(),_n=Qt.uniforms;if(Rt.useProgram(wn.program)&&(To=!0,cs=!0,Ps=!0),ct.id!==L&&(L=ct.id,cs=!0),To||O!==D){Rt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ae.setValue(Q,"projectionMatrix",D.projectionMatrix),Ae.setValue(Q,"viewMatrix",D.matrixWorldInverse);let fn=Ae.map.cameraPosition;fn!==void 0&&fn.setValue(Q,zt.setFromMatrixPosition(D.matrixWorld)),xe.logarithmicDepthBuffer&&Ae.setValue(Q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ae.setValue(Q,"isOrthographic",D.isOrthographicCamera===!0),O!==D&&(O=D,cs=!0,Ps=!0)}if(Qt.needsLights&&(Pn.state.sunShadowMap.length>0&&Ae.setValue(Q,"sunShadowMap",Pn.state.sunShadowMap,Jt),Pn.state.directionalShadowMap.length>0&&Ae.setValue(Q,"directionalShadowMap",Pn.state.directionalShadowMap,Jt),Pn.state.spotShadowMap.length>0&&Ae.setValue(Q,"spotShadowMap",Pn.state.spotShadowMap,Jt),Pn.state.pointShadowMap.length>0&&Ae.setValue(Q,"pointShadowMap",Pn.state.pointShadowMap,Jt)),dt.isSkinnedMesh){Ae.setOptional(Q,dt,"bindMatrix"),Ae.setOptional(Q,dt,"bindMatrixInverse");let Je=dt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(Q,"boneTexture",Je.boneTexture,Jt))}dt.isBatchedMesh&&(Ae.setOptional(Q,dt,"batchingTexture"),Ae.setValue(Q,"batchingTexture",dt._matricesTexture,Jt),Ae.setOptional(Q,dt,"batchingIdTexture"),Ae.setValue(Q,"batchingIdTexture",dt._indirectTexture,Jt),Ae.setOptional(Q,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ae.setValue(Q,"batchingColorTexture",dt._colorsTexture,Jt));let oi=pt.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&yt.update(dt,pt,wn),(cs||Qt.receiveShadow!==dt.receiveShadow)&&(Qt.receiveShadow=dt.receiveShadow,Ae.setValue(Q,"receiveShadow",dt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&nt.environment!==null&&(_n.envMapIntensity.value=nt.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=$b()),cs){if(Ae.setValue(Q,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&L0(_n,Ps),Ht&&ct.fog===!0&&kt.refreshFogUniforms(_n,Ht),kt.refreshMaterialUniforms(_n,ct,ht,it,S.state.transmissionRenderTarget[D.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Je=y,fn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Je.textures[fn]=Ui.texture,Je.min[fn]=Ui.boundingBox.min,Je.max[fn]=Ui.boundingBox.max,Je.resolution[fn]=Ui.resolution,fn++);for(let Ui in Je)Je[Ui].length=fn;_n.probesSH.value=Je.textures,_n.probesMin.value=Je.min,_n.probesMax.value=Je.max,_n.probesResolution.value=Je.resolution}Vr.upload(Q,Ed(Qt),_n,Jt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Vr.upload(Q,Ed(Qt),_n,Jt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ae.setValue(Q,"center",dt.center),Ae.setValue(Q,"modelViewMatrix",dt.modelViewMatrix),Ae.setValue(Q,"normalMatrix",dt.normalMatrix),Ae.setValue(Q,"modelMatrix",dt.matrixWorld),ct.uniformsGroups!==void 0){let Je=ct.uniformsGroups;for(let fn=0,Ui=Je.length;fn<Ui;fn++){let Rd=Je[fn];ft.update(Rd,wn),ft.bind(Rd,wn)}}return wn}function L0(D,nt){D.ambientLightColor.needsUpdate=nt,D.lightProbe.needsUpdate=nt,D.sunLights.needsUpdate=nt,D.sunLightShadows.needsUpdate=nt,D.directionalLights.needsUpdate=nt,D.directionalLightShadows.needsUpdate=nt,D.pointLights.needsUpdate=nt,D.pointLightShadows.needsUpdate=nt,D.spotLights.needsUpdate=nt,D.spotLightShadows.needsUpdate=nt,D.rectAreaLights.needsUpdate=nt,D.hemisphereLights.needsUpdate=nt}function D0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,nt,pt){let ct=Yt.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Yt.get(D.texture).__webglTexture=nt,Yt.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:pt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,nt){let pt=Yt.get(D);pt.__webglFramebuffer=nt,pt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(D,nt=0,pt=0){C=D,I=nt,b=pt;let ct=null,dt=!1,Ht=!1;if(D){let Ot=Yt.get(D);if(Ot.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Q.FRAMEBUFFER,Ot.__webglFramebuffer),H.copy(D.viewport),U.copy(D.scissor),W=D.scissorTest,Rt.viewport(H),Rt.scissor(U),Rt.setScissorTest(W),L=-1;return}else if(Ot.__webglFramebuffer===void 0)Jt.setupRenderTarget(D);else if(Ot.__hasExternalTextures)Jt.rebindTextures(D,Yt.get(D.texture).__webglTexture,Yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let me=D.depthTexture;if(Ot.__boundDepthTexture!==me){if(me!==null&&Yt.has(me)&&(D.width!==me.image.width||D.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(D)}}let qt=D.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ht=!0);let te=Yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(te[nt])?ct=te[nt][pt]:ct=te[nt],dt=!0):D.samples>0&&Jt.useMultisampledRTT(D)===!1?ct=Yt.get(D).__webglMultisampledFramebuffer:Array.isArray(te)?ct=te[pt]:ct=te,H.copy(D.viewport),U.copy(D.scissor),W=D.scissorTest}else H.copy(Mt).multiplyScalar(ht).floor(),U.copy(gt).multiplyScalar(ht).floor(),W=ut;if(pt!==0&&(ct=k),Rt.bindFramebuffer(Q.FRAMEBUFFER,ct)&&Rt.drawBuffers(D,ct),Rt.viewport(H),Rt.scissor(U),Rt.setScissorTest(W),dt){let Ot=Yt.get(D.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot.__webglTexture,pt)}else if(Ht){let Ot=nt;for(let qt=0;qt<D.textures.length;qt++){let te=Yt.get(D.textures[qt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+qt,te.__webglTexture,pt,Ot)}}else if(D!==null&&pt!==0){let Ot=Yt.get(D.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ot.__webglTexture,pt)}L=-1};function Ad(D){let nt=Yt.get(D);return(nt.__readFormat!==D.format||nt.__readType!==D.type)&&(nt.__readFormat=D.format,nt.__readType=D.type,nt.__formatReadable=xe.textureFormatReadable(D.format),nt.__typeReadable=xe.textureTypeReadable(D.type)),nt}this.readRenderTargetPixels=function(D,nt,pt,ct,dt,Ht,jt,Ot=0){if(!(D&&D.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt],Array.isArray(qt)&&(qt=qt[0])),qt){Rt.bindFramebuffer(Q.FRAMEBUFFER,qt);try{let te=D.textures[Ot],me=te.format,Me=te.type;D.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ot);let Kt=Ad(te);if(Kt.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=D.width-ct&&pt>=0&&pt<=D.height-dt&&Q.readPixels(nt,pt,ct,dt,tt.convert(me),tt.convert(Me),Ht)}finally{let te=C!==null?Yt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(Q.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(D,nt,pt,ct,dt,Ht,jt,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt],Array.isArray(qt)&&(qt=qt[0])),qt)if(nt>=0&&nt<=D.width-ct&&pt>=0&&pt<=D.height-dt){Rt.bindFramebuffer(Q.FRAMEBUFFER,qt);let te=D.textures[Ot],me=te.format,Me=te.type;D.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ot);let Kt=Ad(te);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Se),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ht.byteLength,Q.STREAM_READ),Q.readPixels(nt,pt,ct,dt,tt.convert(me),tt.convert(Me),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let rn=C!==null?Yt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(Q.FRAMEBUFFER,rn);let We=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await jf(Q,We,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Se),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ht),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Se),Q.deleteSync(We),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,nt=null,pt=0){let ct=Math.pow(2,-pt),dt=Math.floor(D.image.width*ct),Ht=Math.floor(D.image.height*ct),jt=nt!==null?nt.x:0,Ot=nt!==null?nt.y:0;Jt.setTexture2D(D,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,pt,0,0,jt,Ot,dt,Ht),Rt.unbindTexture()},this.copyTextureToTexture=function(D,nt,pt=null,ct=null,dt=0,Ht=0){let jt,Ot,qt,te,me,Me,Kt,Se,rn,We=D.isCompressedTexture?D.mipmaps[Ht]:D.image;if(pt!==null)jt=pt.max.x-pt.min.x,Ot=pt.max.y-pt.min.y,qt=pt.isBox3?pt.max.z-pt.min.z:1,te=pt.min.x,me=pt.min.y,Me=pt.isBox3?pt.min.z:0;else{let Ae=Math.pow(2,-dt);jt=Math.floor(We.width*Ae),Ot=Math.floor(We.height*Ae),D.isDataArrayTexture?qt=We.depth:D.isData3DTexture?qt=Math.floor(We.depth*Ae):qt=1,te=0,me=0,Me=0}ct!==null?(Kt=ct.x,Se=ct.y,rn=ct.z):(Kt=0,Se=0,rn=0);let He=tt.convert(nt.format),Sn=tt.convert(nt.type),Qt;nt.isData3DTexture?(Jt.setTexture3D(nt,0),Qt=Q.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(Jt.setTexture2DArray(nt,0),Qt=Q.TEXTURE_2D_ARRAY):(Jt.setTexture2D(nt,0),Qt=Q.TEXTURE_2D),Rt.activeTexture(Q.TEXTURE0),Rt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,nt.flipY),Rt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),Rt.pixelStorei(Q.UNPACK_ALIGNMENT,nt.unpackAlignment);let Pn=Rt.getParameter(Q.UNPACK_ROW_LENGTH),Ne=Rt.getParameter(Q.UNPACK_IMAGE_HEIGHT),Cs=Rt.getParameter(Q.UNPACK_SKIP_PIXELS),wn=Rt.getParameter(Q.UNPACK_SKIP_ROWS),To=Rt.getParameter(Q.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Q.UNPACK_ROW_LENGTH,We.width),Rt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,We.height),Rt.pixelStorei(Q.UNPACK_SKIP_PIXELS,te),Rt.pixelStorei(Q.UNPACK_SKIP_ROWS,me),Rt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Me);let cs=D.isDataArrayTexture||D.isData3DTexture,Ps=nt.isDataArrayTexture||nt.isData3DTexture;if(D.isDepthTexture){let Ae=Yt.get(D),_n=Yt.get(nt),oi=Yt.get(Ae.__renderTarget),Je=Yt.get(_n.__renderTarget);Rt.bindFramebuffer(Q.READ_FRAMEBUFFER,oi.__webglFramebuffer),Rt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let fn=0;fn<qt;fn++)cs&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.get(D).__webglTexture,dt,Me+fn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.get(nt).__webglTexture,Ht,rn+fn)),Q.blitFramebuffer(te,me,te+jt,me+Ot,Kt,Se,Kt+jt,Se+Ot,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Rt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(dt!==0||D.isRenderTargetTexture||Yt.has(D)){let Ae=Yt.get(D),_n=Yt.get(nt);Rt.bindFramebuffer(Q.READ_FRAMEBUFFER,w),Rt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,P);for(let oi=0;oi<qt;oi++)cs?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ae.__webglTexture,dt,Me+oi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ae.__webglTexture,dt),Ps?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,_n.__webglTexture,Ht,rn+oi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,_n.__webglTexture,Ht),dt!==0?Q.blitFramebuffer(te,me,te+jt,me+Ot,Kt,Se,Kt+jt,Se+Ot,Q.COLOR_BUFFER_BIT,Q.NEAREST):Ps?Q.copyTexSubImage3D(Qt,Ht,Kt,Se,rn+oi,te,me,jt,Ot):Q.copyTexSubImage2D(Qt,Ht,Kt,Se,te,me,jt,Ot);Rt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Ps?D.isDataTexture||D.isData3DTexture?Q.texSubImage3D(Qt,Ht,Kt,Se,rn,jt,Ot,qt,He,Sn,We.data):nt.isCompressedArrayTexture?Q.compressedTexSubImage3D(Qt,Ht,Kt,Se,rn,jt,Ot,qt,He,We.data):Q.texSubImage3D(Qt,Ht,Kt,Se,rn,jt,Ot,qt,He,Sn,We):D.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ht,Kt,Se,jt,Ot,He,Sn,We.data):D.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ht,Kt,Se,We.width,We.height,He,We.data):Q.texSubImage2D(Q.TEXTURE_2D,Ht,Kt,Se,jt,Ot,He,Sn,We);Rt.pixelStorei(Q.UNPACK_ROW_LENGTH,Pn),Rt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ne),Rt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Cs),Rt.pixelStorei(Q.UNPACK_SKIP_ROWS,wn),Rt.pixelStorei(Q.UNPACK_SKIP_IMAGES,To),Ht===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&Q.generateMipmap(Qt),Rt.unbindTexture()},this.initRenderTarget=function(D){Yt.get(D).__webglFramebuffer===void 0&&Jt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Jt.setTextureCube(D,0):D.isData3DTexture?Jt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Jt.setTexture2DArray(D,0):Jt.setTexture2D(D,0),Rt.unbindTexture()},this.resetState=function(){I=0,b=0,C=null,Rt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var $e={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},vls48:{en:"Vertical launcher, 48 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 48\uC140",w:135,kw:95,crew:3,len:14,h:-1.5,kind:"vls",cells:48},vls80:{en:"Vertical launcher, 80 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 80\uC140",w:225,kw:150,crew:5,len:22,h:-1.5,kind:"vls",cells:80},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},spy:{en:"4 radar faces on the deckhouse + tripod mast",ko:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354 + \uC0BC\uAC01 \uB9C8\uC2A4\uD2B8",w:60,kw:900,crew:12,len:0,h:1.5,kind:"spy"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},_i=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls48","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa","spy"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","vls64","vls80","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],qr={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62},steam:{en:"Steam turbines (oil-fired)",ko:"\uC99D\uAE30 \uD130\uBE48 (\uC911\uC720)",tPerMW:22,sfc:330,eta:.62},nuclear:{en:"Nuclear steam turbines",ko:"\uC6D0\uC790\uB825 \uC99D\uAE30 \uD130\uBE48",tPerMW:55,sfc:0,eta:.62}},Bp={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},Gu={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},Ys={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var Mn=[.1,.22,.36,.5,.64,.78,.9],Fc=Mn.length,ri=(n,t,e)=>Math.max(t,Math.min(e,n)),qb=.42,Xb=.96,ai={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function Yr(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(Fc).fill(0),e.wl=new Array(Fc).fill(0),e.lock=!0,e}function Hp(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,a]=t[s-1],[o,l]=t[s];e=a+(l-a)*ri((n-r)/(o-r),0,1);break}let i=ri(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var Yb=1;function Zb(n,t,e,i,s,r,a){let o=i*s*n*t*e,l=n*(1-i+.06*i*a/(4*i-1)),c=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*a),.6367)*Math.pow(l/t,.34574)*Math.pow(100*o/(n*n*n),.16302));return ri(1+89*c,4,30)}var jb=n=>ri((n-.62)*2.2,0,.26),oo=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),Jb=.14;function lo(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<Fc;i++)if(n[i]){let s=(t-Mn[i])/Jb;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var kc=.03,Kb=n=>n<=1-kc?n:n>=1+kc?1:n-(n-(1-kc))**2/(4*kc),Qb=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),Xr=.5,Uc=.8,Gp=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Op=(n,t)=>1-Math.pow(1-n,t/(1-t)),zp=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},t1=n=>n>=.5?1-(n-.5)*6:1/n-1;function Vu(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=Uc)return Op(n,t);if(t<=Xr)return zp(n,t);let e=Gp((t-Xr)/(Uc-Xr));return e*Op(n,t)+(1-e)*zp(n,t)}function e1(n){if(n>=Uc)return 0;let t=t1(n);return n<=Xr?t:(1-Gp((n-Xr)/(Uc-Xr)))*t}function n1(n){let t=n.F,e=n.L,i=n.D,s=ri(n.Td,.05*i,.95*i),r=t.sheer,a=t.rake,o=i*(1+r),l=Math.max(.6*e,e-a*(o-s)),c=l,u=t.Cm,h=jb(t.Cp),d=.5-h/2,f=.5+h/2,p=Math.min(.5,h+.1),x=.5-p/2,g=.5+p/2,m=t.wT,v=t.tT,E=ri(v*m,0,.9),y=t.sac||[],M=t.wl||[],S=1-a*s/c,_=Math.min(1-t.fore,S-.02),T=_-2*S+1,F=2*(S-_),R=et=>{if(et<=_)return 1;if(et>=1)return 0;let rt;return Math.abs(T)<1e-9?rt=(et-_)/F:rt=(-F+Math.sqrt(Math.max(0,F*F-4*T*(_-et))))/(2*T),1-rt*rt},N=null,z=null,k=(et,rt,Mt)=>et>=d&&et<=f?1:et>f?oo((et-f)/(1-f),rt):E+(1-E)*oo((d-et)/d,Mt),w=t.iE>0?t.iE:Zb(c,n.b,s,t.Cp,u,t.cwp>0?t.cwp:.74,t.lcb),P=ri(Math.tan(w*Math.PI/180)*(1-g)*c/(n.b/2*(Math.PI/2)),0,1),I=(et,rt,Mt)=>{if(et>=x&&et<=g)return 1;if(et>g){let gt=(et-g)/(1-g);return(1-P)*oo(gt,Math.max(.5,rt))+P*oo(gt,.5)}return m+(1-m)*oo((x-et)/x,Mt)};function b(et,rt){let Mt=Math.max(0,I(et,rt.qf,rt.qa)*(z?1+z(et):1)/(rt.nW||1)),gt=Math.max(0,k(et,rt.pf,rt.pa)*(N?1+N(et):1)/(rt.nA||1));if(Mt<1e-5||gt<1e-6)return{a:0,w:Mt,t:et>.5?R(et):0,sg:.5};let ut;if(et<=.5?ut=Kb(gt/Mt):ut=R(et),ut<1e-5)return{a:0,w:Mt,t:ut,sg:.5};let q=Qb(gt*u/(Mt*ut),qb,Xb);return{a:q*Mt*ut/u,w:Mt,t:ut,sg:q}}let C=160;function L(et){let rt=0,Mt=0,gt=0;for(let ut=0;ut<=C;ut++){let q=ut/C,at=ut===0||ut===C?1:ut%2?4:2,st=b(q,et);rt+=at*st.a,Mt+=at*st.a*q,gt+=at*st.w}return rt/=3*C,Mt/=3*C,gt/=3*C,{Cp:rt,lcb:(Mt/Math.max(1e-9,rt)-.5)*100,Cwp:gt}}let O={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},H=et=>{if(et.nA=1,et.nW=1,!N&&!z)return et;let rt=0,Mt=0;for(let gt=0;gt<=120;gt++){let ut=gt/120;N&&(rt=Math.max(rt,k(ut,et.pf,et.pa)*(1+N(ut)))),z&&(Mt=Math.max(Mt,I(ut,et.qf,et.qa)*(1+z(ut))))}return et.nA=Math.max(1,rt),et.nW=Math.max(1,Mt),et},U=et=>{let rt={pf:et?et.pf:1,pa:et?et.pa:1,k:et?et.k:.6};rt.qf=rt.k*rt.pf,rt.qa=rt.k*rt.pa;let Mt=(ut,q,at)=>{let st=H({pf:ut,pa:q,k:at,qf:at*ut,qa:at*q});return Object.assign(st,L(st))},gt=()=>{if(O.Cwp==null){rt.k=Yb;return}let ut=Math.log(.05),q=Math.log(4);for(let at=0;at<28;at++){let st=(ut+q)/2;Mt(rt.pf,rt.pa,Math.exp(st)).Cwp>O.Cwp?ut=st:q=st}rt.k=Math.exp((ut+q)/2)};for(let ut=0;ut<5;ut++){gt();let q=[Math.log(rt.pf),Math.log(rt.pa)];for(let at=0;at<12;at++){let st=Mt(Math.exp(q[0]),Math.exp(q[1]),rt.k),Et=[st.Cp-O.Cp,(st.lcb-O.lcb)/100];if(Math.abs(Et[0])<2e-5&&Math.abs(Et[1])<2e-5)break;let bt=.001,zt=Mt(Math.exp(q[0]+bt),Math.exp(q[1]),rt.k),Dt=Mt(Math.exp(q[0]),Math.exp(q[1]+bt),rt.k),$t=[[(zt.Cp-st.Cp)/bt,(Dt.Cp-st.Cp)/bt],[(zt.lcb-st.lcb)/100/bt,(Dt.lcb-st.lcb)/100/bt]],Gt=$t[0][0]*$t[1][1]-$t[0][1]*$t[1][0];if(Math.abs(Gt)<1e-12)break;let ne=($t[1][1]*Et[0]-$t[0][1]*Et[1])/Gt,Q=(-$t[1][0]*Et[0]+$t[0][0]*Et[1])/Gt,Te=Math.max(Math.abs(ne),Math.abs(Q));Te>.6&&(ne*=.6/Te,Q*=.6/Te),q=[ri(q[0]-ne,Math.log(.25),Math.log(6)),ri(q[1]-Q,Math.log(.25),Math.log(6))]}rt.pf=Math.exp(q[0]),rt.pa=Math.exp(q[1])}return gt(),rt.qf=rt.k*rt.pf,rt.qa=rt.k*rt.pa,H(rt)},W=U(),B=y.some(et=>et),Y=M.some(et=>et),Z=null,it=null;if(B||Y)if(t.lock===!1)N=B?lo(y):null,z=Y?lo(M):null,W=H(W);else{let et=(ut,q)=>{let at=ut.some(st=>st)?lo(ut):null;return st=>{let Et=Math.sin(2*Math.PI*st);return(at?at(st):0)+q[0]*Et*Et+(q[1]||0)*Et*Math.abs(Et)}},rt=(ut,q,at)=>{let st=new Array(ut).fill(0);for(let Et=0;Et<10;Et++){q(st);let bt=at();if(bt.every(Gt=>Math.abs(Gt)<1e-6))break;let zt=bt.map(()=>new Array(ut).fill(0)),Dt=.01;for(let Gt=0;Gt<ut;Gt++){let ne=st.slice();ne[Gt]+=Dt,q(ne),at().forEach((Q,Te)=>{zt[Te][Gt]=(Q-bt[Te])/Dt})}let $t;if(ut===1)$t=[bt[0]/(zt[0][0]||1e-12)];else{let Gt=zt[0][0]*zt[1][1]-zt[0][1]*zt[1][0]||1e-12;$t=[(zt[1][1]*bt[0]-zt[0][1]*bt[1])/Gt,(-zt[1][0]*bt[0]+zt[0][0]*bt[1])/Gt]}for(let Gt=0;Gt<ut;Gt++)st[Gt]=ri(st[Gt]-$t[Gt],-.8,.8)}return q(st),st},Mt=B?y:new Array(Fc).fill(0);Y&&(O.Cwp!=null?it=rt(1,ut=>{z=et(M,ut),W=H(W)},()=>[L(W).Cwp-O.Cwp]):(z=lo(M),W=H(W))),N=B?lo(y):null,Z=rt(2,ut=>{N=et(Mt,ut),W=H(W)},()=>{let ut=L(W);return[ut.Cp-O.Cp,(ut.lcb-O.lcb)/100]});let gt=L(W);(Math.abs(gt.Cp-O.Cp)>2e-5||Math.abs(gt.lcb-O.lcb)>.002||O.Cwp!=null&&Math.abs(gt.Cwp-O.Cwp)>2e-5)&&(W=U(W))}let ht=L(W);return{iE:w,beta:P,L:e,D:i,Td:s,xs:l,Lwl:c,Cm:u,rake:a,sheer:r,Dbow:o,uff:_,uc:S,aT:E,wT:m,tT:v,S:W,got:ht,tgt:O,compA:Z,compW:it,station:et=>b(et,W),tF:R,flare:t.flare}}function Bc(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=n1({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,a=e.Td,o=e.xs,l=e.rake,c=ri(1-1.2*e.flare,.25,1),u=321,h=i/(u-1),d=new Float64Array(u),f=new Float64Array(u),p=new Float64Array(u),x=new Float64Array(u),g=new Float64Array(u),m=N=>e.station(N).w,v=(N,z,k)=>(N+z+Math.sqrt((N-z)*(N-z)+k*k))/2;for(let N=0;N<u;N++){let z=N*h;if(z<=o){let I=e.station(z/o);f[N]=r*I.w,d[N]=a*(1-I.t),p[N]=I.sg}else f[N]=0,d[N]=l>1e-6?a+(z-o)/l:1e9,p[N]=.5;let k=z/i,w=r*Math.pow(Math.max(0,m(Math.min(1,k*1))),c),P=.02*r*Math.min(1,5*(1-Math.max(w,f[N])/r))+1e-9;x[N]=Math.min(r,v(w,f[N],P)),g[N]=s*(1+e.sheer*Math.pow(Math.max(0,(k-.5)/.5),2))}let E=(N,z)=>{let k=ri(z/h,0,u-1),w=Math.min(u-2,Math.floor(k)),P=k-w;return N[w]+(N[w+1]-N[w])*P},y=N=>s*(1+e.sheer*Math.pow(Math.max(0,(N-.5)/.5),2)),M=N=>{if(N>=a)return Math.min(i,o+l*(N-a));let z=Math.sqrt(Math.max(0,N/a));return o*((1-z)*(1-z)*e.uff+2*z*(1-z)*e.uc+z*z)};function S(N,z){if(N<0||N>i)return 0;let k=E(d,N);if(z<k)return 0;let w=E(g,N);if(z>w+1e-9||N>o&&N>M(z)+1e-9)return 0;let P=E(f,N);if(z<=a){if(P<=0)return 0;let Z=a-k;return Z<=1e-9?P:P*Vu((z-k)/Z,E(p,N))}let I=Math.max(a,k),b=E(x,N),C=w-I;if(C<=1e-9)return P;let L=a-k,O=z-I,H=P>0&&L>1e-9?P*e1(E(p,N))/L:0,U=1.2*Math.max(0,b-P)/C,W=.15*U+1e-6;H=(H+U-Math.sqrt((H-U)*(H-U)+W*W))/2;let B=O/C,Y=1-B;return P+(b-P)*B*B+H*C*B*Y*Y*Y*Y}let _=N=>Math.min(E(d,N*i),y(N)),T=Math.atan(r*m(.98)/(.02*o))*180/Math.PI,F={iEset:e.iE,beta:e.beta,Td:a,Lwl:o,xs:o,target:e.tgt,got:e.got,Cm:e.Cm,iE:T,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:S,deckH:y,keel:_,stemX:M,lwlAt:N=>{let z=0;if(N<E(d,0)){let k=0,w=o*.5;for(let P=0;P<30;P++){let I=(k+w)/2;E(d,I)>N?k=I:w=I}z=w}return[z,M(N)]},form:F,curves:{station:e.station,xs:o}})}var Zs=[0,.15,.3,.45,.6,.75,.9],i1=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function s1(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/i[r],o=s[r+1]/i[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);s[r]=c*a*i[r],s[r+1]=c*o*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],l=(r-n[a])/o,c=l*l,u=c*l;return(2*u-3*c+1)*t[a]+(u-2*c+l)*o*s[a]+(-2*u+3*c)*t[a+1]+(u-c)*o*s[a+1]}}function r1(n){return Zs.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function es(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=h=>e*(1+t.sheer*Math.pow(Math.max(0,(h-.5)/.5),2)),a=h=>h<.14?e*.4*t.cut*Math.pow(1-h/.14,1.6):0,o=r(1),l=Array.isArray(t.plan)&&t.plan.length===Zs.length?s1([...Zs,1],[...t.plan.map(h=>Math.min(1,Math.max(0,h))),0]):null,c=h=>i-t.rake*o*Math.max(0,1-h/o);function u(h,d){if(h<0||h>i)return 0;let f=h/i,p=a(f),x=r(f);if(d<p||d>x+1e-9)return 0;let g=c(d);if(h>g)return 0;let m=h/g,v=a(0),E=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-v)/(.35*e)))),y;l?y=Math.max(0,l(m)-(t.tw-E)*Math.max(0,1-m/.4)):m<.4?y=E+(1-E)*Math.sin(Math.PI/2*(m/.4)):m<.56?y=1:y=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let M=Math.min(1,Math.max(0,(d-p)/(x-p))),S=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),_=1-Math.pow(1-M,S),T=Math.max(0,(f-.45)/.55);return _*=1+t.flare*T*Math.max(0,M-.45),Math.max(0,s*y*_)}return Object.assign(t,{hb:u,deckH:r,keel:a,stemX:c})}function Vp(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:r1(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function Es(n,t,e,i,s,r){if(r&&r.F){let c=u=>Bc({L:t,D:i,Td:r.Td,F:r.F,...u});if(n==="cat"){let u=e*.3,h=e/2-u/2;return[c({b:u,y0:-h}),c({b:u,y0:h})]}if(n==="tri"){let u=Es(n,t,e,i);return u[0]=c({b:Math.min(e*.4,t/8)}),u}return[c({b:e})]}let o=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},l=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...i1.filter(c=>isFinite(s[c])).map(c=>({[c]:+s[c]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let c=e*.3,u=e/2-c/2;return[-1,1].map(h=>es({...o,L:t,b:c,D:i,y0:h*u,qMid:3,qAft:2,tw:.75,...l}))}if(n==="tri"){let c=Es(n,t,e,i);return c[0]=es({...o,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...l}),c}return[es({...o,L:t,b:e,D:i,...l})]}if(n==="cat"){let c=e*.3,u=e/2-c/2;return[es({...o,L:t,b:c,D:i,y0:-u,qMid:3,qAft:2,tw:.75}),es({...o,L:t,b:c,D:i,y0:u,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let c=Math.min(e*.4,t/8),u=t*.38,h=Math.max(1,e*.07),d=e/2-h/2,f=i*.62,p=i-f;return[es({...o,L:t,b:c,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),es({L:u,b:h,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),es({L:u,b:h,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[es({...o,L:t,b:e,D:i})]}function Wu(n,t,e=70,i=36){let s=0,r=0,a=0,o=0,l=0,c=0,u=0,h=0,d=0,f=1e9,p=-1e9;for(let v of n){let E=e,y=i,M=v.L/E,S=t-v.z0;if(S<=0)continue;let _=0,T=0,F=0,R=0,N=1e9,z=-1e9,k=0;for(let w=0;w<E;w++){let P=(w+.5)*M,I=S/y,b=0,C=0,L=0,O=null,H=0;for(let W=0;W<=y;W++){let B=Math.min(S,W*I),Y=v.hb(P,B);if(W<y){let Z=(W+.5)*I,it=v.hb(P,Z);b+=2*it*I,C+=2*it*I*Z}O!==null&&(Y>0||O>0)&&(L+=2*Math.hypot(Y-O,B-H)),O===null&&Y>0&&(L+=2*Y),O=Y,H=B}s+=b*M,r+=(C+b*v.z0)*M,a+=b*M*(v.x0+P),u+=L*M;let U=v.hb(P,Math.min(S,v.deckH(P/v.L))*.999);U>0&&(N=Math.min(N,P),z=Math.max(z,P),k=Math.max(k,2*U)),_+=2*U*M,T+=2*U*M*(v.x0+P),F+=(2/3*Math.pow(U,3)+2*U*v.y0*v.y0)*M,R+=2*U*M*Math.pow(v.x0+P,2)}if(o+=_,l+=F,c+=R,a+=0,v.lwlAt){let[w,P]=v.lwlAt(S);h=Math.max(h,P-w),f=Math.min(f,v.x0+w),p=Math.max(p,v.x0+P)}else z>N&&(h=Math.max(h,z-N+M),f=Math.min(f,v.x0+N),p=Math.max(p,v.x0+z));d+=k,a+=0,v._mxw=T}if(s<=0)return{V:0,disp:0};let x=r/s,g=l/s,m=a/s;return{V:s,disp:s*1.025,KB:x,BM:g,LCB:m,Awp:o,S:u*1.02,Lwl:h,Bwl:d,T:t,xa:f}}function a1(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function $u(n,t,e,i){let s=new Xt,r=new re(e.hull),a=new re("#1d2024"),o=new re("#7a2b23"),l={hull:r,boot:a,anti:o,bt:ye.clamp(.25+n[0].L*.004,.35,.95)};for(let c of n){let d=[],f=[],p=[],x=P=>{let I=P/g,b=I*c.L,C=c.keel(I),L=c.deckH(I),O=[];for(let U=0;U<=30;U++){let W=C+(L-C)*(U/30);O.push({z:W,c:a1(c.z0+W,t,l),o:1})}let H=U=>Math.min(L,Math.max(C,U-c.z0));return O.push({z:H(t-.02),c:l.anti,o:0},{z:H(t-.02),c:l.boot,o:2},{z:H(t+l.bt),c:l.boot,o:0},{z:H(t+l.bt),c:l.hull,o:2}),O.sort((U,W)=>U.z-W.z||U.o-W.o),O.map(({z:U,c:W})=>[b,c.hb(b,Math.min(L,U)),U,W])},g=96,m=[];for(let P=0;P<=96;P++)m.push(x(P));let v=35*2;m.forEach(P=>{for(let I of[1,-1])for(let[b,C,L,O]of P)d.push(c.x0+b,c.z0+L,c.y0+I*C),f.push(O.r,O.g,O.b)});for(let P=0;P<96;P++)for(let I=0;I<2;I++)for(let b=0;b<34;b++){let C=P*v+I*35+b,L=C+v,O=C+1,H=L+1;I===0?p.push(C,L,O,L,H,O):p.push(C,O,L,L,O,H)}let E=new ke;E.setAttribute("position",new de(d,3)),E.setAttribute("color",new de(f,3)),E.setIndex(p),E.computeVertexNormals();let y=new Re(E,i.hull);y.castShadow=!0,y.receiveShadow=!0,s.add(y);let M=m[0],S=[],_=[],T=[];M.forEach(([P,I,b,C])=>{for(let L of[1,-1])S.push(c.x0,c.z0+b,c.y0+L*I),_.push(C.r,C.g,C.b)});for(let P=0;P<34;P++){let I=P*2,b=I+1,C=I+2,L=I+3;T.push(I,C,b,b,C,L)}let F=new ke;F.setAttribute("position",new de(S,3)),F.setAttribute("color",new de(_,3)),F.setIndex(T),F.computeVertexNormals();let R=new Re(F,i.hull);R.castShadow=!0,s.add(R);let N=[],z=[];m.forEach(P=>{let[I,b,C]=P[34];N.push(c.x0+I,c.z0+C,c.y0+b,c.x0+I,c.z0+C,c.y0-b)});for(let P=0;P<96;P++){let I=P*2;z.push(I,I+2,I+1,I+1,I+2,I+3)}let k=new ke;k.setAttribute("position",new de(N,3)),k.setIndex(z),k.computeVertexNormals();let w=new Re(k,i.deck);w.receiveShadow=!0,w.castShadow=!0,s.add(w)}return s}function qu(n,t,e=44,i=70,s=36){let r=[];for(let a=1;a<=e;a++)r.push(Wu(n,t*a/e,i,s));return r}function Xu(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),a={};for(let o in s)a[o]=typeof s[o]=="number"?i[o]+(s[o]-i[o])*r:s[o];return a}}return{...n[n.length-1],sunk:!0}}var Oc=1025,o1=119e-8,Yu=9.81,l1=n=>.075/Math.pow(Math.log10(n)-2,2);function Wp(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,a=s/i;for(let o=0;o<i;o++)r+=2*n.hb(t,(o+.5)*a)*a;return r}function co(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return co([n[0]],Wu([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,Wp(e,e.L*x/40,t.T));let r=Wp(e,.001,t.T),a=t.V/i,o=t.Lwl,l=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,c=s/Math.max(1e-6,l*t.T),u=a/Math.max(1e-6,s*o),h=a/Math.max(1e-6,o*l*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,o*l)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-o)*.02),p=(t.LCB-(f+o/2))/o*100;return{L:o,B:l,T:t.T,vol:a,Am:s,AT:r,Cm:c,Cp:u,Cb:h,Cwp:d,lcb:p,S:t.S/i}}function $p(n,t){let{L:e,B:i,T:s,vol:r,Cm:a,Cwp:o,lcb:l,S:c}=t,u=Math.min(.85,Math.max(.5,t.Cp)),h=n/Math.sqrt(Yu*e),d=r/(e*i*s),f=e*(1-u+.06*u*l/(4*u-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-u,-.604247),x=.5*Oc*n*n*c*l1(n*e/o1),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-o,.30484)*Math.pow(Math.max(.01,1-u-.0225*l),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,v=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,E=2223105*Math.pow(v,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),y=t.AT||0,M=1,S=1-.8*y/(i*s*a),_=u<.8?8.07981*u-13.8673*u*u+6.984388*u*u*u:1.73014-.7067*u,T=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-_,F=e*e*e/r,R=F<512?-1.69385:F>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,N=e/i<12?1.446*u-.03*e/i:1.446*u-.36,z=B=>R*.4*Math.exp(-.034*Math.pow(B,-3.29)),k=6919.3*Math.pow(a,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),w=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),P=r*Oc*Yu,I=B=>E*M*S*P*Math.exp(T*Math.pow(B,-.9)+z(B)*Math.cos(N/(B*B))),b=B=>k*M*S*P*Math.exp(w*Math.pow(B,-.9)+z(B)*Math.cos(N/(B*B))),C;h<.4?C=I(h):h>.55?C=b(h):C=I(.4)+(10*h-4)*(b(.55)-I(.4))/1.5;let L=0;if(y>0){let B=n/Math.sqrt(2*Yu*y/(i+i*o));L=.5*Oc*n*n*y*(B<5?.2*(1-.2*B):0)}let O=Math.min(s/e,.04),H=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*M*(.04-O),U=.5*Oc*n*n*c*H,W=.04*x;return{Fn:h,k1:p,iE:g,RF:x,RW:C,RTR:L,RA:U,R:x*p+C+L+U+W}}var c1=1025,h1=119e-8,u1=9.81;function d1(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(u1*s),a=i*s/h1,o=.075/Math.pow(Math.log10(a)-2,2),l=e==="cat"?.25:e==="tri"?.2:.15,c=e==="cat"?2:1,u=e==="tri"?n.V*.85:n.V/c,h=Math.cbrt(u)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(h/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,g=o*(1+l)+4e-4+d+x,m=.5*c1*n.S*i*i*g;return{Fn:r,Cf:o,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function zc(n,t,e,i){let s=d1(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,a=$p(r,co(n,t)),o=a.R*r/1e3,l=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:o*(1-l)+s.PE*l,R:a.R*(1-l)+s.R*l,method:l===0?"holtrop":l===1?"emp":"blend"})}function f1(n){if(n.hv!==2)return null;let t=Yr(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function vi(n){let t=f1(n);if(!t)return qp(n,Es(n.hull,n.L,n.B,n.D,n.lines));let e=(a,o)=>qp(o?Object.assign({},n,{_fast:!0}):n,Es(n.hull,n.L,n.B,n.D,null,{F:t,Td:a})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let a=e(i,!0);return a.Td=i,a.form=a.parts[0].form,a.F=t,a}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let a=0;a<5&&Math.abs(s.h.T-i)>.001*i;a++){let o=s.h.T-i,l=s.h.T;r&&Math.abs(o-r.g)>1e-9&&(l=i-o*(i-r.Td)/(o-r.g)),r={Td:i,g:o},i=Math.min(n.D*.95,Math.max(n.D*.05,l)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function qp(n,t){let e=qr[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",a=(r?.075:.05)*(n.kStruct||1),o=.4+.6*Math.min(1,n.L/80),l=[];for(let F in n.eq){let R=n.eq[F];(Array.isArray(R)?R:[R]).forEach(N=>{N&&N!=="none"&&$e[N]&&l.push({slot:F,id:N,...$e[N]})})}let c=n.extra||[],u=c.filter(F=>!F.dw),h=c.filter(F=>F.dw),d=l.reduce((F,R)=>F+R.w,0),f=u.reduce((F,R)=>F+R.w,0),p=l.reduce((F,R)=>F+R.kw,0)+c.reduce((F,R)=>F+(R.kw||0),0),x=l.reduce((F,R)=>F+R.crew,0)+c.reduce((F,R)=>F+(R.crew||0),0),g=h.reduce((F,R)=>F+R.w,0),m=n._fast?qu(t,n.D*1.25,18,28,14):qu(t,n.D*1.25),v=Math.max(5,.42*s*1.025*.5),E=null,y=null;for(let F=0;F<9;F++){E=Xu(m,v);let R=zc(t,E,n.vmax,n.hull),N=zc(t,E,n.vcr,n.hull),z=R.PE/e.eta*1.15,k=N.PE/e.eta*1.15,w=n.crewless?0:Math.round(6+.018*v),P=n.crewless?0:w+x,I=40+.22*v+P*2.5,b=(I+p)*1.2,C=Math.max(20,Math.ceil(b/2/10)*10),L=n.L<30?2:3,O=n.range/n.vcr,H=(k+.6*(I+p*.5))*e.sfc*O/1e6*1.1,U={struct:a*s,outfit:(r?.042:.032)*s*(n.kStruct||1),mach:e.tPerMW*o*z/1e3+1,elec:.045*C*L+1,equip:d,special:f,accom:P*1.3};U.margin=.08*(U.struct+U.outfit+U.mach+U.elec+U.equip+U.special+U.accom);let W=U.struct+U.outfit+U.mach+U.elec+U.equip+U.special+U.accom+U.margin,B={fuel:H,crew:P*.3+P*.03*Math.min(45,O/24),water:P*.15*10,misc:.01*W+g},Y=B.fuel+B.crew+B.water+B.misc,Z=W+Y;if(y={W:U,dwt:B,light:W,dw:Y,disp:Z,Pinst:z,Pcr:k,rMax:R,rCr:N,crew:P,hotel:I,elecPeak:b,genEach:C,nGen:L,fuel:H,hours:O},Math.abs(Z-v)<.2){v=Z;break}v=.5*v+.5*Z}E=Xu(m,y.disp),y.h=E,y.parts=t,y.eq=l,y.extra=c;let M=n.D,S=n.L<50?2.6:n.L<100?5.4:8,_=[[y.W.struct,.6*M+.08*S],[y.W.outfit,.62*M],[y.W.mach,.33*M],[y.W.elec,.45*M],[y.W.accom,.8*M],[y.W.margin,.62*M],[y.dwt.fuel,.22*M],[y.dwt.crew+y.dwt.water+y.dwt.misc,.5*M]];c.forEach(F=>_.push([F.w,F.z])),l.forEach(F=>{let R=M+F.h;F.slot==="M"&&(R=M+S+Math.min(18,.07*n.L)*.8+F.h),(F.slot==="BR"||F.slot==="H")&&(R=M+S*.8+F.h),F.kind==="sonar"&&(R=.1*M),_.push([F.w,R])});let T=_.reduce((F,[R])=>F+R,0);return y.KG=_.reduce((F,[R,N])=>F+R*N,0)/T+.25,y.GM=E.KB+E.BM-y.KG-.1,y.Cb=E.V/Math.max(1e-6,E.Lwl*E.Bwl*E.T),y.freeboard=M-E.T,y.Fn=y.rMax.Fn,y.kwPerT=y.Pinst/y.disp,y.endurance=y.hours/24,y.checks=p1(n,y),y}function p1(n,t){let e=[],i=(h,d,f,p)=>e.push({id:h,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let a=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!a,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let o=n.eq.AF,l=o==="heli"?n.L>=90&&n.B>=12.5:o==="helideck"?n.L>=70:o==="uav"?n.L>=38:!0;i("aviation",l,o),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let c=t.eq.filter(h=>["A","B","M1","M2","AF"].includes(h.slot)).reduce((h,d)=>h+d.len+2,0),u=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",c<=u,{need:c,avail:u},c>.9*u),e}function ns(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Xp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=Xp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Xn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Hc=7.85;function m1(n,t){let e=t.cit*n.L,i=2*e*t.hb*t.tb*Hc,s=e*n.B*.9*t.td*Hc,r=t.nb*Math.PI*t.db*t.hbb*t.tbb*Hc,a=2*n.B*t.hb*t.tb*.9*Hc;return Math.round(i+s+r+a+t.ct)}var Qn={aegis:{ko:"\uC774\uC9C0\uC2A4 \uAD6C\uCD95\uD568",en:"Aegis destroyer",icon:"\u2726",kd:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354, \uC55E\uB4A4 \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Radar faces on the deckhouse, launchers fore and aft",variants:{sejong:{ko:"\uC138\uC885\uB300\uC655\uAE09 \uB2EE\uC740\uAF34",en:"Sejong the Great-like",type:"combatant",ref:{full:1e4,std:7650,L:166,B:21.4,T:6.25,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uAE30\uC900 \uBC30\uC218\uB7C9 7,650 t, \uB9CC\uC7AC 10,000 t",en:"Batch I. 7,650 t standard, 10,000 t full load"},src:"https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer"},look:{house:.3,funnelGap:.035,levels:4},d:{hull:"mono",L:162,B:21.4,D:14,vmax:30,vcr:18,range:5500,prop:"cogag",paint:"blue",num:"991",form:{flare:.3,sheer:.2,rake:1.3},eq:{A:"gun127",B:"vls48",BR:"ciws",M:"spy",M1:"ssm8",M2:"vls80",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}},burke:{ko:"\uC54C\uB808\uC774\uBC84\uD06C\uAE09 \uB2EE\uC740\uAF34",en:"Arleigh Burke-like",type:"combatant",ref:{full:9700,L:155.3,B:20,T:9.4,note:{ko:"Flight IIA \uAE30\uC900, \uB9CC\uC7AC 9,700 t. \uD758\uC218\uB294 \uC18C\uB098 \uB3D4\uAE4C\uC9C0",en:"Flight IIA, 9,700 t full load. Draught to the sonar dome"},src:"https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer"},look:{split:!0,house:.17,funnelGap:.13,aftUp:!0},d:{hull:"mono",L:152,B:20,D:13.2,vmax:31,vcr:20,range:4400,prop:"cogag",paint:"haze",num:"79",form:{flare:.5,sheer:.4,rake:1.2},eq:{A:"gun127",B:"vls32",BR:"none",M:"spy",M2:"vls64",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}}}}},frigate:{ko:"\uD638\uC704\uD568",en:"Frigate",icon:"\u25C6",kd:"\uD5EC\uAE30\xB7\uC18C\uB098\xB7\uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uACE0\uB974\uAC8C",ed:"Helicopter, sonar and missiles in a mid-size hull",variants:{daegu:{ko:"\uB300\uAD6C\uAE09 \uB2EE\uC740\uAF34",en:"Daegu-like",type:"combatant",ref:{full:3600,light:3100,L:122,B:14,T:4,note:{ko:"\uACBD\uD558 3,100 t, \uB9CC\uC7AC 3,600 t",en:"3,100 t light, 3,600 t full load"},src:"https://en.wikipedia.org/wiki/Daegu-class_frigate"},d:{hull:"mono",L:120,B:14.2,D:9.6,vmax:30,vcr:16,range:4500,prop:"iep",paint:"haze",num:"818",form:{flare:.16,sheer:.12,rake:.9},eq:{A:"gun127",B:"vls16",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}}}},carrier:{ko:"\uD56D\uACF5\uBAA8\uD568",en:"Aircraft carrier",icon:"\u25AD",kd:"\uACBD\uC0AC \uAC11\uD310, \uC544\uC77C\uB79C\uB4DC, \uD568\uC7AC\uAE30",ed:"Angled deck, island, air wing",variants:{nimitz:{ko:"\uB2C8\uBBF8\uCE20\uAE09 \uB2EE\uC740\uAF34",en:"Nimitz-like",type:"carrier",ref:{full:104e3,L:332.8,Lwl:317,B:40.8,Bfd:76.8,T:11.3,note:{ko:"\uB9CC\uC7AC \uC57D 101,600~106,300 t, \uBE44\uD589\uAC11\uD310 \uD3ED 76.8 m",en:"About 101,600 to 106,300 t full load, flight deck 76.8 m wide"},src:"https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier"},look:{island:.57,islandL:.085,ford:!1,elev:[["s",.62],["s",.53],["s",.33],["p",.2]],cats:4,deck:76.8},d:{hull:"mono",L:318,B:40.8,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"68",eq:{},form:{Cp:.74,Cm:.94,lcb:-1,cwp:.86,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Yp(64),extra:n=>jp(n,76.8)},ford:{ko:"\uD3EC\uB4DC\uAE09 \uB2EE\uC740\uAF34",en:"Gerald R. Ford-like",type:"carrier",ref:{full:101600,L:333,B:41,Bfd:78,T:12,note:{ko:"\uB9CC\uC7AC \uC57D 100,000 LT(101,600 t), \uBE44\uD589\uAC11\uD310 \uD3ED 78 m",en:"About 100,000 long tons (101,600 t) full load, flight deck 78 m wide"},src:"https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier"},look:{island:.68,islandL:.06,ford:!0,elev:[["s",.6],["s",.5],["p",.2]],cats:4,deck:78},d:{hull:"mono",L:318,B:41,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"78",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Yp(70),extra:n=>jp(n,78)}}},lhd:{ko:"\uAC15\uC2B5\uC0C1\uB959\uD568",en:"Amphibious assault ship",icon:"\u25AC",kd:"\uACE7\uC740 \uBE44\uD589\uAC11\uD310, \uD5EC\uAE30, \uC6F0 \uB3C5",ed:"Straight flight deck, helicopters, well deck",variants:{dokdo:{ko:"\uB3C5\uB3C4\uAE09 \uB2EE\uC740\uAF34",en:"Dokdo-like",type:"lhd",ref:{full:19500,light:14300,L:199,B:31,T:7,note:{ko:"\uACBD\uD558 14,300 t, \uB9CC\uC7AC 19,500 t (\uBCF8\uBB38\uC5D0\uB294 14,000 / 18,000 t\uC73C\uB85C\uB3C4 \uB098\uC640\uC694)",en:"14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)"},src:"https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship"},look:{island:.52,islandL:.2,spots:5,elev:[["c",.12],["c",.7]],funnels:2,deck:31},d:{hull:"mono",L:194,B:31,D:21,vmax:23,vcr:18,range:1e4,prop:"codad",paint:"haze",num:"6111",eq:{},kStruct:.62,form:{Cp:.64,Cm:.92,lcb:-1.5,sheer:.03,flare:.12,rake:.6}},kit:Zp("heli",1500,720),extra:n=>Jp(n,31)},wasp:{ko:"\uC640\uC2A4\uD504\uAE09 \uB2EE\uC740\uAF34",en:"Wasp-like",type:"lhd",ref:{full:41150,L:257,B:31.8,Bfd:42.7,T:8.1,note:{ko:"\uB9CC\uC7AC 40,500 LT(41,150 t), \uBE44\uD589\uAC11\uD310 \uD3ED \uC57D 42.7 m",en:"40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide"},src:"https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship"},look:{island:.5,islandL:.14,spots:9,elev:[["p",.48],["s",.3]],funnels:2,deck:42.7,jets:!0},d:{hull:"mono",L:250,B:31.8,D:23,vmax:22,vcr:18,range:9500,prop:"steam",paint:"haze",num:"1",eq:{},kStruct:.86,form:{Cp:.66,Cm:.94,lcb:-1.5,cwp:.82,wT:.9,sheer:.03,flare:.25,rake:.6}},kit:Zp("mix",2500,1690),extra:n=>Jp(n,42.7)}}},sub:{ko:"\uC7A0\uC218\uD568",en:"Submarine",icon:"\u25CF",kd:"\uD568\uAD50\uD0D1, \uC2ED\uC790\uD615 \uAF2C\uB9AC, \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Sail, cross-shaped tail, vertical launchers",variants:{kss3:{ko:"\uB3C4\uC0B0\uC548\uCC3D\uD638\uAE09 \uB2EE\uC740\uAF34",en:"Dosan Ahn Changho-like",type:"sub",ref:{surf:3358,sub:3750,L:83.5,B:9.6,T:7.62,vs:12,vd:20,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uC218\uC0C1 3,358 t, \uC218\uC911 3,750 t, \uC218\uC911 20\uB178\uD2B8",en:"Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged"},src:"https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine"},look:{sail:.66,vls:6},kit:{vls:{ko:"\uC218\uC9C1\uBC1C\uC0AC\uAD00",en:"Vertical launchers",def:"v6",opts:{v0:{ko:"\uC5C6\uC74C",en:"None",n:0},v6:{ko:"6\uC140",en:"6 cells",n:6},v10:{ko:"10\uC140",en:"10 cells",n:10}}}},d:{hull:"mono",L:83.5,B:9.6,D:9.6,vmax:20,vcr:8,range:1e4,prop:"iep",paint:"black",num:"083",eq:{}}}}},bb:{ko:"\uC804\uD568",en:"Battleship",icon:"\u25B2",kd:"3\uC5F0\uC7A5 \uAC70\uD3EC 3\uAE30, \uD568\uAD50\uD0D1, \uB450\uAEBC\uC6B4 \uC7A5\uAC11",ed:"Three triple big-gun turrets, tower, heavy armour",variants:{iowa:{ko:"\uC544\uC774\uC624\uC640\uAE09 \uB2EE\uC740\uAF34",en:"Iowa-like",type:"bb",ref:{full:58460,std:48590,L:270.4,Lwl:262.1,B:33,T:11.3,note:{ko:"\uC644\uACF5 \uB54C \uAE30\uC900 47,825 LT, \uB9CC\uC7AC 57,540 LT(58,460 t)",en:"47,825 long tons standard as built, 57,540 long tons (58,460 t) full load"},src:"https://en.wikipedia.org/wiki/Iowa-class_battleship"},look:{style:"iowa",turrets:[.71,.635,.25],funnels:[.5,.42],sec:10},d:{hull:"mono",L:264,B:33,D:18,vmax:33,vcr:15,range:15e3,prop:"steam",paint:"blue",num:"61",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.3,flare:.4,rake:.7,fore:.18,wT:.3,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y44",opts:{y44:{ko:"1944\uB144 \uBAA8\uC2B5",en:"As in 1944",sec:10,aa:350,mis:0},y84:{ko:"1980\uB144\uB300 \uD604\uB300\uD654",en:"1980s modernisation",sec:6,aa:120,mis:1,kd:"\uBD80\uD3EC \uB137\uC744 \uB5BC\uACE0 \uD1A0\uB9C8\uD638\uD06C \uC0C1\uC790 \uBC1C\uC0AC\uB300 8\uAE30, \uD558\uD47C 16\uBC1C, \uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4\uAE30",ed:"Four 5-inch mounts off for 8 Tomahawk box launchers, 16 Harpoon and 4 close-in guns"}}}},extra:n=>Kp(n,{turret:1700,nTur:3,sec:80,aa:350,arm:{cit:.52,hb:9.6,tb:.23,td:.2,nb:3,db:12.6,hbb:9,tbb:.34,ct:500}})},yamato:{ko:"\uC57C\uB9C8\uD1A0\uAE09 \uB2EE\uC740\uAF34",en:"Yamato-like",type:"bb",ref:{full:72809,std:65e3,L:263,Lwl:256,B:38.9,T:10.4,note:{ko:"\uC124\uACC4 \uAE30\uC900 65,000 t, \uB9CC\uC7AC 72,809 t",en:"65,000 t standard design, 72,809 t full load"},src:"https://en.wikipedia.org/wiki/Yamato-class_battleship"},look:{style:"yamato",turrets:[.7,.625,.27],funnels:[.47],sec:4},d:{hull:"mono",L:256,B:38.9,D:18.5,vmax:27,vcr:16,range:7200,prop:"steam",paint:"dark",num:"",eq:{},form:{Cp:.72,Cm:.94,lcb:-.5,sheer:.42,flare:.55,rake:.8,fore:.14,wT:.34,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y41",opts:{y41:{ko:"1941\uB144 \uC644\uACF5 \uB54C",en:"As completed, 1941",sec:4,aa:450,mis:0},y45:{ko:"1945\uB144 \uB300\uACF5 \uAC15\uD654",en:"1945, more anti-aircraft",sec:2,aa:950,mis:0,kd:"\uC591\uC606 \uBD80\uD3EC\uD0D1 \uB458\uC744 \uB5BC\uACE0 \uB300\uACF5\uD3EC\uB97C \uD06C\uAC8C \uB298\uB9BC",ed:"Two wing secondary turrets off, many more anti-aircraft guns"}}}},extra:n=>Kp(n,{turret:2510,nTur:3,sec:180,aa:450,arm:{cit:.54,hb:11,tb:.3,td:.215,nb:3,db:14.7,hbb:10,tbb:.56,ct:900}})}}}};function Ye(n,t){let e=kn(n),i=e&&e.v.kit&&e.v.kit[t];if(!i)return null;let s=n.kit&&i.opts[n.kit[t]]?n.kit[t]:i.def;return Object.assign({id:s},i.opts[s])}function Yp(n){return{air:{ko:"\uD568\uC7AC\uAE30",en:"Air wing",def:"std",opts:{light:{ko:`\uAC00\uBCCD\uAC8C \xB7 \uC57D ${Math.round(n*.7)}\uB300`,en:`Light \xB7 about ${Math.round(n*.7)}`,n:Math.round(n*.7)},std:{ko:`\uD3C9\uC18C \xB7 \uC57D ${n}\uB300`,en:`Usual \xB7 about ${n}`,n},max:{ko:`\uAC00\uB4DD \xB7 \uC57D ${Math.round(n*1.3)}\uB300`,en:`Full \xB7 about ${Math.round(n*1.3)}`,n:Math.round(n*1.3)}}},def:{ko:"\uC790\uCCB4 \uBC29\uC5B4",en:"Self-defence",def:"std",opts:{std:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 2 \xB7 \uB7A8 2",en:"2 close-in guns \xB7 2 RAM",c:2,m:2},heavy:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4 \xB7 \uB7A8 4",en:"4 close-in guns \xB7 4 RAM",c:4,m:4}}}}}function Zp(n,t,e){return{air:{ko:"\uD56D\uACF5\uAE30",en:"Aircraft",def:n,opts:{heli:{ko:"\uD5EC\uAE30\uB9CC",en:"Helicopters only",h:1,j:0,t:0},mix:{ko:"\uD5EC\uAE30 + \uC218\uC9C1\uC774\uCC29\uB959\uAE30",en:"Helicopters + jump jets",h:.6,j:.25,t:.15},jets:{ko:"\uC218\uC9C1\uC774\uCC29\uB959\uAE30 \uC704\uC8FC",en:"Mostly jump jets",h:.3,j:.7,t:0,kd:"\uACBD\uD56D\uBAA8\uCC98\uB7FC \uC4F0\uB294 \uAC00\uC0C1 \uAD6C\uC131",ed:"A light-carrier style fit, made up"}}},troops:{ko:"\uC0C1\uB959\uAD70",en:"Landing force",def:"full",opts:{none:{ko:"\uC548 \uD0DC\uC6C0",en:"None",f:0},half:{ko:"\uC808\uBC18",en:"Half",f:.5},full:{ko:`\uAC00\uB4DD \xB7 \uC57D ${e}\uBA85`,en:`Full \xB7 about ${e}`,f:1}},cargo:t,troops:e}}}function jp(n,t){let e=Math.max(0,t-n.B)*n.L*.55,i=Ye(n,"air").n,s=Ye(n,"def"),r=i/64;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310\xB7\uD68C\uB791 \uAC11\uD310 (\uC120\uCCB4 \uBC16 \uB3CC\uCD9C\uBD80)",en:"Flight deck and galleries outboard of the hull",w:Math.round(e*1.6),z:n.D-2},{id:"air",ko:`\uD568\uC7AC\uAE30 \uC57D ${i}\uB300`,en:`Air wing, about ${i} aircraft`,w:i*20,z:n.D+1},{id:"jp5",ko:"\uD56D\uACF5\uC720",en:"Aviation fuel",w:Math.round(28*n.L*r),z:.25*n.D,dw:!0},{id:"ord",ko:"\uD0C4\uC57D\xB7\uBB34\uC7A5",en:"Ordnance",w:Math.round(6.5*n.L*r),z:.3*n.D,dw:!0},{id:"def",ko:"\uC790\uCCB4 \uBC29\uC5B4 \uBB34\uAE30",en:"Self-defence weapons",w:s.c*7+s.m*9,z:n.D-3,kw:s.c*25+s.m*10},{id:"people",ko:"\uBE44\uD589\uB2E8 \uC778\uC6D0",en:"Air wing people",w:0,z:.6*n.D,crew:Math.round(2400*r)}]}function Jp(n,t){let e=Math.max(0,t-n.B)*n.L*.6,i=kn(n).v.kit.troops,s=Ye(n,"air"),r=Ye(n,"troops").f,a=kn(n).v.look.spots,o=Math.round(a*2.2),l=i.cargo*r,c=Math.round(i.troops*r),u=Math.round(o*(s.h*12+s.j*14+s.t*22));return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310 \uB3CC\uCD9C\uBD80",en:"Flight deck outboard of the hull",w:Math.round(e*1.4),z:n.D-2},{id:"well",ko:"\uC6F0 \uB3C5\xB7\uCC28\uB7C9 \uAC11\uD310 \uAD6C\uC870",en:"Well deck and vehicle deck structure",w:Math.round(.012*n.L*n.B*n.D),z:.3*n.D},{id:"air",ko:`\uD56D\uACF5\uAE30 \uC57D ${o}\uB300`,en:`About ${o} aircraft`,w:u,z:n.D+1},{id:"cargo",ko:"\uC0C1\uB959\uAD70 \uCC28\uB7C9\xB7\uC7A5\uBE44\xB7\uBCF4\uAE09",en:"Landing force vehicles, kit and stores",w:l,z:.35*n.D,dw:!0},{id:"berths",ko:`\uC0C1\uB959\uAD70 \uAC70\uC8FC \uAD6C\uC5ED (${i.troops}\uBA85\uBD84)`,en:`Troop berths (${i.troops})`,w:Math.round(i.troops*1.3),z:.55*n.D},{id:"troops",ko:`\uC0C1\uB959\uAD70 \uC57D ${c}\uBA85`,en:`About ${c} embarked troops`,w:Math.round(c*.35),z:.55*n.D,dw:!0}]}function Kp(n,t){let e=Ye(n,"refit");return[...e.mis?[{id:"mis",ko:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300\xB7\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30",en:"Missile launchers and close-in guns",w:8*32+16*2+4*6,z:n.D+5}]:[],{id:"armour",ko:"\uC7A5\uAC11 (\uD604\uCE21 \uB760\xB7\uC7A5\uAC11 \uAC11\uD310\xB7\uBC14\uBCB3\xB7\uACA9\uBCBD)",en:"Armour (belt, armour deck, barbettes, bulkheads)",w:m1(n,t.arm),z:.45*n.D},{id:"turrets",ko:`3\uC5F0\uC7A5 \uC8FC\uD3EC\uD0D1 ${t.nTur}\uAE30`,en:`${t.nTur} triple main turrets`,w:t.turret*t.nTur,z:n.D+2.5},{id:"sec",ko:"\uBD80\uD3EC",en:"Secondary guns",w:t.sec*e.sec,z:n.D+4},{id:"aa",ko:"\uB300\uACF5\uD3EC\xB7\uC0AC\uACA9 \uC9C0\uD718 \uC7A5\uCE58",en:"Anti-aircraft guns and directors",w:e.aa,z:n.D+8}]}var kn=n=>n&&n.cls&&Qn[n.cls]&&Qn[n.cls].variants[n.cv]?{c:Qn[n.cls],v:Qn[n.cls].variants[n.cv]}:null;function Zu(n,t,e={}){let i=Qn[n].variants[t],s=JSON.parse(JSON.stringify(i.d));return Object.assign(s,{cls:n,cv:t,hv:2,off:{},crewless:!1,name:e.name||s.name||""}),s.num||(s.num=""),s.form&&(s.form=Object.assign(Yr(s.hull,s.L),s.form)),s.kit={},Zr(s),s}function Zr(n){let t=kn(n);t&&t.v.extra?n.extra=t.v.extra(n):delete n.extra}var ju=.865;function Ju(n,t){let e=.13*n,i=.27*n;return s=>{if(s>n-e){let r=(s-(n-e))/e;return t/2*Math.sqrt(Math.max(0,1-r*r))}if(s<i){let r=1-s/i;return t/2*Math.max(.05,1-Math.pow(r,1.45))}return t/2}}function Gc(n){let t=Ye(n,"vls"),e=6;return{n:t?t.n:e,dw:((t?t.n:e)-e)*25}}function Ku(n,t){let e=n.L,i=ju*n.B,s=Ju(e,i),r=240,a=0,o=0;for(let v=0;v<r;v++){let E=v/r*e,y=(v+1)/r*e,M=s(E),S=s(y);a+=Math.PI*((M+S)/2)**2*(y-E),o+=Math.PI*(M+S)*Math.hypot(y-E,S-M)}let l=a*1.025,c=l/1.117,u=119e-8,h=(n.vmax||20)*.5144,d=h*e/u,f=.075/(Math.log10(d)-2)**2,p=i/e,x=1.5*p**1.5+7*p**3,g=.5*1025*h*h*o*f*(1+x)*1.3,m=g*h/.7/1e6;return{sub:l,surf:c,V:a,S:o,Cf:f,k:x,P:m,LD:e/i,T:t&&t.T||i*.79,ref:t}}var Gn=ye.clamp;function j(n,t,e=0,i=0,s=0){let r=new Re(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var Zt=(n,t,e,i=16)=>new xs(n,t,e,i),ae=(n,t,e)=>new ee(n,t,e);function xn(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s),a&&n.rotateZ(a),r&&n.rotateY(r),n.translate(t,e,i),n}function yi(n,t){return j(ns(n.map(e=>e.index?e.toNonIndexed():e)),t)}function is(n,t=!0){let e=[],i=n[0].length,s=new V,r=new V,a=new V,o=h=>h.reduce((d,f)=>d.add(f),new V).multiplyScalar(1/i),l=n.map(o),c=(h,d,f,p)=>{if(a.crossVectors(s.subVectors(d,h),r.subVectors(f,h)),a.dot(p)<0){let x=d;d=f,f=x}e.push(h.x,h.y,h.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let h=0;h<n.length-1;h++){let d=n[h],f=n[h+1],p=l[h].clone().add(l[h+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let g=(x+1)%i,m=d[x].clone().add(d[g]).add(f[x]).add(f[g]).multiplyScalar(.25).sub(p);c(d[x],f[x],f[g],m),c(d[x],f[g],d[g],m)}}if(t&&n.length>1){let h=(f,p,x)=>{let g=p.clone().sub(x);for(let m=0;m<i;m++)c(p,f[m],f[(m+1)%i],g)},d=n.length-1;h(n[0],l[0],l[1]),h(n[d],l[d],l[d-1])}let u=new ke;return u.setAttribute("position",new de(e,3)),u.computeVertexNormals(),u}function g1(n,t,e,i,s=0){let r=(a,o)=>new V(a,n,o);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function tm(n,t,e,i,s=0){let r=(a,o)=>new V(n,t+a,o);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function ce(n){return is(n.map(t=>g1(t.y,t.x0,t.x1,t.hz,t.c||0)))}function Qp(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function Qu(n,t,e,i=.5){let s=(h,d)=>h+(d-h)*i,r=s(n.y,t.y),a=s(n.x0,t.x0),o=s(n.x1,t.x1),l=s(n.hz,t.hz),c,u;if(e==="f")c=new V(o,r,0),u=new V(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")c=new V(a,r,0),u=new V(-(t.y-n.y),t.x0-n.x0,0);else{let h=e==="s"?1:-1;c=new V((a+o)/2,r,h*l),u=new V(0,-h*(t.hz-n.hz),h*(t.y-n.y))}return{p:c,n:u.normalize(),x0:a,x1:o,hz:l}}function Ni(n,t,e){let i=new Xt,s=e*.42;i.add(j(Zt(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new Xt;r.position.y=e*.16,r.add(j(Zt(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let a=new Xt;return a.position.y=e*.08+s*.5,a.rotation.z=-.26,a.add(j(ae(e*.07,s,e),n.white,e*.05,0,0)),a.add(j(ae(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),a.add(j(ae(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(a),i.add(r),t.push({o:r,s:1.6}),i}function ho(n,t,e=2.2){let i=new Xt;i.add(j(ae(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new Xt;return s.position.y=e*.12,s.add(j(Zt(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(j(ae(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function Ts(n,t){let e=new Xt;return e.add(j(Zt(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(j(new jn(t,14,10),n.white,0,t*1.45,0)),e}function ti(n,t,e,i,s){return j(Zt(.025,.05,t,5),n.metal,e,i+t/2,s)}function uo(n,t){let e=new Xt;e.add(j(Zt(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(j(ae(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=j(new jn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function em(n){let t=new Xt;t.add(j(Zt(.18,.26,.55,10),n.sup,0,.27,0)),t.add(j(ae(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(j(ae(.3,.5,.08),n.sup,0,.85,s));t.add(j(new jn(.33,16,12),n.white,0,.95,0));let e=j(new Dr(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=j(new Dr(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function nm(n,t,e){let i=new Xt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(T,F,R)=>({y:T,x0:a-o*F,x1:a+o*F,hz:l*F,c:Math.min(o,l)*F*R}),u=c(0,1,.16),h=c(s*.66,.8,.16),d=c(s*.66,.68,.16),f=c(s*.86,.58,.16);i.add(j(ce([u,h]),n.sup),j(ce([d,f]),n.sup)),i.add(j(ce([{...h,y:h.y-.05},{...h,y:h.y+.12,hz:h.hz+.05,x0:h.x0-.05,x1:h.x1+.05}]),n.sup));for(let T of["f","a","s","p"]){let F=Qu(u,h,T,.62),R=T==="f"||T==="a"?F.hz:(F.x1-F.x0)/2,N=Math.min(R*2*.8,s*.44,Gn(r*.03,1.8,4.6)),z=new Xt;z.add(j(ae(N*1.1,N*1.1,.14),n.sup,0,0,.04),j(ae(N,N,.1),n.panel,0,0,.13)),i.add(Qp(z,F.p,F.n,.02));let k=Qu(d,f,T,.5),w=T==="f"||T==="a"?k.hz:(k.x1-k.x0)/2,P=Math.min(w*2*.6,(f.y-d.y)*.7),I=new Xt;I.add(j(ae(P*1.12,P*.8,.1),n.sup,0,0,.03),j(ae(P,P*.68,.08),n.panel,0,0,.09)),i.add(Qp(I,k.p,k.n,.02))}let p=Qu(u,h,"f",.2),x=Math.min(l*.9,2.2);i.add(j(ae(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let g=ho(n,t,Gn(r*.018,1.6,2.8));g.position.set(p.p.x+.75,p.p.y+.08,0),i.add(g);let m=Math.min(o,l)*.42,v=f.y;i.add(j(ce([{...f,y:v-.02},{...f,y:v+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(j(Zt(m,m,s*.07,16),n.panel,a,v+.2+s*.035,0));let E=v+.2+s*.07;i.add(j(Zt(m*.85,m,.18,16),n.sup,a,E+.09,0)),i.add(j(Zt(m*.7,m*.7,s*.05,16),n.white,a,E+.18+s*.025,0));let y=E+.18+s*.05,M=Gn(s*.18,1.4,3.8);i.add(j(Zt(.07,m*.18,M,8),n.metal,a,y+M/2,0));let S=y+M*.4;i.add(j(ae(.14,.12,m*3),n.metal,a,S,0)),i.add(ti(n,M*.5,a,S,m*1.4),ti(n,M*.5,a,S,-m*1.4));let _=ho(n,t,Gn(r*.013,1.1,2));return _.position.set(a,y+M*.68,0),i.add(_),i.add(j(new jn(.2,10,8),n.white,a,y+M+.1,0)),i.userData.top=y+M+.3,i}function im(n,t,e,i){let s=new Xt,r=e*.28,a={y:0,x0:-t/2,x1:t/2,hz:e,c:r},o={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(j(ce([a,o]),n.sup)),s.add(j(ce([{...o,y:i-.02},{...o,y:i+.18,x0:o.x0-.08,x1:o.x1+.08,hz:o.hz+.08}]),n.sup));let l=(o.x0+o.x1)/2,c=o.x1-o.x0;for(let h of[-.22,.2])s.add(j(ae(c*.3,.12,o.hz*1.2),n.black,l+h*c,i+.15,0));let u=[];for(let h of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-o.hz)/i;for(let g=0;g<p;g++){let m=d+(f-d)*(g+.5)/p,v=e-x*m,E=-t*.32-t*.1*(m/i),y=t*.42,M=new ee(y,(f-d)/p*.55,.05);M.rotateX(-h*Math.atan(x)),M.translate(E+y/2,m,h*(v+.02)),u.push(M)}}return s.add(j(ns(u),n.black)),s}function sm(n,t,e){let i=new Xt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(y,M,S=.25)=>({y,x0:a-o*M,x1:a+o*M,hz:l*M,c:Math.min(o,l)*M*S}),u=c(0,1),h=c(s*.55,.62),d=c(s*.55,.5),f=c(s*.92,.34);i.add(j(ce([u,h]),n.sup),j(ce([d,f]),n.sup));let p=c(s*.55,.78,.3);i.add(j(ce([{...p,y:s*.55-.18},p]),n.sup));let x=ho(n,t,Gn(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let g=uo(n,Gn(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=c(s*.92,.48,.3);i.add(j(ce([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let v=Gn(r*.032,1.6,4.4),E=Ni(n,t,v);return E.position.set(a,m.y+.2,0),i.add(E),i.add(j(ae(.14,.12,l*2.6),n.metal,a+o*.2,s*.8,0)),i.add(ti(n,s*.3,a+o*.2,s*.8,l*1.2),ti(n,s*.3,a+o*.2,s*.8,-l*1.2)),i.userData.top=m.y+.2+v*.65,i}function rm(n,t,e){let i=new Xt,{mh:s,L:r,radar:a}=e,o=e.x,l=Gn(r*.008,.12,.45);i.add(j(ce([{y:0,x0:o-l*1.6,x1:o+l*1.6,hz:l*1.4,c:l*.6},{y:s,x0:o-l*.7,x1:o+l*.7,hz:l*.6,c:l*.25}]),n.sup));let c=s*.72,u=Gn(r*.045,.8,3.2);i.add(j(ae(l*.8,l*.6,u*2),n.sup,o,c,0)),i.add(ti(n,s*.45,o,c,u*.95),ti(n,s*.45,o,c,-u*.95));let h=Ts(n,Gn(r*.009,.18,.5));h.position.set(o-l*2.2,c,u*.55),i.add(h),i.add(j(ae(l*4.4,l*.4,l*2),n.sup,o-l*1.4,c,u*.55));let d=s;if(a){let f=Gn(r*.045,1.1,2.6),p=Ni(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.65;let x=ho(n,t,Gn(r*.035,.8,1.8));x.position.set(o+l*1.2,c+.05,0),i.add(x),i.add(j(ae(l*4,l*.4,l*2.4),n.sup,o+l*1.6,c-.02,0))}else{let f=Gn(r*.08,.9,2.4),p=ho(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function am(n,t,e){let i=new Xt,s=1.5+t*.037,r=1.1+t*.018,a=.9+t*.0118,o=t>=100?.35:.25,l=t>=70&&t<100,c=r*(l?.3:.14);i.add(j(Zt(r*.56,r*.6,o,20),n.sup,-s*.05,o/2,0)),i.add(j(ce([{y:o,x0:-s*.5,x1:s*.5,hz:r/2,c},{y:o+a*.5,x0:-s*.5,x1:s*(l?.36:.32),hz:r/2*.94,c:c*1.1},{y:o+a,x0:-s*.44,x1:s*(l?.02:.08),hz:r/2*(l?.62:.78),c:c*(l?1.3:1)}]),n.sup));let u=t*(t>=70?.062:.07),h=Gn(t*85e-5,.03,.12),d=s*.36,f=o+a*.44,p=new Xt;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(g,m,v,E,y)=>{let M=j(Zt(m,g,v,12),y);return M.rotation.z=-Math.PI/2,M.position.x=E+v/2,M};return p.add(j(ae(.3,a*.3,r*.22),n.dark,-.05,0,0)),p.add(x(h*3.2,h*2.6,u*.13,0,n.sup)),p.add(x(h*1.35,h,u,0,n.metal)),l?(p.add(x(h*1.7,h*1.7,u*.12,u*.42,n.metal)),p.add(x(h*1.5,h*1.5,u*.06,u*.94,n.metal))):t<70?p.add(x(h*1.9,h*1.9,u*.55,u*.12,n.metal)):p.add(x(h*1.6,h*1.6,u*.07,u*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:u,cal:t,base:i.rotation.y,px:d},i}function om(n,t,e){let i=new Xt,s=t?1:.6;i.add(j(Zt(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(j(ce([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=j(Zt(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let o=j(Zt(.09,.09,.6,8),n.metal,.75,.72,-.08);o.rotation.z=-Math.PI/2,i.add(o)}i.add(j(ae(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let a=j(new Ce(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return a.rotation.y=Math.PI/2,i.add(a),e&&(i.rotation.y=Math.PI),i}function fo(n){let t=new Xt;t.add(j(Zt(.62,.72,.9,16),n.sup,0,.45,0)),t.add(j(Zt(.7,.7,.15,16),n.metal,0,.97,0));for(let a of[-.5,.5])t.add(j(ae(.7,1.1,.16),n.white,.05,1.6,a));t.add(j(Zt(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(j(Zt(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(j(new jn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(j(ae(.5,.45,.62),n.white,.3,2.55,0));let e=new Xt;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=j(Zt(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=j(Zt(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=j(Zt(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function Vc(n){let t=new Xt;t.add(j(Zt(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(j(ae(.8,1.2,.18),n.sup,0,1.45,s));let e=new Xt;e.add(j(ae(2.2,1.15,1.3),n.sup));let i=j(new Ce(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(j(ae(.7,.35,.35),n.dark,.6,.72,.35),j(ae(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function lm(n,t,e=5){let i=new Xt,s=.72,r=.42,a=.3,o=Math.max(1,Math.round(t/8)),l=Math.max(1,Math.floor((e+a)/(2*s+r+a))),c=Math.min(o>=4?4:o>=2?2:1,l),u=Math.ceil(o/c),h=4*s+.3,d=2*s+r,f=u*h+(u-1)*a+.6,p=c*d+(c-1)*a+.6;i.add(j(ce([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],g=[],m=[];for(let y=0;y<u;y++)for(let M=0;M<c;M++){if(y*c+M>=o)continue;let S=-f/2+.3+h/2+y*(h+a),_=-p/2+.3+d/2+M*(d+a);for(let T=0;T<4;T++)for(let F of[-1,1])x.push(xn(ae(s*.88,.07,s*.88),S-1.5*s+T*s,.19,_+F*(r/2+s/2))),m.push([S-1.5*s+T*s,_+F*(r/2+s/2)]);g.push(xn(ae(4*s-.1,.09,r*.6),S,.2,_))}let v=yi(x,n.hatch);v.castShadow=!1,i.add(v);let E=yi(g,n.dark);return E.castShadow=!1,i.add(E),i.userData.fx={kind:"vls",cells:m,top:.24},i}function cm(n,t){let e=new Xt,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),a=.74,o=4.6,l=[];for(let c of[1,-1]){let u=new Xt,h=new Xt,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(a+.06),g=Math.floor(p/s)*(a+.06)+a/2;d.push(xn(ae(a,a,o),x,g,0)),f.push(xn(ae(a*.86,a*.86,.05),x,g,o/2+.02))}h.add(yi(d,n.canister),yi(f,n.dark)),h.add(j(ae(s*(a+.06)+.2,.12,o*.9),n.metal,0,-.06,0)),h.rotation.x=-.6,h.position.set(0,.7+r*.2,0),u.add(h),l.push({rack:h,x:(s-1)/2*(a+.06),y:a/2,z:o/2}),u.add(j(ae(s*(a+.06)+.25,.7,.2),n.sup,0,.35,-o*.32),j(ae(s*(a+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,o*.05)),u.add(j(ae(s*(a+.06)+.4,.15,o*.75),n.sup,0,.07,-o*.1)),u.position.x=c*(s*(a+.06)/2+.25),c<0&&(u.rotation.y=Math.PI),e.add(u)}return e.userData.fx={kind:"ssm",racks:l},e}function hm(n){let t=new Xt;t.add(j(Zt(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(xn(Zt(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(xn(Zt(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(yi(e,n.canister),yi(i,n.sup));for(let s of[-.7,.9])t.add(j(ae(.14,1.15,1.25),n.sup,s,1,0));return t}function um(n){let t=new Xt;t.add(j(Zt(.3,.38,.45,10),n.sup,0,.22,0));let e=new Xt;e.position.set(0,.75,0),e.rotation.z=.7,e.add(j(ae(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(xn(Zt(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(yi(i,n.dark)),t.add(e),t}function po(n){let t=new Xt;t.add(j(ae(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(xn(ae(.06,2.3,.04),i*.52,1.3,1.23)),e.push(xn(ae(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(yi(e,n.containerDark)),t}function dm(n,t=7){let e=new Xt,i=t*.18,s=t*.12,r=9,a=[],o=[];for(let c=0;c<=r;c++){let u=c/r,h=u<.6?1:Math.cos((u-.6)/.4*Math.PI/2)*.92+.08,d=(u-.5)*t,f=-s*(u<.7?1:1-(u-.7)/.3*.75),p=i*h;a.push([new V(d,f,0),new V(d,f*.45,p*.85),new V(d,0,p),new V(d,.05,0),new V(d,0,-p),new V(d,f*.45,-p*.85)]),o.push({x:d,z:p,r:t*.042*(u>.85?.85:1)})}e.add(j(is(a),n.boat));for(let c of[1,-1]){let u=o.map(h=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new V(h.x,.08+Math.sin(p)*h.r,c*h.z+Math.cos(p)*h.r))}return d});e.add(j(is(u),n.black))}e.add(j(ae(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let l=j(ae(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return l.rotation.z=.4,e.add(l),e.add(j(ae(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function jr(n){let t=new Xt,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([c,u,h,d])=>e.push(tm(c,u,h,d,Math.min(h,d)*.45))),t.add(j(is(e),n.heli)),t.add(j(ce([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=j(ae(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(j(ce([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(j(ae(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new Xt;r.position.set(-9.3,3.4,-.2),t.add(r);let a=[];for(let c=0;c<2;c++)a.push(xn(ae(2.7,.18,.04),0,0,0,0,0,c*Math.PI/2+.5));r.add(yi(a,n.black)),t.add(j(Zt(.15,.15,.5,8),n.metal,0,3.55,0));let o=new Xt;o.position.set(0,3.82,0),t.add(o);let l=[];for(let c=0;c<4;c++)l.push(xn(ae(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,c*Math.PI/2+.45,0));o.add(yi(l,n.black)),o.add(j(Zt(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:o,tail:r,alt:17};for(let c of[-1.25,1.25])t.add(j(ae(1.2,.35,.6),n.heli,-.6,.9,c*.85)),t.add(j(Zt(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,c));return t.add(j(Zt(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(j(ae(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function fm(n){let t=new Xt,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,a,o,l])=>e.push(tm(r,a,o,l,Math.min(o,l)*.4))),t.add(j(is(e),n.heli)),t.add(j(Zt(.06,.06,.45,8),n.metal,0,1.55,0));let i=new Xt;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(xn(ae(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(yi(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(j(ae(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(j(ae(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(j(ae(.05,.6,.05),n.metal,.4,.35,r*.8),j(ae(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}var Wc=ye.clamp;function gm(n,t,e,i,s){let r=new Xt,a=new ji(n.map(([v,E])=>new Tt(v,-E))),o=new Oa(a,2);o.rotateX(-Math.PI/2);let l=o.attributes.position,c=[],u=n.map(v=>v[0]),h=n.map(v=>v[1]),d=Math.min(...u),f=Math.max(...u),p=Math.min(...h),x=Math.max(...h);for(let v=0;v<l.count;v++)c.push((l.getX(v)-d)/(f-d),1-(l.getZ(v)-p)/(x-p));o.setAttribute("uv",new de(c,2)),o.translate(0,t,0);let g=j(o,i);g.castShadow=!1,r.add(g);let m=new Os(a,{depth:e,bevelEnabled:!1,curveSegments:2});return m.rotateX(-Math.PI/2),m.translate(0,t-e-.02,0),r.add(j(m,s)),{g:r,box:{x0:d,x1:f,z0:p,z1:x}}}function xm(n){let t=0;for(let e=0;e<=40;e++)t=Math.max(t,n.deckH(e/40));return t}function _m(n,t,e,i,s,r,a){let o=n.map(([c,u])=>new V(c,t,u)),l=n.map(([c,u])=>new V(Wc(c,s,r),e,Wc(u,-i,i)));return j(is([o,l],!1),a)}function x1(n,t,e){let i=0;for(let s=0;s<n.length;s++){let[r,a]=n[s],[o,l]=n[(s+1)%n.length];if((t-r)*(t-o)>0||r===o)continue;let c=a+(t-r)/(o-r)*(l-a);i=Math.max(i,e*c)}return i}function vm(n,t,e,i,s,r,a,o,l,c,u){let h=x1(i,s,r)+o/2-1.5,d=Math.min(s,e.stemX(l)-1.5),f=Math.max(1,Math.min(c,e.hb(d,l)-.2));n.add(j(new ee(o,1,o),t.sup,s,a-.5,r*h));let p=(v,E,y)=>new V(v,E,r*y),x=[p(s-o/2,a-1,h-o/2),p(s+o/2,a-1,h-o/2),p(s+o/2,a-1,h+o/2),p(s-o/2,a-1,h+o/2)],g=[p(d-o*.35,l,f-.3),p(d+o*.35,l,f-.3),p(d+o*.35,l,f+.2),p(d-o*.35,l,f+.2)];n.add(j(is([x,g]),t.sup));let m=u==="c"?fo(t):Vc(t);m.position.set(s,a,r*h),n.add(m)}function ym(n,t,e,i){let s=t,r=Math.round(t*(n.z1-n.z0)/(n.x1-n.x0)),a=(typeof document!="undefined"?document:null).createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),l=s/(n.x1-n.x0);e(o,(h,d)=>[(h-n.x0)*l,(d-n.z0)*l],l,s,r);let u=new fi(a);return u.colorSpace=tn,u.anisotropy=8,u}function bi(n,t,e,i,s,r){n.strokeStyle=s,n.lineWidth=i,n.setLineDash(r||[]),n.beginPath(),e.forEach(([a,o],l)=>{let[c,u]=t(a,o);l?n.lineTo(c,u):n.moveTo(c,u)}),n.stroke(),n.setLineDash([])}function bm(n,t,e,i=9e3){for(let s=0;s<i;s++)n.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,n.fillRect(Math.random()*t,Math.random()*e,3,3)}var mo=null;function td(n,t=!1){let e=t?"s":"f";if(mo=mo||{},!mo[e]){let a=[],o=(g,m,v,E)=>{let M=[];for(let S=0;S<8;S++){let _=S/8*Math.PI*2;M.push(new V(g,m+Math.sin(_)*E,Math.cos(_)*v))}return M};[[8.6,1.9,.04,.04],[7.4,1.95,.35,.35],[5,2.05,.7,.62],[1,2,1.15,.6],[-4.5,1.95,1.1,.55],[-7.8,1.9,.55,.45]].forEach(g=>a.push(o(...g)));let l=is(a),c=new ke,u=t?6.2:3.8,h=[];for(let g of[1,-1])h.push(2.2,2,0,-3.6,2,g*u,-4.6,2,g*u,2.2,2,0,-4.6,2,g*u,-4.8,2,0);c.setAttribute("position",new de(h,3)),c.computeVertexNormals();let d=[];for(let g of[1,-1])d.push(xn(new ee(2.6,2.6,.08),-6.2,3.2,g*.9,g*.35,0,-.2));let f=[];for(let g of[1,-1])f.push(xn(new ee(2.2,.06,2.2),-7.4,2,g*1.6,0,0,0));let p=[xn(new ee(.15,1.5,.15),6,1.1,0),xn(new ee(.2,1.6,.2),-1.5,1.1,1.2),xn(new ee(.2,1.6,.2),-1.5,1.1,-1.2)],x=g=>{let m=ns(g.map(v=>{let E=v.index?v.toNonIndexed():v.clone(),y=new ke;return y.setAttribute("position",E.attributes.position),y}));return m.computeVertexNormals(),m};mo[e]={body:l,wing:x([c,...f]),fin:x(d),gear:x(p)}}let i=new Xt,s=mo[e];i.add(j(s.body,n.jet),j(s.wing,n.jet),j(s.fin,n.jet),j(s.gear,n.dark));let r=j(new jn(.55,10,6),n.glass,4.8,2.5,0);return r.scale.set(2.2,.8,.9),i.add(r),i}function _1(n){let t=new Xt;t.add(j(Zt(.9,1,17,10).rotateZ(Math.PI/2),n.jet,0,2.2,0)),t.add(j(new ee(3,.25,12.6),n.jet,.8,2.7,0)),t.add(j(Zt(3.6,3.6,.6,24),n.white,-1,4.6,0)),t.add(j(new ee(.4,1.6,.4),n.jet,-1,3.6,0));for(let e of[-2.6,-.9,.9,2.6])t.add(j(new ee(1.6,2.4,.1),n.jet,-8,3,e));return t}function v1(n){let t=td(n,!0);return t.scale.setScalar(.82),t}function y1(n){let t=new Xt;t.add(j(Zt(1,1.2,15,10).rotateZ(Math.PI/2),n.heli,0,2.2,0)),t.add(j(new ee(2.4,.3,9),n.heli,.5,3.4,0)),t.add(j(new ee(2.6,2.6,.12),n.heli,-7,3.4,0));for(let e of[-4.5,4.5])t.add(j(Zt(.6,.6,3,8).rotateZ(Math.PI/2),n.heli,.8,3.4,e));return t}function b1(n,t){let e=Zt(t,t,.3,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),j(e,n.panel)}function Mm(n,t,e,i,s){let r=new Xt,a=[],o=[],l=n.L,c=s.deck,u=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let h=xm(u)+.4,d=Math.max(n.B/2+2,c*.33),f=-(c-d),p=9*Math.PI/180,x=l*.02,g=l*.62,m=[[-l*.012,d*.86],[-l*.012,-d*.7],[l*.1,f*.62],[l*.38,f],[l*.5,f*.97],[l*.6,f*.55],[l*.75,-d*.86],[l*.95,-d*.62],[l*1.035,-d*.28],[l*1.045,d*.08],[l*1.03,d*.46],[l*.88,d*.92],[l*.7,d],[l*.3,d],[l*.05,d*.95]],v=s.elev.map(([U,W])=>({s:U,x:l*W,l:21,w:16})),E=gm(m,h,3.2,null,e.sup),y=E.box,M=ym(y,2048,(U,W,B,Y,Z)=>{U.fillStyle="#41464c",U.fillRect(0,0,Y,Z),bm(U,Y,Z,14e3);let it=rt=>[rt,d*.1-(rt-x)*Math.tan(p)-c*.12],ht=26,et=(rt,Mt)=>{let[gt,ut]=it(rt);return[gt-Mt*Math.sin(p),ut-Mt*Math.cos(p)]};bi(U,W,[et(x,0),et(g,0)],.5*B,"#f2f2ee",[6*B,4*B]);for(let rt of[-ht/2,ht/2])bi(U,W,[et(x,rt),et(g,rt)],.45*B,"#f2f2ee");bi(U,W,[et(x,-ht/2-2),et(x,ht/2+2)],.6*B,"#f2f2ee");for(let rt=0;rt<3;rt++)bi(U,W,[et(l*.11+rt*13,-ht/2),et(l*.11+rt*13,ht/2)],.25*B,"#bfc3c7");for(let rt of[d*.36,-d*.24])bi(U,W,[[l*.74,rt],[l*1,rt*.86]],.55*B,"#202326");for(let rt of[-6,8])bi(U,W,[et(l*.36,rt),et(l*.6,rt)],.55*B,"#202326");if(bi(U,W,[et(x,-ht/2-3),et(g,-ht/2-3)],.35*B,"#c9302c",[3*B,3*B]),bi(U,W,[[l*.06,d*.62],[l*.94,d*.62]],.3*B,"#e3b52b"),v.forEach(rt=>{let Mt=rt.s==="s"?d-rt.w:rt.s==="p"?f*.92:-rt.w/2,[gt,ut]=W(rt.x-rt.l/2,Mt);U.strokeStyle="#d7d9db",U.lineWidth=.3*B,U.strokeRect(gt,ut,rt.l*B,rt.w*B)}),n.num){U.save();let[rt,Mt]=W(l*.965,d*.05);U.translate(rt,Mt),U.rotate(Math.PI/2),U.font=`900 ${Math.round(11*B)}px Arial, sans-serif`,U.fillStyle="#f2f2ee",U.textAlign="center",U.textBaseline="middle",U.fillText(String(n.num).slice(0,3),0,0),U.restore()}});E.g.children[0].material=new ln({map:M,roughness:.88,metalness:.04}),r.add(E.g),r.add(_m(m,h-3.2,h-11,n.B/2-.5,l*.03,u.stemX(h-11)-2,e.sup)),v.forEach(U=>{if(U.s==="c")return;let W=U.s==="s"?1:-1,B=W*(n.B/2+.6),Y=j(new Ce(U.l*.9,7),e.door,U.x,h-7.5,B);Y.rotation.y=W>0?0:Math.PI,Y.castShadow=!1,r.add(Y)});let S=l*(1-s.island),_=l*s.islandL,T=s.ford?8.5:10,F=d-T/2-1.5,R=s.ford?22:26,N=ce([{y:h,x0:S-_/2,x1:S+_/2,hz:T/2,c:.8},{y:h+R*.55,x0:S-_/2,x1:S+_/2-1,hz:T/2,c:.8}]),z=new Xt;z.position.z=F,r.add(z),z.add(j(N,e.sup)),z.add(j(ce([{y:h+R*.55,x0:S-_*.42,x1:S+_*.35,hz:T/2*.9,c:.6},{y:h+R*.85,x0:S-_*.4,x1:S+_*.3,hz:T/2*.86,c:.6}]),e.sup)),z.add(j(ce([{y:h+R*.85,x0:S-_*.15,x1:S+_*.38,hz:T/2*1.02,c:.5},{y:h+R,x0:S-_*.12,x1:S+_*.34,hz:T/2*.98,c:.5}]),e.sup));for(let[U,W,B]of[[h+R*.93,S-_*.12,S+_*.36],[h+R*.72,S-_*.4,S+_*.33]]){for(let Z of[1,-1]){let it=j(new Ce(B-W,1.3),e.win,(W+B)/2,U,Z*(T/2*.98+.05));it.rotation.y=Z>0?0:Math.PI,it.castShadow=!1,z.add(it)}let Y=j(new Ce(T*.9,1.3),e.win,B+.1,U,0);Y.rotation.y=Math.PI/2,Y.castShadow=!1,z.add(Y)}if(n.num)for(let U of[1,-1]){let W=j(new Ce(9,4.5),new ln({map:i.hullNumberTex(String(n.num).slice(0,3)),transparent:!0,depthWrite:!1}),S-_*.15,h+R*.33,U*(T/2+.08));W.rotation.y=U>0?0:Math.PI,W.castShadow=!1,z.add(W)}let k=S+_*.05,w;if(s.ford){z.add(j(ce([{y:h+R,x0:S-_*.3,x1:S+_*.34,hz:T/2*.95,c:.6},{y:h+R+6.5,x0:S-_*.26,x1:S+_*.28,hz:T/2*.85,c:.6}]),e.sup));let U=h+R+3.4,W=_*.31,B=T/2*.9;for(let[Y,Z]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let it=b1(e,2.6),ht=new V(S+Y*W-(Y<0?_*.02:0),U,Z*B*.55),et=new V(Y,.2,Z).normalize();it.position.copy(ht).addScaledVector(et,.3),it.lookAt(ht.clone().addScaledVector(et,10)),z.add(it)}w=6.5+7,z.add(j(Zt(.3,.45,7,8),e.metal,k,h+R+6.5+3.5,0)),z.add(j(new ee(.3,.25,6),e.metal,k,h+R+6.5+4.5,0))}else{w=17,z.add(j(ce([{y:h+R,x0:k-1.6,x1:k+1.6,hz:1.4,c:.4},{y:h+R+w,x0:k-.35,x1:k+.35,hz:.3,c:.1}]),e.metal));for(let B of[.45,.75])z.add(j(new ee(.3,.25,9-B*4),e.metal,k,h+R+w*B,0));let U=Ni(e,a,5.6);U.position.set(k,h+R+w,0),z.add(U);let W=Ni(e,a,4.4);W.position.set(S-_*.38,h+R*.85,0),z.add(W);for(let[B,Y,Z]of[[.3,.86,1.2],[-.1,.92,.9],[.15,1,.8]]){let it=Ts(e,Z);it.position.set(S+_*B,h+R*Y,-T*.3),z.add(it)}}let P=Ts(e,1.1);P.position.set(S-_*.3,h+R*.85,T*.25),z.add(P),z.add(ti(e,6,k,h+R+w*.75,3.5),ti(e,6,k,h+R+w*.75,-3.5));let I=[],b=Math.round(Ye(n,"air").n/3.8);for(let U=0;U<9;U++)I.push([l*(.93-U*.05),d-9,-2.3]);for(let U=0;U<8;U++)I.push([l*(.45-U*.045),d-9,-2.3]);for(let U=0;U<6;U++)I.push([l*(.9-U*.05),-d*.5,2.4]);I.slice(0,b).forEach(([U,W,B])=>{if(Math.abs(U-S)<_*.7&&W>0)return;let Y=td(e);Y.position.set(U,h,W),Y.rotation.y=B,r.add(Y)});for(let U of[d*.36,-d*.24]){let W=td(e,!0);W.position.set(l*.8,h,U),r.add(W)}let C=_1(e);C.position.set(l*.66,h,d-10),C.rotation.y=-2.2,r.add(C);let L=jr(e);L.position.set(l*.18,h,d-9),L.rotation.y=-1.6,r.add(L);let O=jr(e);O.position.set(l*.12,h,d-9),O.rotation.y=-1.6,O.userData.fx=null,r.add(O);let H=Ye(n,"def").c>2?[[.6,1,"c"],[.62,-1,"s"],[.25,1,"s"],[.3,-1,"c"]]:[];for(let[U,W,B]of[[.9,1,"c"],[.88,-1,"s"],[.04,1,"s"],[.06,-1,"c"],...H])vm(r,e,u,m,l*U,W,h-4,7,h-11,n.B/2-.5,B);return r.traverse(U=>{U.userData&&U.userData.fx&&o.push(Object.assign({o:U,home:U.position.clone(),rot:U.rotation.y},U.userData.fx))}),r.userData={fx:o,anim:a,mastTop:h+R+w,xa:S-_/2,xb:S+_/2,length:l,items:[],conflicts:[],deckZ:()=>h},r}function Sm(n,t,e,i,s){let r=new Xt,a=[],o=[],l=n.L,c=s.deck,u=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let h=xm(u)+.3,d=Math.max(n.B/2,c*.52),f=-(c-d),p=[[-l*.005,d*.96],[-l*.005,f*.96],[l*.8,f],[l*.94,f*.82],[l*1.01,f*.5],[l*1.012,d*.5],[l*.94,d*.82],[l*.8,d]],x=gm(p,h,2.4,null,e.sup),g=x.box,m=s.elev.map(([b,C])=>({s:b,x:l*C,l:b==="c"?20:15,w:b==="c"?14:13})),v=f*.42,E=ym(g,2048,(b,C,L,O,H)=>{b.fillStyle="#464b51",b.fillRect(0,0,O,H),bm(b,O,H,11e3),bi(b,C,[[l*.02,v],[l*.98,v]],.5*L,"#f2f2ee",[5*L,4*L]),bi(b,C,[[l*.02,v-11],[l*.98,v-11]],.3*L,"#f2f2ee"),bi(b,C,[[l*.02,d-4],[l*.98,d-4]],.3*L,"#e3b52b");let U=s.spots;for(let W=0;W<U;W++){let B=l*(.1+.8*(W+.5)/U),[Y,Z]=C(B,v),it=7.5*L;b.strokeStyle="#f2f2ee",b.lineWidth=.35*L,b.beginPath(),b.arc(Y,Z,it,0,7),b.stroke(),b.font=`700 ${Math.round(5*L)}px Arial`,b.fillStyle="#f2f2ee",b.textAlign="center",b.textBaseline="middle",b.save(),b.translate(Y,Z),b.rotate(Math.PI/2),b.fillText(String(W+1),0,0),b.restore()}if(m.forEach(W=>{let B=W.s==="c"?-W.w/2+v*.2:W.s==="s"?d-W.w:f,[Y,Z]=C(W.x-W.l/2,B);b.strokeStyle="#d7d9db",b.lineWidth=.3*L,b.strokeRect(Y,Z,W.l*L,W.w*L)}),n.num){b.save();let[W,B]=C(l*.9,d*.12);b.translate(W,B),b.font=`900 ${Math.round(Math.min(7.5,c*.22)*L)}px Arial`,b.fillStyle="#f2f2ee",b.textAlign="center",b.textBaseline="middle",b.fillText(String(n.num).slice(0,4),0,0),b.restore()}});x.g.children[0].material=new ln({map:E,roughness:.88,metalness:.04}),r.add(x.g),c>n.B+2&&r.add(_m(p,h-2.4,h-8,n.B/2-.4,l*.02,u.stemX(h-8)-1,e.sup));let y=l*s.island,M=l*s.islandL,S=8.5,_=d-S/2-1,T=l>220?19:16,F=new Xt;F.position.z=_,r.add(F),F.add(j(ce([{y:h,x0:y-M/2,x1:y+M/2,hz:S/2,c:.8},{y:h+T*.5,x0:y-M/2+.5,x1:y+M/2-1.2,hz:S/2*.95,c:.7}]),e.sup)),F.add(j(ce([{y:h+T*.5,x0:y+M*.05,x1:y+M*.44,hz:S/2*.92,c:.6},{y:h+T,x0:y+M*.08,x1:y+M*.4,hz:S/2*.88,c:.6}]),e.sup));for(let b of[1,-1]){let C=j(new Ce(M*.3,1.2),e.win,y+M*.24,h+T*.88,b*(S/2*.88+.05));C.rotation.y=b>0?0:Math.PI,C.castShadow=!1,F.add(C)}let R=j(new Ce(S*.8,1.2),e.win,y+M*.4+.08,h+T*.88,0);R.rotation.y=Math.PI/2,R.castShadow=!1,F.add(R);for(let b=0;b<s.funnels;b++){let C=y-M*(.12+b*.26);F.add(j(ce([{y:h+T*.5,x0:C-3,x1:C+3,hz:S/2*.8,c:.8},{y:h+T*.95,x0:C-3.4,x1:C+1.8,hz:S/2*.7,c:.7}]),e.sup)),F.add(j(new ee(3,.2,S*.5),e.black,C-.8,h+T*.95+.05,0))}let N=y+M*.18,z=12;F.add(j(ce([{y:h+T,x0:N-1.3,x1:N+1.3,hz:1.2,c:.3},{y:h+T+z,x0:N-.3,x1:N+.3,hz:.25,c:.1}]),e.metal)),F.add(j(new ee(.3,.25,7),e.metal,N,h+T+z*.6,0));let k=Ni(e,a,4.2);k.position.set(N,h+T+z,0),F.add(k);let w=Ts(e,.9);if(w.position.set(y-M*.42,h+T*.5,1.5),F.add(w),n.num)for(let b of[1,-1]){let C=j(new Ce(8,4),new ln({map:i.hullNumberTex(String(n.num).slice(0,4)),transparent:!0,depthWrite:!1}),y+M*.25,h+T*.3,b*(S/2+.08));C.rotation.y=b>0?0:Math.PI,C.castShadow=!1,F.add(C)}let P=j(new Ce(n.B*.62,h*.42),e.door,-.06,t.h.T+h*.21,0);P.rotation.y=-Math.PI/2,P.castShadow=!1,r.add(P),r.add(j(new ee(.3,.5,n.B*.66),e.metal,-.1,t.h.T+h*.42+.2,0));let I=s.spots;for(let b=0;b<I;b++){let C=l*(.1+.8*(b+.5)/I),L,O=Ye(n,"air"),H=(b+.5)/I;H<O.j?L=v1(e):H<O.j+O.t?L=y1(e):L=jr(e),b>0&&L.userData.fx&&(L.userData.fx=null),L.position.set(C,h,v),L.rotation.y=Math.PI/2+.6,r.add(L)}for(let[b,C,L]of[[.92,-1,"c"],[.9,1,"s"],[.03,1,"c"],[.03,-1,"s"]])vm(r,e,u,p,l*b,C,h-3.1,6,h-9,n.B/2-.4,L);return r.traverse(b=>{b.userData&&b.userData.fx&&o.push(Object.assign({o:b,home:b.position.clone(),rot:b.rotation.y},b.userData.fx))}),r.userData={fx:o,anim:a,mastTop:h+T+z,xa:y-M/2,xb:y+M/2,length:l,items:[],conflicts:[],deckZ:()=>h},r}var wm={406:{axis:3.1,out:13},460:{axis:3.5,out:13.3}};function Jr(n,t,e=1){let i=new Xt,s=wm[t],r=s?s.axis/.27:12.6*e,a=r*1.2,o=r*.27,l=s?s.out+a*.08:t/1e3*50*.95;i.add(j(Zt(r*.47,r*.47,1.6,28),n.sup,0,-.6,0)),i.add(j(ce([{y:0,x0:-a*.5,x1:a*.42,hz:r/2,c:r*.1},{y:o,x0:-a*.48,x1:a*.2,hz:r/2*.93,c:r*.08}]),n.sup));for(let h of[1,-1])i.add(j(Zt(.45*e,.45*e,2.2*e,10).rotateX(Math.PI/2),n.sup,-a*.28,o*.7,h*(r/2+.8)));let c=new Xt;c.position.set(a*.34,o*.45,0),i.add(c);let u=t/1e3*1.1;for(let h of[-r*.27,0,r*.27]){let d=j(Zt(u*.75,u*1.25,l,14),n.metal);d.rotation.z=-Math.PI/2,d.position.set(l/2,0,h),c.add(d),c.add(j(new ee(1.4*e,1.8*e,1.4*e),n.dark,0,0,h))}return c.rotation.z=.035,i.userData.fx={kind:"gun",pv:c,muzzle:l,cal:t,base:0,px:a*.34},i}function pm(n){let t=new Xt;t.add(j(ce([{y:0,x0:-2.4,x1:2.2,hz:1.7,c:.5},{y:2.4,x0:-2.3,x1:1.2,hz:1.5,c:.5}]),n.sup));for(let e of[-.6,.6]){let i=j(Zt(.09,.13,6.2,8),n.metal,4.2,1.2,e);i.rotation.z=-Math.PI/2,t.add(i)}return t}function mm(n){let t=new Xt;t.scale.setScalar(1.35),t.add(j(Zt(1.1,1.2,.9,10),n.sup,0,.45,0));for(let e of[-.45,-.15,.15,.45]){let i=j(Zt(.05,.05,2.8,6),n.metal,1.4,1.2,e);i.rotation.z=-Math.PI/2+.4,t.add(i)}return t}function Em(n,t,e,i,s){let r=new Xt,a=[],o=[],l=n.L,c=t.parts[0],u=s.style==="yamato"?460:406,h=Object.assign({},e,{deck:e.teak});r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.teak}));let d=w=>c.deckH(Wc(w/l,0,1)),f=w=>c.hb(w,c.deckH(Wc(w/l,0,1))-.001);{let w=[],I=c.stemX(n.D*.98)-1;for(let C of[1,-1]){let L=null;for(let O=0;O<=160;O++){let H=.5+(I-.5)*O/160,U=d(H),W=C*Math.max(.2,f(H)-.15);w.push(H,U,W,H,U+1,W),L&&w.push(L[0],L[1]+1,L[2],H,U+1,W,L[0],L[1]+.5,L[2],H,U+.5,W),L=[H,U,W]}}let b=new ke;b.setAttribute("position",new de(w,3)),r.add(new Us(b,e.rail))}let[p,x,g]=s.turrets,m=wm[u].axis/.27/12.6,v=Jr(e,u,m);v.position.set(l*p,d(l*p)+1.6,0),r.add(v);let E=d(l*x)+1.6+3.4;r.add(j(Zt(6.6*m,6.9*m,4,28),e.sup,l*x,E-2.2,0));let y=Jr(e,u,m);y.position.set(l*x,E,0),r.add(y);let M=Jr(e,u,m);M.position.set(l*g,d(l*g)+1.6,0),M.rotation.y=Math.PI,M.userData.fx.base=Math.PI,r.add(M);let S=l*(g+.07),_=l*(x-.07),T=d(l*.45),F=f(l*.45)*(s.style==="yamato"?.62:.55);r.add(j(ce([{y:T-.3,x0:S,x1:_,hz:F,c:2},{y:T+3,x0:S+.5,x1:_-.5,hz:F*.96,c:2}]),e.sup));let R=T+3,N=R;if(s.style==="iowa"){let w=l*.585;r.add(j(ce([{y:R,x0:w-4,x1:w+4,hz:4.5,c:2.4},{y:R+5,x0:w-4,x1:w+4,hz:4.5,c:2.4}]),e.sup));let P=l*.555,I=[[0,15,9],[5,12,8],[10,10,7],[14.5,8,5.6],[18.5,6,4.4],[22,4.4,3.2]];I.forEach(([Y,Z,it],ht)=>{let et=I[ht+1];if(et&&(r.add(j(ce([{y:R+Y,x0:P-Z/2,x1:P+Z/2,hz:it/2,c:it*.18},{y:R+et[0],x0:P-Z/2,x1:P+Z/2-.4,hz:it/2*.98,c:it*.18}]),e.sup)),r.add(j(new ee(Z+1.6,.25,it+1.6),e.sup,P,R+et[0],0)),ht>=2)){let rt=j(new Ce(it*.9,1.1),e.win,P+Z/2+.03,R+et[0]-1.1,0);rt.rotation.y=Math.PI/2,rt.castShadow=!1,r.add(rt)}});let b=uo(e,1.6);b.position.set(P+1,R+22,0),r.add(b),r.add(j(new ee(1.4,1.2,11),e.sup,P+1,R+23.6,0));let C=P-5,L=34;for(let[Y,Z]of[[1.5,0],[-2,2.4],[-2,-2.4]]){let it=j(Zt(.3,.45,L-3,8),e.sup);it.position.set(C+Y*.5,R+(L-3)/2,Z*.5),it.rotation.set(Z*.025,0,-Y*.02),r.add(it)}r.add(j(new ee(.35,.3,10),e.sup,C,R+L-6,0));let O=Ni(e,a,4.6);O.position.set(C,R+L-3,0),r.add(O),N=R+L+2,s.funnels.forEach((Y,Z)=>{let it=l*Y,ht=Z?11:13;r.add(j(ce([{y:R,x0:it-5,x1:it+5,hz:3.6,c:2},{y:R+ht,x0:it-5.2,x1:it+3.8,hz:3.4,c:1.9}]),e.sup)),r.add(j(ce([{y:R+ht,x0:it-5.4,x1:it+3.6,hz:3.5,c:1.9},{y:R+ht+.8,x0:it-5.6,x1:it+2.6,hz:3.3,c:1.8}]),e.black))});let H=l*.36;r.add(j(ce([{y:R,x0:H-7,x1:H+7,hz:F*.6,c:1.5},{y:R+6,x0:H-5,x1:H+6,hz:F*.5,c:1.5}]),e.sup));let U=uo(e,1.4);U.position.set(H-2,R+6,0),r.add(U),r.add(j(Zt(.35,.5,20,8),e.sup,H+3,R+6+10,0)),r.add(j(new ee(.3,.3,8),e.sup,H+3,R+22,0));let W=Ye(n,"refit"),B=W&&W.mis?3:5;if(W&&W.mis){for(let Y of[1,-1])for(let Z=0;Z<4;Z++){let it=j(new ee(6.2,2.2,2.6),e.sup,l*(.335+Z%2*.03),R+1.1+(Z>1?2.3:0),Y*(F-3.2));r.add(it)}for(let Y of[1,-1]){let Z=j(new ee(5.2,1.6,2.4),e.canister,l*.47,R+9.5,Y*3.3);Z.rotation.z=.5,r.add(Z)}for(let[Y,Z,it]of[[.6,1,10],[.6,-1,10],[.37,1,6],[.37,-1,6]]){let ht=fo(e);ht.position.set(l*Y,R+it,Z*4.2),r.add(ht)}}for(let Y of[1,-1])for(let Z=0;Z<B;Z++){let it=l*(.4+Z*.045)+(B<5?l*.09:0),ht=pm(e);ht.scale.setScalar(1.35),ht.position.set(it,Z===2?R+3:R,Y*(F-2.2)),ht.rotation.y=Y*(Z<2?-.9:-1.2)*(Z<3?1:-1)*0+(Y>0?-Math.PI/2.4:Math.PI/2.4),r.add(ht)}}else{let w=l*.545,P=[[0,18,14],[6,14,11.5],[12,11,9.5],[18,9,8],[24,7.4,6.8],[29,6,5.6],[33,4.6,4.4]];P.forEach(([B,Y,Z],it)=>{let ht=P[it+1];if(ht&&(r.add(j(ce([{y:R+B,x0:w-Y/2,x1:w+Y/2,hz:Z/2,c:Z*.32},{y:R+ht[0],x0:w-ht[1]/2-.4,x1:w+ht[1]/2+.4,hz:ht[2]/2+.3,c:Z*.3}]),e.sup)),it%2===1&&r.add(j(ce([{y:R+ht[0]-.2,x0:w-Y/2-.8,x1:w+Y/2+.8,hz:Z/2+.8,c:Z*.3},{y:R+ht[0],x0:w-Y/2-.8,x1:w+Y/2+.8,hz:Z/2+.8,c:Z*.3}]),e.sup)),it>=3)){let et=j(new Ce(Z*.7,.9),e.win,w+Y/2+.05,R+B+2.2,0);et.rotation.y=Math.PI/2,et.castShadow=!1,r.add(et)}});let I=R+33;r.add(j(new ee(3,2.4,4),e.sup,w,I+1.2,0)),r.add(j(Zt(.7,.7,15,10).rotateX(Math.PI/2),e.sup,w-.6,I+2.8,0));let b=uo(e,1.6);b.position.set(w+1.6,I+2.4,0),r.add(b),r.add(j(Zt(.25,.3,8,6),e.sup,w-1.6,I+6,0)),N=I+10;let C=l*s.funnels[0],L=(B,Y,Z,it)=>({y:R+B,x0:C-Z/2-Y,x1:C+Z/2-Y,hz:it/2,c:it*.42});r.add(j(ce([L(0,0,14,10.5),L(9,3.2,11.5,8.6),L(16,6.4,9,7)]),e.sup)),r.add(j(ce([L(16,6.4,9.2,7.2),L(17,6.8,9.2,7.2)]),e.black));let O=l*.4;r.add(j(ce([{y:R,x0:O-5,x1:O+5,hz:4,c:1.5},{y:R+8,x0:O-3.5,x1:O+3.5,hz:3,c:1.2}]),e.sup)),r.add(j(Zt(.4,.6,22,8),e.sup,O-6,R+11,0)),r.add(j(new ee(.3,.3,10),e.sup,O-6,R+18,0));let H=Jr(e,155,.56);H.position.set(l*.6,R+1.2,0),r.add(H),H.userData.fx=null;let U=Jr(e,155,.56);U.position.set(l*.335,R+1.2,0),U.rotation.y=Math.PI,r.add(U),U.userData.fx=null;let W=Ye(n,"refit");if(W&&W.sec>=4)for(let B of[1,-1]){let Y=Jr(e,155,.5);Y.position.set(l*.47,R+.6,B*(F-4.5)),Y.rotation.y=B>0?-Math.PI/2.2:Math.PI/2.2,Y.userData.fx=null,r.add(Y)}for(let B of[1,-1]){let Y=l*.06,Z=j(new ee(19,.8,1.1),e.metal,Y,d(Y)+1,B*f(Y)*.55);Z.rotation.y=B*.35,r.add(Z)}r.add(j(Zt(.5,.7,6,8),e.sup,1.5,d(1.5)+3,0));{let B=j(new ee(14,.5,.5),e.sup,7.5,d(1.5)+6.5,0);B.rotation.z=.35,r.add(B)}for(let[B,Y]of[[l*.1,3.5],[l*.1,-3.5]]){let Z=new Xt;Z.add(j(Zt(.6,.6,9,8).rotateZ(Math.PI/2),e.heli,0,2.2,0),j(new ee(2,.15,11),e.heli,.6,3,0),j(new ee(6,.5,.5),e.heli,0,.6,1.6),j(new ee(6,.5,.5),e.heli,0,.6,-1.6)),Z.position.set(B,d(B),Y),Z.rotation.y=.2,r.add(Z)}for(let B of[1,-1])for(let Y=0;Y<3;Y++){let Z=pm(e);Z.scale.setScalar(1.15),Z.position.set(l*(.44+Y*.04),R,B*(F-2.4)),Z.rotation.y=B>0?-Math.PI/2.3:Math.PI/2.3,r.add(Z)}}let z=Ye(n,"refit"),k=z&&z.aa>600?16:z&&z.mis?4:8;for(let w of[1,-1])for(let P=0;P<k;P++){let I=mm(e),b=P>=8;I.position.set(l*(.36+P%8*.03+(b?.015:0)),T+3.05+0,w*(F-.9-(b?2.4:0))),I.rotation.y=w>0?-Math.PI/2:Math.PI/2,r.add(I)}if(z&&z.aa>600)for(let w of[1,-1])for(let P=0;P<10;P++){let I=mm(e);I.position.set(l*(.7+P*.022),d(l*(.7+P*.022))+.1,w*(f(l*(.7+P*.022))-1.6)),r.add(I)}return r.add(j(Zt(.08,.1,6,6),e.metal,l*.995,d(l*.99)+3,0),j(Zt(.08,.1,6,6),e.metal,1,d(1)+3,0)),r.traverse(w=>{w.userData&&w.userData.fx&&o.push(Object.assign({o:w,home:w.position.clone(),rot:w.rotation.y},w.userData.fx))}),r.userData={fx:o,anim:a,mastTop:N,xa:S,xb:_,length:l,items:[],conflicts:[],deckZ:d},r}function Tm(n,t,e,i){let s=new Xt,r=[],a=[],o=n.L,l=ju*n.B,c=Ju(o,l),u=90,h=[];for(let I=0;I<=u;I++){let b=I/u*o;h.push(new Tt(Math.max(.001,c(b)),b))}let d=new Ba(h,56);d.rotateZ(-Math.PI/2),d.translate(0,l/2,0);let f=d.attributes.position,p=[],x=t.T,g=new re("#1c1f22"),m=new re("#2a2e31");for(let I=0;I<f.count;I++){let b=f.getY(I)<x-.1?m:g;p.push(b.r,b.g,b.b)}d.setAttribute("color",new de(p,3)),d.computeVertexNormals(),s.add(j(d,e.subBody));let v=o*.22,E=o*.86;s.add(j(ce([{y:l-.35,x0:v,x1:E,hz:l*.16,c:.5},{y:l+.12,x0:v+5,x1:E-4,hz:l*.13,c:.45}]),e.subHull));let y=o*i.sail,M=o*.105,S=5.2,_=1.05,T=new Xt;s.add(T);let F=(I,b)=>({y:I,x0:y-M/2*b,x1:y+M/2*b,hz:_*(.92+.08*b),c:_*.95});T.add(j(ce([F(l-.3,1.04),F(l+S*.5,1),F(l+S,.94)]),e.subHull)),T.add(j(ce([F(l+S,.94),{...F(l+S+.25,.9),hz:_*.7}]),e.subHull));for(let I of[1,-1]){let L=j(new ee(2.4,.22,2.8),e.subHull,y+M*.18,l+S*.6,I*(_+1.4));s.add(L)}for(let[I,b,C]of[[.28,3.2,.22],[.12,2.4,.3],[-.05,2,.18],[-.2,1.5,.26]])s.add(j(Zt(C*.8,C,b,8),e.subHull,y+M*I,l+S+b/2,0));let R=Gc(n).n;for(let I=0;I<Math.ceil(R/2);I++)for(let b of[-.8,.8]){let C=j(Zt(.6,.6,.08,18),e.hatch,y-M*.62-I*1.9,l+.16,b);C.castShadow=!1,s.add(C)}let N=o*.05,z=o*.08,k=c(N+z*.3);for(let[I,b]of[[0,3.1],[Math.PI/2,3.6],[Math.PI,3.6],[-Math.PI/2,3.6]]){let C=new ke,L=k*.6,O=k+b,H=[0,L,0,z,L,0,z*.55,O,0,0,L,0,z*.55,O,0,-z*.1,O,0];C.setAttribute("position",new de(H,3)),C.computeVertexNormals();let U=new Re(C,e.subFin);U.position.set(N,l/2,0),U.rotation.x=I,U.castShadow=!0,s.add(U)}let w=new Xt;w.position.set(-.3,l/2,0),w.rotation.z=Math.PI/2,s.add(w);let P=new Xt;w.add(P),P.add(j(Zt(.55,.05,2.2,14),e.bronze,0,1,0));for(let I=0;I<7;I++){let b=j(new ee(1.3,.1,.6).translate(.85,0,0),e.bronze,0,.3,0);b.rotation.set(.5,I/7*Math.PI*2,0,"YXZ"),P.add(b)}return r.push({o:P,s:1.4}),s.traverse(I=>{I.userData&&I.userData.fx&&a.push(Object.assign({o:I,home:I.position.clone(),rot:I.rotation.y},I.userData.fx))}),s.userData={fx:a,anim:r,mastTop:l+S+3.2,xa:y-M/2,xb:y+M/2,length:o,items:[],conflicts:[],deckZ:()=>l+.35},s}function Am(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:a,fx:o=0,ax:l=0,ybf:c=i,ytf:u=s}=n,h=new ee(1,1,1),d=h.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),g=d.getZ(f),m=x>0,v=p>0,E=v?m?e-o:e:m?t+l:t,y=v?m?u:c:m?s:i;d.setXYZ(f,E,m?a:r,Math.sign(g)*y)}return h.computeVertexNormals(),h}function Kr(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new fi(i);return s.colorSpace=tn,s.anisotropy=8,s}function Rm(n){return Kr(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function M1(n){return Kr(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function S1(n,t){return Kr(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function Cm(n,t,e){let i=kn(n);if(i&&i.v.type!=="combatant"){let X={hullMesh:$u,hullNumberTex:Rm,canvasTex:Kr},tt=i.v.look||{};if(i.v.type==="sub")return Tm(n,t,e,tt);if(i.v.type==="carrier")return Mm(n,t,e,X,tt);if(i.v.type==="lhd")return Sm(n,t,e,X,tt);if(i.v.type==="bb")return Em(n,t,e,X,tt)}let s=i&&i.v.look||{},r=new Xt,a=[],o=t.parts,l=t.h.T,c=n.L,u=n.D,h=n.hull==="mono",d=c<50;r.add($u(o,l,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let f=o[0],p=X=>{let tt=X/c;return n.hull==="cat"?tt<.72?n.B/2:n.B/2*(1-.55*Math.pow((tt-.72)/.28,1.4)):tt<.5?n.B/2*.98:tt<.72?ye.lerp(n.B/2*.98,f.hb(X,u*.999),(tt-.5)/.22):f.hb(X,f.deckH(tt)-.001)},x=X=>h?f.deckH(Math.min(1,Math.max(0,X/c))):Math.max(u,n.hull==="tri"?f.deckH(X/c):0),g=X=>h?f.hb(X,f.deckH(X/c)-.001):p(X);if(!h){let X=new ji,tt=40,lt=[];for(let mt=0;mt<=tt;mt++)lt.push(mt/tt*c*(n.hull==="cat"?.97:.86));X.moveTo(0,-p(0)),lt.forEach(mt=>X.lineTo(mt,-p(mt))),[...lt].reverse().forEach(mt=>X.lineTo(mt,p(mt)));let ft=n.hull==="cat"?u*.62:u*.66,Ct=new Os(X,{depth:u-ft,bevelEnabled:!1});Ct.rotateX(Math.PI/2),Ct.translate(0,u,0),r.add(j(Ct,e.sup))}if(c>=14&&!n.crewless){let X=[],tt=d?.75:1,lt=h?f.stemX(u*.98)-.6:c*(n.hull==="cat"?.95:.84),ft=.25,Ct=Math.max(12,Math.round((lt-ft)/1.5));for(let Bt of[1,-1]){let wt=null;for(let Wt=0;Wt<=Ct;Wt++){let ie=ft+(lt-ft)*Wt/Ct,_e=x(ie),ze=Bt*Math.max(.2,g(ie)-.12),Ze=[ie,_e,ze];if(X.push(ie,_e,ze,ie,_e+tt,ze),wt)for(let Ve of[tt,tt*.5])X.push(wt[0],wt[1]+Ve,wt[2],ie,_e+Ve,ze);wt=Ze}if(Bt===1){let Wt=x(ft),ie=Math.max(.2,g(ft)-.12);for(let _e of[tt,tt*.5])X.push(ft,Wt+_e,ie,ft,Wt+_e,-ie)}}let mt=new ke;mt.setAttribute("position",new de(X,3));let Ut=new Us(mt,e.rail);r.add(Ut)}let m=(X,tt,lt=0,ft=0)=>(X.position.set(tt,x(tt)+ft,lt),r.add(X),X),v=n.off||{},E=[],y=(X,tt)=>(X.traverse(lt=>{lt.userData.slot=tt}),X),M=(X,tt,lt)=>{tt.forEach(ft=>y(ft,X)),E.push({slot:X,objs:tt,base:lt})},S=n.eq.AF||"none",_=S==="heli"?Math.min(26,c*.2):S==="helideck"?Math.min(20,c*.2):S==="uav"?Math.min(13,c*.16):S==="bay"?15:Math.max(5,c*.1),T=S==="heli"?Math.min(15,c*.11):S==="uav"?Math.min(8,c*.08):0,F=c*.01,R=F+_,N=R+T,z=d?c*.6:c*.64,k=s.split?["M1"]:["M1","M2"],w=["M1","M2"].map(X=>$e[k.includes(X)&&n.eq[X]||"none"]),P=Math.max(w[0].len+w[1].len+4,c*.1),I=N+P;z-I<c*.16&&(I=z-c*.16,P=Math.max(2,I-N)),d&&(I=Math.min(I,c*.38)),s.house&&(I=Math.min(I,z-c*s.house));let b=z-I,C=X=>Math.max(.6,g(X)-(d?.35:.6)),L=x(I),O=x(z),H=c<30?0:c<50?1:c<100?2:c<145?3:4,U=s.levels||[1,1,2,2,3][H],W=H<=1?2.2:H===2?2.5:2.7,B=U*W,Y=Math.min(C(I),C(z))*(h?1:.55),Z=Math.min(L,O),it=Z-.3,ht=Y*.1/(B+.3),et=X=>Y-ht*(X-it),rt=n.eq.M==="spy"&&H>0,Mt=H===0?1.2:B*.27,gt=rt?Math.min(Y*.42,3.8):Math.min(Y*.14,1.2),ut=Z+B,q=et(ut);r.add(j(ce([{y:it,x0:I,x1:z,hz:et(it),c:gt},{y:ut,x0:I+.3,x1:z-Mt,hz:q,c:gt*.9}]),e.sup));let at=W*1.05,st=H===0?z:z-Mt-.5,Et=H===0?b*.75:ye.clamp(b*(H===1?.45:.3),4,Math.min(10,st-I-1)),bt=st-Et,zt=ut+(H===0?0:at),Dt=ut-.05,$t=H===0?Mt:at*.28,Gt=q*.99,ne=ye.clamp(Et*.4,2.2,3.6);H>0&&(r.add(j(ce([{y:Dt,x0:st-ne,x1:st,hz:Gt,c:.3},{y:zt,x0:st-ne+.1,x1:st-$t,hz:Gt*.95,c:.25}]),e.sup)),r.add(j(ce([{y:Dt,x0:bt,x1:st-ne+.3,hz:q*.72,c:.4},{y:zt,x0:bt+.25,x1:st-ne+.3,hz:q*.66,c:.35}]),e.sup)),r.add(j(ce([{y:zt-.02,x0:st-ne,x1:st-$t+.45,hz:Gt*.97,c:.3},{y:zt+.14,x0:st-ne,x1:st-$t+.45,hz:Gt*.97,c:.3}]),e.sup)));{let X=H===0?it:Dt,tt=zt-X,lt=H===0?.8:H===1?.95:1.2,ft=zt-.22-lt/2,Ct=(ft-X)/tt,mt=st-$t*Ct,Ut=H===0?ht:Gt*.05/tt,Bt=(H===0?et(ft)-gt*.5:Gt-Gt*.05*Ct)-.25,wt=Math.atan2($t,tt),Wt=j(new Ce(Bt*2,lt),e.win,mt+.03,ft,0);Wt.castShadow=!1,Wt.rotation.y=Math.PI/2,Wt.rotateX(-wt),r.add(Wt);let ie=[],_e=Math.max(3,Math.round(Bt*2/1.15));for(let Ze=1;Ze<_e;Ze++)ie.push(new ee(.06,lt,.09).rotateZ(wt).translate(mt+.06,ft,-Bt+2*Bt*Ze/_e));let ze=H===0?Math.min(b*.35,4):ne-.5;for(let Ze of[1,-1]){let Ve=H===0?et(ft):Gt-Gt*.05*Ct,De=mt-$t*.2-ze/2-.2,Oe=j(new Ce(ze,lt),e.win,De,ft,Ze*(Ve+.03));Oe.castShadow=!1,Oe.rotation.y=Ze>0?0:Math.PI,Oe.rotateX(-Math.atan(Ut)),r.add(Oe);for(let sn=1;sn<Math.max(2,Math.round(ze/1.15));sn++)ie.push(new ee(.09,lt,.06).translate(De-ze/2+ze*sn/Math.max(2,Math.round(ze/1.15)),ft,Ze*(Ve+.05)))}r.add(j(ns(ie),e.sup))}if(H>0){let X=[];for(let lt of[.22,.55])for(let ft=0;ft<Math.min(U,2);ft++){let Ct=I+b*lt+ft*2.2,mt=Z+ft*W+.95;for(let Ut of[1,-1]){let Bt=new Ce(.75,1.75);Bt.rotateX(-Ut*Math.atan(ht)),Ut<0&&Bt.rotateY(Math.PI),Bt.translate(Ct,mt,Ut*(et(mt)+.02)),X.push(Bt)}}let tt=j(ns(X),e.door);tt.castShadow=!1,r.add(tt)}let Q=n.eq.M||"navrad",Te=zt,se=H===0?z-b*.45:bt+Et*.35,xe=bt,Rt=0;if(Q==="aesa"&&H>0){let X=ye.clamp(b*.17,2,H>=4?5.8:5),tt=Math.min(q*.86,H>=4?6:5.2),lt=ye.clamp(c*(H>=4?.1:.09),d?4.5:6,17)+at;se=bt+.4-X,xe=se-X,Rt=tt;let ft=nm(e,a,{x0:se-X,x1:se+X,hz:tt,mh:lt,L:c});ft.position.y=ut-.05,r.add(ft),Te=ut+ft.userData.top}else if(Q==="spy"&&H>0){let X=Z+B*.55,tt=(X-it)/(ut-it),lt=gt*(1-.1*tt),ft=et(X),Ct=Math.min(lt*.6,2.1),mt=z-Mt*tt,Ut=I+.3*tt,Bt=new V,wt=s.aftUp?W:0;if(wt){let De=I+.3,Oe=I+Math.min(b*.32,9);r.add(j(ce([{y:ut-.1,x0:De,x1:Oe,hz:q*.98,c:gt*.85},{y:ut+wt,x0:De+.3,x1:Oe,hz:q*.94,c:gt*.8}]),e.sup))}for(let[De,Oe]of[[mt-lt/2,1],[Ut+lt/2,-1]])for(let sn of[1,-1]){let On=new V(De,X+(Oe<0?wt:0),sn*(ft-lt/2-(Oe<0&&wt?ht*wt:0)));Bt.set(Oe,Oe>0?Mt/(ut-it)*.7+.05:.05,sn).normalize();let Ei=j((()=>{let ni=Zt(Ct,Ct,.3,8);return ni.rotateY(Math.PI/8),ni.rotateX(Math.PI/2),ni})(),e.panel);Ei.position.copy(On).addScaledVector(Bt,.12),Ei.lookAt(On.clone().addScaledVector(Bt,10)),r.add(Ei);let er=j((()=>{let ni=Zt(Ct*1.08,Ct*1.08,.18,8);return ni.rotateY(Math.PI/8),ni.rotateX(Math.PI/2),ni})(),e.sup);er.position.copy(On).addScaledVector(Bt,.02),er.lookAt(On.clone().addScaledVector(Bt,10)),r.add(er)}let Wt=ye.clamp(c*.105,10,18),ie=bt-.5,_e=new V(ie-Wt*.22,ut+Wt,0),ze=(De,Oe,sn)=>{let On=Oe.clone().sub(De),Ei=j(Zt(sn*.7,sn,On.length(),8),e.sup);Ei.position.copy(De).add(Oe).multiplyScalar(.5),Ei.quaternion.setFromUnitVectors(new V(0,1,0),On.normalize()),r.add(Ei)};ze(new V(ie+1.2,ut,0),_e,.45);for(let De of[1,-1])ze(new V(ie-3.4,ut,De*Math.min(q*.6,2.6)),_e,.4);for(let De of[.55,.82]){let Oe=ie+1.2-(ie+1.2-_e.x)*De;r.add(j(new ee(.3,.25,De>.6?6:8),e.sup,Oe,ut+Wt*De,0)),r.add(ti(e,3.5,Oe,ut+Wt*De,De>.6?2.8:3.8),ti(e,3.5,Oe,ut+Wt*De,De>.6?-2.8:-3.8))}let Ze=Ni(e,a,1.8);Ze.position.set(ie+1.2-(ie+1.2-_e.x)*.55+1,ut+Wt*.55+.15,0),r.add(Ze),r.add(j(Zt(.14,.2,4.5,6),e.sup,_e.x,_e.y+2.2,0));let Ve=Ts(e,.55);Ve.position.set(_e.x,_e.y+.1,0),r.add(Ve),se=ie,xe=ie-3.6,Rt=0,Te=_e.y+4.5}else if(Q==="radar2d"&&!d){let X=Math.min(b*.12,3.2),tt=Math.min(q*.55,3),lt=ye.clamp(c*.075,4,10)+at;se=bt+.4-X,xe=se-X,Rt=tt;let ft=sm(e,a,{x0:se-X,x1:se+X,hz:tt,mh:lt,L:c});ft.position.y=ut-.05,r.add(ft),Te=ut+ft.userData.top}else{let X=Q==="radar2d",tt=X?ye.clamp(c*.085,2.2,5):ye.clamp(c*.07,1.4,6),lt=rm(e,a,{x:se,mh:tt,L:c,radar:X});lt.position.y=zt-.05,r.add(lt),Te=zt+lt.userData.top}if(!d){let X=ye.clamp(c*.006,.4,.8),tt=Rt>0&&q-Rt>X*2.2;for(let lt of[1,-1]){let ft=Ts(e,X);ft.position.set(tt?se:bt+.9,tt?ut:zt,lt*(tt?(Rt+q)/2:q*.5)),r.add(ft),r.add(ti(e,ye.clamp(c*.05,3,7),bt+.4,zt,lt*q*.55))}}let ue=0;if(T>0&&s.split){let X=x(R),tt=6,lt=C(R)*.94,ft=lt*.3;for(let Ct of[1,-1]){let mt=Ct*(lt-ft),Ut=ce([{y:X-.25,x0:R,x1:N+.5,hz:ft,c:.4},{y:X+tt,x0:R+.25,x1:N+.2,hz:ft*.9,c:.35}]);Ut.translate(0,0,mt),r.add(j(Ut,e.sup));let Bt=j(new Ce(ft*1.5,tt*.8),e.door,R+.06,X+tt*.4-.05,mt);Bt.rotation.y=-Math.PI/2,Bt.castShadow=!1,r.add(Bt)}if(ue=X+tt,n.eq.M2&&n.eq.M2!=="none"){let Ct=R+T*.5,mt=As(n.eq.M2,e,a,lt-2*ft);mt&&(mt.position.set(Ct,X,0),r.add(mt))}if(n.eq.H&&n.eq.H!=="none"){let Ct=As(n.eq.H,e,a,3);Ct&&(Ct.position.set(R+T*.6,ue,lt-ft),r.add(Ct))}}else if(T>0){let X=S==="heli",tt=x(R),lt=X?6:3.8,ft=Math.min(C(R)*(h?.94:.62),X?7.4:4.6),Ct=Math.min(ft*.14,1.1);r.add(j(ce([{y:tt-.25,x0:R,x1:N+.5,hz:ft,c:Ct},{y:tt+lt,x0:R+.25,x1:N+.2,hz:ft*.9,c:Ct*.8}]),e.sup));let mt=ft*1.45,Ut=lt*.8,Bt=j(new Ce(mt,Ut),e.door,R+.06,tt+Ut/2-.05,0);Bt.rotation.y=-Math.PI/2,Bt.rotateX(-.04),Bt.castShadow=!1,r.add(Bt);let wt=[];for(let Wt=1;Wt<7;Wt++)wt.push(new ee(.04,.05,mt*.98).translate(R+.03,tt+Ut*Wt/7-.05,0));if(wt.push(new ee(.12,.25,mt+.4).translate(R+.02,tt+Ut+.08,0)),r.add(j(ns(wt),e.sup)),ue=tt+lt,n.eq.H&&n.eq.H!=="none"){let Wt=R+T*.55,ie=As(n.eq.H,e,a,C(N));r.add(j(ce([{y:ue-.05,x0:Wt-2.2,x1:Wt+2.2,hz:2.1,c:.6},{y:ue+.55,x0:Wt-2,x1:Wt+2,hz:1.9,c:.5}]),e.sup)),ie&&(ie.position.set(Wt,ue+.55,0),r.add(ie))}}let Yt=["M1","M2"].some(X=>n.eq[X]==="bay"),Jt=T>0&&!Yt&&I-N>3,G=Jt?Math.max(x(N),x(I))+W*(s.house?2:1):0,A=Jt?Math.min(Y,C(N)*(h?.94:.62)):0;if(Jt){let X=Math.min(x(N),x(I))-.3,tt=A*.1/(B+.3);r.add(j(ce([{y:X,x0:N+.3,x1:I+.3,hz:A,c:.3},{y:G,x0:N+.3,x1:I+.3,hz:A-tt*(G-X),c:.3}]),e.sup)),r.add(j(new ee(I-N,.04,(A-tt*(G-X))*1.9).translate((I+N)/2+.3,G+.01,0),e.deckDark))}let ot=X=>Jt&&X>N-1&&X<I+1?G-x(X):0;if(!d){let X=xe-.8,tt=H>=4?2:1,lt=q*(H>=4?.4:.46),ft=ye.clamp(c*.04,2.5,7),Ct=ye.clamp(b*(tt===2?.16:.24),3,10),mt=s.funnelGap?s.funnelGap*c:1.2,Ut=X-(I+1);!s.funnelGap&&tt*Ct+(tt-1)*1.2>Ut&&(Ct=Math.max(2.4,(Ut-(tt-1)*1.2)/tt)),s.funnelGap&&(Ct=Math.min(Ct,7));for(let Bt=0;Bt<tt;Bt++){let wt=X-Ct/2-Bt*(Ct+mt),Wt=wt-Ct/2>I-.5,ie=Wt?ut-.05:Jt&&wt>N?G-.05:x(wt),_e=im(e,Ct,Wt?lt:Math.min(lt,A*.75||lt),ft*(Bt?.92:1)+(Wt?0:ut-ie)*.55);_e.position.set(wt,ie,0),r.add(_e)}}if(S==="heli"||S==="helideck"||S==="uav"){let X=C(F+_/2)*2*.98,tt=j(new Ce(_,X),new ln({map:S1(_,X),roughness:.85,metalness:.05}));tt.rotation.x=-Math.PI/2,tt.position.set(F+_/2,x(F+_/2)+.04,0),tt.castShadow=!1,r.add(tt),m(S!=="uav"?jr(e):fm(e),F+_*.5)}else if(S!=="none"){let X=F+_*.55,tt=X+(v.AF||0),lt=As(S,e,a,C(tt),!0);lt&&(m(lt,tt),M("AF",[lt],X))}let Pt=z+(c-z)*(d?.42:.4),St=z+Math.max(2.5,(c-z)*.11);if(n.eq.A&&n.eq.A!=="none"){let X=Pt+(v.A||0),tt=As(n.eq.A,e,a,C(X));tt&&(m(tt,X),M("A",[tt],Pt))}if(n.eq.B&&n.eq.B!=="none"){let X=St+(v.B||0),tt=As(n.eq.B,e,a,C(X)),lt=$e[n.eq.B];if(tt)if(lt.kind!=="vls"){let ft=Math.max(2.5,lt.len*.7),Ct=j(Am({x0:X-ft/2,x1:X+ft/2,yb:Math.min(C(X),2.6),z0:x(X)-.2,z1:x(X)+1.6,fx:.5}),e.sup);r.add(Ct),m(tt,X,0,1.6),M("B",[tt,Ct],St)}else m(tt,X+lt.len*.25),M("B",[tt],St)}if(!d&&c>=60&&n.eq.A&&n.eq.A!=="none"&&$e[n.eq.A].kind!=="vls"){let X=$e[n.eq.A],tt=Pt+(v.A||0)+Math.max(X.len*.45,2.5)+1.2;if(tt<c*.9){let ft=Math.min(g(tt)*.85,6),Ct=ft/Math.sin(1),mt=ye.clamp(c*.008,.7,1.3),Ut=x(tt)+mt/2-.05;for(let Bt of[1,-1]){let wt=j(new ee(Ct,mt,.14).translate(-Ct/2,0,0),e.sup,tt,Ut,0);wt.rotation.y=Bt*1,r.add(wt)}}}if(n.eq.BR&&n.eq.BR!=="none"){let X=As(n.eq.BR,e,a,Y);X&&(X.position.set(st-(H===0?1.2:1.9),zt,0),r.add(X))}let kt=I-1;k.forEach(X=>{let tt=n.eq[X];if(!tt||tt==="none")return;let lt=$e[tt],ft=Math.max(lt.len,3),Ct=kt-ft/2,mt=Ct+(v[X]||0);if(kt-=ft+1.5,tt==="bay"){let Bt=m(po(e),mt,-1.4),wt=m(po(e),mt,1.4);M(X,[Bt,wt],Ct);return}let Ut=As(tt,e,a,C(mt));Ut&&(m(Ut,mt,0,ot(mt)),M(X,[Ut],Ct))});let Ft=Array.isArray(n.eq.SD)?n.eq.SD:[];if(Ft.includes("rhib")){let X=d?ye.clamp(c*.12,3.8,5.5):ye.clamp(c*.055,6,9.5),tt=X*.18,lt=I+b*(d?.3:.35),ft=Z+(d?.35:W*.5),Ct=Z-.3,mt=Z+B,Ut=(Y-Y*.9)/(mt-Ct),Bt=Wt=>Y-(Y-Y*.9)*(Wt-Ct)/(mt-Ct),wt=Math.min(B-(ft-Z)-.25,X*.22+.9);for(let Wt of[-1,1]){let ie=Bt(ft+wt/2),_e=dm(e,X);_e.position.set(lt,ft+X*.12,Wt*(ie+tt*.45)),r.add(_e),_e.userData.fx={kind:"boat",side:Wt,len:X,out:tt*2.4};let ze=j(new Ce(X*1.18,wt),e.door,lt,ft+wt/2-.2,Wt*(ie+.03));ze.castShadow=!1,ze.rotation.y=Wt>0?0:Math.PI,ze.rotateX(-Math.atan(Ut)),r.add(ze);let Ze=ft+wt-.1;for(let Ve of[-.3,.3])r.add(j(new ee(.22,.22,tt*2.1),e.sup,lt+Ve*X,Ze,Wt*(Bt(Ze)+tt*.9))),r.add(j(Zt(.025,.025,Ze-ft-X*.15,4),e.metal,lt+Ve*X,(Ze+ft+X*.15)/2,Wt*(ie+tt*.45)));if(d)break}}if(Ft.includes("tt3"))for(let X of[-1,1]){let tt=hm(e),lt=I-2.2;tt.position.set(lt,x(lt)+ot(lt),X*((Jt?A*.9:C(I))-1.2)),tt.rotation.y=X*.5,r.add(tt)}if(Ft.includes("decoy"))for(let X of[-1,1]){let tt=um(e);tt.position.set(H===0?I+.8:bt-.9,Z+B,X*(et(Z+B)-.7)),r.add(tt)}let _t=n.eq.SN||"none";if(_t==="sonarH"||_t==="sonarHT"){let X=j(new jn(1,20,12),e.hull,c*.83,-.35,0);X.scale.set(Math.min(6,c*.05),Math.min(1.6,c*.011),Math.min(1.6,c*.011)),r.add(X)}if(_t==="sonarT"||_t==="sonarHT"){let X=j(Am({x0:.4,x1:4.6,yb:1.2,yt:1,z0:x(2.5)-.1,z1:x(2.5)+1.6,fx:.4}),e.sup);(S==="none"||S==="bay")&&r.add(X)}if(n.num){let X=Rm(String(n.num).slice(0,4)),tt=c*(d?.78:.82),lt=x(tt),ft=lt-l,Ct=Math.max(.5,Math.min(ft*.62,d?1.2:4.5)),mt=l+ft*.55,Ut=new ln({map:X,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Bt=n.hull==="cat"?u*.62:u*.66;for(let wt of[1,-1]){let Wt=n.hull==="cat"?o.reduce((Ve,De)=>wt*De.y0>wt*Ve.y0?De:Ve):f,ie=(Ve,De)=>{let Oe=Wt.y0*wt+Wt.hb(Ve-Wt.x0,De-Wt.z0);return!h&&De>Bt&&Ve<c*(n.hull==="cat"?.97:.86)&&(Oe=Math.max(Oe,p(Ve))),Oe};if(ie(tt,mt)<=.1)continue;let _e=new Ce(Ct*2,Ct,16,6),ze=_e.attributes.position;for(let Ve=0;Ve<ze.count;Ve++){let De=ze.getX(Ve),Oe=ze.getY(Ve),sn=tt+De*wt,On=mt+Oe;ze.setXYZ(Ve,sn,On,wt*(ie(sn,On)+.06))}_e.computeVertexNormals();let Ze=new Re(_e,Ut);Ze.renderOrder=2,r.add(Ze)}}if(n.name&&h){let X=M1(n.name.slice(0,24)),tt=Math.min(f.hb(.05,u*.95)*1.6,14),lt=tt/8,ft=new Re(new Ce(tt,lt),new ln({map:X,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ft.position.set(-.03,Math.min(u*.86,l+(u-l)*.6),0),ft.rotation.y=-Math.PI/2,r.add(ft)}let vt=[{id:"house",a:I,b:z}];T>0&&vt.push({id:"hangar",a:R,b:N}),(S==="heli"||S==="helideck"||S==="uav")&&vt.push({id:"flight",a:F,b:R});let Nt=new di,J=E.map(X=>(Nt.makeEmpty(),X.objs.forEach(tt=>Nt.expandByObject(tt)),{slot:X.slot,base:X.base,a:Nt.min.x,b:Nt.max.x,z:Nt.min.y,w:Math.max(Math.abs(Nt.min.z),Math.abs(Nt.max.z)),objs:X.objs,bad:[]}));J.forEach((X,tt)=>{vt.forEach(ft=>{!(X.slot==="AF"&&ft.id==="flight")&&X.a<ft.b-.3&&X.b>ft.a+.3&&X.bad.push(ft.id)}),J.forEach((ft,Ct)=>{Ct!==tt&&X.a<ft.b-.2&&X.b>ft.a+.2&&X.bad.push("item:"+ft.slot)});let lt=(X.a+X.b)/2;(X.b>f.stemX(x(Math.min(c,X.b)))-.3||X.w>g(Math.min(c*.999,X.b))+.4||X.a<.2)&&X.bad.push("edge")});let yt=J.filter(X=>X.bad.length);yt.forEach(X=>{let tt=new di;X.objs.forEach(mt=>tt.expandByObject(mt));let lt=tt.getSize(new V),ft=tt.getCenter(new V),Ct=new Re(new ee(lt.x+.4,lt.y+.4,lt.z+.4),new Yi({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));Ct.position.copy(ft),Ct.userData.slot=X.slot,Ct.userData.warn=!0,r.add(Ct)});let xt=[];return r.traverse(X=>{X.userData&&X.userData.fx&&xt.push(Object.assign({o:X,home:X.position.clone(),rot:X.rotation.y},X.userData.fx))}),r.userData={fx:xt,anim:a,mastTop:Te,xa:I,xb:z,length:c,items:J.map(({objs:X,...tt})=>tt),conflicts:yt.map(X=>({slot:X.slot,bad:X.bad})),deckZ:x},r}function As(n,t,e,i,s){let r=$e[n];if(!r)return null;switch(r.kind){case"gun":return am(t,r.cal,s);case"rws":return om(t,!r.small,s);case"ciws":return fo(t);case"sam":return Vc(t);case"vls":return lm(t,r.cells,i*1.4);case"ssm":return cm(t,r.n);case"eoir":return em(t);case"radar":return Ni(t,e,2.4);case"bay":{let a=new Xt,o=po(t);o.position.z=-1.4;let l=po(t);return l.position.z=1.4,a.add(o,l),a}default:return null}}function Pm(n,t,e){let i=t[n]||t.haze,s=Kr(256,256,(o,l,c)=>{let u=o.createImageData(l,c);for(let h=0;h<u.data.length;h+=4){let d=200+Math.random()*55;u.data[h]=u.data[h+1]=u.data[h+2]=d,u.data[h+3]=255}o.putImageData(u,0,0)});s.colorSpace=xi,s.wrapS=s.wrapT=$i,s.repeat.set(6,6);let r=o=>new ln(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},o)),a=Kr(256,256,(o,l,c)=>{o.fillStyle="#4b5258",o.fillRect(0,0,l,c),o.fillStyle="#1b1e21";for(let u=0;u<4;u++)for(let h=0;h<5;h++)o.beginPath(),o.arc(30+h*49,40+u*58,18,0,7),o.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new re(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:Nn}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new re(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new ln({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new ln({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:Nn}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new Lr({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new ln({map:a,roughness:.7}),jet:r({color:"#8b939a",roughness:.5}),teak:r({color:"#6e6149",roughness:.88,metalness:0,side:Nn}),subBody:r({vertexColors:!0,color:"#ffffff",roughness:.75,metalness:.05}),subHull:r({color:"#1c1f22",roughness:.75,metalness:.05}),subFin:r({color:"#1c1f22",roughness:.75,metalness:.05,side:Nn}),bronze:r({color:"#9c7a45",roughness:.35,metalness:.8})}}var Im={type:"change"},nd={type:"start"},Dm={type:"end"},$c=new ms,Lm=new vn,w1=Math.cos(70*ye.DEG2RAD),un=new V,Vn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,qc=class extends Ya{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ms.ROTATE,TWO:Ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Yn,this._lastTargetPosition=new V,this._quat=new Yn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Or,this._sphericalDelta=new Or,this._scale=1,this._panOffset=new V,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new V,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=E1.bind(this),this._onPointerUp=A1.bind(this),this._onContextMenu=N1.bind(this),this._onMouseWheel=P1.bind(this),this._onKeyDown=I1.bind(this),this._onTouchStart=L1.bind(this),this._onTouchMove=D1.bind(this),this._onMouseDown=R1.bind(this),this._onMouseMove=C1.bind(this),this._interceptControlDown=k1.bind(this),this._interceptControlUp=F1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Im),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;un.copy(e).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Vn:i>Math.PI&&(i-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),e.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=un.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($c.origin.copy(this.object.position),$c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($c.direction))<w1?this.object.lookAt(this.target):(Lm.setFromNormalAndCoplanarPoint(this.object.up,this.target),$c.intersectPlane(Lm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(Im),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){un.setFromMatrixColumn(e,0),un.multiplyScalar(-t),this._panOffset.add(un)}_panUp(t,e){this.screenSpacePanning===!0?un.setFromMatrixColumn(e,1):(un.setFromMatrixColumn(e,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(t),this._panOffset.add(un)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function E1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function T1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dm),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function R1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Fe.DOLLY;break;case bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}break;case bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(nd)}function C1(n){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function P1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(n.preventDefault(),this.dispatchEvent(nd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Dm))}function I1(n){this.enabled!==!1&&this._handleKeyDown(n)}function L1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ms.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(n),this.state=Fe.TOUCH_ROTATE;break;case Ms.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(n),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case Ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Fe.TOUCH_DOLLY_PAN;break;case Ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(nd)}function D1(n){switch(this._trackPointer(n),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Fe.NONE}}function N1(n){this.enabled!==!1&&n.preventDefault()}function k1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xc=class extends Re{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,u=e.sunDirection!==void 0?e.sunDirection:new V(.70707,.70707,0),h=new re(e.sunColor!==void 0?e.sunColor:16777215),d=new re(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new V(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:Pi,g=e.fog!==void 0?e.fog:!1,m=new vn,v=new V,E=new V,y=new V,M=new Le,S=new V(0,0,-1),_=new Ge,T=new V,F=new V,R=new Ge,N=new Le,z=new yn,k=new Dn(s,r,{type:Kn}),w={name:"MirrorShader",uniforms:qs.merge([Vt.fog,Vt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Le},sunColor:{value:new re(8355711)},sunDirection:{value:new V(.70707,.70707,0)},eye:{value:new V},waterColor:{value:new re(5592405)}}]),vertexShader:`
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
				}`},P=new zn({name:w.name,uniforms:qs.clone(w.uniforms),vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,lights:!0,side:x,fog:g});P.uniforms.mirrorSampler.value=k.texture,P.uniforms.textureMatrix.value=N,P.uniforms.alpha.value=o,P.uniforms.time.value=l,P.uniforms.normalSampler.value=c,P.uniforms.sunColor.value=h,P.uniforms.waterColor.value=d,P.uniforms.sunDirection.value=u,P.uniforms.distortionScale.value=p,P.uniforms.eye.value=f,i.material=P,i.onBeforeRender=function(I,b,C){if(E.setFromMatrixPosition(i.matrixWorld),y.setFromMatrixPosition(C.matrixWorld),M.extractRotation(i.matrixWorld),v.set(0,0,1),v.applyMatrix4(M),T.subVectors(E,y),T.dot(v)>0)return;T.reflect(v).negate(),T.add(E),M.extractRotation(C.matrixWorld),S.set(0,0,-1),S.applyMatrix4(M),S.add(y),F.subVectors(E,S),F.reflect(v).negate(),F.add(E),z.position.copy(T),z.up.set(0,1,0),z.up.applyMatrix4(M),z.up.reflect(v),z.lookAt(F),z.far=C.far,z.updateMatrixWorld(),z.projectionMatrix.copy(C.projectionMatrix),N.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),N.multiply(z.projectionMatrix),N.multiply(z.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(v,E),m.applyMatrix4(z.matrixWorldInverse),_.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let L=z.projectionMatrix;R.x=(Math.sign(_.x)+L.elements[8])/L.elements[0],R.y=(Math.sign(_.y)+L.elements[9])/L.elements[5],R.z=-1,R.w=(1+L.elements[10])/L.elements[14],_.multiplyScalar(2/_.dot(R)),L.elements[2]=_.x,L.elements[6]=_.y,L.elements[10]=_.z+1-a,L.elements[14]=_.w,f.setFromMatrixPosition(C.matrixWorld);let O=I.getRenderTarget(),H=I.xr.enabled,U=I.shadowMap.autoUpdate;i.visible=!1,I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(k),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(b,z),i.visible=!0,I.xr.enabled=H,I.shadowMap.autoUpdate=U,I.setRenderTarget(O);let W=C.viewport;W!==void 0&&I.state.viewport(W)}}};var go=class n extends Re{constructor(){let t=n.SkyShader,e=new zn({name:t.name,uniforms:qs.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:bn,depthWrite:!1});super(new ee(1,1,1),e),this.isSky=!0}};go.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var U1=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Mi=(n,t,e)=>U1((n-t)/(e-t));function Nm(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new fi(t);return s.colorSpace=tn,s}function km(n){let t=Nm("smoke"),e=Nm("flash"),i=[],s=[];function r(b){let C=s.pop(),L=b.kind==="flash";C||(C=new Ir(new Fs({transparent:!0,depthWrite:!1})));let O=C.material;O.map=L?e:t,O.blending=L?Ji:Ss,O.color.set(b.color||(L?16777215:14672870)),O.opacity=b.alpha==null?.8:b.alpha,O.toneMapped=!L,O.needsUpdate=!0,O.rotation=Math.random()*6.3,C.position.copy(b.p),C.scale.setScalar(b.s||1),C.renderOrder=L?5:4,n.add(C),i.push({sp:C,v:(b.v||new V).clone(),age:0,life:b.life||2,s0:b.s||1,grow:b.grow==null?2:b.grow,a0:O.opacity,drag:b.drag==null?.6:b.drag,rise:b.rise||0})}function a(b){for(let C=i.length-1;C>=0;C--){let L=i[C];L.age+=b;let O=L.age/L.life;if(O>=1){n.remove(L.sp),s.push(L.sp),i.splice(C,1);continue}L.v.multiplyScalar(Math.max(0,1-L.drag*b)),L.v.y+=L.rise*b,L.sp.position.addScaledVector(L.v,b),L.sp.scale.setScalar(L.s0*(1+L.grow*O)),L.sp.material.opacity=L.a0*(1-O)*(O<.08?O/.08:1)}}let o=null,l=null,c=[],u=[],h=!1,d=!1,f=new V,p=new V;function x(){u=[],h=!1,d=!1,c.forEach(b=>{b.o.position.copy(b.home),b.o.rotation.set(0,b.rot,0),b.kind==="gun"&&(b.pv.rotation.z=.06,b.pv.position.x=b.px)}),i.forEach(b=>{n.remove(b.sp),s.push(b.sp)}),i.length=0,y.forEach(b=>n.remove(b)),y.length=0}function g(b,C){x(),o=b,l=C,c=b&&b.userData.fx||[]}let m=b=>c.filter(C=>C.kind===b);function v(b){let C=m("heli")[0];if(!C)return;let L=C.o.position.clone(),O=l.B||l.L/7,H=C.alt,U=new V(C.home.x+l.L*.1,C.home.y+H,O/2+Math.max(9,l.L*.07)),W=0;h=b,u=u.filter(B=>B.tag!=="heli"),u.push({tag:"heli",it:C,step(B){W+=B;let Y=b?Math.min(1,W/2.2):1-Mi(W,9,12);if(C.rotor.rotation.y+=B*22*Y,C.tail&&(C.tail.rotation.z+=B*60*Y),b){let rt=Mi(W,2.5,5),Mt=Mi(W,5,11),gt=C.home.clone();return gt.y+=6*rt,gt.lerp(U,Mt),gt.y=C.home.y+6*rt+(U.y-C.home.y-6)*Mt,gt.y+=Math.sin(W*1.3)*.25*Mt,C.o.position.copy(gt),C.o.rotation.z=-.12*Math.sin(Math.PI*Mt),C.o.rotation.x=.1*Math.sin(Math.PI*Mt),W>2&&W<5.5&&Math.random()<B*22&&(C.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let Z=Mi(W,0,6),it=Mi(W,6,9),ht=C.home.clone();ht.y+=6;let et=L.clone().lerp(ht,Z);return et.y=L.y+(ht.y-L.y)*Z-6*it,C.o.position.copy(et),C.o.rotation.z=.1*Math.sin(Math.PI*Z),C.o.rotation.x=-.08*Math.sin(Math.PI*Z),W>12.5}})}function E(){let b=m("gun").sort((B,Y)=>Y.cal-B.cal)[0];if(!b)return;u=u.filter(B=>B.tag!=="gun"),b.o.rotation.y=b.rot,b.pv.rotation.z=.06;let C=b.rot===0?-.5:.5,L=ye.clamp(b.cal/76,.4,2),O=[1.6,2.5,3.4],H=0,U=0;u.push({tag:"gun",step(B){H+=B;let Y=Mi(H,0,1.4)*(1-Mi(H,4.6,6));b.o.rotation.y=b.rot+C*Y,b.pv.rotation.z=.06+.16*Y;let Z=0;return O.forEach((it,ht)=>{let et=H-it;et>=0&&et<.45&&(Z=Math.max(Z,et<.05?et/.05:1-(et-.05)/.4)),et>=0&&U<=ht&&(U=ht+1,W())}),b.pv.position.x=b.px-Z*.3*L,H>6.2}});function W(){b.pv.updateWorldMatrix(!0,!1);let B=b.pv.localToWorld(new V(b.muzzle+.2,0,0)),Y=b.pv.localToWorld(new V(b.muzzle+1.2,0,0)).sub(B).normalize();r({kind:"flash",p:B.clone().addScaledVector(Y,1.5*L),s:7*L,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:B.clone().addScaledVector(Y,4.5*L),s:5*L,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:B.clone(),s:3*L,life:.1,grow:.2,alpha:.9});for(let Z=0;Z<14;Z++)r({p:B.clone().addScaledVector(Y,(1+Z*.55)*L),v:Y.clone().multiplyScalar((8-Z*.6)*L).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+Z*.25)*L,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let y=[],M=0;function S(b){let C=new Xt,L=b*.045,O=new ln({color:15264488,roughness:.5}),H=new ln({color:2764080,roughness:.6}),U=new Re(new xs(L,L,b*.82,10),O);U.position.y=b*.41,C.add(U);let W=new Re(new Ca(L,b*.18,10),H);W.position.y=b*.91,C.add(W);for(let Y=0;Y<4;Y++){let Z=new Re(new ee(L*2.6,b*.1,.04),O);Z.position.y=b*.06,Z.rotation.y=Y*Math.PI/2,Z.position.x=Math.cos(Y*Math.PI/2)*L,Z.position.z=-Math.sin(Y*Math.PI/2)*L,C.add(Z)}let B=new Ir(new Fs({map:e,blending:Ji,transparent:!0,depthWrite:!1,toneMapped:!1}));return B.scale.set(L*9,L*16,1),B.position.y=-L*5,C.add(B),C.userData.flame=B,C}function _(){let b=m("vls")[0],C=o.localToWorld(new V(1,0,0)).sub(o.localToWorld(new V(0,0,0))).normalize();if(b){let W=b.cells[M++*5%b.cells.length];b.o.updateWorldMatrix(!0,!1);let B=b.o.localToWorld(new V(W[0],b.top,W[1]));return T(B,new V(0,1,0),p.copy(C).setY(.35).normalize().clone(),!0)}let L=m("ssm")[0];if(!L)return;let O=L.racks[M++%L.racks.length];O.rack.updateWorldMatrix(!0,!1);let H=O.rack.localToWorld(new V(O.x,O.y,O.z)),U=O.rack.localToWorld(new V(O.x,O.y,O.z+1)).sub(H).normalize();T(H,U,U.clone().setY(.06).normalize(),!1)}function T(b,C,L,O){let H=O?5.6:5,U=S(H);U.position.copy(b).addScaledVector(C,O?-H*.6:-H*.5),n.add(U),y.push(U);for(let rt=0;rt<4;rt++)r({kind:"flash",p:b.clone().addScaledVector(C,.6+rt*.4),s:4-rt*.6,life:.35,grow:.8,alpha:1});for(let rt=0;rt<(O?22:14);rt++){let Mt=Math.random()*6.3,gt=3+Math.random()*7;r({p:b.clone().addScaledVector(C,O?.5:-1),v:p.set(Math.cos(Mt)*gt,1+Math.random()*5,Math.sin(Mt)*gt).addScaledVector(C,O?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let W=0,B=O?0:25,Y=0,Z=U.position,it=C.clone(),ht=new V(0,1,0),et=O?1.1:.5;u.push({tag:"msl"+M,step(rt){if(W+=rt,U.parent){for(B=Math.min(320,B+rt*(W<1.3?30:140)),W>et&&it.copy(C).lerp(L,Math.min(1,(W-et)/1.8)).normalize(),Z.addScaledVector(it,B*rt),U.quaternion.setFromUnitVectors(ht,it),U.userData.flame.scale.y=H*.045*(14+Math.random()*6),Y+=rt;Y>.022;)Y-=.022,r({p:Z.clone().addScaledVector(it,-H*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,W*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(Z.length()>2600||W>9)&&(n.remove(U),y.splice(y.indexOf(U),1))}return!U.parent&&W>9}})}function F(){let b=m("boat");if(!b.length)return;let C=b.find(Y=>Y.side>0)||b[0];if(d)return;d=!0;let L=l.T,O=C.side,H=C.home.clone(),U=0,W=0,B=H.clone();B.z+=O*C.out,u.push({tag:"boat",step(Y){U+=Y;let Z=C.o.position;if(U<6)return Z.copy(H).lerp(B,Mi(U,0,1.5)),Z.y=H.y+(L+.15-H.y)*Mi(U,1.6,5.5),C.o.rotation.x=.04*Math.sin(U*3)*Mi(U,1.6,2.2)*(1-Mi(U,5,5.5)),!1;let it=U-6,ht=Math.min(1,it/14),et=6*it+2.2*it*it,rt=O*Math.min(.9,it*.12);for(Z.x=B.x+Math.cos(rt)*et*.9,Z.z=B.z+O*Math.sin(Math.abs(rt))*et*.8,Z.y=L+.15+Math.sin(U*2.2)*.08,C.o.rotation.y=C.rot-rt*.9,C.o.rotation.z=.08*Math.min(1,it/2),W+=Y;W>.06;)W-=.06,C.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*C.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return ht>=1}})}function R(b){let C=S(4.5*b);return C.traverse(L=>{L.isMesh&&(L.material=L.material.clone(),L.material.color.set(3817284))}),C}function N(b,C,L=1){for(let O=0;O<(C?6:3);O++)r({kind:"flash",p:b.clone().add(p.set((Math.random()-.5)*3*L,Math.random()*2*L,(Math.random()-.5)*3*L)),s:((C?14:7)-O)*L,life:.5,grow:1.4,alpha:1});for(let O=0;O<(C?16:7);O++){let H=Math.random()*6.3,U=(4+Math.random()*(C?10:6))*L;r({p:b.clone(),v:p.set(Math.cos(H)*U,(2+Math.random()*5)*L,Math.sin(H)*U),s:(C?6:3.5)*L,life:C?6:3,alpha:.7,grow:3,drag:.7,rise:.8*L,color:C?5593179:10396583})}}function z(b,C){if(!o)return;x(),o.updateWorldMatrix(!0,!1);let L=l.L,O=o.localToWorld(new V(L/2,l.D,0)),H=C.R0,U=C.sup?4:7,W=H/220,B=()=>{let et=m("vls")[0];return et?(et.o.updateWorldMatrix(!0,!1),et.o.localToWorld(new V(et.cells[0][0],et.top,et.cells[0][1]))):O.clone().setY(O.y+4)},Y=(et,rt)=>O.clone().addScaledVector(rt,et),Z=.5+Math.random()*.6,it={lr:()=>.5+Math.random()*.25,sr:()=>.22+Math.random()*.1,ciws:()=>.06+Math.random()*.03,aa:()=>.12+Math.random()*.05,decoy:()=>.16,hit:()=>0},ht=0;b.forEach((et,rt)=>{let Mt=Z+(rt%2?1:-1)*Math.ceil(rt/2)*.09,gt=new V(Math.cos(Mt),0,Math.sin(Mt)),ut=rt*.28;if(et==="cap"){let se=Y(H*1.05,gt).setY((90+Math.random()*40)*W),xe=ut+.3+ht++*.15,Rt=0,ue=!1;u.push({tag:"cap",step(Yt){return Rt+=Yt,!ue&&Rt>xe&&(ue=!0,N(se,!1,W*1.5)),ue}});return}let q=R(W);q.visible=!1,n.add(q),y.push(q);let at=it[et]?it[et]():0,st=new V(-gt.z,0,gt.x),Et=et==="hit"?O.clone().addScaledVector(gt,l.B*.3).setY(l.D*.6+2):Y(H*at,gt).setY(6*W),bt=Y(H,gt).setY(7*W),zt=ut+U*(1-at),Dt=0,$t=!1,Gt=!1,ne=0,Q=et==="lr"?2.6:1.4,Te=et==="ciws"||et==="aa";u.push({tag:"raid",step(se){if(Dt+=se,Dt<ut)return!1;let xe=Math.min(1,(Dt-ut)/(zt-ut));if(!Gt){if(q.visible=!0,et==="decoy"&&xe>.85){let Rt=(xe-.85)/.15;q.position.copy(bt).lerp(Et,xe).addScaledVector(st,Rt*H*.06),q.position.y=(6-Rt*7)*W}else q.position.copy(bt).lerp(Et,xe);for(q.quaternion.setFromUnitVectors(f.set(0,1,0),p.copy(Et).sub(bt).normalize()),ne+=se;ne>.05;)ne-=.05,r({p:q.position.clone(),s:1.4*W,life:1.6,alpha:.45,grow:2.4,drag:.3,color:15132904})}if((et==="lr"||et==="sr")&&!$t&&Dt>zt-Q){$t=!0;let Rt=B(),ue=S(3.2*Math.max(1,W*.7));n.add(ue),y.push(ue);let Yt=0;for(let Jt=0;Jt<4;Jt++)r({kind:"flash",p:Rt.clone(),s:4-Jt*.6,life:.35,grow:.8,alpha:1});u.push({tag:"int",step(Jt){Yt+=Jt;let G=Math.min(1,Yt/Q),A=Math.sin(G*Math.PI)*(et==="lr"?H*.08:15);return ue.position.copy(Rt).lerp(Et,G),ue.position.y+=A,ue.quaternion.setFromUnitVectors(f.set(0,1,0),p.copy(Et).sub(Rt).normalize().setY(Math.cos(G*Math.PI)*.6).normalize()),r({p:ue.position.clone(),s:1.2*Math.max(1,W*.8),life:1.8,alpha:.5,grow:2.4,drag:.3,color:15790320}),G>=1?(n.remove(ue),y.splice(y.indexOf(ue),1),!0):!1}})}if(Te&&Dt>zt-1&&!Gt){let Rt=O.clone().addScaledVector(gt,l.B*.4).setY(l.D+2);for(let ue=0;ue<2;ue++){let Yt=Math.random();r({kind:"flash",p:Rt.clone().lerp(q.position,Yt),s:(et==="aa"?2.2:1.2)*Math.max(1,W*.6),life:.12,grow:.2,alpha:.9,color:16765562})}}if(xe>=1&&!Gt)if(Gt=!0,n.remove(q),y.splice(y.indexOf(q),1),et==="decoy")for(let Rt=0;Rt<8;Rt++)r({p:q.position.clone().setY(.5),v:p.set((Math.random()-.5)*4*W,(6+Math.random()*6)*W,(Math.random()-.5)*4*W),s:3*W,life:2.5,alpha:.8,grow:1.5,drag:.6,rise:-4,color:16777215});else if(et==="hit"){N(q.position,!0,Math.max(1,W*.5));let Rt=q.position.clone(),ue=0,Yt=0;u.push({tag:"fire",step(Jt){for(ue+=Jt,Yt+=Jt;Yt>.12;)Yt-=.12,r({p:Rt.clone(),v:p.set(Math.random()-.5,3+Math.random()*2,Math.random()-.5),s:4,life:5,alpha:.55,grow:3,drag:.2,rise:.6,color:4014147}),Math.random()<.3&&r({kind:"flash",p:Rt.clone(),s:3,life:.3,grow:.5,alpha:.9});return ue>9}})}else N(q.position,!1,W);return Gt&&Dt>zt+.5}})})}function k(b){if(!o)return;let C=Math.min(b,12);for(let L=0;L<C;L++)u.push({tag:"sal",t:0,step(O){return this.t+=O,this.t>L*.45?(_(),!0):!1}})}function w(b){for(let C=u.length-1;C>=0;C--)u[C].step(b)&&u.splice(C,1);a(b)}function P(b){o&&(b==="heli"?v(!h):b==="gun"?E():b==="vls"?_():b==="boat"?F():b==="reset"&&x())}function I(){let b=new Set(c.map(L=>L.kind)),C=m("heli")[0];return{heli:b.has("heli"),drone:!!(C&&C.alt<14),gun:b.has("gun"),vls:b.has("vls")||b.has("ssm"),boat:b.has("boat")}}return{setShip:g,update:w,play:P,reset:x,avail:I,raid:z,salvo:k,get air(){return h},get boatOut(){return d},get busy(){return u.length>0}}}function Fm(n,t){let e=new Lc({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=Za,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=zs,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new Cr,s=new yn(38,16/9,.3,3e4),r=new qc(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let a=new go;a.scale.setScalar(2e4);let o=a.material.uniforms;o.turbidity.value=3,o.rayleigh.value=1.2,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.cloudCoverage&&(o.cloudCoverage.value=.14,o.cloudDensity.value=.3);let l=new Wr(e),c=new Cr,u=null,h=new Ha().load(t+"assets/img/waternormals.jpg",q=>{q.wrapS=q.wrapT=$i});h.wrapS=h.wrapT=$i;let d=null,f=0;function p(q){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new Xc(new Ce(24e3,24e3),{textureWidth:q,textureHeight:q,waterNormals:h,sunDirection:new V,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=q}p(512);let x=new Ur(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let g=new Va(14543348,5597562,1.1);i.add(g);let m=new Ur(14083314,.9);i.add(m,m.target);let v=new Xt;i.add(v);let E=new Xt;v.add(E);let y=km(i),M=null,S=100,_=4,T=10;function F(q){let at=document.createElement("canvas");at.width=512,at.height=256;let st=at.getContext("2d");st.fillStyle="#000",st.fillRect(0,0,512,256);for(let Dt=0;Dt<2600;Dt++){let $t=Math.random(),Gt=q==="wake"?.08+$t*.92:.25+$t*.75,ne=.5+(Math.random()-.5)*Gt*(q==="wake"?1:.9),Q=(q==="wake"?(1-$t)*.5:(1-$t)*.6)*Math.random();st.fillStyle=`rgba(255,255,255,${Q})`,!(q==="bow"&&$t<.04)&&(st.beginPath(),st.ellipse($t*512,ne*256,3+Math.random()*10,1+Math.random()*3,0,0,7),st.fill())}let Et=st.createLinearGradient(0,0,512,0),bt=st.createLinearGradient(0,0,0,256);for(let[Dt,$t,Gt]of[[Et,.12,.88],[bt,.25,.75]])Dt.addColorStop(0,"rgba(0,0,0,1)"),Dt.addColorStop($t,"rgba(0,0,0,0)"),Dt.addColorStop(Gt,"rgba(0,0,0,0)"),Dt.addColorStop(1,"rgba(0,0,0,1)");if(st.fillStyle=bt,st.fillRect(0,0,512,256),q==="bow")st.fillStyle=Et,st.fillRect(0,0,512,256);else{let Dt=st.createLinearGradient(0,0,512,0);Dt.addColorStop(0,"rgba(0,0,0,0.6)"),Dt.addColorStop(.04,"rgba(0,0,0,0)"),Dt.addColorStop(.75,"rgba(0,0,0,0)"),Dt.addColorStop(1,"rgba(0,0,0,1)"),st.fillStyle=Dt,st.fillRect(0,0,512,256)}let zt=new fi(at);return zt.colorSpace=tn,zt}let R=new Yi({map:F("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:Ji,toneMapped:!1}),N=new Yi({map:F("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:Ji,toneMapped:!1}),z=new Re(new Ce(1,1),R);z.rotation.x=-Math.PI/2,z.position.y=.06,v.add(z);let k=new Re(new Ce(1,1),N),w=k.clone();[k,w].forEach(q=>{q.rotation.x=-Math.PI/2,q.position.y=.07,v.add(q)});let P={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},I=new V;function b(){let q=ye.degToRad(90-P.elev),at=ye.degToRad(P.azim);I.setFromSphericalCoords(1,q,at),o.sunPosition.value.copy(I),d.material.uniforms.sunDirection.value.copy(I).normalize();let st=ye.clamp(P.elev/25,0,1);x.color.setRGB(1,.72+.28*st,.5+.5*st),x.intensity=.6+2.6*ye.clamp(P.elev/20,0,1),g.intensity=.55+.6*ye.clamp(P.elev/30,0,1),m.intensity=.35+.55*ye.clamp(P.elev/30,0,1),e.toneMappingExposure=.5+.12*ye.clamp(P.elev/30,0,1),a.removeFromParent(),c.add(a),u&&u.dispose(),u=l.fromScene(c),i.environment=u.texture,c.remove(a),i.add(a),C()}function C(){let q=Math.max(60,S*1.2);x.position.copy(I).multiplyScalar(q*2).add(new V(0,0,0)),x.target.position.set(0,T*.5,0),m.position.set(-I.x*q,q*.6,-I.z*q),m.target.position.set(0,T*.5,0);let at=x.shadow.camera,st=S*.62+8;at.left=-st,at.right=st,at.top=st,at.bottom=-st,at.near=1,at.far=q*4,at.updateProjectionMatrix()}function L(q){P.sea=q,d.material.uniforms.distortionScale.value=1.2+q*1.1,d.material.uniforms.size.value=5-q*.5}function O(q){P.speed=q}function H(q,at){M&&(E.remove(M),U(M)),M=q,S=at.L,_=at.T,T=at.D,M.position.set(-S/2,-_,0),E.add(M),y.setShip(M,at);let st=(at.B||S/7)/2;z.scale.set(S*2.6,st*7,1),z.position.x=-S/2-S*1.25,k.scale.set(S*.26,st*1.1,1),w.scale.copy(k.scale),k.position.set(S*.3,.07,st*.95),w.position.set(S*.3,.07,-st*.95),k.rotation.z=.12,w.rotation.z=-.12,r.minDistance=Math.max(6,S*.35),r.maxDistance=Math.max(80,S*7),C()}function U(q){q.traverse(at=>{at.geometry&&at.geometry.dispose(),at.material&&at.material.map&&at.material.map.isCanvasTexture&&at.material.map.dispose()})}let W={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function B(q){let at=s.aspect<.85&&(q==="hero"||!q),st=at?[.82,.78,.4]:W[q]||W.hero,Et=Math.max(14,S*.78)*Math.max(1,(at?.95:1.5)/Math.max(.3,s.aspect));s.position.set(st[0]*Et,Math.max(1.2,st[1]*Et),st[2]*Et),r.target.set(S*.02,T*.35+(q==="top"?0:S*.02),0),r.update()}function Y(){let q=n.clientWidth,at=n.clientHeight;!q||!at||(e.setSize(q,at,!1),s.aspect=q/at,s.updateProjectionMatrix())}new ResizeObserver(Y).observe(n);function Z(q){P.quality=q,e.setPixelRatio(q==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=q==="high",x.castShadow=q==="high",i.traverse(at=>{at.material&&(at.material.needsUpdate=!0)}),(q==="high"?512:256)!==f&&(p(q==="high"?512:256),L(P.sea),b()),Y()}let it={heel:0,turn:0,cur:0},ht=new qa,et=0,rt=!0;new IntersectionObserver(q=>{rt=q[0].isIntersecting}).observe(n);function Mt(){requestAnimationFrame(Mt),ht.update(),!(!rt||document.hidden)&&(gt(Math.min(.05,ht.getDelta())),r.update(),e.render(i,s))}function gt(q){et+=q,d.material.uniforms.time.value+=q*(.35+P.sea*.12);let at=P.sea/5,st=Math.min(1,40/Math.max(10,S));it.cur+=(it.heel-it.cur)*Math.min(1,q*.9),v.rotation.y+=it.turn*q,E.rotation.x=Math.sin(et*.55)*.05*at*(.4+st)+Math.sin(et*.21)*.01*at+it.cur,E.rotation.z=Math.sin(et*.43+1)*.02*at*(.3+st),E.position.y=Math.sin(et*.5)*.25*at*(.5+st);let Et=P.speed;R.opacity=Math.min(.7,Et*1),N.opacity=Math.min(.5,Et*.75),R.map.offset.x=Math.sin(et*.7)*.004*Et,N.map.offset.y=Math.sin(et*2.1)*.01*Et,M&&M.userData.anim.forEach(bt=>{bt.o.rotation.y+=q*bt.s}),E.updateMatrixWorld(!0),y.update(q)}function ut(q=2){let at=e.getPixelRatio(),st=n.clientWidth,Et=n.clientHeight;e.setPixelRatio(Math.min(4,at*q)),e.setSize(st,Et,!1),e.render(i,s);let bt=e.domElement.toDataURL("image/png");return e.setPixelRatio(at),e.setSize(st,Et,!1),e.render(i,s),bt}return b(),L(P.sea),Y(),Mt(),{renderer:e,scene:i,camera:s,controls:r,setShip:H,view:B,snapshot:ut,setQuality:Z,setSea:L,setSpeed:O,tick:gt,sail(q={}){it.heel=q.heel||0,it.turn=q.turn||0,q.reset&&(v.rotation.y=0,it.cur=0)},get sailing(){return it},play:q=>y.play(q),fxAvail:()=>y.avail(),get fx(){return y},raid(q,at={}){it.heel=0,it.turn=0,v.rotation.y=0,it.cur=0;let st=Math.max(700,S*3.2);r.maxDistance=Math.max(r.maxDistance,st*2.2),s.position.set(-st*.32,st*.16,-st*.34),r.target.set(st*.3,st*.02,st*.3),r.update(),y.raid(q,Object.assign({R0:st},at))},salvo(q){it.heel=0,it.turn=0,v.rotation.y=0,it.cur=0,B("hero"),y.salvo(q)},setSun(q,at){P.elev=q,at!=null&&(P.azim=at),b()},autoRotate(q){r.autoRotate=q},get state(){return P}}}function B1(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),a=[];for(let l=0;l<=e;l++){let c=s+(r-s)*l/e;a.push([n.hb(t,Math.min(r-1e-6,c)),c])}let o=[];a.forEach(([l,c])=>o.push([n.y0+l,n.z0+c]));for(let l=a.length-1;l>=0;l--)o.push([n.y0-a[l][0],n.z0+a[l][1]]);return o}function O1(n,t,e,i){let s=[],r=n.length,a=u=>t*u[0]+e*u[1]-i;for(let u=0;u<r;u++){let h=n[u],d=n[(u+1)%r],f=a(h),p=a(d);if(f<=0&&s.push(h),f<=0!=p<=0){let x=f/(f-p);s.push([h[0]+(d[0]-h[0])*x,h[1]+(d[1]-h[1])*x])}}let o=0,l=0,c=0;for(let u=0,h=s.length;u<h;u++){let d=s[u],f=s[(u+1)%h],p=d[0]*f[1]-f[0]*d[1];o+=p,l+=(d[0]+f[0])*p,c+=(d[1]+f[1])*p}return o/=2,Math.abs(o)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(o),y:l/(6*o),z:c/(6*o)}}function z1(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let a=0;a<t;a++)i.push({dx:r,poly:B1(s,(a+.5)*r,e)})}return i}function id(n,t,e,i){let s=0,r=0,a=0;for(let o of n){let l=O1(o.poly,t,e,i);s+=l.A*o.dx,r+=l.A*l.y*o.dx,a+=l.A*l.z*o.dx}return{V:s,y:s?r/s:0,z:s?a/s:0}}function Yc(n,t,e,i=2.5,s=80){let r=z1(n),a=id(r,0,1,t).V,o=0,l=0;r.forEach(u=>u.poly.forEach(([h,d])=>{o=Math.max(o,d),l=Math.max(l,Math.abs(h))}));let c=[];for(let u=0;u<=s+1e-9;u+=i){let h=u*Math.PI/180,d=-Math.sin(h),f=Math.cos(h),p=-l-1,x=o+l+1,g=null;for(let m=0;m<28;m++){let v=(p+x)/2;g=id(r,d,f,v),g.V<a?p=v:x=v}g=id(r,d,f,(p+x)/2),c.push({deg:u,gz:g.y*Math.cos(h)+(g.z-e)*Math.sin(h)})}return c}function Zc(n,t,e){let i=Math.PI/180,s=(c,u)=>{let h=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=c||f.deg>=u)continue;let x=Math.max(c,f.deg),g=Math.min(u,p.deg),m=v=>f.gz+(p.gz-f.gz)*(v-f.deg)/(p.deg-f.deg);h+=.5*(m(x)+m(g))*(g-x)*i}return h},r=n[0];n.forEach(c=>{c.gz>r.gz&&(r=c)});let a=Math.max(...n.filter(c=>c.deg>=30).map(c=>c.gz)),o=null;for(let c=1;c<n.length;c++)if(n[c].gz<0&&n[c-1].gz>=0&&n[c].deg>5){o=n[c-1].deg+(n[c].deg-n[c-1].deg)*n[c-1].gz/(n[c-1].gz-n[c].gz);break}let l=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:a,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return l.forEach(c=>{c.ok=c.val>=c.min}),{items:l,pass:l.every(c=>c.ok),maxGz:r.gz,maxDeg:r.deg,vanish:o}}var sd=(n,t,e)=>zc(n.parts,n.h,e,t.hull).PE/qr[t.prop].eta*1.15;function rd(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:sd(t,n,s)});return i}function jc(n,t,e){let i=2,s=70;if(sd(t,n,s)<=e)return s;for(let r=0;r<40;r++){let a=(i+s)/2;sd(t,n,a)<=e?i=a:s=a}return i}function ad(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function od(n,t){let e=Yc(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Zc(e,t.GM,n.hull!=="mono")}}function ld(n,t){let e=od(n,t);return{r:t,st:e,coefs:co(t.parts,t.h),roll:ad(t,n.hull==="mono"?n.B:t.h.Bwl)}}function Um(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,vi(t)}var Bm={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},H1=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,Om=n=>Math.round(n*10)/10;function G1(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,a=Om(Math.min(40,Math.max(3,e/s))),o=Om(Math.min(20,Math.max(1.5,a/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:a,D:o})}var V1=n=>n.checks.every(t=>t.ok);function Jc(n,t){let e=Bm[n.hull]||Bm.mono,i=n._minT||0,s=o=>V1(o)&&o.disp>=i,r=e.map(o=>({s:o,L:Math.max(H1(n),n.hull==="mono"?12:14),done:!1,hit:null})),a=220;return new Promise(o=>{function l(){let c=performance.now();for(;performance.now()-c<30;){let h=r.find(p=>!p.done);if(!h)break;let d=G1(n,h.s,h.L);d._fast=!0;let f=vi(d);if(s(f)){delete d._fast;let p=vi(d),x=Zc(Yc(p.parts,p.h.T,p.KG+.1,5,60),p.GM,d.hull!=="mono");if(s(p)&&x.pass){h.hit={d,r:p,shape:h.s.id},h.done=!0;continue}}h.L=h.L<40?h.L+1:h.L*1.03,h.L>a&&(h.done=!0)}let u=r.reduce((h,d)=>h+(d.done?1:Math.min(.95,(d.L-12)/(a-12))),0)/r.length;t&&t(u),r.every(h=>h.done)?o(r.map(h=>h.hit).filter(Boolean)):setTimeout(l,0)}l()})}var js={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0,minT:200,ref:{ko:"\uAC80\uB3C5\uC218\uB9AC\uAE09 \uACE0\uC18D\uD568 570 t, \uCC38\uC218\uB9AC\uAE09 200 t\uAE09",en:"Gumdoksuri-class 570 t, Chamsuri-class about 200 t"}},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minT:3e3,ref:{ko:"\uB300\uAD6C\uAE09 \uD638\uC704\uD568 \uB9CC\uC7AC 3,600 t (122 m)",en:"Daegu-class frigate 3,600 t full load (122 m)"}},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minT:7e3,ref:{ko:"45\uD615 \uAD6C\uCD95\uD568 7,350~8,500 t (152 m), \uC138\uC885\uB300\uC655\uAE09 \uB9CC\uC7AC 10,000 t (166 m)",en:"Type 45 destroyer 7,350 to 8,500 t (152 m), Sejong the Great-class 10,000 t full load (166 m)"}},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minT:4e3,ref:{ko:"FREMM \uD638\uC704\uD568 6,000~6,700 t (142 m), \uB300\uAD6C\uAE09 \uB9CC\uC7AC 3,600 t",en:"FREMM frigate 6,000 to 6,700 t (142 m), Daegu-class 3,600 t full load"}},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minT:2500,ref:{ko:"\uC778\uB514\uD39C\uB358\uC2A4\uAE09 \uC5F0\uC548\uC804\uD22C\uD568 \uB9CC\uC7AC 3,104 t (127 m, \uC0BC\uB3D9\uC120)",en:"Independence-class LCS 3,104 t full load (127 m, trimaran)"}},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0,ref:{ko:"\uBB34\uC778 \uC218\uC0C1\uC815\uC740 \uBCF4\uD1B5 10~40 m, \uC218\uC2ED~\uBC31\uC5EC t",en:"Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes"}}};function W1(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function $1(n,t){let e=js[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:W1(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minT:e.minT||0})}async function zm(n,t,e){let i=$1(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let a=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),o=await Jc(a,l=>e&&e((r+l)/s.length));if(o.length)return e&&e(1),o.forEach(l=>delete l.d._minT),{hull:s[r],res:o,base:a,minT:i._minT,ref:js[n.mission].ref}}return e&&e(1),{hull:null,res:[],base:i}}var Hm=9.81,q1=1.225,X1=[0,.9,2.4,4.4,6.7,9.3,12.3,15.5,18.9,22.6,26.4,30.5,34];function Gm(n,t){if(!(t>0))return 0;let e=Math.PI/180;for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],a=s.gz-t*Math.cos(s.deg*e),o=r.gz-t*Math.cos(r.deg*e);if(a<=0&&o>0)return s.deg+(r.deg-s.deg)*-a/(o-a);if(i===0&&a>0)return 0}return null}function xo(n,t,e={}){var z;let i=e.st||od(n,t),s=i.gz,r=t.h.T,a=t.h.Lwl,o=t.disp,l=e.Pref||t.Pinst,c=jc(n,t,l),u=4.5*a,h=u/2,d=(e.vTurn||Math.min(c,n.vmax))*.5144*.8,f=d*d/(Hm*h)*Math.max(0,t.KG-r/2),p=Gm(s,f),x=(z=e.bf)!=null?z:8,g=X1[Math.max(0,Math.min(12,x))],m=Math.max(n.D+2,e.top||n.D+8),v=a*Math.max(.5,n.D-r),E=(n.D+r)/2,y=.3*n.L*(m-n.D),M=n.D+(m-n.D)*.4,S=v+y,_=(v*E+y*M)/S,F=.5*q1*g*g*1.2*S*(_-r/2)/(o*1e3*Hm),R=Gm(s,F),N=s.reduce((k,w)=>w.gz>k.gz?w:k,s[0]);return{top:m,vTop:c,Pref:l,TD:u,vTurnKn:d/.5144,armTurn:f,heelTurn:p,bf:x,Vw:g,A:S,zA:_,armWind:F,heelWind:R,roll:ad(t,n.hull==="mono"?n.B:t.h.Bwl),GM:t.GM,KG:t.KG,gzMax:N,gz:s}}function Vm(n,t){let e=r=>({struct:r.W.struct,outfit:r.W.outfit,mach:r.W.mach,elec:r.W.elec,equip:r.W.equip,special:r.W.special||0,accom:r.W.accom,fuel:r.dwt.fuel,other:r.dw-r.dwt.fuel}),i=e(n),s=e(t);return Object.keys(i).map(r=>({k:r,dw:s[r]-i[r]})).filter(r=>Math.abs(r.dw)>=Math.max(2,4e-4*t.disp)).sort((r,a)=>Math.abs(a.dw)-Math.abs(r.dw)).slice(0,3)}var Wm={sub:{v:290,alt:5,pk:1,ciwsT:2.5},sup:{v:850,alt:10,pk:.7,ciwsT:4}},qm=[4,8,16,24],$m={navrad:{see:.6,react:30,ch:0,pk:0},radar2d:{see:.85,react:15,ch:2,pk:.55},aesa:{see:1,react:6,ch:3,pk:.65},spy:{see:1,react:4,ch:4,pk:.7}},Y1=(n,t)=>4.12*(Math.sqrt(Math.max(0,n))+Math.sqrt(Math.max(0,t)));function _o(n){let t=kn(n),e=t?t.v.type:"combatant",i={type:e,cells:0,ciws:0,ram:0,ssm:0,decoy:!1,radar:"navrad",aew:!1,jets:0,aa:0,guns:0,cal:0,tubes:0,armour:1,torp:0,lam:0};if(e==="combatant"){let s=n.eq||{};Object.entries(s).forEach(([r,a])=>(Array.isArray(a)?a:[a]).forEach(o=>{let l=$e[o];l&&(l.kind==="vls"&&(i.cells+=l.cells),l.kind==="ciws"&&i.ciws++,l.kind==="sam"&&i.ram++,l.kind==="ssm"&&(i.ssm+=l.n),l.kind==="decoy"&&(i.decoy=!0),l.kind==="tt"&&(i.torp=6),r==="M"&&(i.radar=l.kind==="spy"?"spy":l.kind==="aesa"?"aesa":l.kind==="radar"?"radar2d":"navrad"))}))}else if(e==="carrier"){let s=Ye(n,"def");i.ciws=s.c,i.ram=s.m,i.decoy=!0,i.aew=!0,i.jets=Ye(n,"air").n,i.radar=t.v.look&&t.v.look.ford?"aesa":"radar2d"}else if(e==="lhd"){let s=Ye(n,"air"),r=Math.round(t.v.look.spots*2.2);i.ciws=2,i.ram=2,i.decoy=!0,i.radar="radar2d",i.jets=Math.round(r*s.j)}else if(e==="bb"){let s=Ye(n,"refit");i.aa=s.aa,i.armour=2.6,i.guns=9,i.cal=n.cv==="yamato"?460:406,i.radar="radar2d",s.mis&&(i.ciws=4,i.decoy=!0,i.ssm=16,i.lam=32)}else e==="sub"&&(i.tubes=6,i.torp=6,i.cells=(Ye(n,"vls")||{}).n||0);return i}function Js(n,t,e){let i=n,s=0,r=Math.max(0,t);for(;r>1e-6&&i>1e-6&&e>0;){let a=Math.min(i,r);s+=a*e,i-=a*e,r-=a}return s}function Xm(n,t,e){let i=_o(n),s=Wm[e.threat]||Wm.sub,r=$m[i.radar]||$m.navrad,a=Math.max(4,e.hR||n.D),o=Y1(a,s.alt),l=o*r.see,c=[],u=e.n,h=(M,S,_)=>{S=Math.min(u,Math.max(0,S)),c.push(Object.assign({id:M,in:u,killed:S},_)),u-=S};if(i.jets>0&&e.range==="far"){let M=Math.min(.6,i.jets/140);h("cap",e.n*M,{jets:i.jets,f:M})}let d=i.aew?Math.min(r.react,3):r.react,f=i.type==="sub"?0:Math.floor(i.cells*.7);if(f>0&&r.ch>0){let M=Math.max(0,(l-8)*1e3/s.v-d),S=Math.min(r.ch*M/12,f/2),_=1-Math.pow(1-r.pk*s.pk,2);h("lr",Js(u,S,_),{win:M,eng:S,pk:_,sam:f,detKm:l,hR:a})}else c.push({id:"lr",in:u,killed:0,none:!0,why:i.cells?"radar":"cells",detKm:l,hR:a});if(i.ram>0){let M=Math.max(0,Math.min(9,l)-1.5)*1e3/s.v-(u===e.n&&!f?d:0),S=Math.min(i.ram*Math.max(0,M)/3,i.ram*21);h("sr",Js(u,S,.75*s.pk),{win:M,eng:S,pk:.75*s.pk,mounts:i.ram})}else c.push({id:"sr",in:u,killed:0,none:!0});if(i.ciws>0){let M=Math.max(1,Math.floor(1500/s.v/s.ciwsT*2)/2),S=i.ciws>=2?i.ciws*.75:.5;h("ciws",Js(u,M*S,.55*s.pk),{per:M,eff:S,pk:.55*s.pk,mounts:i.ciws})}else c.push({id:"ciws",in:u,killed:0,none:!0});if(i.aa>0){let M=Math.min(.35,i.aa/2800)*s.pk;h("aa",u*M,{p:M,aa:i.aa})}let p=t.disp||t.sub||1e3;if(i.decoy){let M=.3*Math.min(1,Math.pow(4e3/p,.25));h("decoy",u*M,{p:M})}else c.push({id:"decoy",in:u,killed:0,none:!0});let x=u,g=Math.max(1,.5*Math.sqrt(p/1e3))*i.armour,m=t.GM||1,v=60*Math.sqrt(p/1e3)*(i.armour>1?.6:1),E=x>.05?Math.atan(v*x*(n.B/6)/(p*Math.max(.05,m)))*180/Math.PI:0,y=x<.05?0:x<g*.34?1:x<g?2:3;return{A:i,layers:c,raid:e.n,hits:x,hOut:g,heel:E,flood:v,state:y,detKm:l,RhKm:o,hR:a,threat:e.threat,v:s.v,t:l*1e3/s.v}}var en={ships:2,eng:4,pk:.5,ciws:1,hOut:1.5,decoy:.25};function vo(n,t,e){let i=_o(n),s={A:i,kind:null,salvo:0,layers:[],hits:0,kills:0};if(i.type==="sub"){let r=t.sub||3750,a=e.subV||8,o=Math.max(6,Math.floor(r/300)),l=a<=5?.06:a<=8?.12:.25,c=Math.sqrt(r/3750),u=i.cells>0&&e.useCells!==!1,h=[],d=o,f=1,p=0,x=0;for(let E=0;d>0&&E<4;E++){let y=Math.min(i.tubes,d),M=Math.min(.9,l*c+(E===0&&u?.2:0));h.push({n:y,alive:f,p:M}),x+=y*f,d-=y,p+=f*M,f*=1-M}s.kind="torp",s.stow=o,s.salvos=h,s.torp=x,s.found=p,s.kn=a,s.subm=r,s.pSize=c;let g=x*.35,m=(x-g)*.75;s.layers=[{id:"edecoy",in:x,killed:g},{id:"miss",in:x-g,killed:m}];let v=0;if(u){let E=i.cells,y=[],M=Js(E,en.eng*en.ships,en.pk);y.push({id:"elr",in:E,killed:M}),E-=M;let S=Js(E,en.ciws*en.ships*.75,.55);y.push({id:"eciws",in:E,killed:S}),E-=S;let _=E*en.decoy;y.push({id:"edecoy",in:E,killed:_}),E-=_,s.mLayers=y,v=E,s.cells=i.cells}else s.cells=0;return s.cellsHeld=i.cells>0&&!u,s.tHits=x-g-m,s.mHits=v,s.hits=s.tHits+v,s.salvo=x+(u?i.cells:0),s.kills=Math.min(en.ships,s.hits/en.hOut),s}else if(i.type==="bb"&&!i.ssm){if(e.range==="far")return s.kind="outranged",s.gunKm=i.cal>420?42:38,s;s.kind="guns",s.salvo=i.guns*2*3,s.hits=s.salvo*.03*(i.cal>420?1.15:1)}else{let r=i.ssm;if(i.jets>0&&e.range==="far"&&(s.air=Math.round(i.jets*.25),r+=s.air*2),s.salvo=r,s.kind=r?"missiles":"none",!r)return s;let a=r,o=Js(a,en.eng*en.ships,en.pk);s.layers.push({id:"elr",in:a,killed:o}),a-=o;let l=Js(a,en.ciws*en.ships*.75,.55);s.layers.push({id:"eciws",in:a,killed:l}),a-=l;let c=a*en.decoy;s.layers.push({id:"edecoy",in:a,killed:c}),a-=c,s.hits=a}return s.kills=Math.min(en.ships,s.hits/en.hOut),s}function Ym(n){let t=n.layers.filter(s=>s.killed>0).map(s=>({id:s.id,x:s.killed})).concat([{id:"hit",x:n.hits}]);t.forEach(s=>{s.k=Math.floor(s.x+1e-9),s.f=s.x-s.k});let e=n.raid-t.reduce((s,r)=>s+r.k,0);t.slice().sort((s,r)=>r.f-s.f).forEach(s=>{e>0&&(s.k++,e--)});let i=[];return t.forEach(s=>{for(let r=0;r<s.k;r++)i.push(s.id)}),i}var Z1="http://www.w3.org/2000/svg",ta=(n,t,e)=>Math.max(t,Math.min(e,n)),j1=n=>Math.round(n*1e3)/1e3,Rs={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function Zm(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>j1(t)).join("_"):""}function jm(n){let t=String(n||"").split("_").map(Number);if(t.length!==Zs.length+7||t.some(s=>!isFinite(s)))return null;let e=Zs.length,i={plan:t.slice(0,e).map(s=>ta(s,...Rs.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=ta(t[e+r],...Rs[s])}),i}function nn(n,t,e){let i=document.createElementNS(Z1,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Qr=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function Jm(n,t,e,i){n.innerHTML="";let s=360,r={},a=(f,p,x,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${g}</span></div>`;let v=nn("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});m.appendChild(v),n.appendChild(m),r[f]={svg:v,h:p}};a("plan",120,i.lnPlan,i.lnPlanHint),a("prof",120,i.lnProf,i.lnProfHint),a("body",150,i.lnBody,i.lnBodyHint);let o=document.createElement("div");o.className="wb-ln-coef",n.appendChild(o);let l=null,c=null,u=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):Vp(f.hull,f.L)};function h(){let f=t();l=u();let p=Es(f.hull,f.L,f.B,f.D,l),x=p[0],g=x.L,m=x.D,v=x.b/2,E=x.deckH(1),y=f._T||m*.5;{let{svg:M,h:S}=r.plan;M.innerHTML="";let _=14,T=(s-2*_)/g,F=S/2,R=Math.min((S/2-12)/v,T*3.2),N=b=>Math.min(x.deckH(b/g),m)*.999,z=Math.min(y,m*.99),k=[],w=[];for(let b=0;b<=80;b++){let C=g*b/80;k.push([_+C*T,F-x.hb(C,N(C))*R]),w.push([_+C*T,F-x.hb(C,z)*R])}let P=k.map(([b,C])=>[b,2*F-C]).reverse();nn("path",{d:Qr(k.concat(P))+"Z",class:"ln-fill"},M),nn("path",{d:Qr(w),class:"ln-wl"},M),nn("path",{d:Qr(w.map(([b,C])=>[b,2*F-C])),class:"ln-wl"},M),nn("line",{x1:_,x2:s-_,y1:F,y2:F,class:"ln-cl"},M);let I=x.stemX(m);Zs.forEach((b,C)=>{let L=b*I,O=F-l.plan[C]*v*R;nn("line",{x1:_+L*T,x2:_+L*T,y1:F,y2:F-v*R,class:"ln-st"},M);let H=nn("circle",{cx:_+L*T,cy:O,r:7,class:"ln-h"},M);H.dataset.k="plan",H.dataset.i=C,H._map=(U,W)=>{l.plan[C]=ta((F-W)/(v*R),...Rs.plan)}}),nn("text",{x:_,y:S-4,class:"ln-t"},M).textContent=y.lnAft,nn("text",{x:s-_,y:S-4,class:"ln-t","text-anchor":"end"},M).textContent=y.lnFwd}{let{svg:M,h:S}=r.prof;M.innerHTML="";let _=14,T=(s-2*_)/g,F=Math.min((S-26)/(E*1.05),T*3.2),R=S-14,N=(b,C)=>[_+b*T,R-C*F],z=[],k=[];for(let b=0;b<=80;b++){let C=b/80;z.push(N(Math.min(C*g,x.stemX(x.keel(C)+.001)),x.keel(C))),k.push(N(C*g,x.deckH(C)))}let w=[];for(let b=0;b<=20;b++){let C=E*b/20;w.push(N(x.stemX(C),C))}let P=[N(0,x.deckH(0)),N(0,x.keel(0)),...z.filter(([b])=>b<N(x.stemX(0),0)[0]),...w,...k.slice().reverse()];nn("path",{d:Qr(P)+"Z",class:"ln-fill"},M),nn("line",{x1:_-6,x2:s-_+6,y1:R-y*F,y2:R-y*F,class:"ln-wl"},M),[{k:"rake",x:x.stemX(E),z:E,map:b=>{l.rake=ta((g-(b-_)/T)/E,...Rs.rake)}},{k:"sheer",x:g*.82,z:x.deckH(.82),map:(b,C)=>{l.sheer=ta(((R-C)/F/m-1)/.4096,...Rs.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(b,C)=>{l.cut=ta((R-C)/F/(.4*m),...Rs.cut)}}].forEach(b=>{let[C,L]=N(b.x,b.z),O=nn("circle",{cx:C,cy:L,r:7,class:"ln-h"},M);O.dataset.k=b.k,O._map=b.map}),nn("text",{x:_,y:12,class:"ln-t"},M).textContent=y.lnStern,nn("text",{x:s-_,y:12,class:"ln-t","text-anchor":"end"},M).textContent=y.lnBow}{let{svg:M,h:S}=r.body;M.innerHTML="";let _=s/2,T=S-12,F=Math.min((s/2-16)/(v*1.15),(S-22)/(E*1.02)),R=(w,P)=>[_+w*F,T-P*F];nn("line",{x1:_,x2:_,y1:6,y2:S-4,class:"ln-cl"},M),nn("line",{x1:8,x2:s-8,y1:T-y*F,y2:T-y*F,class:"ln-wl"},M);let N=(w,P)=>{let I=w*g,b=x.keel(w),C=x.deckH(w),L=[];for(let O=0;O<=30;O++){let H=b+(C-b)*O/30,U=x.hb(I,Math.min(C-1e-6,H));L.push(R(P*U,H))}return L};[.02,.1,.2,.3,.4,.5].forEach(w=>nn("path",{d:Qr(N(w,-1)),class:w===.5?"ln-mid":"ln-sec"},M)),[.5,.6,.7,.8,.9,.95].forEach(w=>nn("path",{d:Qr(N(w,1)),class:w===.5?"ln-mid":"ln-sec"},M));let z=(w,P,I)=>{let b=Rs[w][0],C=Rs[w][1],L=H=>P(Es(f.hull,f.L,f.B,f.D,Object.assign({},l,{[w]:H}))[0]),O=L(C)>L(b);for(let H=0;H<24;H++){let U=(b+C)/2;L(U)<I===O?b=U:C=U}l[w]=(b+C)/2},k=(w,P,I,b)=>{let C=Y=>{let Z=Y.keel(P),it=Y.deckH(P);return Y.hb(P*g,b<1?Z+(it-Z)*b:it-1e-6)},L=x.keel(P),O=x.deckH(P),H=b<1?L+(O-L)*b:O,[U,W]=R(I*C(x),H),B=nn("circle",{cx:U,cy:W,r:7,class:"ln-h"},M);B.dataset.k=w,B._map=Y=>z(w,C,Math.abs(Y-_)/F)};k("qAft",.2,-1,.5),k("qMid",.5,1,.5),k("qFwd",.8,1,.5),k("flare",.9,1,1),nn("text",{x:10,y:14,class:"ln-t"},M).textContent=y.lnAftSt,nn("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},M).textContent=y.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let g=x.target.closest(".ln-h");g&&(x.preventDefault(),f.setPointerCapture(x.pointerId),c={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!c||c.svg!==f)return;let g=d(f,x);c.map(g.x,g.y),e(JSON.parse(JSON.stringify(l))),h();let m=[...f.querySelectorAll(".ln-h")].find(v=>v.dataset.k===c.k&&v.dataset.i===c.i);m&&(m.classList.add("on"),c.map=m._map)});let p=()=>{c&&(c=null,e(JSON.parse(JSON.stringify(l)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:h,setCoefs(f){o.innerHTML=f}}}var J1="http://www.w3.org/2000/svg",Fn=(n,t,e)=>Math.max(t,Math.min(e,n)),bo=n=>Math.round(n*1e4)/1e4,yo=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function Km(n){return n?[...yo.map(t=>bo(n[t])),n.lock===!1?0:1,...Mn.map((t,e)=>bo((n.sac||[])[e]||0)),...Mn.map((t,e)=>bo((n.wl||[])[e]||0))].join("_"):""}function Qm(n){let t=String(n||"").split("_").map(Number),e=yo.length+1+2*Mn.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};yo.forEach((r,a)=>{i[r]=Fn(t[a],...ai[r])}),i.lock=t[yo.length]!==0;let s=yo.length+1;return i.sac=Mn.map((r,a)=>Fn(t[s+a],...ai.bump)),i.wl=Mn.map((r,a)=>Fn(t[s+Mn.length+a],...ai.bump)),i}function Be(n,t,e){let i=document.createElementNS(J1,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var ss=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),K1=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function Q1(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,a=n.stemX(s)-.02*n.L;if(a<=r)continue;let o=null,l=0,c=0,u=2e-4*n.b;for(let h=0;h<=300;h++){let d=r+(a-r)*h/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(o!==null&&Math.abs(f-o)>u){let p=Math.sign(f-o);l&&p!==l&&c++,l=p,o=f}else o===null&&(o=f)}c>1&&e.push({f:i,n:c-1})}return e}function t0(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(k,w,P,I,b,C)=>`<div class="wb-fm"><label for="fm_${k}">${b} <b id="fm_${k}O"></b>${C?`<span class="tip" tabindex="0" data-tip="${C}">?</span>`:""}</label><input type="range" id="fm_${k}" data-k="${k}" min="${w}" max="${P}" step="${I}"></div>`,a=(k,w)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${k}A" data-auto="${k}"> ${w}</label>`,o=document.createElement("div");o.className="wb-fmbox",o.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${a("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${a("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(o);let l={},c=(k,w,P,I)=>{let b=document.createElement("div");b.className="wb-ln",b.innerHTML=`<div class="wb-ln-h"><b>${P}</b><span>${I}</span></div>`;let C=Be("svg",{viewBox:`0 0 ${s} ${w}`,class:"wb-ln-svg",role:"img","aria-label":P});b.appendChild(C),n.appendChild(b),l[k]={svg:C,h:w}};c("sac",116,e.fm.pSac,e.fm.pSacHint),c("plan",120,e.lnPlan,e.fm.pPlanHint),c("prof",120,e.lnProf,e.fm.pProfHint),c("body",150,e.lnBody,e.fm.pBodyHint);let u=document.createElement("div");u.className="wb-ln-coef",n.appendChild(u);let h=null,d=null,f=null,p=null,x="",g=k=>o.querySelector("#"+k),m=()=>{let k=t.getD(),w=Yr(k.hull,k.L),P=k.form||{};for(let I in P)w[I]=Array.isArray(P[I])?P[I].slice():P[I];return w},v=k=>{let w=t.getD();return Bc({L:w.L,b:K1(w),D:w.D,Td:w._Td||w._T||w.D*.45,F:k})},E={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function y(){o.querySelectorAll("input[type=range][data-k]").forEach(w=>{let P=w.dataset.k,I=h[P];P==="cwp"&&!(I>0)&&(I=d.form.got.Cwp),P==="iE"&&!(I>0)&&(I=d.form.iEset),w.value=I,w.disabled=(P==="cwp"||P==="iE")&&!(h[P]>0);let b=g("fm_"+P+"O");b&&(b.textContent=i(I,E[P])+(P==="lcb"?" %":P==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(h.cwp>0),g("fm_iEA").checked=!(h.iE>0),g("fm_lock").checked=h.lock!==!1;let k=h.cwp>0&&Math.abs(d.form.got.Cwp-h.cwp)>.004;g("fm_msg").textContent=x||(k?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function M(){h=m(),d=v(h),f=(h.sac||[]).some(O=>O)||(h.wl||[]).some(O=>O)?v(Object.assign({},h,{sac:[],wl:[]})):null,y();let k=d,w=k.L,P=k.b/2,I=k.form.Td,b=k.form.xs,C=k.deckH(1),L=k.curves.station;{let{svg:O,h:H}=l.sac;O.innerHTML="";let U=14,W=(s-2*U)/w,B=H-16,Y=H-32,Z=(gt,ut)=>[U+gt*b*W,B-ut*Y],it=[],ht=[];for(let gt=0;gt<=120;gt++){let ut=gt/120;it.push(Z(ut,L(ut).a)),f&&ht.push(Z(ut,f.curves.station(ut).a))}Be("path",{d:ss([Z(0,0),...it,Z(1,0)])+"Z",class:"ln-fill"},O),f&&Be("path",{d:ss(ht),class:"ln-base"},O),Be("line",{x1:U,x2:U+b*W,y1:B,y2:B,class:"ln-cl"},O);let et=.5+k.form.got.lcb/100,[rt,Mt]=Z(et,0);Be("path",{d:`M${rt} ${Mt}l-5 8h10z`,class:"ln-lcb"},O),Mn.forEach((gt,ut)=>{if(ut===3)return;let[q,at]=Z(gt,L(gt).a),st=Be("circle",{cx:q,cy:at,r:7,class:"ln-h"},O);st.dataset.k="sac",st.dataset.i=ut,st._map=(Et,bt)=>_("sac",ut,Fn((B-bt)/Y,.02,1))}),Be("text",{x:U,y:11,class:"ln-t"},O).textContent=`Cp ${i(k.form.got.Cp,3)} \xB7 LCB ${i(k.form.got.lcb,1)} %`,Be("text",{x:s-U,y:11,class:"ln-t","text-anchor":"end"},O).textContent=f?e.fm.dashed:"",Be("text",{x:U,y:H-3,class:"ln-t"},O).textContent=e.lnAft,Be("text",{x:s-U,y:H-3,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwd}{let{svg:O,h:H}=l.plan;O.innerHTML="";let U=14,W=(s-2*U)/w,B=H/2,Y=Math.min((H/2-10)/P,W*3.2),Z=[],it=[],ht=[];for(let et=0;et<=120;et++){let rt=w*et/120;Z.push([U+rt*W,B-k.hb(rt,k.deckH(rt/w)-1e-6)*Y]),rt<=b&&(it.push([U+rt*W,B-P*L(rt/b).w*Y]),f&&ht.push([U+rt*W,B-P*f.curves.station(rt/b).w*Y]))}Be("path",{d:ss(Z.concat(Z.map(([et,rt])=>[et,2*B-rt]).reverse()))+"Z",class:"ln-fill"},O),Be("path",{d:ss(it),class:"ln-dwl"},O),Be("path",{d:ss(it.map(([et,rt])=>[et,2*B-rt])),class:"ln-dwl"},O),f&&Be("path",{d:ss(ht),class:"ln-base"},O),Be("line",{x1:U,x2:s-U,y1:B,y2:B,class:"ln-cl"},O),Mn.forEach((et,rt)=>{if(rt===3)return;let Mt=U+et*b*W,gt=B-P*L(et).w*Y,ut=Be("circle",{cx:Mt,cy:gt,r:7,class:"ln-h"},O);ut.dataset.k="wl",ut.dataset.i=rt,ut._map=(q,at)=>_("wl",rt,Fn((B-at)/(P*Y),.02,1))}),Be("text",{x:U,y:H-3,class:"ln-t"},O).textContent=`Cwp ${i(k.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(k.form.iE,1)}\xB0`,Be("text",{x:s-U,y:H-3,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwd}{let{svg:O,h:H}=l.prof;O.innerHTML="";let U=14,W=(s-2*U)/w,B=Math.min((H-26)/(C*1.05),W*3.2),Y=H-14,Z=(gt,ut)=>[U+gt*W,Y-ut*B],it=[],ht=[];for(let gt=0;gt<=120;gt++){let ut=w*gt/120;(ut<=k.stemX(0)+1e-6||k.keel(ut/w)<I)&&it.push(Z(ut,Math.max(0,k.keel(ut/w)))),ht.push(Z(ut,k.deckH(ut/w)))}let et=[];for(let gt=0;gt<=30;gt++){let ut=C*gt/30;et.push(Z(k.stemX(ut),ut))}let rt=it.filter(([gt])=>gt<=Z(k.stemX(0),0)[0]+.5);Be("path",{d:ss([Z(0,k.deckH(0)),...rt,...et,...ht.slice().reverse()])+"Z",class:"ln-fill"},O),Be("line",{x1:U-6,x2:s-U+6,y1:Y-I*B,y2:Y-I*B,class:"ln-wl"},O),[{k:"rake",x:b,z:I,map:gt=>{let ut=(gt-U)/W;T("rake",Fn((w-ut)/Math.max(.1,C-I),...ai.rake))}},{k:"sheer",x:w*.82,z:k.deckH(.82),map:(gt,ut)=>{T("sheer",Fn(((Y-ut)/B/k.D-1)/.4096,...ai.sheer))}},{k:"tT",x:0,z:k.keel(0),map:(gt,ut)=>{T("tT",Fn(1-(Y-ut)/B/I,...ai.tT))}},{k:"fore",x:k.form.uff*b,z:0,map:gt=>{T("fore",Fn(1-(gt-U)/W/b,...ai.fore))}}].forEach(gt=>{let[ut,q]=Z(gt.x,gt.z),at=Be("circle",{cx:ut,cy:q,r:7,class:"ln-h"},O);at.dataset.k=gt.k,at._map=gt.map}),Be("text",{x:U,y:12,class:"ln-t"},O).textContent=e.lnStern,Be("text",{x:s-U,y:12,class:"ln-t","text-anchor":"end"},O).textContent=e.lnBow}{let{svg:O,h:H}=l.body;O.innerHTML="";let U=s/2,W=H-12,B=Math.min((s/2-16)/(P*1.12),(H-22)/(C*1.02)),Y=(it,ht)=>[U+it*B,W-ht*B];Be("line",{x1:U,x2:U,y1:6,y2:H-4,class:"ln-cl"},O),Be("line",{x1:8,x2:s-8,y1:W-I*B,y2:W-I*B,class:"ln-wl"},O);let Z=(it,ht)=>{let et=Math.min(it*b,w-.001),rt=k.keel(et/w),Mt=k.deckH(et/w),gt=[];for(let ut=0;ut<=40;ut++){let q=rt+(Mt-rt)*ut/40,at=k.hb(et,Math.min(Mt-1e-6,q));gt.push(Y(ht*at,q))}return gt};for(let it=0;it<=10;it++){let ht=it/20;Be("path",{d:ss(Z(Math.max(.005,ht),-1)),class:it===10?"ln-mid":"ln-sec"},O)}for(let it=10;it<=20;it++){let ht=it/20;Be("path",{d:ss(Z(Math.min(.995,ht),1)),class:it===10?"ln-mid":"ln-sec"},O)}Mn.forEach((it,ht)=>{if(ht===3)return;let et=it<.5?-1:1,rt=L(it),Mt=it*b,gt=I*(1-rt.t),ut=gt+.5*(I-gt),[q,at]=Y(et*k.hb(Mt,ut),ut),st=Be("circle",{cx:q,cy:at,r:7,class:"ln-h"},O);st.dataset.k="body",st.dataset.i=ht,st._map=Et=>{let bt=d.curves.station(it),zt=P*bt.w;if(zt<=0)return;let Dt=Fn(Math.abs(Et-U)/B/zt,.3,.995),$t=.42,Gt=.96;for(let ne=0;ne<30;ne++){let Q=($t+Gt)/2;Vu(.5,Q)<Dt?$t=Q:Gt=Q}_("sac",ht,Fn(($t+Gt)/2*bt.w*bt.t/h.Cm,.02,1))}}),Be("text",{x:10,y:14,class:"ln-t"},O).textContent=e.lnAftSt,Be("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},O).textContent=e.lnFwdSt}}let S=k=>{if(h.lock===!1)return!0;let w=k.form.got,P=k.form.target;return Math.abs(w.Cp-P.Cp)<.002&&Math.abs(w.lcb-P.lcb)<.08&&(!P.Cwp||Math.abs(w.Cwp-P.Cwp)<.004||Math.abs(w.Cwp-P.Cwp)<=Math.abs(d.form.got.Cwp-P.Cwp)+1e-4)};function _(k,w,P){let I=(h[k]||Mn.map(()=>0)).slice(),b=I.slice(),C=H=>{let U=b.slice();return U[w]=H,v(Object.assign({},h,{[k]:U}))},L=H=>k==="wl"?H.curves.station(Mn[w]).w:H.curves.station(Mn[w]).a;{let H=B=>L(C(B))-P,U=b[w],W=H(U);if(Math.abs(W)>=.002){let B=W+P,Y=Fn((1+U)*(P/Math.max(.001,B))-1,...ai.bump),Z=H(Y),it=Math.abs(W)<Math.abs(Z)?U:Y,ht=Math.min(Math.abs(W),Math.abs(Z));for(let et=0;et<4&&W*Z>0;et++){let rt=Fn(Y+2*(Y-U),...ai.bump);if(rt===Y)break;U=Y,W=Z,Y=rt,Z=H(Y),Math.abs(Z)<ht&&(ht=Math.abs(Z),it=Y)}if(W*Z<0){let et=0;for(let rt=0;rt<10&&ht>=.002;rt++){let Mt=(U*Z-Y*W)/(Z-W),gt=H(Mt);Math.abs(gt)<ht&&(ht=Math.abs(gt),it=Mt),gt*Z>0?(Y=Mt,Z=gt,et===-1&&(W/=2),et=-1):(U=Mt,W=gt,et===1&&(Z/=2),et=1)}}b[w]=it}}let O=!1;if(!S(C(b[w]))){let H=I[w],U=b[w];for(let W=0;W<10;W++){let B=(H+U)/2;S(C(B))?H=B:U=B}b[w]=H,O=!0}x=O?e.fm.limit:"",h[k]=b,F()}function T(k,w){h[k]=w,F()}function F(k){t.onChange(JSON.parse(JSON.stringify(h)),k)}o.addEventListener("input",k=>{let w=k.target.dataset.k;w&&(h[w]=+k.target.value,x="",F(),M())}),o.addEventListener("change",k=>{let w=k.target;if(w.dataset.k){h[w.dataset.k]=+w.value,F(!0);return}if(w.dataset.auto){let P=w.dataset.auto;h[P]=w.checked?0:+bo(P==="cwp"?d.form.got.Cwp:d.form.iEset),F(!0);return}w.id==="fm_lock"&&(h.lock=w.checked,F(!0))}),g("fm_clear").addEventListener("click",()=>{h.sac=Mn.map(()=>0),h.wl=Mn.map(()=>0),x="",F(!0)}),g("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let k=t.getD(),w=k.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),P=Hp(w);h.Cp=Fn(P.Cp,...ai.Cp),h.lcb=Fn(P.lcb,...ai.lcb),x=e.fm.fitDone(i(w,2),i(h.Cp,3),i(h.lcb,1)),F(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let R=(k,w,P)=>{let I=document.createElement("a");I.href=URL.createObjectURL(new Blob([w],{type:P})),I.download=k,I.click(),setTimeout(()=>URL.revokeObjectURL(I.href),2e3)},N=k=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+k;g("fm_csv").addEventListener("click",()=>{let k=d,w=k.form.Td,P=[.1,.25,.5,.75,1,1.25,1.5,2].map(C=>C*w).filter(C=>C<k.deckH(1)),I=[["station","x_m","keel_z_m","deck_z_m",...P.map(C=>"y@z="+C.toFixed(2)),"y_deck"].join(",")];for(let C=0;C<=20;C++){let L=Math.min(k.L*C/20,k.L-.001),O=L/k.L,H=k.deckH(O);I.push([C,L.toFixed(3),Math.max(0,k.keel(O)).toFixed(3),H.toFixed(3),...P.map(U=>k.hb(L,Math.min(U,H-1e-6)).toFixed(3)),k.hb(L,H-1e-6).toFixed(3)].join(","))}let b=k.form.got;I.push("",`# L ${k.L} m, B ${k.b} m, D ${k.D} m, design draught ${w.toFixed(3)} m, Cp ${b.Cp.toFixed(4)}, Cm ${k.form.Cm}, LCB ${b.lcb.toFixed(2)} %, Cwp ${b.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),R(N("csv"),I.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let k=d,w=120,P=32,I=[],b=[];for(let H=0;H<=w;H++){let U=Math.min(k.L*H/w,k.L-1e-4),W=U/k.L,B=Math.max(0,k.keel(W)),Y=k.deckH(W);for(let Z=0;Z<=P;Z++){let it=B+(Y-B)*Z/P;I.push([U,k.hb(U,Math.min(Y-1e-6,it)),it])}}let C=I.length,L=(H,U,W)=>W*C+H*(P+1)+U+1,O=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let H of[1,-1])I.forEach(([U,W,B])=>O.push(`v ${U.toFixed(4)} ${(H*W).toFixed(4)} ${B.toFixed(4)}`));for(let H=0;H<2;H++)for(let U=0;U<w;U++)for(let W=0;W<P;W++){let B=L(U,W,H),Y=L(U+1,W,H),Z=L(U+1,W+1,H),it=L(U,W+1,H);b.push(H===0?`f ${B} ${Y} ${Z} ${it}`:`f ${B} ${it} ${Z} ${Y}`)}R(N("obj"),O.concat(b).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function z(k,w){let P=k.createSVGPoint();return P.x=w.clientX,P.y=w.clientY,P.matrixTransform(k.getScreenCTM().inverse())}return Object.values(l).forEach(({svg:k})=>{k.addEventListener("pointerdown",P=>{let I=P.target.closest(".ln-h");I&&(P.preventDefault(),k.setPointerCapture(P.pointerId),p={svg:k,k:I.dataset.k,i:I.dataset.i,map:I._map,raf:0,q:null},I.classList.add("on"))}),k.addEventListener("pointermove",P=>{!p||p.svg!==k||(p.q=z(k,P),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),M();let I=[...k.querySelectorAll(".ln-h")].find(b=>b.dataset.k===p.k&&b.dataset.i===p.i);I&&(I.classList.add("on"),p.map=I._map)})))});let w=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,F(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};k.addEventListener("pointerup",w),k.addEventListener("pointercancel",w)}),{draw:M,setResult(k,w){let P=d.form.got,I=d.form.target,b=Q1(d),C=(O,H,U,W)=>`<tr><th>${O}</th><td>${H}</td><td>${U}</td><td><b>${W}</b></td></tr>`,L=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;L+=C("Cp",i(I.Cp,3),i(P.Cp,3),i(w.Cp,3)),L+=C("Cm",i(h.Cm,2),i(h.Cm,3),i(w.Cm,3)),L+=C("Cb","\u2013",i(P.Cp*h.Cm,3),i(w.Cb,3)),L+=C("Cwp",I.Cwp?i(I.Cwp,3):e.fm.auto,i(P.Cwp,3),i(w.Cwp,3)),L+=C("LCB %",i(I.lcb,1),i(P.lcb,1),i(w.lcb,1)),L+=C(e.fm.iEs,h.iE>0?i(h.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),L+=C(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(k.h.T,2)+" m"),L+="</tbody></table>",L+=`<p class="hint">${b.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(b.map(O=>i(O.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,u.innerHTML=L}}}var tM=n=>n.eq.reduce((t,e)=>t+e.w,0),eM=n=>n.checks.every(t=>t.ok),ea={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>$e[t]&&$e[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>tM(t)}};function e0(n,t,e){let i=ea[n],s=i.rules.map(o=>({q:o,ok:!!o.ok(t,e)})),r=eM(e),a=r&&s.every(o=>o.ok);return{c:i,rules:s,checksOk:r,valid:a,score:i.score(t,e)}}var n0="nt_wb_best";function cd(){try{return JSON.parse(localStorage.getItem(n0)||"{}")}catch{return{}}}function i0(n,t,e,i){let s=cd(),r=ea[n],a=s[n],o=!a||(r.better==="high"?t>a.score:t<a.score);if(o){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(n0,JSON.stringify(s))}catch{}}return o}var je={l:40,r:10,t:12,b:28},s0=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},hd=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function r0(n,t,e,i,s,r,a){let o=u=>je.l+u/n*(360-je.l-je.r),l=u=>200-je.b-u/t*(200-je.t-je.b),c="";for(let u=0;u<=n+1e-9;u+=e)c+=`<line x1="${o(u)}" x2="${o(u)}" y1="${je.t}" y2="${200-je.b}" class="c-grid"/><text x="${o(u)}" y="${200-je.b+13}" class="c-ax" text-anchor="middle">${Math.round(u)}</text>`;for(let u=0;u<=t+1e-9;u+=i)c+=`<line x1="${je.l}" x2="${360-je.r}" y1="${l(u)}" y2="${l(u)}" class="c-grid"/><text x="${je.l-5}" y="${l(u)+3}" class="c-ax" text-anchor="end">${a(u)}</text>`;return c+=`<text x="${360-je.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${je.l-34}" y="${je.t-2}" class="c-lab">${r}</text>`,{X:o,Y:l,g:c}}function ud(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=s0(s/5),a=Math.ceil(s/r)*r,o=i>30?10:5,{X:l,Y:c,g:u}=r0(i,a,o,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),h=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${u}`;return h+=`<line x1="${je.l}" x2="${360-je.r}" y1="${c(t.inst/1e3)}" y2="${c(t.inst/1e3)}" class="c-inst"/><text x="${360-je.r-2}" y="${c(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(h+=`<line x1="${l(d)}" x2="${l(d)}" y1="${je.t}" y2="${200-je.b}" class="c-mark"/>`)}),n.forEach(d=>{h+=`<path d="${hd(d.pts.map(f=>[f.v,f.P/1e3]),l,c)}" class="${d.cls}"/>`}),h+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:h,X:l,Y:c}}function a0(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,a=s0(r/4),o=Math.ceil(r/a)*a,l=Math.min(0,...n.map(x=>x.gz)),{X:c,Y:u,g:h}=r0(s,o,10,a,i.x,i.y,x=>x.toFixed(a<.1?2:a<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${h}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${hd([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],c,u)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${c(x)}" x2="${c(x)}" y1="${je.t}" y2="${200-je.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,o/Math.max(1e-6,t)));return d+=`<line x1="${c(0)}" y1="${u(0)}" x2="${c(p)}" y2="${u(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${je.l}" x2="${360-je.r}" y1="${u(.2)}" y2="${u(.2)}" class="c-min"/>`,d+=`<path d="${hd(n.map(x=>[x.deg,Math.max(l,x.gz)]),c,u)}" class="c-you"/>`,d+=`<circle cx="${c(e.maxDeg)}" cy="${u(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var be=document.documentElement.lang==="ko",Ee=n=>be?n.ko:n.en,At=n=>document.getElementById(n),nM=be?"ko-KR":"en-US",$=(n,t=0)=>isFinite(n)?n.toLocaleString(nM,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",Lt=be?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",special:"\uD568\uC885 \uD2B9\uC218 \uC911\uB7C9",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${$(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${$(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${$(n.freeboard,2)} m (\uCD5C\uC18C ${$(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${$(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${$(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${$(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${$(n.GM,2)} m (\uCD5C\uC18C ${$(t.val,2)} m)`,(n,t)=>`GM ${$(n.GM,2)} m\uAC00 \uCD5C\uC18C ${$(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${$(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${$(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${$(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${$(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${$(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${$(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${$(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${$(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${$(t.val.need)} m / \uC57D ${$(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${$(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${$(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${$(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",special:"Type-specific weight",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${$(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${$(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${$(n.freeboard,2)} m (min. ${$(t.val,2)} m)`,(n,t)=>`Freeboard ${$(n.freeboard,2)} m is below ${$(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${$(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${$(n.GM,2)} m (min. ${$(t.val,2)} m)`,(n,t)=>`GM ${$(n.GM,2)} m is below ${$(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${$(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${$(n.kwPerT,1)} kW/t`,n=>`Power density ${$(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${$(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${$(n.Fn,2)}`,n=>`Froude number ${$(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${$(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${$(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${$(t.val.need)} of about ${$(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${$(t.val.need)} m but only about ${$(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${$(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},b0=["A","B","M1","M2","AF"],ei=null,ah=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],K=JSON.parse(JSON.stringify(Ys.frigate));K.name=be?"\uD55C\uBC14\uB2E4":"Sea Guardian";K.num="151";K.hv=2;function iM(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&Ys[n.get("p")]&&(K=JSON.parse(JSON.stringify(Ys[n.get("p")])));let t=n.get("cls"),e=n.get("cv");if(t&&Qn[t]&&Qn[t].variants[e]){K=Zu(t,e);let a=Qn[t].variants[e].kit||{};(n.get("kt")||"").split(".").forEach(o=>{let[l,c]=o.split("-");a[l]&&a[l].opts[c]&&(K.kit[l]=c)})}ah.forEach(a=>{if(!n.has(a))return;let o=["hull","prop","paint","name","num"].includes(a)?n.get(a):+n.get(a);(typeof o=="string"||isFinite(o))&&(K[a]=o)}),K.crewless=n.get("u")==="1",n.has("name")||(K.name=be?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(K.num="151"),K.eq={};let i=a=>a==="B"?"sB":a;_i.forEach(a=>{let o=n.has(i(a.id))?i(a.id):a.id;n.has(o)&&!(a.id==="B"&&o==="B"&&isFinite(+n.get(o)))&&(K.eq[a.id]=a.multi?n.get(o).split(".").filter(Boolean):n.get(o))});let s=jm(n.get("ln"));s?K.lines=s:delete K.lines,K.hv=n.get("hv")==="2"?2:1;let r=Qm(n.get("hf"));return r&&K.hv===2?K.form=r:K.cls||delete K.form,K.hv===2&&delete K.lines,K.off={},(n.get("o")||"").split("_").forEach(a=>{let o=a.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);o&&b0.includes(o[1])&&(K.off[o[1]]=+o[2])}),n.has("ch")&&ea[n.get("ch")]&&(ei=n.get("ch")),!0}function yd(){let n=new URLSearchParams;ah.forEach(e=>{var i;return n.set(e,(i=K[e])!=null?i:"")}),K.crewless&&n.set("u","1"),_i.forEach(e=>{let i=K.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),K.hv===2?(n.set("hv","2"),K.form&&n.set("hf",Km(K.form))):K.lines&&n.set("ln",Zm(K.lines));let t=Object.entries(K.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");if(t&&n.set("o",t),ei&&n.set("ch",ei),K.cls){n.set("cls",K.cls),n.set("cv",K.cv);let e=Object.entries(K.kit||{}).map(([i,s])=>i+"-"+s).join(".");e&&n.set("kt",e)}history.replaceState(null,"","#"+n.toString())}function bd(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${Ee(i)}</option>`).join("")}bd(At("hull"),Bp);bd(At("prop"),qr);bd(At("paint"),Gu);At("presets").innerHTML=Object.entries(Ys).map(([n,t])=>`<button type="button" data-p="${n}">${Ee(t)}</button>`).join("");At("slots").innerHTML=_i.map(n=>n.multi?`<div class="wb-slot"><label>${Ee(n)} <span class="hint">\xB7 ${Lt.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${Ee($e[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${Ee(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${Ee($e[t])}</option>`).join("")}</select></div>`).join("");var nh={L:[12,340,1],B:[3,45,.1],D:[1.5,32,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function os(){ah.forEach(t=>{var s;let e=At(t);e&&(e.value=(s=K[t])!=null?s:"");let i=At(t+"Out");i&&(i.textContent=$(+K[t],nh[t]&&nh[t][2]<1?1:0))}),At("crewless").checked=!!K.crewless,_i.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(K.eq[t.id]||[]).includes(e.value)});else{let e=At("s_"+t.id);e.value=K.eq[t.id]||t.opts[0]}});let n=At("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(K.eq.AF)}function M0(){ah.forEach(n=>{let t=At(n);if(!t)return;K[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=At(n+"Out");e&&(e.textContent=$(+K[n],nh[n]&&nh[n][2]<1?1:0))}),K.vcr>K.vmax&&(K.vcr=K.vmax,At("vcr").value=K.vcr),K.crewless=At("crewless").checked,K.eq={},_i.forEach(n=>{n.multi?K.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):K.eq[n.id]=At("s_"+n.id).value}),At("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(K.eq.AF)}var o0={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",special:"#7c3aed",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},Kc=n=>{let t=_i.find(e=>e.id===n);return t?Ee(t):n},l0=(n,t)=>(Lt.ck[n.id]||Lt.X[n.id])[n.ok?0:1](t,n),sM=n=>Lt.short[n.id]||Lt.shortX[n.id],_d=null,rM=null,Fi=null;function aM(n,t,e){let i={x:"kn",y:"MW",title:Lt.sp,inst:Lt.spInst+" "+$(n.Pinst/1e3,1)+" MW"},s=Math.max(K.vmax*1.2,K.vmax+4);Fi=[{pts:rd(K,n,s),cls:"c-you"}],e&&Fi.unshift({pts:rd(K,e.r,s),cls:"c-std"});let r=ud(Fi,{inst:n.Pinst,vcr:K.vcr,vmax:K.vmax},i),a=K.hv===2?Lt.spStd2:Lt.spStd,o=`<h3>${Lt.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${a}</span>`:""}<span><i style="background:#0e9aa7"></i>${Lt.spYou}</span><span><i style="background:#c2410c"></i>${Lt.spInst}</span></div>`;o+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,o+=`<label class="wb-read">${Lt.spAt} <b id="spV">${$(K.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${K.vmax}"> <span id="spOut"></span></label>`,o+=`<p class="hint">${Lt.method[n.rMax.method]||""}</p>`;let l=(h,d,f)=>`<tr><th>${h}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,c=e,u=h=>h.imo.pass?`<span class="wb-ok">\u2713 ${Lt.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${Lt.pf.fail}</span>`;return o+=`<h3>${Lt.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${c?`<th>${K.hv===2?Lt.perfStd2:Lt.perfStd}</th>`:""}<th>${c?Lt.perfYou:""}</th></tr></thead><tbody>`,o+=l(Lt.pf.disp,$(n.disp)+" t",c&&$(c.r.disp)+" t"),o+=l(Lt.pf.T,$(n.h.T,2)+" m",c&&$(c.r.h.T,2)+" m"),o+=l(Lt.pf.cb,$(t.coefs.Cb,3),c&&$(c.coefs.Cb,3)),o+=l(Lt.pf.cp,$(t.coefs.Cp,3),c&&$(c.coefs.Cp,3)),o+=l(Lt.pf.cm,$(t.coefs.Cm,3),c&&$(c.coefs.Cm,3)),o+=l(Lt.pf.S,$(n.h.S)+" m\xB2",c&&$(c.r.h.S)+" m\xB2"),o+=l(Lt.pf.Pt,$(n.Pinst/1e3,1)+" MW",c&&$(c.r.Pinst/1e3,1)+" MW"),c&&(o+=l(Lt.pf.vSame,$(jc(K,n,c.r.Pinst),1)+" kn",$(K.vmax,1)+" kn")),o+=l(Lt.pf.fuel,$(n.fuel)+" t",c&&$(c.r.fuel)+" t"),o+=l(Lt.pf.gm,$(n.GM,2)+" m",c&&$(c.r.GM,2)+" m"),o+=l(Lt.pf.gz,`${$(t.st.imo.maxGz,2)} m (${$(t.st.imo.maxDeg)}\xB0)`,c&&`${$(c.st.imo.maxGz,2)} m (${$(c.st.imo.maxDeg)}\xB0)`),o+=l(Lt.pf.roll,$(t.roll,1)+" s",c&&$(c.roll,1)+" s"),o+=l(Lt.pf.imo,u(t.st),c&&u(c.st)),o+="</tbody></table>",o}function oM(n,t){let e=t.st.imo,i=`<h3>${Lt.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${a0(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:Lt.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${Lt.imoN[s.id]}: <b>${$(s.val,s.d)} ${s.unit}</b> (\u2265 ${$(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?Lt.gzVan+" "+$(e.vanish)+"\xB0 \xB7 ":""}${Lt.gzNote}</p>`,i}function lM(n,t,e){let i=(p,x,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i($(n.disp)+" t",Lt.disp,!0)+i($(n.h.T,2)+" m",Lt.draught)+i($(n.Pinst/1e3,1)+" MW",Lt.power)+i(K.crewless?Lt.unmanned:$(n.crew),Lt.crew)+i($(n.GM,2)+" m",Lt.gm)+i($(n.fuel)+" t",Lt.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${Lt.light} ${$(n.light)} t \xB7 ${Lt.cb} ${$(n.Cb,3)} \xB7 ${Lt.lwl} ${$(n.h.Lwl,1)} m \xB7 ${Lt.fn} ${$(n.Fn,2)} \xB7 ${Lt.cruise} ${$(n.Pcr/1e3,2)} MW \xB7 ${Lt.elec} ${n.nGen} \xD7 ${$(n.genEach)} kW \xB7 ${Lt.endur} ${$(n.endurance,1)}</p>`;let a=n.checks.filter(p=>!p.ok).length,o=be?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${o} ${a?`<span class="wb-bad">\u2715 ${a}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${l0(p,n)}</li>`}),r+="</ul>",t&&(r+=aM(n,t,e)+oM(n,t));let l={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,special:n.W.special||0,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel};l.special||delete l.special;let c=Object.values(l).reduce((p,x)=>p+x,0);r+=`<h3>${Lt.wb}</h3><div class="wb-bar">`+Object.entries(l).map(([p,x])=>`<span style="width:${x/c*100}%;background:${o0[p]}" title="${Lt.groups[p]}: ${$(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(l).map(([p,x])=>`<span><i style="background:${o0[p]}"></i>${Lt.groups[p]} <b>${$(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${Lt.note}</p>`,At("out").innerHTML=r,cM(n,e);let u=n.checks.find(p=>!p.ok),h=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=be?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;At("kpi").innerHTML='<div class="wb-kpis">'+h($(n.disp)+" t",Lt.k.disp)+h($(n.h.T,2)+" m",Lt.k.T)+h($(n.Pinst/1e3,1)+" MW",Lt.k.P)+h($(n.GM,2)+" m","GM")+"</div>"+(u?`<div class="wb-fix bad">\u2715 ${l0(u,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;At("badge").innerHTML=`<b>${ih(K.name||"")}${K.num?" \xB7 "+ih(K.num):""}</b><span>${$(n.disp)} t \xB7 ${$(K.L)} m \xB7 ${$(K.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(u?`<i class="wb-bfix">\u2715 ${sM(u)}</i>`:""),vd(n)}function cM(n,t){let e=At("spR");if(!e||!Fi)return;let i=At("spBox"),s=i.querySelector("svg"),r=Fi[0].pts[Fi[0].pts.length-1].v,a=(l,c)=>{let u=0;for(;u<l.length-2&&l[u+1].v<c;)u++;let h=l[u],d=l[u+1];return h.P+(d.P-h.P)*(c-h.v)/(d.v-h.v)},o=()=>{let l=+e.value;At("spV").textContent=$(l,1);let c=a(Fi[Fi.length-1].pts,l),u=t?a(Fi[0].pts,l):null;At("spOut").innerHTML=`${Lt.spNeed} <b>${$(c/1e3,1)} MW</b>`+(u!=null?` \xB7 ${K.hv===2?Lt.spStd2:Lt.spStd} ${$(u/1e3,1)} MW`:"");let h=ud(Fi,{inst:n.Pinst,vcr:K.vcr,vmax:K.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",h.X(Math.min(l,r))),d.setAttribute("cy",h.Y(c/1e3)),u!=null&&(f.setAttribute("cx",h.X(Math.min(l,r))),f.setAttribute("cy",h.Y(u/1e3)))};e.addEventListener("input",o),o()}function ih(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Qs=At("view"),le=null,c0=null,h0="",as=null,Bn=null;try{le=Fm(Qs,Qs.dataset.root||"../")}catch{Qs.classList.add("nogl")}function Eo(n){return le?(h0!==K.paint&&(c0=Pm(K.paint,Gu),h0=K.paint),as=Cm(K,n,c0),le.setShip(as,{L:K.L,B:K.B,D:K.D,T:n.h.T}),Wn&&oh(),S0(),as):null}var rs=be?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},Ks=At("fxBar");function S0(){if(!Ks||!le)return;let n=le.fxAvail(),t=le.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?rs.droneDown:rs.droneUp:t.air?rs.heliDown:rs.heliUp]),n.gun&&e.push(["gun",rs.gun]),n.vls&&e.push(["vls",rs.vls]),n.boat&&e.push(["boat",rs.boat,t.boatOut]),!e.length){Ks.hidden=!0,Ks.innerHTML="";return}e.push(["reset",rs.reset]),Ks.hidden=!1,Ks.innerHTML=`<span>${rs.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}Ks&&Ks.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!le||(le.play(t.dataset.fx),S0(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function w0(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?Kc(r.slice(5)):Lt.where[r]||r,s=e.length?e.slice(0,1).map(r=>be?`${Kc(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${Kc(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var ls=!0;function dn(){let n=kn(K);if(n&&Zr(K),pM(n),n&&n.v.type==="sub"){mM(n);return}let t=vi(K);Bn=t,K._T=t.h.T;let e=ld(K,t),i=e.st.imo.items.filter(o=>!o.ok).map(o=>Lt.imoN[o.id]).join(", ");t.checks.push({id:"imo",ok:e.st.imo.pass,val:i,warn:!1}),K._Td=t.Td;let s=null;if(K.hv===2?!!K.form:!!K.lines){let o=Um(K);s=ld(Object.assign({},K,{lines:void 0,form:void 0}),o)}_d=e,rM=s;let a=Eo(t);w0(t,a),Un=xo(K,t,{Pref:Ie?Ie.r.Pinst:t.Pinst,bf:wi.bf,top:a?a.userData.mastTop:K.D+10,st:e.st}),Ie||(Ie={d:JSON.parse(JSON.stringify(K)),r:t,s:Un,wind:{bf:wi.bf,h:Un.heelWind}}),R0(),na(),wo(),lM(t,e,s),yd(),uM(),K.hv===2?th&&(th.draw(),th.setResult(t,e.coefs)):Qc&&(Qc.draw(),Qc.setCoefs(hM(e,s))),le&&ls&&(le.view("hero"),ls=!1),A0()}function hM(n,t){let e=n.coefs,i=`Cb ${$(e.Cb,3)} \xB7 Cp ${$(e.Cp,3)} \xB7 Cm ${$(e.Cm,3)} \xB7 ${be?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${$(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${$(s,1)}% ${be?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var u0,E0=()=>{clearTimeout(u0),u0=setTimeout(dn,120)};At("form").addEventListener("input",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(M0(),E0())});At("form").addEventListener("change",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete K.lines,delete K.form,K.cls&&(delete K.cls,delete K.cv,delete K.extra,delete K.kStruct)),M0(),E0())});At("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:K.name,num:K.num};K=JSON.parse(JSON.stringify(Ys[t.dataset.p])),Object.assign(K,e),K.off={},K.hv=2,e.num||(K.num="151"),document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),Ie=null,os(),ls=!0,dn()});var Qc=null;At("lines")&&(Qc=Jm(At("lines"),()=>K,(n,t)=>{if(K.lines=n,t){dn();return}if(Bn&&le){let e=vi(Object.assign({},K,{_fast:!0}));Eo(e)}},Lt));var th=null;At("hullform")&&(th=t0(At("hullform"),{getD:()=>K,T:Lt,f:$,onChange:(n,t)=>{if(n?K.form=n:delete K.form,t){dn();return}if(Bn&&le){let e=vi(Object.assign({},K,{_fast:!0}));Eo(e)}}}));function uM(){let n=K.hv!==2;At("hullform")&&(At("hullform").hidden=n),At("lines")&&(At("lines").hidden=!n),At("legacyNote")&&(At("legacyNote").hidden=!n),At("formHint")&&(At("formHint").hidden=n)}var d0=At("linesReset");d0&&d0.addEventListener("click",()=>{delete K.lines,delete K.form,dn()});var f0=At("toForm");f0&&f0.addEventListener("click",()=>{K.hv=2,delete K.lines,delete K.form,dn()});var Wn=null,ki=null,sh=new Xa,rh=new Tt;function p0(n){let t=le.renderer.domElement.getBoundingClientRect();rh.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),sh.setFromCamera(rh,le.camera);let i=(as?sh.intersectObject(as,!0):[]).find(s=>s.object.userData.slot&&b0.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function m0(n,t){let e=le.renderer.domElement.getBoundingClientRect();rh.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),sh.setFromCamera(rh,le.camera);let i=new vn(new V(0,1,0),-t),s=new V;return sh.ray.intersectPlane(i,s)?s.x+K.L/2:null}function oh(){let n=At("sel");if(!n)return;if(!Wn||!as||!(as.userData.items||[]).some(e=>e.slot===Wn)){n.hidden=!0,Wn=null;return}let t=K.eq[Wn];n.hidden=!1,n.querySelector("b").textContent=`${Kc(Wn)} \xB7 ${Ee($e[t]||$e.none)}`}if(le){let n=le.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=p0(i);if(!s)return;let r=as.userData.items.find(l=>l.slot===s),a=(r.z!=null?r.z:as.userData.deckZ((r.a+r.b)/2))-(K._T||0),o=m0(i,a);o!=null&&(ki={slot:s,y:a,x0:o,off0:(K.off||{})[s]||0,moved:!1,id:i.pointerId},Wn=s,oh(),le.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!ki){n.style.cursor=p0(i)?"move":"";return}let s=m0(i,ki.y);s!=null&&(K.off=K.off||{},K.off[ki.slot]=Math.max(-K.L,Math.min(K.L,ki.off0+(s-ki.x0))),ki.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=Eo(Bn);w0(Bn,r)})))});let e=()=>{if(!ki)return;let i=ki.moved;ki=null,le.controls.enabled=!0,i&&dn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var g0=n=>{Wn&&(K.off=K.off||{},K.off[Wn]=(K.off[Wn]||0)+n,dn())};At("sel")&&(At("selFwd").addEventListener("click",()=>g0(1)),At("selAft").addEventListener("click",()=>g0(-1)),At("selReset").addEventListener("click",()=>{Wn&&K.off&&delete K.off[Wn],dn()}),At("selClose").addEventListener("click",()=>{Wn=null,oh()}));var x0=At("autoArr");x0&&x0.addEventListener("click",()=>{K.off={},Wn=null,oh(),dn()});function dM(){let n=At("szInfo");n&&(n.textContent=Lt.sz.uses(K))}At("szGo")&&At("szGo").addEventListener("click",async()=>{let n=At("szGo"),t=At("szOut");n.disabled=!0,n.textContent=Lt.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(K));delete e.off;let i=await Jc(e,s=>{let r=At("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=Lt.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${Lt.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${Lt.sz[s.shape]}</b><span>${$(s.d.L)} \xD7 ${$(s.d.B,1)} \xD7 ${$(s.d.D,1)} m</span><span>${$(s.r.disp)} t \xB7 ${$(s.r.Pinst/1e3,1)} MW \xB7 GM ${$(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${Lt.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(K,{L:r.d.L,B:r.d.B,D:r.d.D}),K.off={},os(),ls=!0,dn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Pe=be?{title:"\uC5B4\uB5A4 \uBC30\uB97C \uB9CC\uB4E4\uAE4C\uC694?",pick:"\uB2EE\uC740 \uD568\uC815 \uACE0\uB974\uAE30",warn:"\uC2E4\uC81C \uD568\uC815\uC744 \uB2EE\uAC8C \uB9CC\uB4E0 \uCD08\uC548\uC774\uC5D0\uC694. \uC2E4\uC81C \uC124\uACC4 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694. \uBAA8\uC2B5\uACFC \uD06C\uAE30\uB9CC \uACF5\uAC1C \uC790\uB8CC\uB97C \uCC38\uACE0\uD588\uC5B4\uC694.",pub:"\uACF5\uAC1C \uC790\uB8CC",calc:"\uC774 \uB3C4\uAD6C \uACC4\uC0B0",ratio:n=>`\uACF5\uAC1C \uAC12\uC758 ${$(n*100)}%`,src:"\uCD9C\uCC98: \uC704\uD0A4\uBC31\uACFC(\uC601\uBB38)",big:"\uC774 \uB3C4\uAD6C\uC758 \uC911\uB7C9\xB7\uC800\uD56D \uC2DD\uC740 \uD638\uC704\uD568\xB7\uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uB77C, \uC774 \uD568\uC885\uC758 \uAC12\uC740 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694. \uC7A5\uAC11\xB7\uC8FC\uD3EC\uD0D1\xB7\uD568\uC7AC\uAE30\xB7\uD56D\uACF5\uC720\uCC98\uB7FC \uC2DD\uC5D0 \uC5C6\uB294 \uBB34\uAC8C\uB97C \uACF5\uAC1C \uC790\uB8CC \uD06C\uAE30\uB85C \uB354\uD588\uC5B4\uC694.",aegis:"\uC911\uB7C9 \uC2DD\uC740 \uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0\uC11C \uB9DE\uCD98 \uAC83\uC774\uB77C \uACF5\uAC1C \uAC12\uBCF4\uB2E4 10~20% \uAC00\uBCCD\uAC8C \uB098\uC62C \uC218 \uC788\uC5B4\uC694.",sub:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uC800\uD56D\xB7\uBCF5\uC6D0\uC131 \uC2DD\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC120\uCCB4\uB97C \uD68C\uC804\uCCB4\uB85C \uBCF4\uACE0 \uBD80\uD53C\uB85C \uBC30\uC218\uB7C9\uC744, \uC7A0\uD56D \uB9C8\uCC30 \uC800\uD56D\uC73C\uB85C \uCD9C\uB825\uC744 \uB530\uB85C \uACC4\uC0B0\uD574\uC694.",fixed:"\uC774 \uD568\uC885\uC740 \uC7A5\uBE44\uAC00 \uC2E4\uC81C \uBC30\uCC98\uB7FC \uC815\uD574\uC838 \uC788\uC5B4\uC694. \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\xB7\uAE4A\uC774\uB97C \uBC14\uAFB8\uBA74 \uBB34\uAC8C\uC640 \uD758\uC218\uAC00 \uB530\uB77C \uBC14\uB00C\uC5B4\uC694.",surf:"\uC218\uC0C1 \uBC30\uC218\uB7C9",subm:"\uC218\uC911 \uBC30\uC218\uB7C9",dia:"\uC9C0\uB984(\uD3ED)",len:"\uAE38\uC774",vs:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",pw:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",ff:"\uD615\uC0C1 \uACC4\uC218 k",cf:"\uB9C8\uCC30 \uACC4\uC218 Cf",subNote:"\uC218\uC0C1 \uBC30\uC218\uB7C9\uC740 \uC608\uBE44 \uBD80\uB825 11.7%(\uACF5\uAC1C\uB41C \uC218\uC0C1\xB7\uC218\uC911 \uBC30\uC218\uB7C9\uC758 \uCC28\uC774)\uB85C \uC7A1\uC558\uC5B4\uC694. \uCD9C\uB825\uC740 \uC120\uCCB4\uC640 \uD568\uAD50\uD0D1\xB7\uAF2C\uB9AC\uB0A0\uAC1C 30%\uB97C \uB354\uD55C \uB9C8\uCC30 \uC800\uD56D\uC5D0\uC11C \uB098\uC640\uC694.",kn:"\uB178\uD2B8",full:"\uB9CC\uC7AC",light:"\uACBD\uD558",std:"\uAE30\uC900",mission:"\uC784\uBB34\uB85C \uC9C1\uC811 \uD06C\uAE30 \uCC3E\uAE30"}:{title:"What kind of ship?",pick:"Pick a look-alike",warn:"A draft made to look like the real class. It is not real design data: only the look and the size follow public sources.",pub:"Published",calc:"This tool",ratio:n=>`${$(n*100)}% of the published figure`,src:"Source: Wikipedia (English)",big:"The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.",aegis:"The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.",sub:"Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.",fixed:"This type keeps its equipment like the real ship. Change length, beam and depth on the Hull tab and the weight and draught follow.",surf:"Surfaced",subm:"Submerged",dia:"Diameter (beam)",len:"Length",vs:"Top speed submerged",pw:"Power needed submerged",ff:"Form factor k",cf:"Friction coefficient Cf",subNote:"Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.",kn:"kn",full:"full load",light:"light",std:"standard",mission:"Or size a ship for a mission"},T0=null,lh=null;function A0(){let n=At("classes");if(!n)return;let t=kn(K),e=t&&K.cls||T0,i=`<p class="wb-qh">${Pe.title}</p><div class="wb-qm wb-cm">`+Object.entries(Qn).map(([s,r])=>`<button type="button" data-cls="${s}" class="${e===s?"on":""}"><i>${r.icon}</i><b>${Ee(r)}</b><span>${be?r.kd:r.ed}</span></button>`).join("")+"</div>";e&&(i+=`<p class="wb-qh">${Pe.pick}</p><div class="chips">`+Object.entries(Qn[e].variants).map(([s,r])=>`<button type="button" data-cv="${e}/${s}" class="${t&&K.cv===s?"on":""}">${Ee(r)}</button>`).join("")+"</div>"),t&&(i+=fM(t)),n.innerHTML=i}function fM(n){let t=n.v.ref,e=n.v.type,i=(a,o)=>`<span><b>${a}</b> ${o}</span>`,s="";if(e==="sub"){let a=lh;s=a?i(Pe.surf,`${$(a.surf)} t \xB7 ${Pe.pub} ${$(t.surf)} t`)+i(Pe.subm,`${$(a.sub)} t \xB7 ${Pe.pub} ${$(t.sub)} t (${Pe.ratio(a.sub/t.sub)})`):""}else Bn&&(s=i(Pe.calc,`${be?"\uB9CC\uC7AC \uC57D ":"about "}${$(Bn.disp)} t${be?"":" full load"} \xB7 ${$(K.L)} \xD7 ${$(K.B,1)} m \xB7 ${be?"\uD758\uC218":"draught"} ${$(Bn.h.T,1)} m`)+i(Pe.pub,`${Pe.full} ${$(t.full)} t${t.light?` \xB7 ${Pe.light} ${$(t.light)} t`:""}${t.std?` \xB7 ${Pe.std} ${$(t.std)} t`:""} \xB7 ${$(t.L,1)} \xD7 ${$(t.B,1)} m${t.Bfd?` (${be?"\uBE44\uD589\uAC11\uD310":"flight deck"} ${$(t.Bfd,1)} m)`:""} \xB7 ${be?"\uD758\uC218":"draught"} ${$(t.T,1)} m`)+`<span class="hint">${Pe.ratio(Bn.disp/t.full)}</span>`);let r=e==="sub"?Pe.sub:e==="combatant"?n.c===Qn.aegis?Pe.aegis:"":Pe.big;return`<div class="wb-qres wb-cres"><p class="wb-cwarn">${Pe.warn}</p><div class="wb-cnums">${s}</div><p class="hint">${Ee(t.note)}. <a href="${t.src}" target="_blank" rel="noopener">${Pe.src}</a></p>${r?`<p class="hint">${r}</p>`:""}</div>`}function pM(n){let t=!!(n&&n.v.type!=="combatant"),e=At("typeNote");e&&(e.hidden=!t,e.textContent=Pe.fixed),At("slots")&&(At("slots").hidden=t),At("autoArr")&&(At("autoArr").hidden=t);let i=!!(n&&n.v.type==="sub");["hullform","formHint","linesReset"].forEach(s=>{let r=At(s);r&&i&&(r.hidden=!0)})}function mM(n){let t=Ku(K,n.v.ref);lh=t,Bn=null,Eo(Object.assign({},t,{h:{T:Math.min(t.T,.6*K.B)}}));let e=(r,a,o)=>`<div class="stat${o?" hl":""}"><b>${r}</b><span>${a}</span></div>`,i='<div class="grid kpis">'+e($(t.sub)+" t",Pe.subm,!0)+e($(t.surf)+" t",Pe.surf)+e($(K.L,1)+" m",Pe.len)+e($(K.B,1)+" m",Pe.dia)+e($(K.vmax)+" "+Pe.kn,Pe.vs)+e($(t.P,1)+" MW",Pe.pw)+"</div>";i+=`<p class="hint" style="margin-top:8px">L/D ${$(t.LD,1)} \xB7 ${Pe.ff} ${$(t.k,3)} \xB7 ${Pe.cf} ${$(t.Cf*1e3,2)}\xD710\u207B\xB3 \xB7 ${be?"\uC816\uC740 \uBA74\uC801":"wetted area"} ${$(t.S)} m\xB2</p>`,i+=`<p class="hint">${Pe.subNote}</p><p class="hint">${Pe.sub}</p>`,At("out").innerHTML=i;let s=(r,a)=>`<span><b>${r}</b>${a}</span>`;At("kpi").innerHTML='<div class="wb-kpis">'+s($(t.sub)+" t",be?"\uC218\uC911":"submerged")+s($(t.surf)+" t",be?"\uC218\uC0C1":"surfaced")+s($(t.P,1)+" MW",be?"\uC7A0\uD56D \uCD9C\uB825":"power")+s($(t.LD,1),"L/D")+`</div><div class="wb-fix ok">${Pe.warn}</div>`,At("badge").innerHTML=`<b>${ih(K.name||"")}${K.num?" \xB7 "+ih(K.num):""}</b><span>${$(t.sub)} t \xB7 ${$(K.L)} m \xB7 ${$(K.vmax)} kn</span>`,Ie||(Ie={d:JSON.parse(JSON.stringify(K)),sub:t}),R0(),na(),wo(),yd(),le&&ls&&(le.view("hero"),ls=!1),A0()}At("classes")&&At("classes").addEventListener("click",n=>{let t=n.target.closest("button[data-cls]"),e=n.target.closest("button[data-cv]");if(t){let i=t.dataset.cls;T0=i;let s=Object.keys(Qn[i].variants)[0];_0(i,s);return}if(e){let[i,s]=e.dataset.cv.split("/");_0(i,s)}});function _0(n,t){let e={name:K.name};K=Zu(n,t,e),ei=null,document.querySelectorAll("#presets button").forEach(i=>i.classList.remove("on")),window.ntTrack&&window.ntTrack("wb_class_"+t),Ie=null,os(),ls=!0,dn()}var pe=be?{kitT:"\uC774 \uD568\uC885\uC758 \uC7A5\uBE44",kitHint:"\uACE0\uB974\uBA74 \uBB34\uAC8C\uC640 \uBB34\uAC8C\uC911\uC2EC\uC774 \uBC14\uB00C\uACE0, 3D\uC640 \uD56D\uD574 \uACB0\uACFC\uC5D0 \uBC14\uB85C \uBC18\uC601\uB3FC\uC694.",title:"\uBC14\uB2E4\uC5D0 \uB098\uAC00 \uBCF4\uBA74",intro:"\uCC98\uC74C \uACE0\uB978 \uCD08\uC548\uACFC \uC9C0\uAE08 \uBC30\uB97C \uAC19\uC740 \uBC14\uB2E4\uC5D0\uC11C \uBE44\uAD50\uD574\uC694. \uC7A5\uBE44\uB098 \uD06C\uAE30\uB97C \uBC14\uAFB8\uBA74 \uBB34\uC5C7\uC774 \uC65C \uB2EC\uB77C\uC84C\uB294\uC9C0 \uC544\uB798\uC5D0 \uB098\uC640\uC694.",wind:"\uC606\uBC14\uB78C",bfN:n=>`\uBCF4\uD37C\uD2B8 ${n}`,vTop:"\uCD5C\uACE0 \uC18D\uB825",vTopS:"\uCC98\uC74C \uAE30\uAD00 \uADF8\uB300\uB85C",turn:"\uC804\uD0C0 \uC120\uD68C \uB54C \uAE30\uC6B8\uAE30",turnS:(n,t)=>`${$(n,0)}\uB178\uD2B8\uB85C \uC9C0\uB984 \uC57D ${$(t)} m \uC120\uD68C`,windH:"\uC606\uBC14\uB78C\uC5D0 \uAE30\uC6B8\uAE30",windS:(n,t)=>`\uBCF4\uD37C\uD2B8 ${n}, \uCD08\uC18D ${$(t,1)} m`,roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",rollS:"\uD55C \uBC88 \uC88C\uC6B0\uB85C \uD754\uB4E4\uB9AC\uB294 \uC2DC\uAC04",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",draught:"\uD758\uC218",cap:"\uB4A4\uC9D1\uD600\uC694",base:"\uCC98\uC74C",now:"\uC9C0\uAE08",why:"\uC65C \uB2EC\uB77C\uC84C\uB098\uC694",same:"\uCC98\uC74C \uCD08\uC548\uACFC \uAC19\uC544\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC7A5\uBE44\uB97C, \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\uC744 \uBC14\uAFD4 \uBCF4\uC138\uC694.",wgt:(n,t)=>`${n} ${t>0?"+":""}${$(t)} t`,kg:n=>`\uBB34\uAC8C\uC911\uC2EC(KG)\uC774 ${$(Math.abs(n),2)} m ${n>0?"\uB192\uC544\uC84C\uC5B4\uC694. \uB192\uC740 \uACF3\uC758 \uBB34\uAC8C\uAC00 \uB298\uBA74 \uBC30\uAC00 \uB354 \uC798 \uAE30\uC6B8\uC5B4\uC694":"\uB0AE\uC544\uC84C\uC5B4\uC694. \uBC30\uAC00 \uB35C \uAE30\uC6B8\uC5B4\uC694"}.`,bm:n=>`\uD3ED\uACFC \uC120\uD615\uC774 \uBC14\uB00C\uC5B4 \uBCF5\uC6D0 \uC9C0\uB808(KB+BM)\uAC00 ${$(Math.abs(n),2)} m ${n>0?"\uCEE4\uC84C\uC5B4\uC694. \uD3ED\uC774 \uB113\uC744\uC218\uB85D BM\uC740 \uD3ED\uC758 \uC81C\uACF1\uC5D0 \uBE44\uB840\uD574 \uCEE4\uC838\uC694":"\uC791\uC544\uC84C\uC5B4\uC694"}.`,eng:(n,t)=>`\uAE30\uAD00\uC740 \uCC98\uC74C \uADF8\uB300\uB85C(${$(t/1e3,1)} MW)\uB77C\uC11C \uBB34\uAC70\uC6CC\uC9C0\uAC70\uB098 \uC800\uD56D\uC774 \uB298\uBA74 \uADF8\uB9CC\uD07C \uB290\uB824\uC838\uC694. \uCD5C\uACE0 \uC18D\uB825 ${n>0?"+":""}${$(n,1)}\uB178\uD2B8.`,dims:(n,t)=>`\uD06C\uAE30: ${n} \u2192 ${t}`,fixT:"\uD06C\uAE30 \uACE0\uCCD0 \uBCF4\uAE30",fixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uC801\uC6A9\uD588\uC744 \uB54C\uC758 \uC608\uC0C1\uC774\uC5D0\uC694.",fixes:{Bp:"\uD3ED +1 m",Bm:"\uD3ED \u22121 m",Lp:"\uAE38\uC774 +5%",Lm:"\uAE38\uC774 \u22125%",Dp:"\uAE4A\uC774 +0.5 m"},prev:(n,t,e)=>`GM ${$(n,2)} m \xB7 ${$(t,1)}\uB178\uD2B8 \xB7 \uC120\uD68C ${e==null?"\uB4A4\uC9D1\uD798":$(e,1)+"\xB0"}`,show:"3D\uC5D0\uC11C \uBCF4\uAE30",showTurn:"\uC120\uD68C\uD574 \uBCF4\uAE30",showWind:"\uC606\uBC14\uB78C \uB9DE\uAE30",showStop:"\uB611\uBC14\uB85C",scope:"\uC120\uD68C \uC9C0\uB984\uC740 \uBCF4\uD1B5 \uAD70\uD568\uCC98\uB7FC \uAE38\uC774\uC758 4.5\uBC30, \uC120\uD68C \uC911 \uC18D\uB825\uC740 80%\uB85C \uC7A1\uC740 \uCCAB \uCD94\uC815\uC774\uC5D0\uC694. \uBC14\uB78C \uAE30\uC6B8\uAE30\uB294 \uC120\uCCB4 \uC606\uBA74\uACFC \uC0C1\uBD80\uAD6C\uC870 \uB113\uC774\uB85C \uAD6C\uD574\uC694. \uB2E8\uB3D9 \uBC30\uC218\uB7C9\uD615 \uC218\uC0C1\uD568\uC5D0 \uB9DE\uB294 \uC2DD\uC774\uC5D0\uC694.",multi:"\uB2E4\uB3D9\uC120\uC740 \uC774 \uC2DD\uC774 \uC798 \uB9DE\uC9C0 \uC54A\uC544 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",big:"\uD56D\uACF5\uBAA8\uD568\xB7\uAC15\uC2B5\uC0C1\uB959\uD568\xB7\uC804\uD568\uC740 \uC2DD\uC744 \uB9DE\uCD98 \uD06C\uAE30\uBCF4\uB2E4 \uCEE4\uC11C \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",subT:"\uC7A0\uD56D\uD574 \uBCF4\uBA74",subIntro:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uAE30\uC6B8\uAE30 \uC2DD\uC774 \uB9DE\uC9C0 \uC54A\uC544, \uC7A0\uD56D \uC18D\uB825\uACFC \uD0D1\uC7AC \uBB34\uAC8C\uB9CC \uBE44\uAD50\uD574\uC694.",subV:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",subP:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",subPay:"\uD0D1\uC7AC \uBB34\uAC8C \uBCC0\uD654",subTrim:n=>`\uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD9C \uC218 \uC788\uB294 \uBC94\uC704(\uC57D ${$(n)} t) \uC548\uC774\uC5D0\uC694.`,subOver:(n,t)=>`\uD0D1\uC7AC \uBB34\uAC8C\uAC00 ${$(n)} t \uB298\uC5B4 \uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD94\uAE30 \uC5B4\uB824\uC6CC\uC694. \uAC19\uC740 \uC9C0\uB984\uC774\uBA74 \uAE38\uC774\uB97C \uC57D ${$(t,1)} m \uB298\uB824\uC57C \uADF8\uB9CC\uD07C \uBD80\uB825\uC774 \uC0DD\uACA8\uC694.`,subFix:n=>`\uAE38\uC774 +${$(n,1)} m`,subNote:"\uBC1C\uC0AC\uAD00 \uD55C \uC140\uC758 \uBB34\uAC8C(\uAD6C\uC870 \uD3EC\uD568 \uC57D 25 t)\uB294 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC5C6\uC5B4 \uCD94\uC815\uD55C \uAC12\uC774\uC5D0\uC694. \uBC30\uD130\uB9AC \uC6A9\uB7C9\uC774 \uACF5\uAC1C\uB418\uC9C0 \uC54A\uC544 \uC7A0\uD56D \uC2DC\uAC04\uC740 \uACC4\uC0B0\uD558\uC9C0 \uC54A\uC544\uC694."}:{kitT:"Equipment of this type",kitHint:"Each choice changes the weight and the centre of gravity, and shows at once in 3D and in the sailing results.",title:"Out at sea",intro:"Your ship against the draft you started from, in the same sea. Change equipment or size and the reasons show below.",wind:"Beam wind",bfN:n=>`Beaufort ${n}`,vTop:"Top speed",vTopS:"with the original engine",turn:"Heel in a hard turn",turnS:(n,t)=>`at ${$(n,0)} kn, about ${$(t)} m across`,windH:"Heel in a beam wind",windS:(n,t)=>`Beaufort ${n}, ${$(t,1)} m/s`,roll:"Roll period",rollS:"one roll, side to side",gm:"Metacentric height GM",disp:"Full load displacement",draught:"Draught",cap:"capsizes",base:"Start",now:"Now",why:"Why it changed",same:"Same as the draft you started from. Change equipment on the Equipment tab, or length and beam on the Hull tab.",wgt:(n,t)=>`${n} ${t>0?"+":""}${$(t)} t`,kg:n=>`The centre of gravity (KG) is ${$(Math.abs(n),2)} m ${n>0?"higher. More weight up high makes the ship heel more":"lower. The ship heels less"}.`,bm:n=>`Beam and hull form changed the righting lever (KB+BM) by ${n>0?"+":"\u2212"}${$(Math.abs(n),2)} m${n>0?": BM grows with the square of the beam":""}.`,eng:(n,t)=>`The engine stays as it was (${$(t/1e3,1)} MW), so more weight or drag costs speed: ${n>0?"+":""}${$(n,1)} kn at the top.`,dims:(n,t)=>`Size: ${n} \u2192 ${t}`,fixT:"Try a size change",fixHint:"A tap applies it. The figures beside it are what to expect.",fixes:{Bp:"Beam +1 m",Bm:"Beam \u22121 m",Lp:"Length +5%",Lm:"Length \u22125%",Dp:"Depth +0.5 m"},prev:(n,t,e)=>`GM ${$(n,2)} m \xB7 ${$(t,1)} kn \xB7 turn ${e==null?"capsizes":$(e,1)+"\xB0"}`,show:"See it in 3D",showTurn:"Hard turn",showWind:"Beam wind",showStop:"Straight",scope:"A first estimate: the turning circle is 4.5 ship lengths across, as for a usual warship, at 80% speed. Wind heel comes from the area of the hull side and superstructure. The formulas suit displacement monohulls.",multi:"For multihulls the formulas fit poorly, so take these as a rough guide.",big:"Carriers, assault ships and battleships are bigger than the formulas were tuned for, so take these as a rough guide.",subT:"Submerged",subIntro:"The surface-ship heel formulas do not suit a submarine, so this compares submerged speed and payload weight only.",subV:"Top speed submerged",subP:"Power needed submerged",subPay:"Payload weight change",subTrim:n=>`Within what the trim tanks can absorb (about ${$(n)} t).`,subOver:(n,t)=>`The payload is ${$(n)} t heavier, more than the trim tanks can absorb. At the same diameter about ${$(t,1)} m more length gives that much buoyancy.`,subFix:n=>`Length +${$(n,1)} m`,subNote:"The weight of one launcher cell (about 25 t with its structure) is an estimate: there is no public figure. Battery capacity is not public, so submerged endurance is not worked out."},wi={bf:8},Ie=null,Un=null;function R0(){let n=At("kitBox");if(!n)return;let t=kn(K),e=t&&t.v.kit;if(!e){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<h3 class="wb-sub">${pe.kitT}</h3><p class="hint">${pe.kitHint}</p>`+Object.entries(e).map(([i,s])=>{let r=Ye(K,i);return`<div class="wb-qrow"><p class="wb-qh">${Ee(s)}</p><div class="chips">${Object.entries(s.opts).map(([a,o])=>`<button type="button" data-kit="${i}" data-v="${a}" class="${r.id===a?"on":""}">${Ee(o)}</button>`).join("")}</div>${r.kd?`<p class="hint">${be?r.kd:r.ed}</p>`:""}</div>`}).join("")}At("kitBox")&&At("kitBox").addEventListener("click",n=>{let t=n.target.closest("button[data-kit]");t&&(K.kit=Object.assign({},K.kit,{[t.dataset.kit]:t.dataset.v}),window.ntTrack&&window.ntTrack("wb_kit_"+t.dataset.v),dn())});function on(n,t,e,i,s,r,a){let o=e!=null&&i!=null?e-i:null,l=o!=null&&Math.abs(o)>=Math.pow(10,-r)/2,c=l?o>0==a>0?"wb-ok":"wb-bad":"",u=h=>h==null?pe.cap:$(h,r)+s;return`<div class="stat"><b>${u(e)}</b><span>${n}</span><small>${t}</small><small>${pe.base} ${u(i)}${l?` \xB7 <em class="${c}">${o>0?"+":""}${$(o,r)}${s}</em>`:""}</small></div>`}function na(n){let t=At("sailBox");if(!t)return;let e=t.closest(".wb-pane"),i=e&&e.classList.contains("on");if(!i&&!n){t.dataset.stale="1";return}let s=kn(K);if(s&&s.v.type==="sub"){t.innerHTML=gM(s);return}let r=Un,a=Bn;if(!r||!a||!Ie)return;let o=Ie.s,l=Ie.r,c=`<h3 class="wb-sub">${pe.title}</h3><p class="hint">${pe.intro}</p>`;c+=`<div class="wb-qrow"><p class="wb-qh">${pe.wind}</p><div class="chips">${[5,8,10,12].map(g=>`<button type="button" data-bf="${g}" class="${wi.bf===g?"on":""}">${pe.bfN(g)}</button>`).join("")}</div></div>`,c+='<div class="grid kpis wb-sail">'+on(pe.vTop,pe.vTopS,r.vTop,o.vTop,be?"\uB178\uD2B8":" kn",1,1)+on(pe.turn,pe.turnS(r.vTurnKn,r.TD),r.heelTurn,o.heelTurn,"\xB0",1,-1)+on(pe.windH,pe.windS(wi.bf,r.Vw),r.heelWind,Ie.wind&&Ie.wind.bf===wi.bf?Ie.wind.h:o.heelWind,"\xB0",1,-1)+on(pe.roll,pe.rollS,r.roll,o.roll,be?"\uCD08":" s",1,1)+on(pe.gm,"",a.GM,l.GM," m",2,1)+on(pe.disp,"",a.disp,l.disp," t",0,-1)+"</div>";let u=[],h=Ie.d,d=g=>`${$(g.L)} \xD7 ${$(g.B,1)} \xD7 ${$(g.D,1)} m`;(h.L!==K.L||h.B!==K.B||h.D!==K.D)&&u.push(pe.dims(d(h),d(K))),s&&s.v.kit&&Object.entries(s.v.kit).forEach(([g,m])=>{let v=Ye(h,g),E=Ye(K,g);v&&E&&v.id!==E.id&&u.push(`${Ee(m)}: ${Ee(v)} \u2192 ${Ee(E)}`)});let f=g=>(Array.isArray(g)?g:[g]).filter(m=>m&&m!=="none").map(m=>Ee($e[m])).join(", ")||(be?"\uC5C6\uC74C":"none");(!s||s.v.type==="combatant")&&_i.forEach(g=>{let m=(h.eq||{})[g.id],v=(K.eq||{})[g.id];JSON.stringify(m||(g.multi?[]:"none"))!==JSON.stringify(v||(g.multi?[]:"none"))&&u.push(`${Ee(g)}: ${f(m)} \u2192 ${f(v)}`)}),Vm(l,a).forEach(g=>u.push(pe.wgt(Lt.groups[g.k],g.dw))),Math.abs(a.KG-l.KG)>=.02&&u.push(pe.kg(a.KG-l.KG));let p=g=>g.h.KB+g.h.BM;Math.abs(p(a)-p(l))>=.02&&u.push(pe.bm(p(a)-p(l))),Math.abs(r.vTop-o.vTop)>=.05&&u.push(pe.eng(r.vTop-o.vTop,r.Pref)),c+=`<h3 class="wb-sub">${pe.why}</h3>`+(u.length?`<ul class="wb-why">${u.map(g=>`<li>${g}</li>`).join("")}</ul>`:`<p class="hint">${pe.same}</p>`),c+=`<h3 class="wb-sub">${pe.fixT}</h3><p class="hint">${pe.fixHint}</p><div class="wb-fixes">`;let x={Bp:{B:K.B+1},Bm:{B:K.B-1},Lp:{L:Math.round(K.L*1.05)},Lm:{L:Math.round(K.L*.95)},Dp:{D:+(K.D+.5).toFixed(1)}};Object.entries(x).forEach(([g,m])=>{let v="";if(n||i){let E=Object.assign(JSON.parse(JSON.stringify(K)),m);E.cls&&Zr(E);let y=vi(Object.assign(E,{_fast:!0})),M={gm:y.GM,v:0,h:null};try{let S=xo(E,y,{Pref:r.Pref,bf:wi.bf,top:r.top});M.v=S.vTop,M.h=S.heelTurn}catch{}v=pe.prev(M.gm,M.v,M.h)}c+=`<button type="button" data-fix="${g}"><b>${pe.fixes[g]}</b><small>${v}</small></button>`}),c+="</div>",c+=`<h3 class="wb-sub">${pe.show}</h3><div class="chips"><button type="button" data-show="turn">${pe.showTurn}</button><button type="button" data-show="wind">${pe.showWind}</button><button type="button" data-show="stop">${pe.showStop}</button></div>`,c+=`<p class="hint">${pe.scope}${K.hull!=="mono"?" "+pe.multi:""}${s&&s.v.type!=="combatant"?" "+pe.big:""}</p>`,t.innerHTML=c,t.dataset.stale="",t._fixes=x}function gM(n){let t=lh,e=Ie&&Ie.sub;if(!t||!e)return"";let i=e.P,s=K.vmax*Math.pow(i/t.P,1/3),r=Gc(K),a=.015*t.sub,o=r.dw-(t.sub-e.sub),l=o>a,c=xM()/2,u=l?o/(Math.PI*c*c*1.025):0,h=`<h3 class="wb-sub">${pe.subT}</h3><p class="hint">${pe.subIntro}</p><div class="grid kpis wb-sail">`+on(pe.subV,pe.vTopS,s,Ie.d.vmax,be?"\uB178\uD2B8":" kn",1,1)+on(pe.subP,`${$(K.vmax)}${be?"\uB178\uD2B8":" kn"}`,t.P,e.P," MW",1,-1)+on(Pe.subm,"",t.sub,e.sub," t",0,1)+on(pe.subPay,"",r.dw,0," t",0,-1)+"</div>";return h+=`<p class="hint">${l?pe.subOver(o,u):pe.subTrim(a)}</p>`,l&&(h+=`<div class="wb-fixes"><button type="button" data-subfix="${u.toFixed(1)}"><b>${pe.subFix(u)}</b></button></div>`),h+=`<p class="hint">${pe.subNote} ${Pe.sub}</p>`,h}var xM=()=>.865*K.B;At("sailBox")&&At("sailBox").addEventListener("click",n=>{var r,a;let t=n.target.closest("[data-bf]"),e=n.target.closest("[data-fix]"),i=n.target.closest("[data-show]"),s=n.target.closest("[data-subfix]");if(t){if(wi.bf=+t.dataset.bf,Bn&&(Un=xo(K,Bn,{Pref:Ie.r.Pinst,bf:wi.bf,top:Un.top,st:_d&&_d.st}),!Ie.wind||Ie.wind.bf!==wi.bf)){let o=xo(Ie.d,Ie.r,{Pref:Ie.r.Pinst,bf:wi.bf,top:Un.top});Ie.wind={bf:wi.bf,h:o.heelWind}}na(!0);return}if(e){Object.assign(K,At("sailBox")._fixes[e.dataset.fix]),window.ntTrack&&window.ntTrack("wb_fix_"+e.dataset.fix),os(),dn(),na(!0);return}if(s){K.L=Math.round((K.L+ +s.dataset.subfix)*10)/10,os(),dn(),na(!0);return}if(i&&le&&Un){let o=i.dataset.show,l=Math.PI/180;o==="turn"?le.sail({heel:((r=Un.heelTurn)!=null?r:30)*l,turn:2*Un.vTurnKn*.5144/Un.TD}):o==="wind"?le.sail({heel:((a=Un.heelWind)!=null?a:30)*l,turn:0}):le.sail({reset:!0}),le.setSpeed&&le.setSpeed(o==="stop"?.5:.8)}});var It=be?{title:"\uBBF8\uC0AC\uC77C\uC744 \uC3D8\uACE0 \uB9C9\uC544 \uBCF4\uBA74",intro:"\uC801 \uBBF8\uC0AC\uC77C\uC774 \uB0A0\uC544\uC624\uBA74 \uB808\uC774\uB354\uAC00 \uBA3C\uC800 \uBCF4\uACE0, \uBA40\uB9AC\uC11C\uBD80\uD130 \uC7A5\uAC70\uB9AC \uBBF8\uC0AC\uC77C, \uB2E8\uAC70\uB9AC \uBBF8\uC0AC\uC77C, \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30, \uAE30\uB9CC\uCCB4 \uC21C\uC11C\uB85C \uB9C9\uC544\uC694. \uC7A5\uBE44\uC640 \uD06C\uAE30\uB97C \uBC14\uAFB8\uBA74 \uACB0\uACFC\uAC00 \uB2EC\uB77C\uC838\uC694.",game:"\uD655\uB960\uACFC \uD69F\uC218\uB294 \uC774 \uAC8C\uC784\uC5D0\uC11C \uC815\uD55C \uAC12\uC774\uC5D0\uC694. \uC2E4\uC81C \uBB34\uAE30\uB098 \uBC30\uC758 \uC131\uB2A5\uC774 \uC544\uB2C8\uC5D0\uC694.",threat:"\uB0A0\uC544\uC624\uB294 \uBBF8\uC0AC\uC77C",th:{sub:"\uC544\uC74C\uC18D \uD574\uBA74 \uBC00\uCC29",sup:"\uCD08\uC74C\uC18D"},thS:{sub:"\uCD08\uC18D 290 m, \uC218\uBA74 5 m \uC704",sup:"\uCD08\uC18D 850 m, \uB9DE\uD788\uAE30 \uC5B4\uB824\uC6C0"},raid:"\uBC1C\uC218",range:"\uC801\uACFC\uC758 \uAC70\uB9AC",rg:{far:"\uBA40\uB9AC (\uC57D 150 km)",near:"\uAC00\uAE4C\uC774 (\uC57D 25 km)"},tIn:"\uB0A0\uC544\uC628 \uBBF8\uC0AC\uC77C",tStop:"\uB9C9\uC740 \uBBF8\uC0AC\uC77C",tHit:"\uB9DE\uC740 \uBBF8\uC0AC\uC77C",tHitS:"\uAE30\uB300\uAC12",tState:"\uD53C\uD574",tHeel:"\uB9DE\uC740 \uB4A4 \uAE30\uC6B8\uAE30",tSee:"\uCC98\uC74C \uBCF8 \uAC70\uB9AC",tSeeS:n=>`\uBD80\uB52A\uD788\uAE30 ${$(n)}\uCD08 \uC804`,states:["\uD53C\uD574 \uC5C6\uC74C","\uAC00\uBCBC\uC6B4 \uD53C\uD574","\uC804\uD22C\uB825\uC774 \uC904\uC5B4\uC694","\uC804\uD22C \uBD88\uB2A5"],stateS:(n,t)=>`${$(n,1)}\uBC1C\uC774\uBA74 \uC804\uD22C \uBD88\uB2A5 (${t?"\uD06C\uAE30\uC640 \uC7A5\uAC11\uC73C\uB85C":"\uD06C\uAE30\uB85C"} \uC815\uD55C \uAC8C\uC784 \uAC12)`,order:"\uB9C9\uC740 \uC21C\uC11C",lay:{cap:"\uD568\uC7AC\uAE30 \uCD08\uACC4",lr:"\uC7A5\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C",sr:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C",ciws:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",aa:"\uB300\uACF5\uD3EC",decoy:"\uAE30\uB9CC\uCCB4"},why:{cap:n=>`\uC804\uD22C\uAE30 ${n.jets}\uB300\uAC00 \uC801\uAE30\uAC00 \uC3D8\uAE30 \uC804\uC5D0 \uB9C9\uC544 ${$(n.f*100)}%\uB97C \uC904\uC5EC\uC694.`,lr:(n,t)=>`\uB808\uC774\uB354\uAC00 \uC218\uBA74 \uC704 ${$(n.hR)} m\uC5D0 \uC788\uC5B4 ${t==="sub"?"\uD574\uBA74 \uAC00\uAE4C\uC774 \uB098\uB294":"\uB0AE\uAC8C \uB098\uB294"} \uBBF8\uC0AC\uC77C\uC744 ${$(n.detKm)} km\uC5D0\uC11C \uCC98\uC74C \uBD10\uC694. 8 km\uAE4C\uC9C0 ${$(n.win)}\uCD08 \uB3D9\uC548 \uC57D ${$(n.eng,1)}\uBC88 \uC3E0 \uC218 \uC788\uC5B4\uC694(\uD55C \uBC88\uC5D0 2\uBC1C, \uC2E4\uC744 \uC218 \uC788\uB294 \uBBF8\uC0AC\uC77C ${n.sam}\uBC1C).`,lrNone:n=>n.why==="radar"?"\uC218\uC9C1 \uBC1C\uC0AC\uB300\uB294 \uC788\uC9C0\uB9CC \uBBF8\uC0AC\uC77C\uC744 \uC720\uB3C4\uD560 \uB808\uC774\uB354\uAC00 \uC5C6\uC5B4\uC694(\uD56D\uD574 \uB808\uC774\uB354\uB9CC).":"\uC7A5\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C\uC744 \uC3E0 \uC218\uC9C1 \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694.",sr:n=>`\uBC1C\uC0AC\uB300 ${n.mounts}\uAE30\uAC00 9 km \uC548\uC5D0\uC11C ${$(n.win,1)}\uCD08 \uB3D9\uC548 3\uCD08\uB9C8\uB2E4 \uD55C \uBC1C\uC529 \uC3F4\uC694.`,srNone:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694.",ciws:n=>`\uB9C8\uC9C0\uB9C9 1.5 km\uC5D0\uC11C ${n.mounts}\uAE30\uAC00 \uC3F4\uC694.${n.mounts<2?" \uD55C \uAE30\uB294 \uBC30 \uD55C\uCABD\uB9CC \uC9C0\uCF1C\uC694.":""}`,ciwsNone:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30\uAC00 \uC5C6\uC5B4\uC694.",aa:n=>`\uBE44\uD589\uAE30\uB97C \uB9C9\uC73C\uB824\uACE0 \uB9CC\uB4E0 \uD3EC\uB77C \uBBF8\uC0AC\uC77C\uC5D0\uB294 \uC798 \uB9DE\uC9C0 \uC54A\uC544\uC694(${$(n.p*100)}%).`,decoy:(n,t)=>`\uCC44\uD504\uC640 \uAE30\uB9CC\uCCB4\uB85C \uB0A8\uC740 \uBBF8\uC0AC\uC77C\uC758 ${$(n.p*100)}%\uB97C \uC18D\uC5EC\uC694.${t?" \uBC30\uAC00 \uCEE4\uC11C \uC18D\uC774\uAE30 \uC5B4\uB824\uC6CC\uC694.":""}`,decoyNone:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300\uAC00 \uC5C6\uC5B4\uC694."},heelS:n=>`\uD55C \uBC1C\uC5D0 \uC57D ${$(n)} t\uC774 \uB4E4\uC5B4\uC628\uB2E4\uACE0 \uBCF4\uACE0 \uAD6C\uD55C \uAC12. GM\uC774 \uD074\uC218\uB85D \uB35C \uAE30\uC6B8\uC5B4\uC694`,fixT:"\uC774\uB807\uAC8C \uBC14\uAFB8\uBA74",fixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uAC19\uC740 \uACF5\uACA9\uC744 \uB2E4\uC2DC \uBC1B\uC558\uC744 \uB54C \uB9DE\uB294 \uBBF8\uC0AC\uC77C \uC218\uC608\uC694.",fx:{ciws:n=>`\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30 \uCD94\uAC00 (${n})`,ram:n=>`\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uCD94\uAC00 (${n})`,radar:n=>`\uB808\uC774\uB354\uB97C ${n}\uB85C`,vls:n=>`\uC218\uC9C1 \uBC1C\uC0AC\uB300\uB97C ${n}\uB85C`,decoy:"\uAE30\uB9CC\uCCB4 \uCD94\uAC00",ssm:n=>`\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C \uCD94\uAC00 (${n})`,Bp:"\uD3ED +1 m",Lp:"\uAE38\uC774 +5%"},fxPrev:(n,t,e)=>`\uB9DE\uB294 \uC218 ${$(t,1)} \u2192 ${$(n,1)}${e!=null?` \xB7 \uC801 \uC804\uD22C \uBD88\uB2A5 ${$(e,1)}\uCC99`:""}`,strikeT:"\uC3D8\uC544 \uBCF4\uBA74",strikeIntro:`\uAC00\uC0C1\uC758 \uC801 \uD638\uC704\uD568 ${en.ships}\uCC99\uC5D0\uAC8C \uC3F4\uC694. \uC801\uB3C4 \uB300\uACF5 \uBBF8\uC0AC\uC77C, \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30, \uAE30\uB9CC\uCCB4\uB85C \uB9C9\uC544\uC694.`,sSalvo:"\uC3DC \uC218",sHit:"\uB9DE\uD78C \uC218",sKill:"\uC801 \uC804\uD22C \uBD88\uB2A5",ships:"\uCC99",sAir:n=>`\uD568\uC7AC\uAE30 ${n}\uB300\uAC00 2\uBC1C\uC529`,sNone:"\uB300\uD568 \uBBF8\uC0AC\uC77C\uC774 \uC5C6\uC5B4 \uC3E0 \uC218 \uC5C6\uC5B4\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC911\uC559\uBD80\uC5D0 \uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uB2EC\uBA74 \uC3E0 \uC218 \uC788\uC5B4\uC694.",sOut:n=>`\uC8FC\uD3EC \uC0AC\uAC70\uB9AC(\uC57D ${n} km)\uAC00 \uB2FF\uC9C0 \uC54A\uC544\uC694. \uC801\uC740 \uADF8\uBCF4\uB2E4 \uBA40\uB9AC\uC11C \uBBF8\uC0AC\uC77C\uC744 \uC3F4\uC694. \uAC70\uB9AC\uB97C '\uAC00\uAE4C\uC774'\uB85C \uBC14\uAFB8\uBA74 \uD3EC\uB97C \uC3E0 \uC218 \uC788\uC5B4\uC694.`,sGuns:n=>`\uC8FC\uD3EC 9\uBB38\uC774 3\uBD84 \uB3D9\uC548 ${n}\uBC1C\uC744 \uC3F4\uC694. \uD3EC\uD0C4\uC740 \uBBF8\uC0AC\uC77C\uB85C \uB9C9\uC744 \uC218 \uC5C6\uC5B4\uC694(\uBA85\uC911\uB960 3%, \uAC8C\uC784 \uAC12).`,eLay:{elr:"\uC801 \uB300\uACF5 \uBBF8\uC0AC\uC77C",eciws:"\uC801 \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",edecoy:"\uC801 \uAE30\uB9CC\uCCB4",miss:"\uBE57\uB098\uAC10"},subT:"\uC7A0\uC218\uD568\uC740 \uC228\uC5B4\uC11C \uC2F8\uC6CC\uC694",subIntro:"\uC7A0\uD56D \uC911\uC5D0\uB294 \uC801 \uB300\uD568 \uBBF8\uC0AC\uC77C\uC758 \uD45C\uC801\uC774 \uB418\uC9C0 \uC54A\uC544, \uB9C9\uAE30 \uB300\uC2E0 \uB4E4\uD0A4\uC9C0 \uC54A\uACE0 \uC3D8\uB294\uC9C0\uB97C \uBD10\uC694.",subTorp:n=>`\uC5B4\uB8B0 ${$(n,1)}\uBC1C\uC740 \uBBF8\uC0AC\uC77C\uB85C \uB9C9\uC744 \uC218 \uC5C6\uACE0 \uAE30\uB9CC\uCCB4\uC640 \uBE57\uB098\uAC10\uB9CC \uD53C\uD560 \uC218 \uC788\uC5B4\uC694.`,subSpeed:"\uB2E4\uAC00\uAC00\uB294 \uC18D\uB825",subKn:n=>`${n}\uB178\uD2B8`,subKnS:{5:"\uC870\uC6A9\uD568",8:"\uBCF4\uD1B5",12:"\uC2DC\uB044\uB7EC\uC6C0"},subCellsQ:"\uC218\uC9C1\uBC1C\uC0AC\uAD00 \uBBF8\uC0AC\uC77C",subUse:"\uC3D8\uAE30",subHold:"\uC544\uB07C\uAE30",sTorp:"\uC3DC \uC5B4\uB8B0",sMis:"\uC3DC \uBBF8\uC0AC\uC77C",sFound:"\uB4E4\uCF1C\uC11C \uBC18\uACA9\uBC1B\uC744 \uD655\uB960",sFoundS:"\uACF5\uACA9\uC744 \uB9C8\uCE60 \uB54C\uAE4C\uC9C0",sWhyT:"\uC65C \uC774\uB807\uAC8C \uB098\uC654\uB098\uC694",stow:(n,t)=>`\uC7A0\uD56D \uBC30\uC218\uB7C9 ${$(t)} t\uC5D0 \uC5B4\uB8B0 \uC57D ${n}\uBC1C\uC744 \uC2E4\uC5B4\uC694(300 t\uC5D0 1\uBC1C\uB85C \uC815\uD55C \uAC8C\uC784 \uAC12). \uBC1C\uC0AC\uAD00 6\uBB38\uC73C\uB85C \uD55C \uBC88\uC5D0 6\uBC1C\uC529 \uC3F4\uC694.`,salvoL:(n,t,e,i)=>`${n}\uBC88\uC9F8 \uC77C\uC81C \uC0AC\uACA9 ${$(t)}\uBC1C${e<.999?`, \uADF8\uB54C\uAE4C\uC9C0 \uC228\uC5B4 \uC788\uC744 \uD655\uB960 ${$(e*100)}%`:""}. \uC3DC \uB4A4 \uB4E4\uD0AC \uD655\uB960 ${$(i*100)}%.`,noise:(n,t)=>`${n}\uB178\uD2B8\uB85C \uB2E4\uAC00\uAC00\uBA74 \uC18C\uC74C \uB54C\uBB38\uC5D0 \uB4E4\uD0A4\uAE30 \uC26C\uC6CC\uC838\uC694. \uBC30\uAC00 \uD074\uC218\uB85D \uC18C\uB098\uC5D0 \uC798 \uC7A1\uD600\uC694(\uC9C0\uAE08 \uD06C\uAE30\uB294 \uCC98\uC74C \uAE30\uC900 ${$(t*100)}%).`,cellsUse:n=>`\uC218\uC9C1\uBC1C\uC0AC\uAD00 ${n}\uC140\uC744 \uCCAB \uC0AC\uACA9 \uB54C \uD568\uAED8 \uC3F4\uC694. \uC774 \uAC8C\uC784\uC5D0\uC11C\uB294 \uB300\uD568 \uBBF8\uC0AC\uC77C\uB85C \uCCD0\uC694(\uC2E4\uC81C\uB85C \uBB34\uC5C7\uC744 \uC2E3\uB294\uC9C0 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC801\uC5B4\uC694). \uBBF8\uC0AC\uC77C\uC774 \uBB3C \uBC16\uC73C\uB85C \uB098\uC624\uBA74 \uB4E4\uD0AC \uD655\uB960\uC774 20%p \uC62C\uB77C\uAC00\uC694.`,cellsHold:n=>`\uC218\uC9C1\uBC1C\uC0AC\uAD00 ${n}\uC140\uC744 \uC544\uAEF4\uC694. \uADF8\uB9CC\uD07C \uB35C \uB4E4\uCF1C\uC694.`,cellsNone:"\uC218\uC9C1\uBC1C\uC0AC\uAD00\uC774 \uC5C6\uC5B4 \uC5B4\uB8B0\uB85C\uB9CC \uC2F8\uC6CC\uC694.",mLay:"\uBBF8\uC0AC\uC77C\uC774 \uC801 \uBC29\uC5B4\uB97C \uC9C0\uB098\uB294 \uB3D9\uC548",subFixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uAC19\uC740 \uC870\uAC74\uC5D0\uC11C \uC801 \uC804\uD22C \uBD88\uB2A5\uACFC \uB4E4\uD0AC \uD655\uB960\uC774\uC5D0\uC694.",subFxPrev:(n,t,e,i)=>`\uC801 \uC804\uD22C \uBD88\uB2A5 ${$(t,1)} \u2192 ${$(n,1)}\uCC99 \xB7 \uB4E4\uD0AC \uD655\uB960 ${$(i*100)} \u2192 ${$(e*100)}%`,subLen:n=>`\uAE38\uC774 ${n}`,subBeam:"\uC9C0\uB984 +1 m",subNo3d:"\uC7A0\uC218\uD568\uC740 \uBB3C\uC18D\uC5D0\uC11C \uC3D8\uAE30 \uB54C\uBB38\uC5D0 3D \uC7A5\uBA74\uC740 \uC5C6\uC5B4\uC694.",bbOld:"\uC774 \uC2DC\uAE30\uC758 \uC804\uD568\uC5D0\uB294 \uBBF8\uC0AC\uC77C\uC744 \uB9C9\uB294 \uBB34\uAE30\uAC00 \uC5C6\uC5B4\uC694. \uB300\uACF5\uD3EC\uB85C \uC870\uAE08 \uB9C9\uACE0, \uB450\uAEBC\uC6B4 \uC7A5\uAC11\uC73C\uB85C \uC624\uB798 \uBC84\uD168\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C 1980\uB144\uB300 \uD604\uB300\uD654\uB85C \uBC14\uAFB8\uBA74 \uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30\uC640 \uD558\uD47C\uC774 \uC0DD\uACA8\uC694.",show:"3D\uC5D0\uC11C \uBCF4\uAE30",showRaid:"\uB0A0\uC544\uC624\uB294 \uBBF8\uC0AC\uC77C \uB9C9\uAE30",showStrike:"\uC6B0\uB9AC\uAC00 \uC3D8\uAE30",back:"\uB2E4\uC2DC \uACE0\uCE58\uB7EC \uAC00\uAE30",toEq:"\uC7A5\uBE44 \uBC14\uAFB8\uAE30",toSize:"\uD06C\uAE30 \uACE0\uCE58\uAE30 (\uD56D\uD574 \uD0ED)",allStop:"\uC774 \uACF5\uACA9\uC740 \uB2E4 \uB9C9\uC544\uC694. \uBC1C\uC218\uB97C \uB298\uB9AC\uAC70\uB098 \uCD08\uC74C\uC18D\uC73C\uB85C \uBC14\uAFB8\uBA74 \uC5B4\uB514\uAC00 \uC57D\uD55C\uC9C0 \uBCF4\uC5EC\uC694.",noFix:"\uC7A5\uBE44 \uD558\uB098\uB85C\uB294 \uD06C\uAC8C \uB2EC\uB77C\uC9C0\uC9C0 \uC54A\uC544\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC5EC\uB7EC \uAC00\uC9C0\uB97C \uBC14\uAFB8\uAC70\uB098 \uB2E4\uB978 \uC2DC\uAE30\uB97C \uACE8\uB77C \uBCF4\uC138\uC694.",base:"\uCC98\uC74C",none3d:"\uC774 \uBC30\uB294 3D\uB85C \uBCF4\uC5EC \uC904 \uBC1C\uC0AC \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}:{title:"Fire and defend",intro:"When enemy missiles come in, the radar sees them first, then long-range missiles, short-range missiles, close-in guns and decoys take their turn. Change equipment or size and the outcome changes.",game:"The odds and counts are rules of this game. They are not the performance of any real weapon or ship.",threat:"Incoming missiles",th:{sub:"Subsonic sea-skimmer",sup:"Supersonic"},thS:{sub:"290 m/s, 5 m above the sea",sup:"850 m/s, harder to hit"},raid:"How many",range:"Distance to the enemy",rg:{far:"Far (about 150 km)",near:"Close (about 25 km)"},tIn:"Missiles in",tStop:"Stopped",tHit:"Hits",tHitS:"expected",tState:"Damage",tHeel:"Heel after the hits",tSee:"First seen at",tSeeS:n=>`${$(n)} s before impact`,states:["No damage","Light damage","Less able to fight","Out of the fight"],stateS:(n,t)=>`out of the fight after ${$(n,1)} hits (a game value from ${t?"size and armour":"size"})`,order:"Layer by layer",lay:{cap:"Combat air patrol",lr:"Long-range missiles",sr:"Short-range missiles",ciws:"Close-in guns",aa:"Anti-aircraft guns",decoy:"Decoys"},why:{cap:n=>`${n.jets} fighters meet the launch aircraft before they fire and remove ${$(n.f*100)}%.`,lr:(n,t)=>`The radar sits ${$(n.hR)} m above the sea, so it first sees a ${t==="sub"?"sea-skimming":"low-flying"} missile at ${$(n.detKm)} km. Down to 8 km that leaves ${$(n.win)} s for about ${$(n.eng,1)} engagements (2 missiles each, ${n.sam} carried).`,lrNone:n=>n.why==="radar"?"There are launchers but no radar that can guide missiles (navigation radar only).":"No vertical launchers for long-range missiles.",sr:n=>`${n.mounts} launcher${n.mounts>1?"s":""} fire one missile every 3 s for ${$(n.win,1)} s inside 9 km.`,srNone:"No short-range missile launcher.",ciws:n=>`${n.mounts} mount${n.mounts>1?"s":""} fire in the last 1.5 km.${n.mounts<2?" One mount covers one side of the ship only.":""}`,ciwsNone:"No close-in guns.",aa:n=>`Guns made to stop aircraft rarely hit a missile (${$(n.p*100)}%).`,decoy:(n,t)=>`Chaff and decoys fool ${$(n.p*100)}% of what is left.${t?" A ship this big is hard to hide.":""}`,decoyNone:"No decoy launchers."},heelS:n=>`if each hit lets in about ${$(n)} t. More GM, less heel`,fixT:"Try a change",fixHint:"A tap applies it. The figures are the hits from the same attack again.",fx:{ciws:n=>`Add a close-in gun (${n})`,ram:n=>`Add a short-range missile launcher (${n})`,radar:n=>`Radar: ${n}`,vls:n=>`Launchers: ${n}`,decoy:"Add decoys",ssm:n=>`Add 8 anti-ship missiles (${n})`,Bp:"Beam +1 m",Lp:"Length +5%"},fxPrev:(n,t,e)=>`hits ${$(t,1)} \u2192 ${$(n,1)}${e!=null?` \xB7 enemy out ${$(e,1)}`:""}`,strikeT:"Strike back",strikeIntro:`At ${en.ships} made-up enemy frigates, which defend with their own missiles, close-in guns and decoys.`,sSalvo:"Fired",sHit:"Hits",sKill:"Enemy out of the fight",ships:"",sAir:n=>`${n} aircraft, 2 each`,sNone:"No anti-ship missiles, so nothing to fire. Add anti-ship missiles midships on the Equipment tab.",sOut:n=>`The main guns reach about ${n} km. The enemy fires its missiles from further away. Set the distance to Close to use the guns.`,sGuns:n=>`Nine main guns fire ${n} shells in three minutes. Shells cannot be shot down (3% hit, a game value).`,eLay:{elr:"Enemy missiles",eciws:"Enemy close-in guns",edecoy:"Enemy decoys",miss:"Missed"},subT:"A submarine fights by hiding",subIntro:"Submerged it is not a target for anti-ship missiles, so instead of defending it is about firing without being found.",subTorp:n=>`${$(n,1)} torpedoes cannot be shot down by missiles; only decoys and a miss stop them.`,subSpeed:"Approach speed",subKn:n=>`${n} kn`,subKnS:{5:"quiet",8:"usual",12:"noisy"},subCellsQ:"Launcher-cell missiles",subUse:"Fire",subHold:"Hold",sTorp:"Torpedoes fired",sMis:"Missiles fired",sFound:"Chance of being found",sFoundS:"by the end of the attack",sWhyT:"Why it came out like this",stow:(n,t)=>`${$(t)} t submerged carries about ${n} torpedoes (one per 300 t, a game value). Six tubes fire six at a time.`,salvoL:(n,t,e,i)=>`Salvo ${n}: ${$(t)} torpedoes${e<.999?`, ${$(e*100)}% chance it is still hidden by then`:""}. ${$(i*100)}% chance of being found after it.`,noise:(n,t)=>`Approaching at ${n} kn makes noise that gives the boat away. A bigger boat is easier for sonar to find (now ${$(t*100)}% of the starting size).`,cellsUse:n=>`The ${n} launcher cells fire with the first salvo. This game counts them as anti-ship missiles (little is public about what they carry). A missile breaking the surface adds 20 points to the chance of being found.`,cellsHold:n=>`The ${n} launcher cells are held back, so the boat is harder to find.`,cellsNone:"No launcher cells, so torpedoes only.",mLay:"Missiles through the enemy defence",subFixHint:"A tap applies it. The figures are enemy ships out of the fight and the chance of being found, same conditions.",subFxPrev:(n,t,e,i)=>`enemy out ${$(t,1)} \u2192 ${$(n,1)} \xB7 found ${$(i*100)} \u2192 ${$(e*100)}%`,subLen:n=>`Length ${n}`,subBeam:"Diameter +1 m",subNo3d:"A submarine fires from under water, so there is no 3D scene.",bbOld:"A battleship of this period has nothing made to stop missiles. Its anti-aircraft guns stop a few and thick armour keeps it going. Switch to the 1980s refit on the Equipment tab for close-in guns and Harpoon.",show:"See it in 3D",showRaid:"Defend against the raid",showStrike:"Fire our missiles",back:"Go back and change",toEq:"Change equipment",toSize:"Change size (Sail tab)",allStop:"Everything in this attack is stopped. Send more missiles or switch to supersonic to find the weak spot.",noFix:"No single change makes much difference. Change several things on the Equipment tab, or pick another period.",base:"Start",none3d:"This ship has no launch to show in 3D."},Cn={threat:"sub",n:16,range:"far",subV:8,useCells:!0},eh=null;function _M(n,t,e){let i=_o(n);return Math.max(3,(i.radar==="spy"?n.D+.5*(t-n.D):t*.92)-e)}function dd(n,t,e){return{def:Xm(n,t,Object.assign({hR:_M(n,e,t.h?t.h.T:n._T||0)},Cn)),str:vo(n,t,Cn)}}function vM(n){let t=kn(n),e=t?t.v.type:"combatant",i=[];if(e==="combatant"){let s=n.eq||{},r=(p,x)=>x.find(g=>{let m=_i.find(v=>v.id===g);return m&&m.opts.includes(p)&&(!s[g]||s[g]==="none")&&!(g==="M2"&&t&&t.v.look&&t.v.look.split)}),a=p=>Ee(_i.find(x=>x.id===p)).replace(/ \(.+\)$/,""),o=r("ciws",["BR","H","M1","B"]);o&&i.push({k:"ciws",label:It.fx.ciws(a(o)),ap:p=>{p.eq[o]="ciws"}});let l=r("ram",["H","B","M1"]);l&&i.push({k:"ram",label:It.fx.ram(a(l)),ap:p=>{p.eq[l]="ram"}});let c={navrad:"radar2d",radar2d:"aesa",aesa:"spy"}[s.M||"navrad"];c&&i.push({k:"radar",label:It.fx.radar(Ee($e[c])),ap:p=>{p.eq.M=c}});let u=_i.find(p=>p.id==="B").opts.filter(p=>$e[p].kind==="vls"),h=$e[s.B||"none"],d=u.find(p=>$e[p].cells>(h.cells||0));d&&i.push({k:"vls",label:It.fx.vls(Ee($e[d])),ap:p=>{p.eq.B=d}}),(s.SD||[]).includes("decoy")||i.push({k:"decoy",label:It.fx.decoy,ap:p=>{p.eq.SD=[...p.eq.SD||[],"decoy"]}});let f=r("ssm8",["M1","M2","B"]);f&&_o(n).ssm<8&&i.push({k:"ssm",label:It.fx.ssm(a(f)),ap:p=>{p.eq[f]="ssm8"}})}else t&&t.v.kit&&Object.entries(t.v.kit).forEach(([s,r])=>{if(s==="troops")return;let a=Ye(n,s);Object.entries(r.opts).forEach(([o,l])=>{o!==a.id&&i.push({k:s+o,label:`${Ee(r)}: ${Ee(l)}`,ap:c=>{c.kit=Object.assign({},c.kit,{[s]:o})}})})});return i.push({k:"Bp",label:It.fx.Bp,ap:s=>{s.B=+(s.B+1).toFixed(1)}}),i}function yM(n,t){let e=lh,i=Ie&&Ie.sub;if(!e||!i)return"";let s=vo(K,e,Cn),r=vo(Ie.d,i,Cn),a=s.A,o=`<div class="wb-qrow"><p class="wb-qh">${It.subSpeed}</p><div class="chips">${[5,8,12].map(h=>t("subV",h,It.subKn(h),Cn.subV===h,It.subKnS[h])).join("")}</div></div>`;a.cells>0&&(o+=`<div class="wb-qrow"><p class="wb-qh">${It.subCellsQ}</p><div class="chips">${t("useCells","1",It.subUse,Cn.useCells!==!1)}${t("useCells","0",It.subHold,Cn.useCells===!1)}</div></div>`),o+='<div class="grid kpis wb-sail">'+on(It.sKill,`/ ${en.ships}${It.ships}`,s.kills,r.kills,"",1,1)+on(It.sFound,It.sFoundS,s.found*100,r.found*100,"%",0,-1)+on(It.sTorp,"",s.torp,r.torp,"",1,1)+on(It.sMis,"",s.cells,r.cells,"",0,1)+on(It.sHit,It.tHitS,s.hits,r.hits,"",1,1)+"</div>";let l=[It.stow(s.stow,s.subm),It.noise(Cn.subV,s.pSize)];l.push(a.cells>0?Cn.useCells===!1?It.cellsHold(a.cells):It.cellsUse(a.cells):It.cellsNone),s.salvos.forEach((h,d)=>l.push(It.salvoL(d+1,h.n,h.alive,h.p))),l.push(It.subTorp(s.torp)+" "+s.layers.map(h=>`${It.eLay[h.id]} ${$(h.in,1)} \u2192 ${$(h.in-h.killed,1)}`).join(", ")),s.mLayers&&l.push(It.mLay+": "+s.mLayers.map(h=>`${It.eLay[h.id]} ${$(h.in,1)} \u2192 ${$(h.in-h.killed,1)}`).join(", ")),o+=`<h3 class="wb-sub">${It.sWhyT}</h3><ul class="wb-why">${l.map(h=>`<li>${h}</li>`).join("")}</ul>`;let c=[];Object.entries(n.v.kit.vls.opts).forEach(([h,d])=>{h!==Ye(K,"vls").id&&c.push({k:"vls"+h,label:`${Ee(n.v.kit.vls)}: ${Ee(d)}`,ap:f=>{f.kit=Object.assign({},f.kit,{vls:h})}})}),c.push({k:"Lp",label:It.subLen("+5%"),ap:h=>{h.L=Math.round(h.L*1.05*10)/10}},{k:"Lm",label:It.subLen("\u22125%"),ap:h=>{h.L=Math.round(h.L*.95*10)/10}},{k:"Bp",label:It.subBeam,ap:h=>{h.B=+(h.B+1).toFixed(1)}});let u=c.map(h=>{let d=JSON.parse(JSON.stringify(K));h.ap(d),Zr(d);let f=Ku(d,n.v.ref),p=vo(d,f,Cn);return{q:h,y:p}});return o+=`<h3 class="wb-sub">${It.fixT}</h3><p class="hint">${It.subFixHint}</p><div class="wb-fixes">${u.map(h=>`<button type="button" data-ffix="${h.q.k}"><b>${h.q.label}</b><small>${It.subFxPrev(h.y.kills,s.kills,h.y.found,s.found)}</small></button>`).join("")}</div>`,At("fightBox")._ffix=Object.fromEntries(c.map(h=>[h.k,h])),o+=`<p class="hint">${It.subNo3d}</p>`,o+=`<h3 class="wb-sub">${It.back}</h3><div class="chips"><button type="button" data-fgo="4">${It.toEq}</button><button type="button" data-fgo="6">${It.toSize}</button></div>`,o}function wo(n){let t=At("fightBox");if(!t)return;let e=t.closest(".wb-pane"),i=e&&e.classList.contains("on");if(!i&&!n)return;let s=kn(K),r=s?s.v.type:"combatant",a=(v,E,y,M,S)=>`<button type="button" data-ft="${v}" data-v="${E}" class="${M?"on":""}">${y}${S?` <small>${S}</small>`:""}</button>`,o=`<h3 class="wb-sub">${r==="sub"?It.subT:It.title}</h3><p class="hint">${r==="sub"?It.subIntro:It.intro}</p><p class="wb-game">${It.game}</p>`;if(r==="sub"){t.innerHTML=o+yM(s,a);return}let l=Bn;if(!l||!Ie||!Un)return;o+=`<div class="wb-qrow"><p class="wb-qh">${It.threat}</p><div class="chips">${["sub","sup"].map(v=>a("threat",v,It.th[v],Cn.threat===v,It.thS[v])).join("")}</div></div>`,o+=`<div class="wb-qrow"><p class="wb-qh">${It.raid}</p><div class="chips">${qm.map(v=>a("n",v,$(v),Cn.n===v)).join("")}</div></div>`,o+=`<div class="wb-qrow"><p class="wb-qh">${It.range}</p><div class="chips">${["far","near"].map(v=>a("range",v,It.rg[v],Cn.range===v)).join("")}</div></div>`;let c=dd(K,l,Un.top),u=dd(Ie.d,Ie.r,Ie.s.top),h=c.def,d=u.def;eh=c,o+='<div class="grid kpis wb-sail">'+on(It.tHit,It.tHitS,h.hits,d.hits,"",1,-1)+on(It.tStop,`/ ${h.raid}`,h.raid-h.hits,d.raid-d.hits,"",1,1)+`<div class="stat"><b class="${h.state>=3?"wb-bad":h.state===0?"wb-ok":""}">${It.states[h.state]}</b><span>${It.tState}</span><small>${It.stateS(h.hOut,h.A.armour>1)}</small><small>${It.base} ${It.states[d.state]}</small></div>`+on(It.tHeel,It.heelS(h.flood),h.heel,d.heel,"\xB0",1,-1)+on(It.tSee,It.tSeeS(h.t),h.detKm,d.detKm," km",0,1)+"</div>";let f=(l.disp||0)>2e4;o+=`<h3 class="wb-sub">${It.order}</h3><ul class="wb-why wb-layers">`,h.layers.forEach(v=>{let E=It.why,y=v.none?v.id==="lr"?E.lrNone(v):E[v.id+"None"]:v.id==="lr"?E.lr(v,Cn.threat):v.id==="decoy"?E.decoy(v,f):E[v.id](v);y&&(o+=`<li class="${v.none?"wb-off":""}"><b>${It.lay[v.id]}</b> ${v.none?"":`<em>${$(v.in,1)} \u2192 ${$(v.in-v.killed,1)}</em>`}<br>${y}</li>`)}),o+="</ul>",r==="bb"&&!h.A.ssm&&(o+=`<p class="hint">${It.bbOld}</p>`);let p=vM(K),x=[];(n||i)&&p.forEach(v=>{let E=JSON.parse(JSON.stringify(K));E.eq=E.eq||{},v.ap(E),E.cls&&Zr(E);try{let y=vi(Object.assign(E,{_fast:!0})),M=dd(E,y,Un.top+(E.D-K.D));x.push({q:v,h:M.def.hits,k:M.str.salvo?M.str.kills:null,gain:h.hits-M.def.hits+(M.str.kills-c.str.kills)*2})}catch{}}),x.sort((v,E)=>E.gain-v.gain);let g=x.filter(v=>Math.abs(v.gain)>.04).slice(0,5);o+=`<h3 class="wb-sub">${It.fixT}</h3>`+(g.length?`<p class="hint">${It.fixHint}</p><div class="wb-fixes">${g.map(v=>`<button type="button" data-ffix="${v.q.k}"><b>${v.q.label}</b><small>${It.fxPrev(v.h,h.hits,v.k)}</small></button>`).join("")}</div>`:`<p class="hint">${h.hits<.05?It.allStop:It.noFix}</p>`),t._ffix=Object.fromEntries(p.map(v=>[v.k,v]));let m=c.str;o+=`<h3 class="wb-sub">${It.strikeT}</h3><p class="hint">${It.strikeIntro}</p>`,m.kind==="none"?o+=`<p class="hint">${It.sNone}</p>`:m.kind==="outranged"?o+=`<p class="hint">${It.sOut(m.gunKm)}</p>`:(o+=`<div class="grid kpis wb-sail"><div class="stat"><b>${$(m.salvo)}</b><span>${It.sSalvo}</span>${m.air?`<small>${It.sAir(m.air)}</small>`:""}</div>`+on(It.sHit,It.tHitS,m.hits,u.str.hits,"",1,1)+`<div class="stat"><b>${$(m.kills,1)}${It.ships}</b><span>${It.sKill}</span><small>/ ${en.ships}</small></div></div>`,m.kind==="guns"?o+=`<p class="hint">${It.sGuns(m.salvo)}</p>`:o+=`<ul class="wb-why">${m.layers.map(v=>`<li>${It.eLay[v.id]}: ${$(v.in,1)} \u2192 ${$(v.in-v.killed,1)}</li>`).join("")}</ul>`),o+=`<h3 class="wb-sub">${It.show}</h3><div class="chips"><button type="button" data-fshow="raid">${It.showRaid}</button>${m.salvo&&m.kind!=="guns"&&(m.A.ssm||le&&le.fxAvail().vls)?`<button type="button" data-fshow="strike">${It.showStrike}</button>`:""}${m.kind==="guns"?`<button type="button" data-fshow="guns">${It.showStrike}</button>`:""}</div>`,o+=`<h3 class="wb-sub">${It.back}</h3><div class="chips"><button type="button" data-fgo="4">${It.toEq}</button><button type="button" data-fgo="6">${It.toSize}</button></div>`,t.innerHTML=o}At("fightBox")&&At("fightBox").addEventListener("click",n=>{let t=n.target.closest("[data-ft]"),e=n.target.closest("[data-ffix]"),i=n.target.closest("[data-fshow]"),s=n.target.closest("[data-fgo]");if(t){let r=t.dataset.ft;Cn[r]=r==="n"||r==="subV"?+t.dataset.v:r==="useCells"?t.dataset.v==="1":t.dataset.v,wo(!0);return}if(e){let r=At("fightBox")._ffix[e.dataset.ffix];if(!r)return;K.eq=K.eq||{},r.ap(K),window.ntTrack&&window.ntTrack("wb_ffix_"+r.k),os(),dn(),wo(!0);return}if(s){tr(s.dataset.fgo);return}if(i&&le&&eh){let r=i.dataset.fshow;if(r==="raid")le.raid(Ym(eh.def),{sup:Cn.threat==="sup"});else if(r==="strike")le.salvo(Math.round(eh.str.salvo));else if(r==="guns"){le.view("hero");for(let a=0;a<3;a++)setTimeout(()=>le.play("gun"),a*900)}window.ntTrack&&window.ntTrack("wb_fight_"+r)}});var qe=be?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uC2E4\uC81C \uAC19\uC740 \uC784\uBB34 \uD568\uC815\uC758 \uD06C\uAE30\uC5D0 \uB9DE\uCDB0 ${$(n)} t \uC774\uC0C1\uC73C\uB85C \uCC3E\uC558\uC5B4\uC694.`,ref:"\uAC19\uC740 \uC784\uBB34\uC758 \uC2E4\uC81C \uD568\uC815",hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${$(n.d.L)} m \xB7 \uD3ED ${$(n.d.B,1)} m \xB7 \uD758\uC218 ${$(t.h.T,1)} m \xB7 \uB9CC\uC7AC \uBC30\uC218\uB7C9 \uC57D ${$(t.disp)} t \xB7 \uCD9C\uB825 ${$(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+$(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`To match real ships with this mission it looks for ${$(n)} t or more.`,ref:"Real ships with this mission",hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${$(n.d.L)} m long \xB7 ${$(n.d.B,1)} m beam \xB7 ${$(t.h.T,1)} m draught \xB7 about ${$(t.disp)} t full load \xB7 ${$(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":$(t.crew)+" crew"}`,presets:"Or start from a finished design"},Qe={mission:null,speed:1,range:1,air:"none"},fd=0,Si=null;function pd(){let n=At("quick");if(!n)return;let t=Qe.mission&&js[Qe.mission],e=(s,r,a,o)=>`<button type="button" data-q="${s}" data-v="${r}" class="${o?"on":""}">${a}</button>`,i=`<p class="wb-qh">${qe.q1}</p><div class="wb-qm">`+Object.entries(js).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${Qe.mission===s?"on":""}"><i>${r.icon}</i><b>${Ee(r)}</b><span>${be?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${qe.sp[r]} <small>${s}${be?"":" "}${qe.kn}</small>`,Qe.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${qe.rg[r]} <small>${$(s)}${be?"":" "}${qe.nm}</small>`,Qe.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${qe.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,qe.air[s],Qe.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&Si&&Md(Si)}function C0(n){let t={name:K.name,num:K.num,paint:K.paint};K=JSON.parse(JSON.stringify(n.d)),Object.assign(K,t),delete K._fast,delete K.form,delete K.lines,K.off={},K.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),Ie=null,os(),ls=!0,dn()}function Md(n){let t=At("qOut");if(!t)return;if(!n.res.length){let s=js[Qe.mission];t.innerHTML=`<p class="wb-bad">${qe.none}</p><div class="chips">${Qe.speed>0?`<button type="button" data-qfix="speed">${qe.slower} (${s.speeds[Qe.speed-1]}${be?"":" "}${qe.kn})</button>`:""}${Qe.range>0?`<button type="button" data-qfix="range">${qe.shorter} (${$(s.ranges[Qe.range-1])}${be?"":" "}${qe.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${qe.ready}</b><p class="wb-qfacts">${qe.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?qe.hullNote[n.hull]+" ":""}${qe.pass}${n.minT?" "+qe.floor(n.minT):""}</p>${n.ref?`<p class="hint">${qe.ref}: ${Ee(n.ref)}</p>`:""}`+(n.res.length>1?`<p class="wb-qh">${qe.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${Lt.sz[s.shape]} <small>${$(s.d.L)} m \xB7 ${$(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${qe.next}</p><div class="chips"><button type="button" data-qtab="2">${qe.toHull}</button><button type="button" data-qtab="4">${qe.toEq}</button><button type="button" data-qtab="5">${qe.toRes}</button></div></div>`}async function v0(){let n=At("qOut");if(!n||!Qe.mission)return;let t=++fd;Si=null,n.innerHTML=`<p class="hint">${qe.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await zm({mission:Qe.mission,speed:Qe.speed,range:Qe.range,air:Qe.air},{name:K.name,num:K.num,paint:K.paint},i=>{let s=At("qBar");s&&t===fd&&(s.style.width=Math.round(i*100)+"%")});t===fd&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),Si=e,Md(e),e.res.length&&C0(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}At("quick")&&(At("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(Qe.mission=i,Qe.speed=1,Qe.range=1,Qe.air=js[i].air):Qe[e]=e==="air"?i:+i,Si=null,pd(),v0();return}if(t.dataset.qfix){Qe[t.dataset.qfix]=Math.max(0,Qe[t.dataset.qfix]-1),Si=null,pd(),v0();return}if(t.dataset.qpick&&Si){Si.pick=+t.dataset.qpick,Md(Si),C0(Si.res[Si.pick]);return}t.dataset.qtab&&tr(+t.dataset.qtab)}}),pd());function vd(n){dM();let t=At("chal");if(!t)return;let e=cd();if(!ei){t.innerHTML=`<p class="hint">${Lt.ch.pick}</p><div class="wb-chlist">`+Object.entries(ea).map(([l,c])=>{let u=e[l];return`<button type="button" class="wb-chbtn" data-ch="${l}"><b>${Ee(c)}</b><span>${Ee(c.goal)}</span><em>${Lt.ch.best}: ${u?$(u.score,c.d)+" "+c.unit:Lt.ch.none}</em></button>`}).join("")+"</div>",At("chalBar").hidden=!0;return}let i=e0(ei,K,n),s=i.c,r=e[ei],a=$(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${Ee(s)}</b><span>${Ee(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(l=>`<li class="${l.ok?"ok":"bad"}">${Ee(l.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${Lt.ch.checks}</li></ul><div class="wb-chscore"><span>${Lt.ch.score}</span><b class="${i.valid?"":"off"}">${a}</b><em>${Lt.ch.best}: ${r?$(r.score,s.d)+" "+s.unit:Lt.ch.none}</em></div><p class="hint">\u{1F4A1} ${Ee(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${Lt.ch.save}</button><button type="button" class="ghost" id="chShare">${Lt.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${Lt.ch.card}</button><button type="button" class="ghost" id="chQuit">${Lt.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":Lt.ch.invalid}</p>`;let o=At("chalBar");o.hidden=!1,o.innerHTML=`<b>${Ee(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${a}</span>`,At("chSave").addEventListener("click",()=>{let l=i0(ei,i.score,location.hash,K.name);l&&vd(n),At("chMsg").textContent=l?"\u{1F3C6} "+Lt.ch.saved:Lt.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:ei})}),At("chShare").addEventListener("click",()=>{let l=Lt.ch.shareText(Ee(s),a)+" "+location.href;navigator.share?navigator.share({text:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(l),At("chMsg").textContent=Lt.ch.copied}),At("chCard").addEventListener("click",()=>bM(Ee(s),a)),At("chQuit").addEventListener("click",()=>{ei=null,yd(),vd(n)})}At("chal")&&At("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;ei=t.dataset.ch;let e=ea[ei],i={name:K.name,num:K.num};K=JSON.parse(JSON.stringify(Ys[e.start])),Object.assign(K,i,e.fix||{}),K.off={},K.hv=2,os(),ls=!0,dn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:ei})});At("chalBar")&&At("chalBar").addEventListener("click",()=>tr(1));function bM(n,t){if(!le)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let a=r.getContext("2d"),o=Math.max(1200/e.width,630/e.height);a.drawImage(e,(1200-e.width*o)/2,(630-e.height*o)/2,e.width*o,e.height*o);let l=a.createLinearGradient(0,0,0,630);l.addColorStop(0,"rgba(11,37,69,.85)"),l.addColorStop(.45,"rgba(11,37,69,0)"),a.fillStyle=l,a.fillRect(0,0,1200,630),a.fillStyle="#fff",a.font="700 34px system-ui,sans-serif",a.fillText(n,48,70),a.font="800 78px system-ui,sans-serif",a.fillText(t,48,160),a.font="600 28px system-ui,sans-serif",a.fillText(`${K.name||""} ${K.num?"\xB7 "+K.num:""}  ${$(Bn.disp)} t \xB7 ${$(K.L)} m \xB7 ${$(K.vmax)} kn`,48,205),a.font="600 24px system-ui,sans-serif",a.fillStyle="rgba(255,255,255,.85)",a.fillText("navaltool.com/warship-builder",48,594);let c=document.createElement("a");c.href=r.toDataURL("image/png"),c.download="warship-challenge.png",c.click()},e.src=le.snapshot(1.5)}function tr(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),At("form").hidden=String(n)==="5"||String(n)==="6"||String(n)==="7",String(n)==="6"&&na(!0),String(n)==="7"&&wo(!0);let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&tr(t.dataset.tab)});At("kpi").addEventListener("click",()=>tr(5));At("badge").addEventListener("click",()=>tr(5));At("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),tr(5))});var ch=(n,t)=>{let e=At(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>le&&le.view(n.dataset.view)));ch("photo",()=>{let n=Qs.classList.toggle("photo");At("photo").textContent=n?Lt.photoOn:Lt.photoOff,le&&le.autoRotate(n)});ch("png",()=>{if(!le)return;let n=le.snapshot(2),t=document.createElement("a");t.href=n,t.download=(K.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});ch("opts",()=>Qs.classList.toggle("opts"));ch("full",()=>{document.fullscreenElement?document.exitFullscreen():Qs.requestFullscreen&&Qs.requestFullscreen()});var md=At("sun"),gd=At("sea"),xd=At("spd"),So=At("quality"),y0;md&&md.addEventListener("input",()=>{clearTimeout(y0),y0=setTimeout(()=>le&&le.setSun(+md.value),60)});gd&&gd.addEventListener("input",()=>le&&le.setSea(+gd.value));xd&&xd.addEventListener("input",()=>le&&le.setSpeed(+xd.value));So&&So.addEventListener("change",()=>le&&le.setQuality(So.value));var Mo=At("share");Mo&&Mo.addEventListener("click",()=>{let n=Mo.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),Mo.textContent=be?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>Mo.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&le&&(le.setQuality("low"),So&&(So.value="low"));iM();os();dn();})();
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
